import type { Theme, TFunction, Profile, Goal } from '../types'
import { Button, Eyebrow, Field, RoundButton, Card, BigNumber, StatRow, Icon } from '../components/ui'
import { calcBMR, calcTDEE, dailyKcalDelta, paceWarning, ACTIVITY_MULT, fmtNum } from '../lib/tokens'

interface GoalFlowProps {
  theme: Theme
  t: TFunction
  profile: Profile
  onCancel: () => void
  onComplete: (g: Goal) => void
}

export function GoalFlow({ theme: th, t, profile, onCancel, onComplete }: GoalFlowProps) {
  const [step, setStep] = React.useState(0)
  const [goalType, setGoalType] = React.useState<'lose' | 'gain'>('lose')
  const [targetWeight, setTargetWeight] = React.useState(String(profile.weight - 5))
  const [duration, setDuration] = React.useState<number | 'custom'>(60)
  const [customDuration, setCustomDuration] = React.useState('60')

  const sp = th.density.screenPad
  const totalSteps = 5

  const tw = Number(targetWeight) || profile.weight
  const dur = duration === 'custom' ? Number(customDuration) || 30 : duration
  const deltaKg = tw - profile.weight
  const computedType: 'lose' | 'gain' = deltaKg < 0 ? 'lose' : 'gain'
  const bmr = calcBMR(profile)
  const tdee = calcTDEE(profile)
  const dailyDelta = dailyKcalDelta(deltaKg, dur, computedType)
  const kcalTarget = tdee + dailyDelta
  const warning = paceWarning(deltaKg, dur, computedType)

  const next = () => {
    if (step === totalSteps - 1) {
      onComplete({
        type: computedType,
        targetWeight: tw,
        startWeight: profile.weight,
        days: dur,
        startedAt: Date.now(),
        bmr, tdee, kcalTarget,
        progress: 0,
        daysLeft: dur,
      })
    } else {
      setStep(step + 1)
    }
  }

  return (
    <div style={{ height: '100%', background: th.bg, color: th.fg,
                  fontFamily: th.font.body, display: 'flex', flexDirection: 'column' }}>
      <div style={{ paddingTop: 'max(20px, env(safe-area-inset-top))', padding: `max(20px, env(safe-area-inset-top)) ${sp}px 0`,
                    display: 'flex', alignItems: 'center', gap: 12 }}>
        {step === 0 ? (
          <RoundButton icon="x" onClick={onCancel} theme={th} />
        ) : (
          <RoundButton icon="chevronLeft" onClick={() => setStep(step - 1)} theme={th} />
        )}
        <div style={{ flex: 1, display: 'flex', gap: 4 }}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 3, borderRadius: 2,
              background: i <= step ? th.fg : (th.dark ? 'rgba(255,255,255,0.12)' : 'rgba(10,10,10,0.08)'),
              transition: 'background 0.3s',
            }} />
          ))}
        </div>
        <div style={{ width: 36 }} />
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: `28px ${sp}px 24px` }}>
        {step === 0 && <GStepType th={th} t={t} type={goalType} setType={setGoalType} />}
        {step === 1 && <GStepTarget th={th} t={t} profile={profile}
          targetWeight={targetWeight} setTargetWeight={setTargetWeight}
          duration={duration} setDuration={setDuration}
          customDuration={customDuration} setCustomDuration={setCustomDuration}
          warning={warning} />}
        {step === 2 && <GStepBMR th={th} t={t} profile={profile} bmr={bmr} />}
        {step === 3 && <GStepTDEE th={th} t={t} profile={profile} bmr={bmr} tdee={tdee} />}
        {step === 4 && <GStepSummary th={th} t={t} profile={profile}
          targetWeight={tw} dur={dur} dailyDelta={dailyDelta}
          kcalTarget={kcalTarget} computedType={computedType} />}
      </div>

      <div style={{ padding: `8px ${sp}px 36px`, display: 'flex', gap: 10 }}>
        <Button kind="primary" size="lg" theme={th} fullWidth onClick={next}>
          {step === totalSteps - 1 ? t('activateGoal') : t('continue')}
        </Button>
      </div>
    </div>
  )
}

