import type { Theme, TFunction, Workout } from '../types'
import { Button, Eyebrow, Field, RoundButton, Icon } from '../components/ui'

const QUICK_PICKS = [
  'Bench Press', 'Squat', 'Deadlift', 'Overhead Press',
  'Barbell Row', 'Pull-up', 'Dip', 'Romanian Deadlift',
]

interface SetDraft {
  weight: string
  reps: string
}

interface LogScreenProps {
  theme: Theme
  t: TFunction
  onCancel: () => void
  onSave: (w: Workout) => void
}

export function LogScreen({ theme: th, t, onCancel, onSave }: LogScreenProps) {
  const [exercise, setExercise] = React.useState('')
  const [sets, setSets] = React.useState<SetDraft[]>([{ weight: '', reps: '' }])
  const [savedFlash, setSavedFlash] = React.useState(false)
  const sp = th.density.screenPad

  const setField = (i: number, k: keyof SetDraft, v: string) => {
    setSets(s => s.map((x, j) => j === i ? { ...x, [k]: v } : x))
  }
  const addSet = () => setSets(s => {
    const last = s[s.length - 1]
    return [...s, { weight: last?.weight || '', reps: last?.reps || '' }]
  })
  const removeSet = (i: number) => setSets(s => s.length > 1 ? s.filter((_, j) => j !== i) : s)

  const valid = exercise.trim().length > 0 && sets.every(x => x.weight && x.reps)

  const save = () => {
    if (!valid) return
    setSavedFlash(true)
    setTimeout(() => {
      onSave({
        exercise: exercise.trim(),
        sets: sets.map(s => ({ weight: Number(s.weight), reps: Number(s.reps) })),
        timestamp: Date.now(),
      })
    }, 350)
  }

  return (
    <div style={{ height: '100%', background: th.bg, color: th.fg,
                  fontFamily: th.font.body, display: 'flex', flexDirection: 'column' }}>
      <div style={{ paddingTop: 'max(20px, env(safe-area-inset-top))',
                    padding: `max(20px, env(safe-area-inset-top)) ${sp}px 0`,
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <RoundButton icon="x" onClick={onCancel} theme={th} />
        <Eyebrow theme={th}>{t('logWorkout')}</Eyebrow>
        <div style={{ width: 36 }} />
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: `24px ${sp}px 24px` }}>
        <Field label={t('exercise')} value={exercise} placeholder={t('exercisePlaceholder')}
          theme={th} onChange={setExercise} autoFocus />

        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: th.fgMuted, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
            {t('quickPick')}
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {QUICK_PICKS.map(q => (
              <button key={q} onClick={() => setExercise(q)} style={{
                padding: '6px 12px', borderRadius: 999,
                background: exercise === q ? th.fg : (th.dark ? 'rgba(255,255,255,0.06)' : 'rgba(10,10,10,0.04)'),
                color: exercise === q ? th.bg : th.fg,
                border: 'none', fontFamily: th.font.body, fontSize: 12, fontWeight: 600, cursor: 'pointer',
              }}>{q}</button>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <Eyebrow theme={th}>{t('sets')}</Eyebrow>
            <span style={{ fontSize: 11, color: th.fgSubtle, fontFamily: th.font.mono, fontVariantNumeric: 'tabular-nums' }}>{sets.length}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {sets.map((s, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '10px 10px', borderRadius: 14,
                background: th.bgElev, border: `0.5px solid ${th.border}`, minWidth: 0,
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 8,
                  background: th.dark ? 'rgba(255,255,255,0.08)' : 'rgba(10,10,10,0.05)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: th.font.mono, fontSize: 12, fontWeight: 700,
                }}>{i + 1}</div>
                <SetInput value={s.weight} suffix="kg" theme={th}
                  onChange={v => setField(i, 'weight', v)} />
                <span style={{ color: th.fgSubtle }}>×</span>
                <SetInput value={s.reps} suffix={t('reps')} theme={th}
                  onChange={v => setField(i, 'reps', v)} />
                {sets.length > 1 && (
                  <button onClick={() => removeSet(i)} style={{
                    width: 28, height: 28, borderRadius: 8, border: 'none',
                    background: 'transparent', color: th.fgSubtle, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}><Icon name="x" size={14} /></button>
                )}
              </div>
            ))}
          </div>
          <button onClick={addSet} style={{
            marginTop: 8, width: '100%', height: 44, borderRadius: 14,
            border: `1px dashed ${th.borderStrong}`,
            background: 'transparent', color: th.fg,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            fontFamily: th.font.body, fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>
            <Icon name="plus" size={14} />{t('addSet')}
          </button>
        </div>
      </div>

      <div style={{ padding: `8px ${sp}px 36px` }}>
        <Button kind="primary" size="lg" theme={th} fullWidth onClick={save} disabled={!valid}
          leadingIcon={savedFlash ? 'check' : undefined}>
          {savedFlash ? t('saved') : t('save')}
        </Button>
      </div>
    </div>
  )
}

function SetInput({ value, suffix, onChange, theme }: { value: string; suffix: string; onChange: (v: string) => void; theme: Theme }) {
  const t = theme
  return (
    <div style={{
      flex: 1, minWidth: 0, display: 'flex', alignItems: 'center',
      padding: '0 8px', height: 40, borderRadius: 10,
      background: t.dark ? 'rgba(255,255,255,0.04)' : 'rgba(10,10,10,0.03)',
    }}>
      <input value={value} placeholder="0" inputMode="decimal"
        onChange={e => onChange(e.target.value.replace(/[^0-9.]/g, ''))} style={{
          flex: 1, minWidth: 0, width: '100%', border: 'none', background: 'transparent', outline: 'none',
          fontFamily: t.font.mono, fontSize: 16, fontWeight: 600,
          color: t.fg, fontVariantNumeric: 'tabular-nums',
        }} />
      <span style={{ fontSize: 11, color: t.fgMuted, fontWeight: 500 }}>{suffix}</span>
    </div>
  )
}

import React from 'react'
