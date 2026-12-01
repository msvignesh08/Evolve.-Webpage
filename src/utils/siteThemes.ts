export type SiteThemeId = 'signature' | 'paper' | 'stone' | 'dark' | 'emerald' | 'amber';

export interface SiteThemeDefinition {
  id: SiteThemeId;
  label: string;
  mode: 'Light' | 'Dark';
  description: string;
  themeColor: string;
  canvasSwatch: string;
  accentSwatch: string;
}

export const DEFAULT_SITE_THEME: SiteThemeId = 'signature';

export const SITE_THEMES: SiteThemeDefinition[] = [
  {
    id: 'paper',
    label: 'Paper',
    mode: 'Light',
    description: 'Archival warm paper & cobalt',
    themeColor: '#f6f6f3',
    canvasSwatch: '#f6f6f3',
    accentSwatch: '#1d4ed8',
  },
  {
    id: 'stone',
    label: 'Stone',
    mode: 'Light',
    description: 'Mineral stone & graphite ink',
    themeColor: '#ecece6',
    canvasSwatch: '#ecece6',
    accentSwatch: '#18181b',
  },
  {
    id: 'signature',
    label: 'Obsidian',
    mode: 'Dark',
    description: 'Neutral slate & cobalt',
    themeColor: '#0b0d10',
    canvasSwatch: '#0b0d10',
    accentSwatch: '#2563eb',
  },
  {
    id: 'dark',
    label: 'OLED',
    mode: 'Dark',
    description: 'True black & zinc monochrome',
    themeColor: '#000000',
    canvasSwatch: '#000000',
    accentSwatch: '#f4f4f5',
  },
  {
    id: 'emerald',
    label: 'Pine',
    mode: 'Dark',
    description: 'Deep pine charcoal & emerald',
    themeColor: '#090d0b',
    canvasSwatch: '#090d0b',
    accentSwatch: '#047857',
  },
  {
    id: 'amber',
    label: 'Brass',
    mode: 'Dark',
    description: 'Warm charcoal & studio brass',
    themeColor: '#0d0b09',
    canvasSwatch: '#0d0b09',
    accentSwatch: '#f59e0b',
  },
];

export function isValidSiteThemeId(value: unknown): value is SiteThemeId {
  return (
    value === 'signature' ||
    value === 'paper' ||
    value === 'stone' ||
    value === 'dark' ||
    value === 'emerald' ||
    value === 'amber'
  );
}

export function getSiteThemeMeta(id: SiteThemeId): SiteThemeDefinition {
  return SITE_THEMES.find((t) => t.id === id) ?? SITE_THEMES[2];
}
