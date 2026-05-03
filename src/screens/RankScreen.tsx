import React from 'react'
import type { Theme, TFunction, Profile, Ranking } from '../types'
import { Eyebrow, Card, Button, Icon, TopBar, ProgressBar } from '../components/ui'
import { TierBadge } from '../components/rank'
import { TIERS, tierForRatio } from '../lib/tokens'
import type { RankStyle } from '../types'

interface RankScreenProps {
  theme: Theme
  t: TFunction
  profile: Profile
  ranking: Ranking
  rankStyle: RankStyle
  onUpdateRanking: (r: Ranking) => void
}

interface LiftVals {
  bench: string
  squat: string
  deadlift: string
}

export function RankScreen({ theme: th, t, profile, ranking, rankStyle, onUpdateRanking }: RankScreenProps) {
  const sp = th.density.screenPad
  const [editing, setEditing] = React.useState(false)
  const [vals, setVals] = React.useState<LiftVals>({
    bench: String(ranking.bench || ''),
    squat: String(ranking.squat || ''),
    deadlift: String(ranking.deadlift || ''),
  })

  const bw = profile.weight
  const bench = Number(vals.bench) || 0
  const squat = Number(vals.squat) || 0
  const dl = Number(vals.deadlift) || 0
  const ratios = {
    bench: bw > 0 ? bench / bw : 0,
    squat: bw > 0 ? squat / bw : 0,
    deadlift: bw > 0 ? dl / bw : 0,
  }
  const overall = (ratios.bench + ratios.squat + ratios.deadlift) / 3
  const overallTier = tierForRatio(overall)

  const save = () => {
    onUpdateRanking({
      bench, squat, deadlift: dl,
      ratios, overallRatio: overall, updatedAt: Date.now(),
    })
    setEditing(false)
  }

  return (
    <div style={{ height: '100%', overflowY: 'auto', background: th.bg, color: th.fg,
                  fontFamily: th.font.body, paddingBottom: 110 }}>
      <TopBar theme={th} large title={t('rankTitle')}
              eyebrow={t('rankSub').toUpperCase()}
              trailing={
                <button onClick={() => setEditing(!editing)} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  height: 36, padding: '0 14px', borderRadius: 18,
                  background: editing ? th.fg : (th.dark ? 'rgba(255,255,255,0.08)' : 'rgba(10,10,10,0.05)'),
                  color: editing ? th.bg : th.fg, border: 'none',
                  fontFamily: th.font.body, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                }}>
                  <Icon name={editing ? 'check' : 'edit'} size={14} />
                  {editing ? t('done') : t('update1rm')}
                </button>
              } />

      <div style={{ padding: `0 ${sp}px` }}>
        <Card theme={th} padding={24}>
          {rankStyle === 'game' && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16 }}>
              <TierBadge style="game" tier={overallTier} theme={th} size={140} />
              <div>
                <Eyebrow theme={th}>{t('overallRank')}</Eyebrow>
                <div style={{
                  fontFamily: th.font.display, fontWeight: th.font.displayWeight,
                  fontSize: 38, letterSpacing: th.font.displayLetter, marginTop: 4,
                }}>{t(overallTier.key)}</div>
                <div style={{
                  fontFamily: th.font.mono, fontSize: 14, fontWeight: 600,
                  color: overallTier.hex, marginTop: 4, fontVariantNumeric: 'tabular-nums',
                }}>{overall.toFixed(2)}× {t('ofBw')}</div>
              </div>
            </div>
          )}
          {rankStyle === 'editorial' && (
            <div>
              <TierBadge style="editorial" tier={overallTier} theme={th} size={120}
                         label={t(overallTier.key)} />
              <div style={{
                marginTop: 22, paddingTop: 18, borderTop: `0.5px solid ${th.border}`,
                display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
              }}>
                <span style={{ fontSize: 12, color: th.fgMuted, fontWeight: 500 }}>{t('overallRank')}</span>
                <span style={{
                  fontFamily: th.font.mono, fontSize: 22, fontWeight: 700,
                  color: overallTier.hex, fontVariantNumeric: 'tabular-nums',
                }}>{overall.toFixed(2)}×</span>
              </div>
            </div>
          )}
          {rankStyle === 'data' && (
            <div>
              <Eyebrow theme={th}>{t('overallRank')}</Eyebrow>
              <div style={{
                fontFamily: th.font.display, fontWeight: th.font.displayWeight,
                fontSize: 30, letterSpacing: th.font.displayLetter, marginTop: 4,
              }}>{t(overallTier.key)}</div>
              <div style={{ marginTop: 16 }}>
                <TierBadge style="data" tier={overallTier} ratio={overall} theme={th} />
              </div>
            </div>
          )}
        </Card>

        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <LiftRow theme={th} t={t} label={t('benchPress')} value={vals.bench}
                   ratio={ratios.bench} bw={bw} editing={editing}
                   onChange={v => setVals(s => ({ ...s, bench: v }))} icon="bench" />
          <LiftRow theme={th} t={t} label={t('squat')} value={vals.squat}
                   ratio={ratios.squat} bw={bw} editing={editing}
                   onChange={v => setVals(s => ({ ...s, squat: v }))} icon="squat" />
          <LiftRow theme={th} t={t} label={t('deadlift')} value={vals.deadlift}
                   ratio={ratios.deadlift} bw={bw} editing={editing}
                   onChange={v => setVals(s => ({ ...s, deadlift: v }))} icon="deadlift" />
        </div>

        {editing && (
          <div style={{ marginTop: 12 }}>
            <Button kind="primary" size="lg" theme={th} fullWidth onClick={save}>
              {t('save')}
            </Button>
          </div>
        )}

        <div style={{ marginTop: 26 }}>
          <Eyebrow theme={th} style={{ marginBottom: 10 }}>{t('tiers')}</Eyebrow>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {TIERS.map(tier => {
              const isMine = tier.key === overallTier.key
              return (
                <div key={tier.key} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '12px 14px', borderRadius: 14,
                  background: isMine ? (th.dark ? 'rgba(255,255,255,0.04)' : 'rgba(10,10,10,0.03)') : 'transparent',
                  border: isMine ? `1px solid ${tier.hex}40` : `0.5px solid ${th.border}`,
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: tier.hex,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: th.font.display, fontWeight: 800, fontSize: 11,
                    color: '#0A0A0A', letterSpacing: '-0.02em',
                    boxShadow: isMine ? `0 0 14px ${tier.glow}` : 'none',
                  }}>{tier.sym}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{t(tier.key)}</div>
                    <div style={{ fontSize: 11, color: th.fgMuted, fontFamily: th.font.mono }}>
                      {tier.min}× – {tier.max === 999 ? '∞' : tier.max + '×'}
                    </div>
                  </div>
                  {isMine && <Icon name="check" size={18} color={tier.hex} strokeWidth={2.5} />}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

interface LiftRowProps {
  theme: Theme
  t: TFunction
  label: string
  value: string
  ratio: number
  bw: number
  editing: boolean
  onChange: (v: string) => void
  icon: string
}

function LiftRow({ theme: th, t, label, value, ratio, editing, onChange, icon }: LiftRowProps) {
  const tier = tierForRatio(ratio)
  return (
    <div style={{
      padding: '14px 16px', borderRadius: 16,
      background: th.bgElev, border: `0.5px solid ${th.border}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: th.dark ? 'rgba(255,255,255,0.06)' : 'rgba(10,10,10,0.04)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name={icon as never} size={20} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
            <span style={{ width: 6, height: 6, borderRadius: 3, background: tier.hex }} />
            <span style={{ fontSize: 11, color: th.fgMuted, fontWeight: 500 }}>{t(tier.key)}</span>
          </div>
        </div>
        {editing ? (
          <div style={{
            display: 'flex', alignItems: 'center', height: 40, padding: '0 10px',
            borderRadius: 10, background: th.dark ? 'rgba(255,255,255,0.05)' : 'rgba(10,10,10,0.04)',
            width: 100,
          }}>
            <input value={value} placeholder="0" inputMode="decimal"
                   onChange={e => onChange(e.target.value.replace(/[^0-9.]/g, ''))} style={{
              flex: 1, minWidth: 0, border: 'none', background: 'transparent', outline: 'none',
              fontFamily: th.font.mono, fontSize: 16, fontWeight: 600, textAlign: 'right',
              color: th.fg, fontVariantNumeric: 'tabular-nums',
            }} />
            <span style={{ fontSize: 11, color: th.fgMuted, marginLeft: 4 }}>kg</span>
          </div>
        ) : (
          <div style={{ textAlign: 'right' }}>
            <div style={{
              fontFamily: th.font.mono, fontSize: 17, fontWeight: 700,
              fontVariantNumeric: 'tabular-nums', color: th.fg,
            }}>{value || '—'}<span style={{ fontSize: 11, color: th.fgMuted, fontWeight: 500, marginLeft: 3 }}>kg</span></div>
            <div style={{
              fontFamily: th.font.mono, fontSize: 11, fontWeight: 600, marginTop: 2,
              color: tier.hex, fontVariantNumeric: 'tabular-nums',
            }}>{ratio > 0 ? ratio.toFixed(2) + '×' : '—'}</div>
          </div>
        )}
      </div>
      {!editing && ratio > 0 && (
        <div style={{ marginTop: 10 }}>
          <ProgressBar value={Math.min(1, ratio / 2)} theme={th} color={tier.hex} height={4} />
        </div>
      )}
    </div>
  )
}
