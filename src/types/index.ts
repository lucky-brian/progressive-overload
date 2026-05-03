export interface Palette {
  bg: string
  bgElev: string
  bgSunken: string
  fg: string
  fgMuted: string
  fgSubtle: string
  border: string
  borderStrong: string
  overlay: string
}

export interface Accent {
  name: string
  hex: string
  on: string
}

export interface TypeStack {
  name: string
  body: string
  display: string
  displayWeight: number
  displayLetter: string
  mono: string
}

export interface Density {
  pad: number
  gap: number
  cardPad: number
  screenPad: number
  rowH: number
}

export interface Theme extends Palette {
  accent: string
  accentOn: string
  accentName: string
  font: TypeStack
  density: Density
  dark: boolean
}

export type AccentKey = 'electric' | 'flame' | 'cobalt' | 'magenta' | 'ember'
export type TypeKey = 'sans' | 'display' | 'serif'
export type DensityKey = 'compact' | 'regular' | 'spacious'
export type DashStyle = 'a' | 'b' | 'c'
export type RankStyle = 'game' | 'editorial' | 'data'
export type Lang = 'en' | 'th'
export type RouteKey = 'onboarding' | 'dashboard' | 'history' | 'rank' | 'settings'
export type ModalKey = 'goal' | 'log' | null

export interface Tweaks {
  dark: boolean
  accent: AccentKey
  type: TypeKey
  density: DensityKey
  rankStyle: RankStyle
  dashStyle: DashStyle
  lang: Lang
  skipOnboarding: boolean
}

export interface Tier {
  key: string
  min: number
  max: number
  hex: string
  glow: string
  sym: string
}

export type Sex = 'male' | 'female'
export type ActivityLevel = 'sedentary' | 'light' | 'heavy' | 'athlete'

export interface Profile {
  sex: Sex
  age: number
  weight: number
  height: number
  activity: ActivityLevel
}

export interface WorkoutSet {
  weight: number
  reps: number
}

export interface Workout {
  exercise: string
  timestamp: number
  sets: WorkoutSet[]
}

export interface Goal {
  type: 'lose' | 'gain'
  targetWeight: number
  startWeight: number
  days: number
  daysLeft: number
  progress: number
  bmr: number
  tdee: number
  kcalTarget: number
  startedAt: number
}

export interface LiftRatios {
  bench: number
  squat: number
  deadlift: number
}

export interface Ranking {
  bench: number
  squat: number
  deadlift: number
  ratios: LiftRatios
  overallRatio: number
  updatedAt: number
}

export type TFunction = (key: string) => string

export type IconName =
  | 'home' | 'plus' | 'history' | 'trophy' | 'settings'
  | 'chevronRight' | 'chevronLeft' | 'chevronDown'
  | 'target' | 'flame' | 'dumbbell' | 'trend' | 'check' | 'x'
  | 'arrowUp' | 'arrowDown' | 'user' | 'globe' | 'moon' | 'sun'
  | 'bolt' | 'edit' | 'bench' | 'squat' | 'deadlift' | 'medal'
