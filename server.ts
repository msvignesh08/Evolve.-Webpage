import cluster from 'node:cluster';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Readable, pipeline } from 'node:stream';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import dotenv from 'dotenv';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import {
  inspectApkMetadata,
  type ApkFileEntrySummary,
  type ParsedApkMetadata,
} from './server/apkParser.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProd = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 3000);

// ---------------------------------------------------------------------------
// 1. Cluster Load Balancing (Production multi-worker round-robin)
// ---------------------------------------------------------------------------
const clusterEnabled = isProd && process.env.CLUSTER_ENABLED !== 'false';
const rawConcurrency = Number(process.env.WEB_CONCURRENCY || 2);
const cpuCap = Math.max(1, Math.min(os.availableParallelism(), 4));
const workerCount = clusterEnabled
  ? Math.max(1, Math.min(Number.isFinite(rawConcurrency) ? rawConcurrency : 2, cpuCap))
  : 1;

if (clusterEnabled && workerCount > 1 && cluster.isPrimary) {
  cluster.schedulingPolicy = cluster.SCHED_RR;

  for (let i = 0; i < workerCount; i += 1) {
    cluster.fork();
  }

  let shuttingDown = false;

  cluster.on('exit', (worker, code, signal) => {
    if (shuttingDown) return;
    console.warn(
      `[FocusOS cluster] Worker ${worker.process.pid} exited (code=${code}, signal=${signal}). Respawning...`,
    );
    setTimeout(() => {
      if (!shuttingDown) cluster.fork();
    }, 500);
  });

  const shutdownPrimary = (signal: string) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(`[FocusOS cluster] Received ${signal}, gracefully stopping workers...`);
    for (const id of Object.keys(cluster.workers ?? {})) {
      cluster.workers?.[id]?.kill('SIGTERM');
    }
    setTimeout(() => process.exit(0), 10_000).unref();
  };

  process.on('SIGTERM', () => shutdownPrimary('SIGTERM'));
  process.on('SIGINT', () => shutdownPrimary('SIGINT'));
} else {
  startHttpServer().catch((err) => {
    console.error('[FocusOS server] Fatal startup error:', err);
    process.exit(1);
  });
}

// ---------------------------------------------------------------------------
// 2. Multi-Tier Sliding-Window Rate Limiter (Memory-Bounded)
// ---------------------------------------------------------------------------
interface BucketEntry {
  count: number;
  resetAt: number;
}

interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
  tierName: string;
}

const MAX_TRACKED_IPS = 10_000;

function createRateLimiter({ windowMs, maxRequests, tierName }: RateLimitOptions) {
  const effectiveMax = Math.max(1, Math.ceil(maxRequests / workerCount));
  const store = new Map<string, BucketEntry>();

  const sweepTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of store.entries()) {
      if (entry.resetAt <= now) {
        store.delete(key);
      }
    }
  }, Math.min(windowMs, 60_000));
  sweepTimer.unref();

  return (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now();
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const key = `${tierName}:${clientIp}`;

    let entry = store.get(key);
    if (!entry || entry.resetAt <= now) {
      if (store.size >= MAX_TRACKED_IPS) {
        const oldestKey = store.keys().next().value;
        if (oldestKey) store.delete(oldestKey);
      }
      entry = { count: 1, resetAt: now + windowMs };
      store.set(key, entry);
    } else {
      entry.count += 1;
    }

    const remaining = Math.max(0, effectiveMax - entry.count);
    const resetSeconds = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));

    res.setHeader('RateLimit-Limit', String(effectiveMax));
    res.setHeader('RateLimit-Remaining', String(remaining));
    res.setHeader('RateLimit-Reset', String(resetSeconds));

    if (entry.count > effectiveMax) {
      res.setHeader('Retry-After', String(resetSeconds));
      res.status(429).json({
        error: 'Too many requests',
        message: 'Rate limit exceeded. Please wait briefly before retrying.',
        retryAfterSeconds: resetSeconds,
      });
      return;
    }

    next();
  };
}

// ---------------------------------------------------------------------------
// 3. Multi-Part (19–24 MB Chunked) Binary File Resolver & Range Streamer
// ---------------------------------------------------------------------------
interface VirtualBinarySource {
  parts: Array<{ filePath: string; size: number; start: number; end: number }>;
  totalSize: number;
  downloadName: string;
}

