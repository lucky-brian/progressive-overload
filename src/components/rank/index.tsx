import type { Tier, Theme, RankStyle } from '../../types'
import { TIERS } from '../../lib/tokens'

// ── Style 1: Game badge ───────────────────────────────────

interface TierBadgeGameProps {
  tier: Tier
  size?: number
  theme: Theme
}

export function TierBadgeGame({ tier, size = 120, theme }: TierBadgeGameProps) {
  const w = size, h = size
  return (
    <div style={{ position: 'relative', width: w, height: h, display: 'flex',
                  alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        position: 'absolute', inset: -size * 0.18, borderRadius: '50%',
        background: `radial-gradient(circle, ${tier.glow} 0%, transparent 65%)`,
        filter: 'blur(8px)',
      }} />
      <svg width={w} height={h} viewBox="0 0 120 120" style={{ position: 'relative' }}>
        <defs>
          <linearGradient id={`grad-${tier.key}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={tier.hex} stopOpacity="1"/>
            <stop offset="100%" stopColor={tier.hex} stopOpacity="0.55"/>
          </linearGradient>
        </defs>
        <polygon points="60,8 106,34 106,86 60,112 14,86 14,34"
                 fill={`url(#grad-${tier.key})`}
                 stroke={tier.hex} strokeWidth="2"/>
        <polygon points="60,18 96,38 96,82 60,102 24,82 24,38"
                 fill="none"
                 stroke={theme.dark ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.55)'}
                 strokeWidth="1"/>
        <text x="60" y="72" textAnchor="middle"
              fontFamily={theme.font.display} fontWeight="800"
              fontSize={tier.sym.length > 3 ? 26 : tier.sym.length > 2 ? 32 : 38}
              fill="#0A0A0A"
              letterSpacing="-0.04em">{tier.sym}</text>
      </svg>
    </div>
  )
}

// ── Style 2: Editorial ────────────────────────────────────

interface TierBadgeEditorialProps {
  tier: Tier
  size?: number
  theme: Theme
  label?: string
}

export function TierBadgeEditorial({ tier, size = 120, theme, label }: TierBadgeEditorialProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        fontFamily: theme.font.body, fontSize: 11, fontWeight: 600,
        letterSpacing: '0.18em', textTransform: 'uppercase', color: theme.fgMuted,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: tier.hex, boxShadow: `0 0 12px ${tier.hex}` }} />
        Tier {tier.sym}
      </div>
      <div style={{
        fontFamily: theme.font.display,
        fontWeight: theme.font.displayWeight,
        fontSize: size * 0.5,
        letterSpacing: theme.font.displayLetter,
        lineHeight: 0.95,
        color: theme.fg,
        marginTop: 8,
      }}>{label}</div>
    </div>
  )
}

// ── Style 3: Data ─────────────────────────────────────────

interface TierBadgeDataProps {
  tier: Tier
  ratio?: number
  size?: number
  theme: Theme
}

export function TierBadgeData({ tier, ratio, theme }: TierBadgeDataProps) {
  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 12 }}>
        <span style={{
          fontFamily: theme.font.mono, fontSize: 14, fontWeight: 600,
          color: tier.hex, fontVariantNumeric: 'tabular-nums',
        }}>{ratio?.toFixed(2) ?? '—'}×</span>
        <span style={{
          fontFamily: theme.font.body, fontSize: 11, fontWeight: 600,
          color: theme.fgMuted, letterSpacing: '0.10em', textTransform: 'uppercase',
        }}>OF BODY WEIGHT</span>
      </div>
      <div style={{ display: 'flex', gap: 3, height: 36 }}>
        {TIERS.map(t => {
          const isActive = t.key === tier.key
          return (
            <div key={t.key} style={{
              flex: 1, borderRadius: 4,
              background: isActive ? t.hex : (theme.dark ? 'rgba(255,255,255,0.08)' : 'rgba(10,10,10,0.06)'),
              transition: 'background 0.2s',
              boxShadow: isActive ? `0 0 16px ${t.glow}` : 'none',
            }} />
          )
        })}
      </div>
    </div>
  )
}

// ── Dispatcher ────────────────────────────────────────────

interface TierBadgeProps {
  style?: RankStyle
  tier: Tier
  ratio?: number
  size?: number
  theme: Theme
  label?: string
}

export function TierBadge({ style = 'game', tier, ratio, size = 120, theme, label }: TierBadgeProps) {
  if (style === 'editorial') return <TierBadgeEditorial tier={tier} size={size} theme={theme} label={label} />
  if (style === 'data')      return <TierBadgeData tier={tier} ratio={ratio} size={size} theme={theme} />
  return <TierBadgeGame tier={tier} size={size} theme={theme} />
}

// ── TierChip ──────────────────────────────────────────────

interface TierChipProps {
  tier: Tier
  theme: Theme
  label: string
}

export function TierChip({ tier, theme, label }: TierChipProps) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px 4px 8px',
      borderRadius: 999,
      background: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(10,10,10,0.04)',
      border: `0.5px solid ${tier.hex}40`,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: tier.hex, boxShadow: `0 0 8px ${tier.hex}` }} />
      <span style={{
        fontFamily: theme.font.body, fontSize: 11, fontWeight: 600,
        color: theme.fg, letterSpacing: '0.04em', textTransform: 'uppercase',
      }}>{label}</span>
    </div>
  )
}
