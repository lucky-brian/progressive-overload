import React from 'react'
import type { Profile, Goal, Workout, Ranking, RouteKey, ModalKey, AccentKey, Lang, DashStyle, RankStyle } from './types'
import { buildTheme, calcBMR, calcTDEE, ACCENTS } from './lib/tokens'
import { useT } from './lib/i18n'
import { useTweaks } from './hooks/useTweaks'
import { TabBar } from './components/ui'
import { TweaksPanel, TweakSection, TweakToggle, TweakSelect, TweakRadio } from './components/tweaks/TweaksPanel'
import { Onboarding } from './screens/OnboardingScreen'
import { Dashboard } from './screens/DashboardScreen'
import { GoalFlow } from './screens/GoalFlowScreen'
import { LogScreen } from './screens/LogScreen'
import { HistoryScreen } from './screens/HistoryScreen'
import { RankScreen } from './screens/RankScreen'
import { SettingsScreen } from './screens/SettingsScreen'

const TWEAK_DEFAULTS = {
  dark: false,
  accent: 'electric' as AccentKey,
  type: 'sans' as const,
  density: 'regular' as const,
  rankStyle: 'game' as RankStyle,
  dashStyle: 'a' as DashStyle,
  lang: 'en' as Lang,
  skipOnboarding: true,
}

const SAMPLE_PROFILE: Profile = {
  sex: 'male', age: 28, weight: 78, height: 178, activity: 'light',
}

const SAMPLE_WORKOUTS: Workout[] = [
  { exercise: 'Bench Press', timestamp: Date.now() - 3 * 3600 * 1000,
    sets: [{ weight: 80, reps: 8 }, { weight: 85, reps: 6 }, { weight: 85, reps: 6 }, { weight: 80, reps: 8 }] },
  { exercise: 'Incline Dumbbell Press', timestamp: Date.now() - 4 * 3600 * 1000,
    sets: [{ weight: 30, reps: 10 }, { weight: 32, reps: 8 }, { weight: 32, reps: 8 }] },
  { exercise: 'Squat', timestamp: Date.now() - 26 * 3600 * 1000,
    sets: [{ weight: 100, reps: 5 }, { weight: 110, reps: 5 }, { weight: 115, reps: 4 }, { weight: 110, reps: 5 }] },
  { exercise: 'Romanian Deadlift', timestamp: Date.now() - 27 * 3600 * 1000,
    sets: [{ weight: 90, reps: 8 }, { weight: 95, reps: 8 }, { weight: 95, reps: 6 }] },
  { exercise: 'Deadlift', timestamp: Date.now() - 3 * 86400 * 1000,
    sets: [{ weight: 130, reps: 5 }, { weight: 140, reps: 3 }, { weight: 145, reps: 1 }] },
  { exercise: 'Pull-up', timestamp: Date.now() - 4 * 86400 * 1000,
    sets: [{ weight: 0, reps: 10 }, { weight: 0, reps: 8 }, { weight: 5, reps: 6 }] },
  { exercise: 'Overhead Press', timestamp: Date.now() - 8 * 86400 * 1000,
    sets: [{ weight: 50, reps: 6 }, { weight: 55, reps: 5 }, { weight: 55, reps: 4 }] },
]

const SAMPLE_GOAL: Goal = {
  type: 'lose',
  targetWeight: 73,
  startWeight: 78,
  days: 60,
  daysLeft: 28,
  progress: 0.42,
  bmr: calcBMR(SAMPLE_PROFILE),
  tdee: calcTDEE(SAMPLE_PROFILE),
  kcalTarget: calcTDEE(SAMPLE_PROFILE) - 642,
  startedAt: Date.now() - 32 * 86400 * 1000,
}

const SAMPLE_RANKING: Ranking = {
  bench: 95, squat: 130, deadlift: 160,
  ratios: { bench: 95 / 78, squat: 130 / 78, deadlift: 160 / 78 },
  overallRatio: (95 + 130 + 160) / 3 / 78,
  updatedAt: Date.now(),
}