function getCandidateBaseDirs(): string[] {
  const cwd = process.cwd();
  const raw = isProd
    ? [
        path.join(__dirname, 'dist'),
        path.join(cwd, 'dist'),
        path.join(__dirname, 'public'),
        path.join(cwd, 'public'),
        __dirname,
        cwd,
      ]
    : [
        path.join(__dirname, 'public'),
        path.join(cwd, 'public'),
        __dirname,
        cwd,
      ];
  return Array.from(new Set(raw.map((d) => path.resolve(d))));
}

function resolveBinaryOrParts(requestedPath: string): VirtualBinarySource | null {
  const cleanRel = requestedPath.replace(/^\/+/, '');
  if (!cleanRel || cleanRel.includes('..') || cleanRel.includes('\0')) {
    return null;
  }

  const candidateDirs = getCandidateBaseDirs();
  const fileBaseName = path.basename(cleanRel);

  for (const baseDir of candidateDirs) {
    const directCandidates = [
      path.join(baseDir, cleanRel),
      path.join(baseDir, 'downloads', fileBaseName),
      path.join(baseDir, 'apk', fileBaseName),
      path.join(baseDir, 'releases', fileBaseName),
    ];

    for (const directFile of directCandidates) {
      if (fs.existsSync(directFile) && fs.statSync(directFile).isFile()) {
        const stat = fs.statSync(directFile);
        if (stat.size > 0) {
          return {
            parts: [{ filePath: directFile, size: stat.size, start: 0, end: stat.size - 1 }],
            totalSize: stat.size,
            downloadName: fileBaseName,
          };
        }
      }
    }

    // Look for split .part001, .part002, ... files alongside or inside downloads/apk/releases
    const partRoots = directCandidates;

    for (const rootBase of partRoots) {
      const parentDir = path.dirname(rootBase);
      const baseName = path.basename(rootBase);
      if (!fs.existsSync(parentDir)) continue;

      const partFiles = fs
        .readdirSync(parentDir)
        .filter(
          (name) =>
            name.startsWith(`${baseName}.part`) && /^\.part\d{3,}$/.test(name.slice(baseName.length)),
        )
        .sort();

      if (partFiles.length > 0) {
        let offset = 0;
        const parts: VirtualBinarySource['parts'] = [];
        for (const name of partFiles) {
          const full = path.join(parentDir, name);
          const stat = fs.statSync(full);
          if (!stat.isFile() || stat.size === 0) continue;
          parts.push({
            filePath: full,
            size: stat.size,
            start: offset,
            end: offset + stat.size - 1,
          });
          offset += stat.size;
        }
        if (parts.length > 0 && offset > 0) {
          return {
            parts,
            totalSize: offset,
            downloadName: fileBaseName,
          };
        }
      }
    }
  }

  return null;
}

function findAvailableApkPath(): string | null {
  const candidateDirs = getCandidateBaseDirs();

  const preferredPaths = [
    '/Evolve.apk',
    '/evolve.apk',
    '/Evolve-release.apk',
    '/Evolve-debug.apk',
    '/app-release.apk',
    '/app-debug.apk',
    '/FocusOS-debug.apk',
  ];

  for (const p of preferredPaths) {
    if (resolveBinaryOrParts(p)) {
      return p;
    }
  }

  for (const baseDir of candidateDirs) {
    const scanDirs = [
      { dir: baseDir, prefix: '/' },
      { dir: path.join(baseDir, 'downloads'), prefix: '/downloads/' },
      { dir: path.join(baseDir, 'apk'), prefix: '/apk/' },
      { dir: path.join(baseDir, 'releases'), prefix: '/releases/' },
    ];
    for (const { dir, prefix } of scanDirs) {
      if (!fs.existsSync(dir)) continue;
      const entries = fs.readdirSync(dir).sort();
      const directApk = entries.find((name) => {
        if (!/\.apk$/i.test(name)) return false;
        try {
          const st = fs.statSync(path.join(dir, name));
          return st.isFile() && st.size > 0;
        } catch {
          return false;
        }
      });
      if (directApk) return `${prefix}${directApk}`;
      const partApk = entries.find((name) => /\.apk\.part001$/i.test(name));
      if (partApk) return `${prefix}${partApk.replace(/\.part001$/i, '')}`;
    }
  }

  return null;
}

