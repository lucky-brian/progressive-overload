import type { Theme, TFunction, Lang, Profile, ActivityLevel } from '../types'
import { Button, Eyebrow, Segmented, RoundButton, Icon, WheelPicker } from '../components/ui'

const AGE_ITEMS    = Array.from({ length: 90  }, (_, i) => String(i + 10))   // 10–99
const WEIGHT_ITEMS = Array.from({ length: 171 }, (_, i) => String(i + 30))   // 30–200 kg
const HEIGHT_ITEMS = Array.from({ length: 151 }, (_, i) => String(i + 100))  // 100–250 cm

interface OnboardingProps {
  theme: Theme
  t: TFunction
  lang: Lang
  onLangChange: (l: Lang) => void
  onComplete: (p: Profile) => void
}

interface ProfileDraft {
  sex: 'male' | 'female'
  age: string
  weight: string
  height: string
  activity: ActivityLevel
}

export function Onboarding({ theme, t, lang, onLangChange, onComplete }: OnboardingProps) {
  const [step, setStep] = React.useState(0)
  const [profile, setProfile] = React.useState<ProfileDraft>({
    sex: 'male', age: '28', weight: '78', height: '178', activity: 'light',
  })
  const set = (k: keyof ProfileDraft, v: string) => setProfile(p => ({ ...p, [k]: v }))
  const th = theme
  const sp = th.density.screenPad

  const steps = ['welcome', 'basics', 'measurements', 'activity']
  const totalSteps = steps.length
  const isLast = step === totalSteps - 1

  const next = () => isLast
    ? onComplete({
        sex: profile.sex,
        age: Number(profile.age),
        weight: Number(profile.weight),
        height: Number(profile.height),
        activity: profile.activity,
      })
    : setStep(step + 1)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%',
                  background: th.bg, color: th.fg, fontFamily: th.font.body }}>
      <div style={{ paddingTop: 'max(20px, env(safe-area-inset-top))', paddingLeft: sp, paddingRight: sp,
                    display: 'flex', alignItems: 'center', gap: 12 }}>
        {step > 0 ? (
          <RoundButton icon="chevronLeft" onClick={() => setStep(step - 1)} theme={th} />
        ) : (
          <div style={{ width: 36 }} />
        )}
        <div style={{ flex: 1, display: 'flex', gap: 4 }}>
          {steps.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 3, borderRadius: 2,
              background: i <= step ? th.fg : (th.dark ? 'rgba(255,255,255,0.12)' : 'rgba(10,10,10,0.08)'),
              transition: 'background 0.3s',
            }} />
          ))}
        </div>
        <button onClick={() => onLangChange(lang === 'en' ? 'th' : 'en')} style={{
          height: 36, padding: '0 12px', border: 'none', borderRadius: 18,
          background: th.dark ? 'rgba(255,255,255,0.08)' : 'rgba(10,10,10,0.05)',
          color: th.fg, fontFamily: th.font.body, fontSize: 12, fontWeight: 600,
          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5,
        }}>
          <Icon name="globe" size={14} />{lang === 'en' ? 'EN' : 'TH'}
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: `32px ${sp}px 24px`,
                    display: 'flex', flexDirection: 'column' }}>
        {step === 0 && <StepWelcome theme={th} t={t} />}
        {step === 1 && <StepBasics theme={th} t={t} profile={profile} set={set} />}
        {step === 2 && <StepMeasurements theme={th} t={t} profile={profile} set={set} />}
        {step === 3 && <StepActivity theme={th} t={t} profile={profile} set={set} />}
      </div>

      <div style={{ padding: `8px ${sp}px 36px` }}>
        <Button kind="primary" size="lg" theme={th} fullWidth onClick={next}>
          {step === 0 ? t('getStarted') : isLast ? t('finish') : t('continue')}
        </Button>
      </div>
    </div>
  )
}

function StepWelcome({ theme: th, t }: { theme: Theme; t: TFunction }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{
        width: 88, height: 88, borderRadius: 22, background: th.accent,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 28,
        boxShadow: `0 8px 28px ${th.dark ? 'rgba(214,255,61,0.18)' : 'rgba(0,0,0,0.10)'}`,
      }}>
        <Icon name="bolt" size={44} color={th.accentOn} strokeWidth={2.2} />
      </div>
      <Eyebrow theme={th}>Progressive Overload</Eyebrow>
      <div style={{
        fontFamily: th.font.display, fontWeight: th.font.displayWeight,
        fontSize: 44, lineHeight: 0.98, letterSpacing: th.font.displayLetter,
        marginTop: 10, color: th.fg,
      }}>
        {t('welcome')}.<br/>
        <span style={{ color: th.fgMuted }}>Lift. Track. Rank up.</span>
      </div>
      <p style={{ fontSize: 15, lineHeight: 1.5, color: th.fgMuted, marginTop: 18, maxWidth: 320 }}>
        {t('welcomeSub')}
      </p>
    </div>
  )
}

