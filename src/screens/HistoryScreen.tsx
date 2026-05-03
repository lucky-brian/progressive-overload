import React from 'react'
import type { Theme, TFunction, Workout } from '../types'
import { Eyebrow, Card, Icon, TopBar } from '../components/ui'
import { fmtNum } from '../lib/tokens'

interface HistoryScreenProps {
  theme: Theme
  t: TFunction
  workouts: Workout[]
}

interface Groups {
  today: Workout[]
  yesterday: Workout[]
  thisWeek: Workout[]
  earlier: Workout[]
}

export function HistoryScreen({ theme: th, t, workouts }: HistoryScreenProps) {
  const sp = th.density.screenPad

  const groups = React.useMemo<Groups>(() => {
    const now = new Date()
    const startOfDay = (d: number) => {
      const x = new Date(d); x.setHours(0, 0, 0, 0); return x.getTime()
    }
    const today = startOfDay(now.getTime())
    const yest = today - 86400000
    const weekStart = today - 7 * 86400000
    const buckets: Groups = { today: [], yesterday: [], thisWeek: [], earlier: [] }
    ;[...workouts].sort((a, b) => b.timestamp - a.timestamp).forEach(w => {
      const d = startOfDay(w.timestamp)
      if (d === today) buckets.today.push(w)
      else if (d === yest) buckets.yesterday.push(w)
      else if (d >= weekStart) buckets.thisWeek.push(w)
      else buckets.earlier.push(w)
    })
    return buckets
  }, [workouts])

  const totalVolume = workouts.reduce((sum, w) =>
    sum + w.sets.reduce((s, x) => s + (Number(x.weight) || 0) * (Number(x.reps) || 0), 0), 0)

  const renderGroup = (key: keyof Groups, label: string) => {
    const items = groups[key]
    if (!items.length) return null
    return (
      <div key={key} style={{ marginTop: 22 }}>
        <Eyebrow theme={th} style={{ marginBottom: 8 }}>{label}</Eyebrow>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {items.map(w => <WorkoutRow key={w.timestamp} w={w} t={t} theme={th} />)}
        </div>
      </div>
    )
  }

  return (
    <div style={{ height: '100%', overflowY: 'auto', background: th.bg, color: th.fg,
                  fontFamily: th.font.body, paddingBottom: 110 }}>
      <TopBar theme={th} large title={t('historyTitle')}
              eyebrow={`${workouts.length} ${t('workouts').toUpperCase()}`} />

      <div style={{ padding: `0 ${sp}px` }}>
        <Card theme={th} padding={18}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div>
              <Eyebrow theme={th}>{t('totalVolume')}</Eyebrow>
              <div style={{
                fontFamily: th.font.display, fontWeight: th.font.displayWeight,
                fontSize: 30, marginTop: 6, letterSpacing: th.font.displayLetter,
                fontVariantNumeric: 'tabular-nums',
              }}>{fmtNum(totalVolume)}<span style={{ fontSize: 14, color: th.fgMuted, marginLeft: 5, fontFamily: th.font.body, fontWeight: 500 }}>kg</span></div>
            </div>
            <Icon name="trend" size={28} color={th.accent} />
          </div>
        </Card>

        {renderGroup('today', t('today'))}
        {renderGroup('yesterday', t('yesterday'))}
        {renderGroup('thisWeek', t('thisWeek'))}
        {renderGroup('earlier', t('earlier'))}

        {!workouts.length && (
          <div style={{ marginTop: 60, textAlign: 'center', color: th.fgMuted }}>
            <Icon name="dumbbell" size={36} color={th.fgSubtle} />
            <div style={{ fontSize: 14, marginTop: 12 }}>{t('noWorkoutsYet')}</div>
          </div>
        )}
      </div>
    </div>
  )
}

function WorkoutRow({ w, t, theme: th }: { w: Workout; t: TFunction; theme: Theme }) {
  const heaviest = Math.max(...w.sets.map(s => Number(s.weight) || 0))
  const totalReps = w.sets.reduce((a, s) => a + Number(s.reps || 0), 0)
  const time = new Date(w.timestamp)
  const hh = String(time.getHours()).padStart(2, '0')
  const mm = String(time.getMinutes()).padStart(2, '0')
  return (
    <div style={{
      padding: '14px 16px', borderRadius: 16,
      background: th.bgElev, border: `0.5px solid ${th.border}`,
      display: 'flex', alignItems: 'center', gap: 14,
    }}>
      <div style={{ width: 4, alignSelf: 'stretch', borderRadius: 2, background: th.accent }} />
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: th.font.display, fontWeight: th.font.displayWeight,
          fontSize: 17, letterSpacing: th.font.displayLetter,
        }}>{w.exercise}</div>
        <div style={{
          marginTop: 4, fontFamily: th.font.mono, fontSize: 12,
          color: th.fgMuted, fontVariantNumeric: 'tabular-nums',
        }}>
          {heaviest} kg · {w.sets.length} {t('sets')} · {totalReps} {t('reps')}
        </div>
      </div>
      <span style={{ fontFamily: th.font.mono, fontSize: 12, color: th.fgSubtle }}>{hh}:{mm}</span>
    </div>
  )
}