function createMultiPartRangeStream(
  parts: VirtualBinarySource['parts'],
  rangeStart: number,
  rangeEnd: number,
): Readable {
  async function* generateChunks() {
    for (const part of parts) {
      if (part.end < rangeStart || part.start > rangeEnd) {
        continue;
      }
      const localStart = Math.max(0, rangeStart - part.start);
      const localEnd = Math.min(part.size - 1, rangeEnd - part.start);
      const stream = fs.createReadStream(part.filePath, { start: localStart, end: localEnd });
      for await (const chunk of stream) {
        yield chunk;
      }
    }
  }
  return Readable.from(generateChunks());
}

interface ApkDigestInfo {
  available: boolean;
  fileName: string;
  sizeBytes: number;
  sha256: string | null;
  packageName: string | null;
  versionName: string | null;
  versionCode: number | null;
  minAndroidLabel: string | null;
  fileCount: number | null;
  entries: ApkFileEntrySummary[] | null;
  downloadUrl: string | null;
}

interface CachedApkDigest {
  cacheKey: string;
  info: ApkDigestInfo;
}

let cachedApkDigest: CachedApkDigest | null = null;

async function getApkDigestInfo(requestedApkPath = '/Evolve.apk'): Promise<ApkDigestInfo> {
  const source = resolveBinaryOrParts(requestedApkPath);
  if (!source) {
    return {
      available: false,
      fileName: path.basename(requestedApkPath),
      sizeBytes: 0,
      sha256: null,
      packageName: null,
      versionName: null,
      versionCode: null,
      minAndroidLabel: null,
      fileCount: null,
      entries: null,
      downloadUrl: null,
    };
  }

  const mtimes = source.parts
    .map((p) => {
      try {
        return Math.round(fs.statSync(p.filePath).mtimeMs);
      } catch {
        return 0;
      }
    })
    .join(',');
  const cacheKey = `${source.downloadName}:${source.totalSize}:${mtimes}`;

  if (cachedApkDigest && cachedApkDigest.cacheKey === cacheKey) {
    return cachedApkDigest.info;
  }

  let sha256: string | null = null;

  // Check if a verified .parts.json manifest already holds the SHA-256 (only if newer than parts)
  if (source.parts.length > 0) {
    const firstPart = source.parts[0].filePath;
    const manifestPath = firstPart.replace(/\.part\d{3,}$/, '.parts.json');
    if (manifestPath !== firstPart && fs.existsSync(manifestPath)) {
      try {
        const manifestMtime = fs.statSync(manifestPath).mtimeMs;
        const maxPartMtime = Math.max(
          ...source.parts.map((p) => {
            try {
              return fs.statSync(p.filePath).mtimeMs;
            } catch {
              return 0;
            }
          }),
        );
        const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as {
          totalBytes?: number;
          sha256?: string;
        };
        if (
          manifestMtime >= maxPartMtime &&
          manifest.totalBytes === source.totalSize &&
          typeof manifest.sha256 === 'string' &&
          /^[a-f0-9]{64}$/i.test(manifest.sha256)
        ) {
          sha256 = manifest.sha256.toLowerCase();
        }
      } catch {
        // Fall through to streaming SHA-256 calculation
      }
    }
  }

  if (!sha256) {
    const hash = crypto.createHash('sha256');
    const stream = createMultiPartRangeStream(source.parts, 0, source.totalSize - 1);
    for await (const chunk of stream) {
      hash.update(chunk);
    }
    sha256 = hash.digest('hex');
  }

  const parsed: ParsedApkMetadata = inspectApkMetadata(source.parts, source.totalSize);
  const canonicalName = source.downloadName.toLowerCase().endsWith('.apk')
    ? 'Evolve.apk'
    : source.downloadName;
  const info: ApkDigestInfo = {
    available: true,
    fileName: canonicalName,
    sizeBytes: source.totalSize,
    sha256,
    packageName: parsed.packageName,
    versionName: parsed.versionName,
    versionCode: parsed.versionCode,
    minAndroidLabel: parsed.minAndroidLabel,
    fileCount: parsed.fileCount,
    entries: parsed.entries,
    downloadUrl: '/Evolve.apk',
  };

  cachedApkDigest = {
    cacheKey,
    info,
  };

  return info;
}