export default function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS)
  const theme = React.useMemo(() => buildTheme(tweaks), [tweaks])
  const t = useT(tweaks.lang)

  const [route, setRoute] = React.useState<RouteKey>(tweaks.skipOnboarding ? 'dashboard' : 'onboarding')
  const [modal, setModal] = React.useState<ModalKey>(null)

  const [profile, setProfile] = React.useState<Profile>(SAMPLE_PROFILE)
  const [workouts, setWorkouts] = React.useState<Workout[]>(SAMPLE_WORKOUTS)
  const [goal, setGoalState] = React.useState<Goal | null>(SAMPLE_GOAL)
  const [ranking, setRanking] = React.useState<Ranking>(SAMPLE_RANKING)

  const handleOnboardingComplete = (p: Profile) => {
    setProfile(p)
    setRoute('dashboard')
  }

  const handleSetGoal = (g: Goal) => {
    setGoalState(g)
    setModal(null)
  }

  const handleLogWorkout = (w: Workout) => {
    setWorkouts(ws => [w, ...ws])
    setModal(null)
    setRoute('dashboard')
  }

  const handleResetData = () => {
    setWorkouts([])
    setGoalState(null)
    setRoute('onboarding')
  }

  const renderRoute = () => {
    if (route === 'onboarding') {
      return <Onboarding theme={theme} t={t} lang={tweaks.lang}
                onLangChange={v => setTweak('lang', v)}
                onComplete={handleOnboardingComplete} />
    }
    if (route === 'dashboard') {
      return <Dashboard theme={theme} t={t} lang={tweaks.lang}
                profile={profile} goal={goal} workouts={workouts} ranking={ranking}
                dashStyle={tweaks.dashStyle} rankStyle={tweaks.rankStyle}
                onSetGoal={() => setModal('goal')}
                onLogWorkout={() => setModal('log')}
                onOpenRank={() => setRoute('rank')} />
    }
    if (route === 'history') {
      return <HistoryScreen theme={theme} t={t} workouts={workouts} />
    }
    if (route === 'rank') {
      return <RankScreen theme={theme} t={t} profile={profile} ranking={ranking}
                rankStyle={tweaks.rankStyle}
                onUpdateRanking={r => setRanking(r)} />
    }
    if (route === 'settings') {
      return <SettingsScreen theme={theme} t={t}
                lang={tweaks.lang} onLang={v => setTweak('lang', v)}
                dark={tweaks.dark} onDark={v => setTweak('dark', v)}
                accent={tweaks.accent} onAccent={v => setTweak('accent', v)}
                dashStyle={tweaks.dashStyle} onDashStyle={v => setTweak('dashStyle', v)}
                rankStyle={tweaks.rankStyle} onRankStyle={v => setTweak('rankStyle', v)}
                onResetData={handleResetData} />
    }
    return null
  }

  const showTabBar = route !== 'onboarding' && !modal

  return (
    <div style={{ width: '100vw', minHeight: '100vh', background: theme.bg, color: theme.fg,
                  fontFamily: theme.font.body, overflowX: 'hidden' }}>
      <div style={{ maxWidth: 600, margin: '0 auto', position: 'relative', minHeight: '100vh' }}>
        {renderRoute()}

        {modal === 'goal' && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 40, background: theme.bg, overflowY: 'auto' }}>
            <GoalFlow theme={theme} t={t} profile={profile}
              onCancel={() => setModal(null)}
              onComplete={handleSetGoal} />
          </div>
        )}
        {modal === 'log' && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 40, background: theme.bg, overflowY: 'auto' }}>
            <LogScreen theme={theme} t={t}
              onCancel={() => setModal(null)}
              onSave={handleLogWorkout} />
          </div>
        )}

        {showTabBar && (
          <TabBar theme={theme} t={t}
            active={route}
            onChange={r => {
              if (r === 'log') setModal('log')
              else setRoute(r as RouteKey)
            }} />
        )}
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme" />
        <TweakToggle label="Dark mode" value={tweaks.dark}
                     onChange={v => setTweak('dark', v)} />
        <TweakSelect label="Accent" value={tweaks.accent}
                     options={Object.entries(ACCENTS).map(([v, a]) => ({ value: v, label: (a as { name: string }).name }))}
                     onChange={v => setTweak('accent', v as AccentKey)} />
        <TweakSection label="Type" />
        <TweakRadio label="Family" value={tweaks.type}
                    options={[{ value: 'sans', label: 'Sans' }, { value: 'display', label: 'Display' }, { value: 'serif', label: 'Serif' }]}
                    onChange={v => setTweak('type', v as 'sans' | 'display' | 'serif')} />
        <TweakSection label="Layout" />
        <TweakRadio label="Density" value={tweaks.density}
                    options={[{ value: 'compact', label: 'Compact' }, { value: 'regular', label: 'Regular' }, { value: 'spacious', label: 'Spacious' }]}
                    onChange={v => setTweak('density', v as 'compact' | 'regular' | 'spacious')} />
        <TweakRadio label="Dashboard" value={tweaks.dashStyle}
                    options={[{ value: 'a', label: 'A · Hero' }, { value: 'b', label: 'B · Editorial' }, { value: 'c', label: 'C · Bold' }]}
                    onChange={v => setTweak('dashStyle', v as DashStyle)} />
        <TweakRadio label="Rank style" value={tweaks.rankStyle}
                    options={[{ value: 'game', label: 'Badge' }, { value: 'editorial', label: 'Type' }, { value: 'data', label: 'Data' }]}
                    onChange={v => setTweak('rankStyle', v as RankStyle)} />
        <TweakSection label="Locale" />
        <TweakRadio label="Language" value={tweaks.lang}
                    options={[{ value: 'en', label: 'English' }, { value: 'th', label: 'ไทย' }]}
                    onChange={v => setTweak('lang', v as Lang)} />
        <TweakSection label="Flow" />
        <TweakSelect label="Jump to" value={route}
                     options={[
                       { value: 'onboarding', label: 'Onboarding' },
                       { value: 'dashboard', label: 'Dashboard' },
                       { value: 'history', label: 'History' },
                       { value: 'rank', label: 'Rank' },
                       { value: 'settings', label: 'Settings' },
                     ]}
                     onChange={v => { setRoute(v as RouteKey); setModal(null) }} />
      </TweaksPanel>
    </div>
  )
}
