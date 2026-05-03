import React from 'react'
import type { Theme, TFunction, Lang, AccentKey, DashStyle, RankStyle } from '../types'
import { Eyebrow, Segmented, Icon, TopBar } from '../components/ui'
import { ACCENTS } from '../lib/tokens'

interface SettingsScreenProps {
  theme: Theme
  t: TFunction
  lang: Lang
  onLang: (v: Lang) => void
  dark: boolean
  onDark: (v: boolean) => void
  accent: AccentKey
  onAccent: (v: AccentKey) => void
  dashStyle: DashStyle
  onDashStyle: (v: DashStyle) => void
  rankStyle: RankStyle
  onRankStyle: (v: RankStyle) => void
  onResetData: () => void
}

export function SettingsScreen({ theme: th, t, lang, onLang, dark, onDark, accent, onAccent, dashStyle, onDashStyle, rankStyle, onRankStyle, onResetData }: SettingsScreenProps) {
  const sp = th.density.screenPad
  return (
    <div style={{ height: '100%', overflowY: 'auto', background: th.bg, color: th.fg,
                  fontFamily: th.font.body, paddingBottom: 110 }}>
      <TopBar theme={th} large title={t('settingsTitle')} />

      <div style={{ padding: `0 ${sp}px`, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <SettingsGroup theme={th} label={t('appearance')}>
          <SettingsRow theme={th} label={t('darkMode')} icon={dark ? 'moon' : 'sun'}>
            <Toggle on={dark} onChange={onDark} theme={th} />
          </SettingsRow>
          <SettingsRow theme={th} label={t('language')} icon="globe">
            <Segmented value={lang}
              options={[{ value: 'en', label: 'EN' }, { value: 'th', label: 'TH' }]}
              onChange={v => onLang(v as Lang)} theme={th} fullWidth={false} />
          </SettingsRow>
          <SettingsRow theme={th} label="Accent" icon="bolt">
            <div style={{ display: 'flex', gap: 8 }}>
              {(Object.entries(ACCENTS) as [AccentKey, { hex: string }][]).map(([k, a]) => (
                <button key={k} onClick={() => onAccent(k)} style={{
                  width: 26, height: 26, borderRadius: 13, background: a.hex,
                  border: accent === k ? `2px solid ${th.fg}` : `1px solid ${th.border}`,
                  cursor: 'pointer', padding: 0,
                }} />
              ))}
            </div>
          </SettingsRow>
        </SettingsGroup>

        <SettingsGroup theme={th} label="Layout">
          <SettingsRow theme={th} label="Dashboard style">
            <Segmented value={dashStyle}
              options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }, { value: 'c', label: 'C' }]}
              onChange={v => onDashStyle(v as DashStyle)} theme={th} fullWidth={false} />
          </SettingsRow>
          <SettingsRow theme={th} label="Rank style">
            <Segmented value={rankStyle}
              options={[{ value: 'game', label: 'Badge' }, { value: 'editorial', label: 'Type' }, { value: 'data', label: 'Data' }]}
              onChange={v => onRankStyle(v as RankStyle)} theme={th} fullWidth={false} />
          </SettingsRow>
        </SettingsGroup>

        <SettingsGroup theme={th} label={t('data')}>
          <SettingsRow theme={th} label={t('exportData')} icon="bolt" trailing="chevronRight" />
          <SettingsRow theme={th} label={t('clearData')} icon="x" danger onClick={onResetData} trailing="chevronRight" />
        </SettingsGroup>

        <div style={{
          textAlign: 'center', fontSize: 11, color: th.fgSubtle,
          fontFamily: th.font.mono, padding: '20px 0',
        }}>
          Progressive Overload · {t('version')} 1.0.0
        </div>
      </div>
    </div>
  )
}

function SettingsGroup({ theme: th, label, children }: { theme: Theme; label: string; children: React.ReactNode }) {
  return (
    <div>
      <Eyebrow theme={th} style={{ marginLeft: 4, marginBottom: 8 }}>{label}</Eyebrow>
      <div style={{
        background: th.bgElev, borderRadius: 18,
        border: `0.5px solid ${th.border}`, overflow: 'hidden',
      }}>{children}</div>
    </div>
  )
}

interface SettingsRowProps {
  theme: Theme
  label: string
  icon?: string
  children?: React.ReactNode
  trailing?: string
  danger?: boolean
  onClick?: () => void
}

function SettingsRow({ theme: th, label, icon, children, trailing, danger, onClick }: SettingsRowProps) {
  return (
    <div onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '14px 16px',
      borderBottom: `0.5px solid ${th.border}`,
      cursor: onClick ? 'pointer' : 'default',
    }}>
      {icon && (
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: danger ? 'rgba(255,59,48,0.1)' : (th.dark ? 'rgba(255,255,255,0.06)' : 'rgba(10,10,10,0.04)'),
          color: danger ? '#FF3B30' : th.fg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name={icon as never} size={16} />
        </div>
      )}
      <span style={{ flex: 1, fontSize: 14, fontWeight: 500, color: danger ? '#FF3B30' : th.fg }}>{label}</span>
      {children}
      {trailing && <Icon name={trailing as never} size={16} color={th.fgSubtle} />}
    </div>
  )
}

function Toggle({ on, onChange, theme: th }: { on: boolean; onChange: (v: boolean) => void; theme: Theme }) {
  return (
    <button onClick={() => onChange(!on)} style={{
      position: 'relative', width: 46, height: 28, borderRadius: 14, border: 'none',
      background: on ? th.accent : (th.dark ? 'rgba(255,255,255,0.18)' : 'rgba(10,10,10,0.18)'),
      cursor: 'pointer', padding: 0, transition: 'background 0.18s',
    }}>
      <div style={{
        position: 'absolute', top: 2, left: 2, width: 24, height: 24, borderRadius: 12,
        background: '#FFF', transition: 'transform 0.18s',
        transform: on ? 'translateX(18px)' : 'translateX(0)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
      }} />
    </button>
  )
}