// ---------------------------------------------------------------------------
// 4. Low-CPU Cached Compression Helper for Static Assets in Production
// ---------------------------------------------------------------------------
const STATIC_CACHE_MAX_FILE_BYTES = 1024 * 1024; // 1 MB per built web asset
const STATIC_CACHE_MAX_ENTRIES = 24;
const compressedAssetCache = new Map<string, Buffer>();

function setBoundedAssetCache(cacheKey: string, payload: Buffer) {
  if (compressedAssetCache.size >= STATIC_CACHE_MAX_ENTRIES) {
    const oldestKey = compressedAssetCache.keys().next().value;
    if (oldestKey) compressedAssetCache.delete(oldestKey);
  }
  compressedAssetCache.set(cacheKey, payload);
}

function sendFileWithOptionalCompression(
  req: Request,
  res: Response,
  filePath: string,
  contentType: string,
  cacheControl: string,
) {
  res.setHeader('Content-Type', contentType);
  res.setHeader('Cache-Control', cacheControl);
  res.setHeader('Vary', 'Accept-Encoding');

  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const compressible =
    contentType.startsWith('text/') ||
    contentType.includes('javascript') ||
    contentType.includes('json') ||
    contentType.includes('xml') ||
    contentType.includes('svg');

  const encoding =
    compressible && acceptEncoding.includes('br')
      ? 'br'
      : compressible && acceptEncoding.includes('gzip')
        ? 'gzip'
        : 'raw';

  const cacheKey = `${encoding}:${filePath}`;
  const cached = compressedAssetCache.get(cacheKey);
  if (cached) {
    if (encoding !== 'raw') {
      res.setHeader('Content-Encoding', encoding);
    }
    res.setHeader('Content-Length', String(cached.length));
    res.end(cached);
    return;
  }

  let fileSize = 0;
  try {
    fileSize = fs.statSync(filePath).size;
  } catch {
    res.status(404).end();
    return;
  }

  if (fileSize <= STATIC_CACHE_MAX_FILE_BYTES) {
    fs.readFile(filePath, (err, rawBuffer) => {
      if (err) {
        if (!res.headersSent) res.status(404).end();
        return;
      }
      if (encoding === 'br') {
        zlib.brotliCompress(
          rawBuffer,
          { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } },
          (compErr, compressed) => {
            if (compErr) {
              res.setHeader('Content-Length', String(rawBuffer.length));
              res.end(rawBuffer);
              return;
            }
            setBoundedAssetCache(cacheKey, compressed);
            res.setHeader('Content-Encoding', 'br');
            res.setHeader('Content-Length', String(compressed.length));
            res.end(compressed);
          },
        );
      } else if (encoding === 'gzip') {
        zlib.gzip(rawBuffer, { level: 6 }, (compErr, compressed) => {
          if (compErr) {
            res.setHeader('Content-Length', String(rawBuffer.length));
            res.end(rawBuffer);
            return;
          }
          setBoundedAssetCache(cacheKey, compressed);
          res.setHeader('Content-Encoding', 'gzip');
          res.setHeader('Content-Length', String(compressed.length));
          res.end(compressed);
        });
      } else {
        setBoundedAssetCache(cacheKey, rawBuffer);
        res.setHeader('Content-Length', String(rawBuffer.length));
        res.end(rawBuffer);
      }
    });
    return;
  }

  if (encoding === 'br') {
    res.setHeader('Content-Encoding', 'br');
    fs.createReadStream(filePath)
      .pipe(zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } }))
      .pipe(res);
    return;
  }

  if (encoding === 'gzip') {
    res.setHeader('Content-Encoding', 'gzip');
    fs.createReadStream(filePath).pipe(zlib.createGzip({ level: 6 })).pipe(res);
    return;
  }

  fs.createReadStream(filePath).pipe(res);
}

function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case '.html':
      return 'text/html; charset=utf-8';
    case '.js':
    case '.mjs':
      return 'application/javascript; charset=utf-8';
    case '.css':
      return 'text/css; charset=utf-8';
    case '.svg':
      return 'image/svg+xml';
    case '.json':
    case '.webmanifest':
      return 'application/manifest+json; charset=utf-8';
    case '.xml':
      return 'application/xml; charset=utf-8';
    case '.txt':
      return 'text/plain; charset=utf-8';
    case '.png':
      return 'image/png';
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg';
    case '.webp':
      return 'image/webp';
    case '.woff2':
      return 'font/woff2';
    default:
      return 'application/octet-stream';
  }
}