function GStepType({ th, t, type, setType }: { th: Theme; t: TFunction; type: 'lose' | 'gain'; setType: (v: 'lose' | 'gain') => void }) {
  return (
    <div>
      <Eyebrow theme={th}>{t('step')} 1 {t('of')} 5</Eyebrow>
      <div style={{ fontFamily: th.font.display, fontWeight: th.font.displayWeight, fontSize: 32, lineHeight: 1.05, letterSpacing: th.font.displayLetter, marginTop: 6, marginBottom: 22 }}>{t('goalType')}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {([
          { v: 'lose' as const, label: t('loseWeight'), desc: t('loseDesc'), icon: 'arrowDown' as const },
          { v: 'gain' as const, label: t('gainWeight'), desc: t('gainDesc'), icon: 'arrowUp' as const },
        ]).map(o => {
          const active = type === o.v
          return (
            <button key={o.v} onClick={() => setType(o.v)} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '18px 16px',
              border: `1px solid ${active ? th.fg : th.border}`,
              background: active ? (th.dark ? 'rgba(255,255,255,0.04)' : 'rgba(10,10,10,0.03)') : th.bgElev,
              borderRadius: 16, cursor: 'pointer', textAlign: 'left',
              fontFamily: th.font.body, color: th.fg,
            }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: active ? th.accent : (th.dark ? 'rgba(255,255,255,0.06)' : 'rgba(10,10,10,0.04)'), color: active ? th.accentOn : th.fg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={o.icon} size={22} strokeWidth={2.2} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 17, fontWeight: 700, fontFamily: th.font.display, letterSpacing: th.font.displayLetter }}>{o.label}</div>
                <div style={{ fontSize: 12, color: th.fgMuted, marginTop: 3 }}>{o.desc}</div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function GStepTarget({ th, t, targetWeight, setTargetWeight, duration, setDuration, customDuration, setCustomDuration, warning }: {
  th: Theme; t: TFunction; profile: Profile
  targetWeight: string; setTargetWeight: (v: string) => void
  duration: number | 'custom'; setDuration: (v: number | 'custom') => void
  customDuration: string; setCustomDuration: (v: string) => void
  warning: number | null
}) {
  return (
    <div>
      <Eyebrow theme={th}>{t('step')} 2 {t('of')} 5</Eyebrow>
      <div style={{ fontFamily: th.font.display, fontWeight: th.font.displayWeight, fontSize: 32, lineHeight: 1.05, letterSpacing: th.font.displayLetter, marginTop: 6, marginBottom: 6 }}>{t('targetTitle')}</div>
      <p style={{ color: th.fgMuted, fontSize: 13, marginBottom: 22 }}>{t('targetSub')}</p>
      <Field label={t('targetWeight')} value={targetWeight} suffix="kg" theme={th}
        onChange={v => setTargetWeight(v.replace(/[^0-9.]/g, ''))} />
      <div style={{ marginTop: 22 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: th.fgMuted, marginBottom: 8 }}>{t('duration')}</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
          {([30, 60, 90, 'custom'] as (number | 'custom')[]).map(d => {
            const active = duration === d
            return (
              <button key={String(d)} onClick={() => setDuration(d)} style={{
                height: 44, borderRadius: 12,
                border: `1px solid ${active ? th.fg : th.border}`,
                background: active ? th.fg : th.bgElev,
                color: active ? th.bg : th.fg,
                fontFamily: th.font.body, fontSize: 13, fontWeight: 600, cursor: 'pointer',
              }}>{d === 'custom' ? t('custom') : `${d}d`}</button>
            )
          })}
        </div>
        {duration === 'custom' && (
          <div style={{ marginTop: 10 }}>
            <Field value={customDuration} suffix={t('days')} theme={th}
              onChange={v => setCustomDuration(v.replace(/[^0-9]/g, ''))} />
          </div>
        )}
      </div>
      {warning && (
        <div style={{ marginTop: 18, padding: 14, borderRadius: 14, background: 'rgba(255,107,53,0.10)', border: '1px solid rgba(255,107,53,0.25)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <Icon name="flame" size={18} color="#FF6B35"/>
          <div style={{ fontSize: 12, color: th.fg, lineHeight: 1.5 }}>
            <b style={{ color: '#FF6B35' }}>{warning.toFixed(1)} kg / {t('week')}.</b> {t('unrealistic')}
          </div>
        </div>
      )}
    </div>
  )
}

function GStepBMR({ th, t, profile, bmr }: { th: Theme; t: TFunction; profile: Profile; bmr: number }) {
  const formula = profile.sex === 'male'
    ? `(10 × ${profile.weight}) + (6.25 × ${profile.height}) − (5 × ${profile.age}) + 5`
    : `(10 × ${profile.weight}) + (6.25 × ${profile.height}) − (5 × ${profile.age}) − 161`
  return (
    <div>
      <Eyebrow theme={th}>{t('step')} 3 {t('of')} 5</Eyebrow>
      <div style={{ fontFamily: th.font.display, fontWeight: th.font.displayWeight, fontSize: 32, lineHeight: 1.05, letterSpacing: th.font.displayLetter, marginTop: 6, marginBottom: 6 }}>{t('bmrTitle')}</div>
      <p style={{ color: th.fgMuted, fontSize: 13, marginBottom: 22 }}>{t('bmrSub')}</p>
      <Card theme={th} padding={24} style={{ background: th.dark ? '#0E0E10' : '#0A0A0A', color: '#FAFAF7', border: 'none' }}>
        <Eyebrow theme={th} color="rgba(255,255,255,0.55)">BMR · Mifflin-St Jeor</Eyebrow>
        <BigNumber value={fmtNum(bmr)} unit="kcal/day" size={64} theme={th} color="#FAFAF7" style={{ marginTop: 12 }} />
        <div style={{ marginTop: 18, fontFamily: th.font.mono, fontSize: 11, color: 'rgba(255,255,255,0.55)', lineHeight: 1.5, padding: 12, borderRadius: 10, background: 'rgba(255,255,255,0.05)' }}>
          {formula}<br/>= <span style={{ color: th.accent, fontWeight: 700 }}>{bmr}</span> kcal
        </div>
      </Card>
    </div>
  )
}

function GStepTDEE({ th, t, profile, bmr, tdee }: { th: Theme; t: TFunction; profile: Profile; bmr: number; tdee: number }) {
  const m = ACTIVITY_MULT[profile.activity]
  return (
    <div>
      <Eyebrow theme={th}>{t('step')} 4 {t('of')} 5</Eyebrow>
      <div style={{ fontFamily: th.font.display, fontWeight: th.font.displayWeight, fontSize: 32, lineHeight: 1.05, letterSpacing: th.font.displayLetter, marginTop: 6, marginBottom: 6 }}>{t('tdeeTitle')}</div>
      <p style={{ color: th.fgMuted, fontSize: 13, marginBottom: 22 }}>{t('tdeeSub')}</p>
      <Card theme={th} padding={24} style={{ background: th.dark ? '#0E0E10' : '#0A0A0A', color: '#FAFAF7', border: 'none' }}>
        <Eyebrow theme={th} color="rgba(255,255,255,0.55)">TDEE</Eyebrow>
        <BigNumber value={fmtNum(tdee)} unit="kcal/day" size={64} theme={th} color="#FAFAF7" style={{ marginTop: 12 }} />
        <div style={{ marginTop: 18, paddingTop: 14, borderTop: '0.5px solid rgba(255,255,255,0.12)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>BMR</span>
            <span style={{ fontFamily: th.font.mono, fontSize: 14, fontWeight: 600, color: '#FAFAF7' }}>{fmtNum(bmr)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6 }}>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>{t('multiplier')} · {t(profile.activity)}</span>
            <span style={{ fontFamily: th.font.mono, fontSize: 14, fontWeight: 600, color: th.accent }}>×{m}</span>
          </div>
        </div>
      </Card>
    </div>
  )
}

function GStepSummary({ th, t, profile, targetWeight, dur, dailyDelta, kcalTarget, computedType }: {
  th: Theme; t: TFunction; profile: Profile; targetWeight: number; dur: number
  dailyDelta: number; kcalTarget: number; computedType: 'lose' | 'gain'
}) {
  const isLose = computedType === 'lose'
  const deltaKg = Math.abs(targetWeight - profile.weight)
  const perWeek = deltaKg / (dur / 7)
  return (
    <div>
      <Eyebrow theme={th}>{t('step')} 5 {t('of')} 5</Eyebrow>
      <div style={{ fontFamily: th.font.display, fontWeight: th.font.displayWeight, fontSize: 32, lineHeight: 1.05, letterSpacing: th.font.displayLetter, marginTop: 6, marginBottom: 6 }}>{t('summaryTitle')}</div>
      <p style={{ color: th.fgMuted, fontSize: 13, marginBottom: 22 }}>{t('summarySub')}</p>
      <Card theme={th} padding={24} style={{ background: th.accent, color: th.accentOn, border: 'none' }}>
        <Eyebrow theme={th} color="rgba(10,10,10,0.65)">{t('kcalDay')}</Eyebrow>
        <BigNumber value={fmtNum(kcalTarget)} size={66} theme={th} color={th.accentOn} style={{ marginTop: 8 }} />
        <div style={{ marginTop: 12, fontFamily: th.font.mono, fontSize: 13, fontWeight: 600, color: 'rgba(10,10,10,0.7)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Icon name={isLose ? 'arrowDown' : 'arrowUp'} size={14} color="rgba(10,10,10,0.7)" />
          {fmtNum(Math.abs(dailyDelta))} kcal {isLose ? t('deficit') : t('surplus')}
        </div>
      </Card>
      <div style={{ marginTop: 12, padding: 16, borderRadius: 16, background: th.bgElev, border: `0.5px solid ${th.border}` }}>
        <StatRow theme={th} label={t('pace')} value={perWeek.toFixed(2)} unit={`kg ${t('perWeek')}`} />
        <StatRow theme={th} label={t('duration')} value={dur} unit={t('days')} />
        <StatRow theme={th} label={t('targetWeight')} value={targetWeight} unit="kg" />
      </div>
    </div>
  )
}

import React from 'react'
