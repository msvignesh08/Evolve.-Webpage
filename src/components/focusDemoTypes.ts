export type DemoTab = 'home' | 'rooms' | 'plan' | 'dashboard' | 'settings';

export type ThemeId =
  | 'ios-blue'
  | 'violet'
  | 'blue'
  | 'graphite'
  | 'sage'
  | 'ocean'
  | 'forest'
  | 'cloud-dancer'
  | 'mocha-mousse'
  | 'studio-amber';

export interface ThemeDef {
  id: ThemeId;
  name: string;
  group: 'Classic' | 'Natural' | 'Pantone-inspired';
  accent: string;
  accentSoft: string;
  ringTo: string;
  glow: string;
}

export const THEMES: ThemeDef[] = [
  {
    id: 'ios-blue',
    name: 'iOS Blue',
    group: 'Classic',
    accent: '#2f7cf6',
    accentSoft: 'rgba(47, 124, 246, 0.16)',
    ringTo: '#60a5fa',
    glow: 'rgba(47, 124, 246, 0.28)',
  },
  {
    id: 'violet',
    name: 'Violet',
    group: 'Classic',
    accent: '#8b5cf6',
    accentSoft: 'rgba(139, 92, 246, 0.16)',
    ringTo: '#c4b5fd',
    glow: 'rgba(139, 92, 246, 0.28)',
  },
  {
    id: 'blue',
    name: 'Blue',
    group: 'Classic',
    accent: '#2563eb',
    accentSoft: 'rgba(37, 99, 235, 0.16)',
    ringTo: '#93c5fd',
    glow: 'rgba(37, 99, 235, 0.28)',
  },
  {
    id: 'graphite',
    name: 'Graphite',
    group: 'Classic',
    accent: '#d4d4d8',
    accentSoft: 'rgba(212, 212, 216, 0.14)',
    ringTo: '#fafafa',
    glow: 'rgba(212, 212, 216, 0.2)',
  },
  {
    id: 'sage',
    name: 'Sage',
    group: 'Natural',
    accent: '#6fa882',
    accentSoft: 'rgba(111, 168, 130, 0.16)',
    ringTo: '#a7e3b9',
    glow: 'rgba(111, 168, 130, 0.24)',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    group: 'Natural',
    accent: '#0ea5e9',
    accentSoft: 'rgba(14, 165, 233, 0.16)',
    ringTo: '#7dd3fc',
    glow: 'rgba(14, 165, 233, 0.26)',
  },
  {
    id: 'forest',
    name: 'Forest',
    group: 'Natural',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.16)',
    ringTo: '#6ee7b7',
    glow: 'rgba(16, 185, 129, 0.24)',
  },
  {
    id: 'cloud-dancer',
    name: 'Cloud Dancer 2026',
    group: 'Pantone-inspired',
    accent: '#d6d3cb',
    accentSoft: 'rgba(214, 211, 203, 0.14)',
    ringTo: '#f3f1ec',
    glow: 'rgba(214, 211, 203, 0.18)',
  },
  {
    id: 'mocha-mousse',
    name: 'Mocha Mousse',
    group: 'Pantone-inspired',
    accent: '#a47864',
    accentSoft: 'rgba(164, 120, 100, 0.18)',
    ringTo: '#d4b3a3',
    glow: 'rgba(164, 120, 100, 0.25)',
  },
  {
    id: 'studio-amber',
    name: 'Studio Brass',
    group: 'Pantone-inspired',
    accent: '#d97706',
    accentSoft: 'rgba(217, 119, 6, 0.18)',
    ringTo: '#fbbf24',
    glow: 'rgba(217, 119, 6, 0.24)',
  },
];

export type DialStyleId =
  | 'classic-clock'
  | 'classic-ring'
  | 'chrono-ticks'
  | 'minimal-orbit'
  | 'split-arc';

export interface DialStyleDef {
  id: DialStyleId;
  name: string;
  detail: string;
}

export const DIAL_STYLES: DialStyleDef[] = [
  { id: 'classic-clock', name: '12h Clock', detail: 'Numbered blue bezel & ticks' },
  { id: 'classic-ring', name: 'Classic Ring', detail: 'Smooth gradient arc' },
  { id: 'chrono-ticks', name: 'Chrono Ticks', detail: '60-second precision bezel' },
  { id: 'minimal-orbit', name: 'Minimal Orbit', detail: 'Orbiting focus marker' },
  { id: 'split-arc', name: 'Split Arc', detail: 'Dual-track segmented gauge' },
];

