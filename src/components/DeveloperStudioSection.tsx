import { motion } from 'motion/react';
import { ExternalLink, Layers, Mail, MonitorSmartphone, Sparkles } from 'lucide-react';

const DEVELOPER_CAPABILITIES = [
  {
    title: 'Animated & Motion Websites',
    detail:
      'Smooth compositor-driven animations, scroll choreography, and responsive transitions tailored to your brand.',
    icon: Sparkles,
  },
  {
    title: 'Multi-Theme & Clean UI Systems',
    detail:
      'Editorial typography, carefully tuned light and dark themes, and tactile interfaces that feel bespoke.',
    icon: Layers,
  },
  {
    title: 'Interactive Web & App Showcases',
    detail:
      'Live in-browser product previews, fast Vite/React builds, and mobile-first layouts ready to launch.',
    icon: MonitorSmartphone,
  },
] as const;

export function DeveloperStudioSection() {
  return (
    <section
      id="developer"
      className="scroll-mt-16 border-t border-[var(--site-divider)] py-12 sm:scroll-mt-20 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface overflow-hidden rounded-2xl p-6 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center lg:gap-8">
            <div className="max-w-[640px]">
              <p className="mb-2.5 font-mono text-xs font-medium text-[var(--site-accent-soft)]">
                09. Developer · Phantomstrange (M S Vignesh)
              </p>
              <h2 className="text-balance font-display text-[clamp(1.85rem,3.6vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--site-text)]">
                Want a custom or{' '}
                <span style={{ color: 'var(--site-accent-soft)' }}>animated website</span> like
                this?
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--site-text-secondary)] sm:mt-3.5 sm:text-base">
                Like the design, interactive product preview, themes, or animations on this page?
                Visit the developer&apos;s portfolio website to explore past work and ask M S
                Vignesh to build your own custom or animated website.
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-2.5 sm:flex-row lg:w-auto lg:flex-col">
              <a
                href="https://msvigneshportfolio.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="site-primary-btn inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] touch-manipulation"
              >
                <span>Visit Portfolio &amp; Request a Site</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="mailto:msvignesh5193@gmail.com?subject=Custom%20Website%20Request"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[var(--site-control-border)] bg-[var(--site-control-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--site-text)] transition-colors hover:bg-[var(--site-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] touch-manipulation"
              >
                <Mail
                  className="h-3.5 w-3.5 shrink-0 text-[var(--site-accent-soft)]"
                  aria-hidden="true"
                />
                <span>Email Developer</span>
              </a>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 divide-y divide-[var(--site-divider)] overflow-hidden rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {DEVELOPER_CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <Icon
                      className="h-4 w-4 shrink-0 text-[var(--site-accent-soft)]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-sm font-semibold text-[var(--site-text)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--site-text-muted)]">
            <span>
              Direct link:{' '}
              <a
                href="https://msvigneshportfolio.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="allow-select font-mono font-medium underline underline-offset-4 hover:text-[var(--site-text)]"
                style={{ color: 'var(--site-accent-soft)' }}
              >
                https://msvigneshportfolio.vercel.app
              </a>
            </span>
            <span>Available for custom product sites, portfolios &amp; animated landing pages.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