function StepBasics({ theme: th, t, profile, set }: {
  theme: Theme; t: TFunction; profile: ProfileDraft
  set: (k: keyof ProfileDraft, v: string) => void
}) {
  return (
    <div>
      <Eyebrow theme={th}>{t('step')} 1 {t('of')} 3</Eyebrow>
      <div style={{
        fontFamily: th.font.display, fontWeight: th.font.displayWeight,
        fontSize: 32, lineHeight: 1.05, letterSpacing: th.font.displayLetter,
        marginTop: 6, marginBottom: 8, color: th.fg,
      }}>{t('aboutYou')}</div>
      <p style={{ color: th.fgMuted, fontSize: 14, lineHeight: 1.5, marginBottom: 28 }}>
        {t('aboutYouSub')}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: th.fgMuted, marginBottom: 8 }}>{t('sex')}</div>
          <Segmented value={profile.sex}
            options={[{ value: 'male', label: t('male') }, { value: 'female', label: t('female') }]}
            onChange={v => set('sex', v)} theme={th} />
        </div>
        <WheelPicker
          label={t('age')}
          items={AGE_ITEMS}
          value={profile.age}
          onChange={v => set('age', v)}
          suffix={t('years')}
          theme={th}
        />
      </div>
    </div>
  )
}

function StepMeasurements({ theme: th, t, profile, set }: {
  theme: Theme; t: TFunction; profile: ProfileDraft
  set: (k: keyof ProfileDraft, v: string) => void
}) {
  return (
    <div>
      <Eyebrow theme={th}>{t('step')} 2 {t('of')} 3</Eyebrow>
      <div style={{
        fontFamily: th.font.display, fontWeight: th.font.displayWeight,
        fontSize: 32, lineHeight: 1.05, letterSpacing: th.font.displayLetter,
        marginTop: 6, marginBottom: 28, color: th.fg,
      }}>{t('weight')} & {t('height')}</div>
      <div style={{ display: 'flex', gap: 14 }}>
        <WheelPicker
          label={t('weight')}
          items={WEIGHT_ITEMS}
          value={profile.weight}
          onChange={v => set('weight', v)}
          suffix="kg"
          theme={th}
          width="50%"
        />
        <WheelPicker
          label={t('height')}
          items={HEIGHT_ITEMS}
          value={profile.height}
          onChange={v => set('height', v)}
          suffix="cm"
          theme={th}
          width="50%"
        />
      </div>
      <div style={{
        marginTop: 28, padding: 16, borderRadius: 16,
        background: th.dark ? 'rgba(255,255,255,0.04)' : 'rgba(10,10,10,0.03)',
        display: 'flex', gap: 12, alignItems: 'flex-start',
      }}>
        <Icon name="bolt" size={18} color={th.accent} />
        <div style={{ fontSize: 13, color: th.fgMuted, lineHeight: 1.5 }}>
          We use Mifflin-St Jeor to calculate your BMR and TDEE — the most accurate formula for most people.
        </div>
      </div>
    </div>
  )
}

function StepActivity({ theme: th, t, profile, set }: {
  theme: Theme; t: TFunction; profile: ProfileDraft
  set: (k: keyof ProfileDraft, v: string) => void
}) {
  const opts: { v: ActivityLevel; label: string; desc: string; mult: number }[] = [
    { v: 'sedentary', label: t('sedentary'), desc: t('sedentaryDesc'), mult: 1.2 },
    { v: 'light',     label: t('light'),     desc: t('lightDesc'),     mult: 1.375 },
    { v: 'heavy',     label: t('heavy'),     desc: t('heavyDesc'),     mult: 1.55 },
    { v: 'athlete',   label: t('athlete'),   desc: t('athleteDesc'),   mult: 1.725 },
  ]
  return (
    <div>
      <Eyebrow theme={th}>{t('step')} 3 {t('of')} 3</Eyebrow>
      <div style={{
        fontFamily: th.font.display, fontWeight: th.font.displayWeight,
        fontSize: 32, lineHeight: 1.05, letterSpacing: th.font.displayLetter,
        marginTop: 6, marginBottom: 22, color: th.fg,
      }}>{t('activityLevel')}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {opts.map(o => {
          const active = profile.activity === o.v
          return (
            <button key={o.v} onClick={() => set('activity', o.v)} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 16px',
              border: `1px solid ${active ? th.fg : th.border}`,
              background: active ? (th.dark ? 'rgba(255,255,255,0.05)' : 'rgba(10,10,10,0.03)') : th.bgElev,
              borderRadius: 16, cursor: 'pointer', textAlign: 'left',
              fontFamily: th.font.body, color: th.fg,
              transition: 'border-color 0.15s, background 0.15s',
            }}>
              <div style={{
                width: 22, height: 22, borderRadius: 11,
                border: `1.5px solid ${active ? th.fg : th.borderStrong}`,
                background: active ? th.fg : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {active && <Icon name="check" size={12} color={th.bg} strokeWidth={3} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{o.label}</div>
                <div style={{ fontSize: 12, color: th.fgMuted, marginTop: 2 }}>{o.desc}</div>
              </div>
              <span style={{
                fontFamily: th.font.mono, fontSize: 12, fontWeight: 600,
                color: th.fgMuted, fontVariantNumeric: 'tabular-nums',
              }}>×{o.mult}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

import React from 'react'