export interface PomodoroPreset {
  id: string;
  label: string;
  focusMins: number;
  breakMins: number;
  description: string;
}

export const POMODORO_PRESETS: PomodoroPreset[] = [
  {
    id: 'classic',
    label: 'Classic · 25/5',
    focusMins: 25,
    breakMins: 5,
    description: 'The original Pomodoro: 25 on, 5 off.',
  },
  {
    id: 'sprint',
    label: 'Short sprint · 15/3',
    focusMins: 15,
    breakMins: 3,
    description: 'A quick momentum sprint: 15 on, 3 off.',
  },
  {
    id: 'deep',
    label: 'Deep work · 50/10',
    focusMins: 50,
    breakMins: 10,
    description: 'Extended deep focus block: 50 on, 10 off.',
  },
  {
    id: 'flow',
    label: 'Flow 52/17 · 52/17',
    focusMins: 52,
    breakMins: 17,
    description: 'Balanced flow rhythm: 52 on, 17 off.',
  },
  {
    id: 'marathon',
    label: 'Marathon · 90/20',
    focusMins: 90,
    breakMins: 20,
    description: 'Full ultradian study cycle: 90 on, 20 off.',
  },
];

export type BuddyId = 'cat' | 'dog' | 'panda' | 'rabbit' | 'fox';

export interface BuddyDef {
  id: BuddyId;
  name: string;
  role: string;
}

export const BUDDY_PROFILES: BuddyDef[] = [
  { id: 'cat', name: 'Cat', role: 'Calm Companion' },
  { id: 'dog', name: 'Dog', role: 'Loyal Pacer' },
  { id: 'panda', name: 'Panda', role: 'Zen Study' },
  { id: 'rabbit', name: 'Rabbit', role: 'Quick Sprint' },
  { id: 'fox', name: 'Fox', role: 'Sharp Focus' },
];

export type BuddyStyleId = '2d' | '3d-flat' | '3d';

export interface BuddyStyleDef {
  id: BuddyStyleId;
  name: string;
  detail: string;
}

export const BUDDY_STYLES: BuddyStyleDef[] = [
  { id: '2d', name: '2D', detail: 'Crisp flat vector' },
  { id: '3d-flat', name: '3D Flat', detail: 'Layered geometric planes' },
  { id: '3d', name: '3D', detail: 'Sculpted volumetric depth' },
];

export type VoicePackId = 'calm-coach' | 'study-partner' | 'crisp-chimes' | 'zen-bell' | 'silent';

export interface VoicePackDef {
  id: VoicePackId;
  name: string;
  detail: string;
  sampleLine: string;
  pitch: number;
  rate: number;
}

export const VOICE_PACKS: VoicePackDef[] = [
  {
    id: 'calm-coach',
    name: 'Calm Coach',
    detail: 'Warm spoken start & wrap-up cues',
    sampleLine: 'Session started. Make time for what matters.',
    pitch: 0.98,
    rate: 0.94,
  },
  {
    id: 'study-partner',
    name: 'Study Partner',
    detail: 'Upbeat focus check-ins & break cues',
    sampleLine: 'Focus locked in. Keep your momentum steady.',
    pitch: 1.08,
    rate: 1.0,
  },
  {
    id: 'crisp-chimes',
    name: 'Studio Crisp',
    detail: 'Concise studio voice prompts',
    sampleLine: 'Shield active. Distractions stay blocked.',
    pitch: 0.92,
    rate: 0.98,
  },
  {
    id: 'zen-bell',
    name: 'Zen Chimes',
    detail: 'Soft acoustic bell tone without speech',
    sampleLine: 'Soft resonant chime',
    pitch: 1.0,
    rate: 1.0,
  },
  {
    id: 'silent',
    name: 'Silent',
    detail: 'Visual cues only · Audio off',
    sampleLine: 'Audio cues muted',
    pitch: 1.0,
    rate: 1.0,
  },
];

export function isValidBuddyId(val: unknown): val is BuddyId {
  return typeof val === 'string' && BUDDY_PROFILES.some((b) => b.id === val);
}

export function isValidBuddyStyleId(val: unknown): val is BuddyStyleId {
  return typeof val === 'string' && BUDDY_STYLES.some((s) => s.id === val);
}

export function isValidVoicePackId(val: unknown): val is VoicePackId {
  return typeof val === 'string' && VOICE_PACKS.some((v) => v.id === val);
}

export interface AppEntry {
  name: string;
  category: string;
  color: string;
  allowed: boolean;
}

export interface StudyBlockEntry {
  id: string;
  label: string;
  topic: string;
  duration: number;
}