// ---------------------------------------------------------------------------
// 5. Express Application & HTTP Server Setup
// ---------------------------------------------------------------------------
async function startHttpServer() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', Number(process.env.TRUST_PROXY || 1));

  // Enforce HTTPS behind Render's TLS proxy in production (exempt /healthz internal probe)
  if (isProd) {
    app.use((req, res, next) => {
      if (req.path !== '/healthz' && req.headers['x-forwarded-proto'] === 'http' && req.headers.host) {
        res.redirect(301, `https://${req.headers.host}${req.originalUrl}`);
        return;
      }
      next();
    });
  }

  // Security headers across all responses
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    res.setHeader('X-DNS-Prefetch-Control', 'off');
    if (isProd) {
      const isHttpsRequest = req.secure || req.headers['x-forwarded-proto'] === 'https';
      const cspDirectives = [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' data: blob:",
        "connect-src 'self'",
        "frame-ancestors 'self'",
        "base-uri 'self'",
        "form-action 'self'",
      ];
      if (isHttpsRequest) {
        cspDirectives.push('upgrade-insecure-requests');
        res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
      }
      res.setHeader('Content-Security-Policy', cspDirectives.join('; '));
    }
    next();
  });

  // Render Load Balancer Health Check (exempt from rate limiting)
  app.get('/healthz', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      status: 'ok',
      service: 'evolve-web',
      uptimeSeconds: Math.round(process.uptime()),
      workerPid: process.pid,
      workerCount,
    });
  });

  // Rate-limit tiers (allow generous Range/resume requests for APK downloads)
  const downloadRateLimiter = createRateLimiter({
    windowMs: 10 * 60 * 1000,
    maxRequests: Math.max(Number(process.env.APK_RATE_LIMIT_MAX || 60), 60),
    tierName: 'apk-download',
  });

  const assetRateLimiter = createRateLimiter({
    windowMs: 60 * 1000,
    maxRequests: Number(process.env.ASSET_RATE_LIMIT_MAX || 300),
    tierName: 'static-asset',
  });

  const pageRateLimiter = createRateLimiter({
    windowMs: 60 * 1000,
    maxRequests: Number(process.env.RATE_LIMIT_MAX || 120),
    tierName: 'page-route',
  });

  // Block direct access to internal split metadata, raw chunks, sourcemaps, data store, or source/config files
  app.use((req, res, next) => {
    const p = req.path;
    if (
      /\.part\d{3,}$/i.test(p) ||
      /\.parts\.json$/i.test(p) ||
      /\.map$/i.test(p) ||
      (isProd && /\.(ts|tsx|mts|cts)$/i.test(p)) ||
      /^\/(\.env|\.git|data\/|server\/|scripts\/|package(-lock)?\.json|tsconfig\.json|render\.yaml)/i.test(p)
    ) {
      res.status(404).end();
      return;
    }
    next();
  });

  // Pre-install APK integrity metadata & SHA-256 checksum endpoint
  app.get('/api/apk-info', pageRateLimiter, async (_req, res) => {
    try {
      const detectedPath = findAvailableApkPath();
      const info = detectedPath
        ? await getApkDigestInfo(detectedPath)
        : await getApkDigestInfo('/Evolve.apk');
      res.setHeader('Cache-Control', 'no-store');
      res.status(200).json(info);
    } catch {
      res.setHeader('Cache-Control', 'no-store');
      res.status(200).json({
        available: false,
        fileName: 'Evolve.apk',
        sizeBytes: 0,
        sha256: null,
        packageName: null,
        versionName: null,
        versionCode: null,
        minAndroidLabel: null,
        fileCount: null,
        entries: null,
        downloadUrl: null,
      });
    }
  });

  // APK & split-part download handler (works in both dev and production)
  app.all(
    [/^\/api\/download-apk$/i, /^\/([^/]*\.apk|(?:downloads|apk|releases)\/[^/]+)$/i],
    (req, res, next) => {
      if (req.method === 'HEAD') {
        next();
        return;
      }
      downloadRateLimiter(req, res, next);
    },
    async (req, res) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.status(405).end();
        return;
      }

      let resolvedRequestPath = req.path === '/api/download-apk' ? '/Evolve.apk' : req.path;
      let source = resolveBinaryOrParts(resolvedRequestPath);
      if (!source && (req.path === '/api/download-apk' || /^\/[^/]*\.apk$/i.test(req.path))) {
        const fallbackPath = findAvailableApkPath();
        if (fallbackPath) {
          resolvedRequestPath = fallbackPath;
          source = resolveBinaryOrParts(fallbackPath);
        }
      }
      if (!source) {
        res
          .status(404)
          .json({ error: 'APK_NOT_FOUND', message: 'Place Evolve.apk in public/ to enable downloads.' });
        return;
      }

      const { parts, totalSize, downloadName } = source;
      const isApk = downloadName.toLowerCase().endsWith('.apk');
      const servedFileName = isApk ? 'Evolve.apk' : downloadName;

      res.setHeader(
        'Content-Type',
        isApk ? 'application/vnd.android.package-archive' : 'application/octet-stream',
      );
      res.setHeader('Content-Disposition', `attachment; filename="${servedFileName}"`);
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Cache-Control', 'public, max-age=3600, no-transform');

      if (cachedApkDigest?.info.sha256) {
        res.setHeader('X-Checksum-Sha256', cachedApkDigest.info.sha256);
      } else if (req.method === 'HEAD') {
        try {
          const digest = await getApkDigestInfo(resolvedRequestPath);
          if (digest.sha256) {
            res.setHeader('X-Checksum-Sha256', digest.sha256);
          }
        } catch {
          // Non-fatal if checksum header calculation is skipped
        }
      }

      const pipeSafely = (stream: Readable) => {
        res.on('close', () => {
          if (!stream.destroyed) stream.destroy();
        });
        pipeline(stream, res, (err) => {
          if (err && !res.headersSent) {
            res.status(500).end();
          }
        });
      };

      const rangeHeader = req.headers.range;
      if (rangeHeader) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
        if (!match) {
          res.status(416).setHeader('Content-Range', `bytes */${totalSize}`).end();
          return;
        }

        const start = match[1] ? Number(match[1]) : 0;
        const end = match[2] ? Math.min(Number(match[2]), totalSize - 1) : totalSize - 1;

        if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= totalSize) {
          res.status(416).setHeader('Content-Range', `bytes */${totalSize}`).end();
          return;
        }

        res.status(206);
        res.setHeader('Content-Range', `bytes ${start}-${end}/${totalSize}`);
        res.setHeader('Content-Length', String(end - start + 1));

        if (req.method === 'HEAD') {
          res.end();
          return;
        }

        pipeSafely(createMultiPartRangeStream(parts, start, end));
        return;
      }

      res.status(200);
      res.setHeader('Content-Length', String(totalSize));

      if (req.method === 'HEAD') {
        res.end();
        return;
      }

      pipeSafely(createMultiPartRangeStream(parts, 0, totalSize - 1));
    },
  );

  if (!isProd) {
    // Development mode: mount Vite middlewares
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.use((req, res, next) => {
      if (req.path.startsWith('/assets/') || req.path.startsWith('/src/')) {
        assetRateLimiter(req, res, next);
      } else {
        pageRateLimiter(req, res, next);
      }
    });

    app.use(vite.middlewares);
  } else {
    // Production mode: serve compressed dist/ assets + SPA fallback
    const distDir = path.join(__dirname, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');

    app.use('/assets', assetRateLimiter);

    // Pre-rendered SEO / OAuth-verifier-friendly HTML for standalone /privacy and /terms pages
    const legalHtmlCache = new Map<string, string>();
    const renderLegalRouteHtml = (kind: 'privacy' | 'terms'): string | null => {
      const cached = legalHtmlCache.get(kind);
      if (cached) return cached;
      if (!fs.existsSync(indexHtmlPath)) return null;
      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
      const isPrivacy = kind === 'privacy';
      const title = isPrivacy ? 'Privacy Policy — Evolve.' : 'Terms & Conditions — Evolve.';
      const desc = isPrivacy
        ? 'Privacy Policy for Evolve. — privacy-first Android focus timer, Reel Limiter, and app blocker. We never sell your data.'
        : 'Terms & Conditions for Evolve. — Android focus timer, Reel Limiter, per-app Timers, and web preview.';
      const bodyHtml = isPrivacy
        ? `<div style="max-width:860px;margin:0 auto;padding:48px 24px;font-family:Inter,system-ui,sans-serif;color:#f3f6fc;line-height:1.65;">
            <header style="display:flex;justify-content:space-between;align-items:center;gap:16px;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:16px;">
              <a href="/" style="color:#f3f6fc;text-decoration:none;font-weight:700;font-size:22px;">Evolve.</a>
              <nav style="display:flex;gap:16px;font-size:14px;"><a href="/" style="color:#60a5fa;">Home</a><a href="/terms" style="color:#60a5fa;">Terms &amp; Conditions</a></nav>
            </header>
            <main style="padding-top:28px;">
              <h1>Privacy Policy — Evolve.</h1>
              <p><strong>Effective Date:</strong> December 24, 2026</p>
              <p><strong>We never sell your data. Not now, not ever.</strong> Evolve. (com.phantomstrange.evolve) is an independent Android study-focus app developed by M S Vignesh (Phantomstrange). This website (https://evolve-buxq.onrender.com) requires no login to browse.</p>
              <h2>1. On-Device Storage &amp; Permissions</h2>
              <p>Focus history, study timetables, Reel Limiter caps, App Timers, Emergency Passes, and settings stay locally on your phone. Usage Access checks foreground apps for blocking and App Timers. Display Over Other Apps shows the blocking overlay. Optional Accessibility powers the Reel Limiter and Stricter Mode without reading chats, passwords, or screen content.</p>
              <h2>2. Focus Rooms &amp; Network Access</h2>
              <p>Core features work offline. Network access is used only when you actively join a Focus Room or redeem a gift code.</p>
              <h2>3. Google API Services &amp; Limited Use</h2>
              <p>If you choose to connect an optional Google account, Evolve.&apos;s use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. Evolve. is strictly a personal productivity and study-focus app—it does not perform AI image or media generation and never uses Google APIs for AI NCII (AI-generated Non-Consensual Intimate Imagery) or any content prohibited by the Google APIs Terms of Service.</p>
              <h2>4. Cookies, Fonts &amp; Deletion</h2>
              <p>This website uses zero advertising or analytics cookies—only minimal local storage keys for consent and optional demo preferences. Inter and JetBrains Mono fonts are loaded from Google Fonts. Revoke permissions anytime in Android Settings or uninstall to clear local data.</p>
              <h2>5. Contact</h2>
              <p>Email: <a href="mailto:msvignesh5193@gmail.com" style="color:#60a5fa;">msvignesh5193@gmail.com</a> · Portfolio: <a href="https://msvigneshportfolio.vercel.app" style="color:#60a5fa;">https://msvigneshportfolio.vercel.app</a></p>
            </main>
          </div>`
        : `<div style="max-width:860px;margin:0 auto;padding:48px 24px;font-family:Inter,system-ui,sans-serif;color:#f3f6fc;line-height:1.65;">
            <header style="display:flex;justify-content:space-between;align-items:center;gap:16px;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:16px;">
              <a href="/" style="color:#f3f6fc;text-decoration:none;font-weight:700;font-size:22px;">Evolve.</a>
              <nav style="display:flex;gap:16px;font-size:14px;"><a href="/" style="color:#60a5fa;">Home</a><a href="/privacy" style="color:#60a5fa;">Privacy Policy</a></nav>
            </header>
            <main style="padding-top:28px;">
              <h1>Terms &amp; Conditions — Evolve.</h1>
              <p><strong>Effective Date:</strong> December 24, 2026</p>
              <p>By using this website, the interactive web demo, or the Evolve. Android APK (com.phantomstrange.evolve), you agree to these Terms &amp; Conditions.</p>
              <h2>1. Personal Productivity Tool</h2>
              <p>Evolve. provides timed focus sessions, a Reel Limiter, per-app Timers unlocked via Emergency Passes, and Study Plans for voluntary self-management. Do not rely on it for safety-critical or emergency situations.</p>
              <h2>2. Web Demo &amp; APK Provided &ldquo;As Is&rdquo;</h2>
              <p>The web demo is an illustrative UI simulation. All downloadable APK builds are provided &ldquo;AS IS&rdquo; without warranties of any kind. Download only from this official site and verify the SHA-256 checksum.</p>
              <h2>3. Acceptable Use &amp; Google APIs Terms of Service</h2>
              <p>Focus Rooms are optional and connect via join code or QR link. Evolve. does not offer AI image or media generation, and any use involving AI NCII (AI-generated Non-Consensual Intimate Imagery) or violations of the Google APIs Terms of Service is strictly prohibited. To the maximum extent permitted by law, M S Vignesh (Phantomstrange) is not liable for indirect or consequential damages arising from use of Evolve.</p>
              <h2>4. Contact</h2>
              <p>Email: <a href="mailto:msvignesh5193@gmail.com" style="color:#60a5fa;">msvignesh5193@gmail.com</a></p>
            </main>
          </div>`;

      const rendered = baseHtml
        .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/>/i,
          `<meta name="description" content="${desc}" />`,
        )
        .replace(
          /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
          `<meta property="og:title" content="${title}" />`,
        )
        .replace(/<div id="root">[\s\S]*?<\/div>\s*(?=<\/body>)/i, `<div id="root">${bodyHtml}</div>`);
      legalHtmlCache.set(kind, rendered);
      return rendered;
    };

    app.get(
      [/^\/privacy\/?$/i, /^\/privacy-policy\/?$/i, /^\/privacy\.html$/i],
      pageRateLimiter,
      (req, res) => {
        const html = renderLegalRouteHtml('privacy');
        if (!html) {
          res.status(503).send('Application build missing. Run npm run build.');
          return;
        }
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache');
        if (req.method === 'HEAD') {
          res.status(200).end();
          return;
        }
        res.status(200).send(html);
      },
    );

    app.get(
      [
        /^\/terms\/?$/i,
        /^\/terms-and-conditions\/?$/i,
        /^\/terms-of-service\/?$/i,
        /^\/terms\.html$/i,
      ],
      pageRateLimiter,
      (req, res) => {
        const html = renderLegalRouteHtml('terms');
        if (!html) {
          res.status(503).send('Application build missing. Run npm run build.');
          return;
        }
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache');
        if (req.method === 'HEAD') {
          res.status(200).end();
          return;
        }
        res.status(200).send(html);
      },
    );

    app.get(/^\/.+/, (req, res, next) => {
      const cleanPath = req.path.replace(/^\/+/, '');
      if (cleanPath.includes('..')) {
        res.status(400).end();
        return;
      }

      const targetPath = path.join(distDir, cleanPath);
      if (
        targetPath.startsWith(distDir) &&
        fs.existsSync(targetPath) &&
        fs.statSync(targetPath).isFile()
      ) {
        assetRateLimiter(req, res, () => {
          const isHashedAsset = req.path.startsWith('/assets/');
          const cacheControl = isHashedAsset
            ? 'public, max-age=31536000, immutable'
            : 'public, max-age=3600';
          sendFileWithOptionalCompression(
            req,
            res,
            targetPath,
            getMimeType(targetPath),
            cacheControl,
          );
        });
        return;
      }

      next();
    });

    app.use(pageRateLimiter);

    app.use((req, res) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.status(405).end();
        return;
      }

      // Return 404 for missing non-HTML asset/binary paths (important for HEAD /Evolve.apk check)
      const ext = path.extname(req.path);
      if (ext && ext !== '.html') {
        res.status(404).end();
        return;
      }

      if (!fs.existsSync(indexHtmlPath)) {
        res.status(503).send('Application build missing. Run npm run build.');
        return;
      }

      if (req.method === 'HEAD') {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache');
        res.status(200).end();
        return;
      }

      sendFileWithOptionalCompression(
        req,
        res,
        indexHtmlPath,
        'text/html; charset=utf-8',
        'no-cache',
      );
    });
  }

  const server = app.listen(port, '0.0.0.0', () => {
    console.log(
      `[FocusOS] Server listening on http://0.0.0.0:${port} (mode=${isProd ? 'production' : 'development'}, pid=${process.pid}, workers=${workerCount})`,
    );
  });

  // Prevent 502 upstream drops behind Render's load balancer / proxy
  server.keepAliveTimeout = 65_000;
  server.headersTimeout = 66_000;

  const gracefulExit = (signal: string) => {
    console.log(`[FocusOS] Worker ${process.pid} closing on ${signal}...`);
    server.close(() => {
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 8_000).unref();
  };

  process.on('SIGTERM', () => gracefulExit('SIGTERM'));
  process.on('SIGINT', () => gracefulExit('SIGINT'));
}
