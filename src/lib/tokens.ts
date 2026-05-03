import type {
  Palette, Accent, TypeStack, Density, Theme, Tier,
  AccentKey, TypeKey, DensityKey, ActivityLevel, Profile, TFunction,
} from '../types'

export const PALETTES: Record<'light' | 'dark', Palette> = {
  light: {
    bg: '#FAFAF7',
    bgElev: '#FFFFFF',
    bgSunken: '#F2F2EE',
    fg: '#0A0A0A',
    fgMuted: 'rgba(10,10,10,0.58)',
    fgSubtle: 'rgba(10,10,10,0.38)',
    border: 'rgba(10,10,10,0.08)',
    borderStrong: 'rgba(10,10,10,0.14)',
    overlay: 'rgba(10,10,10,0.04)',
  },
  dark: {
    bg: '#000000',
    bgElev: '#111113',
    bgSunken: '#070708',
    fg: '#FAFAF7',
    fgMuted: 'rgba(250,250,247,0.62)',
    fgSubtle: 'rgba(250,250,247,0.38)',
    border: 'rgba(250,250,247,0.10)',
    borderStrong: 'rgba(250,250,247,0.18)',
    overlay: 'rgba(250,250,247,0.06)',
  },
}

export const ACCENTS: Record<AccentKey, Accent> = {
  electric: { name: 'Electric', hex: '#D6FF3D', on: '#0A0A0A' },
  flame:    { name: 'Flame',    hex: '#FF6B35', on: '#FFFFFF' },
  cobalt:   { name: 'Cobalt',   hex: '#0A84FF', on: '#FFFFFF' },
  magenta:  { name: 'Magenta',  hex: '#FF2D55', on: '#FFFFFF' },
  ember:    { name: 'Ember',    hex: '#F25C05', on: '#FFFFFF' },
}

export const TYPE_STACKS: Record<TypeKey, TypeStack> = {
  sans: {
    name: 'Sans',
    body: '"Inter", -apple-system, system-ui, sans-serif',
    display: '"Inter", -apple-system, system-ui, sans-serif',
    displayWeight: 800,
    displayLetter: '-0.04em',
    mono: '"JetBrains Mono", ui-monospace, monospace',
  },
  display: {
    name: 'Display',
    body: '"Inter", -apple-system, system-ui, sans-serif',
    display: '"Space Grotesk", "Inter", sans-serif',
    displayWeight: 700,
    displayLetter: '-0.035em',
    mono: '"JetBrains Mono", ui-monospace, monospace',
  },
  serif: {
    name: 'Serif',
    body: '"Inter", -apple-system, system-ui, sans-serif',
    display: '"Instrument Serif", "Times New Roman", serif',
    displayWeight: 400,
    displayLetter: '-0.02em',
    mono: '"JetBrains Mono", ui-monospace, monospace',
  },
}

export const DENSITY: Record<DensityKey, Density> = {
  compact:  { pad: 12, gap: 10, cardPad: 16, screenPad: 16, rowH: 48 },
  regular:  { pad: 16, gap: 14, cardPad: 20, screenPad: 20, rowH: 56 },
  spacious: { pad: 20, gap: 18, cardPad: 24, screenPad: 24, rowH: 64 },
}

export function buildTheme({ dark, accent, type, density }: {
  dark: boolean
  accent: AccentKey
  type: TypeKey
  density: DensityKey
}): Theme {
  const p = dark ? PALETTES.dark : PALETTES.light
  const a = ACCENTS[accent] ?? ACCENTS.electric
  const t = TYPE_STACKS[type] ?? TYPE_STACKS.sans
  const d = DENSITY[density] ?? DENSITY.regular
  return { ...p, accent: a.hex, accentOn: a.on, accentName: a.name, font: t, density: d, dark }
}

export const TIERS: Tier[] = [
  { key: 'tierBeginner', min: 0,    max: 0.5,  hex: '#9CA3AF', glow: 'rgba(156,163,175,0.30)', sym: 'I' },
  { key: 'tierTrainee',  min: 0.5,  max: 0.75, hex: '#7DD3FC', glow: 'rgba(125,211,252,0.32)', sym: 'II' },
  { key: 'tierAthlete',  min: 0.75, max: 1.0,  hex: '#34D399', glow: 'rgba(52,211,153,0.32)',  sym: 'III' },
  { key: 'tierAdvanced', min: 1.0,  max: 1.25, hex: '#D6FF3D', glow: 'rgba(214,255,61,0.40)',  sym: 'IV' },
  { key: 'tierElite',    min: 1.25, max: 1.5,  hex: '#FBBF24', glow: 'rgba(251,191,36,0.40)',  sym: 'V' },
  { key: 'tierBeast',    min: 1.5,  max: 1.75, hex: '#FB923C', glow: 'rgba(251,146,60,0.40)',  sym: 'VI' },
  { key: 'tierTitan',    min: 1.75, max: 2.0,  hex: '#F43F5E', glow: 'rgba(244,63,94,0.42)',   sym: 'VII' },
  { key: 'tierGod',      min: 2.0,  max: 999,  hex: '#A78BFA', glow: 'rgba(167,139,250,0.50)', sym: 'VIII' },
]

export function tierForRatio(r: number): Tier {
  if (!isFinite(r) || r <= 0) return TIERS[0]
  for (const t of TIERS) if (r >= t.min && r < t.max) return t
  return TIERS[TIERS.length - 1]
}

export function calcBMR(p: Pick<Profile, 'sex' | 'weight' | 'height' | 'age'>): number {
  const base = 10 * p.weight + 6.25 * p.height - 5 * p.age
  return Math.round(base + (p.sex === 'female' ? -161 : 5))
}

export const ACTIVITY_MULT: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  heavy: 1.55,
  athlete: 1.725,
}

export function calcTDEE(p: Profile): number {
  return Math.round(calcBMR(p) * (ACTIVITY_MULT[p.activity] ?? 1.2))
}

export function paceWarning(deltaKg: number, days: number, type: 'lose' | 'gain'): number | null {
  const perWeek = Math.abs(deltaKg) / (days / 7)
  const limit = type === 'lose' ? 1.0 : 0.5
  return perWeek > limit ? perWeek : null
}

export function dailyKcalDelta(deltaKg: number, days: number, type: 'lose' | 'gain'): number {
  const totalKcal = Math.abs(deltaKg) * (type === 'lose' ? 7700 : 5500)
  return Math.round(totalKcal / days) * (type === 'lose' ? -1 : 1)
}

export function fmtNum(n: number | null | undefined, dec = 0): string {
  if (n == null || !isFinite(n)) return '—'
  return Number(n).toLocaleString(undefined, {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  })
}

export function fmtRatio(r: number): string { return r > 0 ? r.toFixed(2) + '×' : '—' }

export function timeAgo(ts: number, t: TFunction): string {
  const diff = (Date.now() - ts) / 1000
  if (diff < 60) return t('justNow')
  if (diff < 3600) return Math.floor(diff / 60) + ' ' + t('minAgo')
  if (diff < 86400) return Math.floor(diff / 3600) + ' ' + t('hoursAgo')
  return Math.floor(diff / 86400) + ' ' + t('daysAgo')
}
