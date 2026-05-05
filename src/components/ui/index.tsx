import type { Theme, IconName, TFunction, RouteKey } from "../../types";

// ── Icon ──────────────────────────────────────────────────

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function Icon({
  name,
  size = 20,
  color = "currentColor",
  strokeWidth = 1.75,
}: IconProps) {
  const s = strokeWidth;
  const stroke = {
    fill: "none",
    stroke: color,
    strokeWidth: s,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const paths: Record<IconName, React.ReactElement> = {
    home: (
      <>
        <path d="M3 11l9-7 9 7" {...stroke} />
        <path d="M5 10v9h14v-9" {...stroke} />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14M5 12h14" {...stroke} />
      </>
    ),
    history: (
      <>
        <circle cx="12" cy="12" r="9" {...stroke} />
        <path d="M12 7v5l3 2" {...stroke} />
      </>
    ),
    trophy: (
      <>
        <path d="M7 4h10v3a5 5 0 01-10 0V4z" {...stroke} />
        <path
          d="M5 5H3v2a3 3 0 003 3M19 5h2v2a3 3 0 01-3 3M9 14h6l1 5H8l1-5z"
          {...stroke}
        />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" {...stroke} />
        <path
          d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"
          {...stroke}
        />
      </>
    ),
    chevronRight: (
      <>
        <path d="M9 6l6 6-6 6" {...stroke} />
      </>
    ),
    chevronLeft: (
      <>
        <path d="M15 6l-6 6 6 6" {...stroke} />
      </>
    ),
    chevronDown: (
      <>
        <path d="M6 9l6 6 6-6" {...stroke} />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" {...stroke} />
        <circle cx="12" cy="12" r="5" {...stroke} />
        <circle cx="12" cy="12" r="1.5" fill={color} />
      </>
    ),
    flame: (
      <>
        <path
          d="M12 3c2 4 5 5 5 9a5 5 0 11-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-8z"
          {...stroke}
        />
      </>
    ),
    dumbbell: (
      <>
        <path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12" {...stroke} />
      </>
    ),
    trend: (
      <>
        <path d="M3 17l6-6 4 4 7-8" {...stroke} />
        <path d="M14 7h6v6" {...stroke} />
      </>
    ),
    check: (
      <>
        <path d="M5 12l5 5L20 7" {...stroke} />
      </>
    ),
    x: (
      <>
        <path d="M6 6l12 12M18 6L6 18" {...stroke} />
      </>
    ),
    arrowUp: (
      <>
        <path d="M12 19V5M5 12l7-7 7 7" {...stroke} />
      </>
    ),
    arrowDown: (
      <>
        <path d="M12 5v14M5 12l7 7 7-7" {...stroke} />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" {...stroke} />
        <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" {...stroke} />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" {...stroke} />
        <path
          d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"
          {...stroke}
        />
      </>
    ),
    moon: (
      <>
        <path d="M20 14A8 8 0 1110 4a7 7 0 0010 10z" {...stroke} />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" {...stroke} />
        <path
          d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
          {...stroke}
        />
      </>
    ),
    bolt: (
      <>
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" {...stroke} />
      </>
    ),
    edit: (
      <>
        <path d="M4 20h4l10-10-4-4L4 16v4z" {...stroke} />
      </>
    ),
    bench: (
      <>
        <rect x="3" y="9" width="18" height="3" rx="1" {...stroke} />
        <path d="M5 12v6M19 12v6" {...stroke} />
        <circle cx="12" cy="6" r="2" {...stroke} />
      </>
    ),
    squat: (
      <>
        <circle cx="12" cy="4" r="2" {...stroke} />
        <path d="M9 8h6l-1 4 2 6h-2l-2-5-2 5H8l2-6-1-4z" {...stroke} />
      </>
    ),
    deadlift: (
      <>
        <circle cx="12" cy="3" r="2" {...stroke} />
        <path d="M9 7h6v3l-2 6 1 5h-2l-2-5-2 5H7l2-5-2-6V7z" {...stroke} />
      </>
    ),
    medal: (
      <>
        <circle cx="12" cy="14" r="6" {...stroke} />
        <path d="M9 9L7 3h10l-2 6" {...stroke} />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{ flexShrink: 0 }}
    >
      {paths[name] ?? null}
    </svg>
  );
}

// ── Button ────────────────────────────────────────────────

interface ButtonProps {
  kind?: "primary" | "secondary" | "ghost" | "inverse" | "danger";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  onClick?: () => void;
  theme: Theme;
  fullWidth?: boolean;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  disabled?: boolean;
  style?: React.CSSProperties;
}

export function Button({
  kind = "primary",
  size = "md",
  children,
  onClick,
  theme,
  fullWidth,
  leadingIcon,
  trailingIcon,
  disabled,
  style,
}: ButtonProps) {
  const t = theme;
  const heights = { sm: 36, md: 48, lg: 56 };
  const padX = { sm: 14, md: 18, lg: 24 };
  const fs = { sm: 13, md: 15, lg: 16 };
  const palettes = {
    primary: { bg: t.accent, fg: t.accentOn, border: "transparent" },
    secondary: {
      bg: t.dark ? t.bgElev : t.bg,
      fg: t.fg,
      border: t.borderStrong,
    },
    ghost: { bg: "transparent", fg: t.fg, border: "transparent" },
    inverse: { bg: t.fg, fg: t.bg, border: "transparent" },
    danger: {
      bg: "transparent",
      fg: "#FF3B30",
      border: "rgba(255,59,48,0.25)",
    },
  };
  const p = palettes[kind];
  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        height: heights[size],
        padding: `0 ${padX[size]}px`,
        background: p.bg,
        color: p.fg,
        border: `1px solid ${p.border}`,
        borderRadius: 999,
        fontFamily: t.font.body,
        fontSize: fs[size],
        fontWeight: 600,
        letterSpacing: "-0.01em",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        width: fullWidth ? "100%" : undefined,
        transition: "transform 80ms ease, opacity 120ms",
        WebkitTapHighlightColor: "transparent",
        ...style,
      }}
      onMouseDown={(e) =>
        !disabled &&
        ((e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)")
      }
      onMouseUp={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1)")
      }
    >
      {leadingIcon && (
        <Icon name={leadingIcon} size={size === "sm" ? 14 : 16} />
      )}
      {children}
      {trailingIcon && (
        <Icon name={trailingIcon} size={size === "sm" ? 14 : 16} />
      )}
    </button>
  );
}

// ── Card ──────────────────────────────────────────────────

interface CardProps {
  children: React.ReactNode;
  theme: Theme;
  style?: React.CSSProperties;
  padding?: number;
  onClick?: () => void;
  accent?: boolean;
  elev?: 0 | 1;
}

export function Card({
  children,
  theme,
  style,
  padding,
  onClick,
  accent,
  elev = 1,
}: CardProps) {
  const t = theme;
  const pad = padding ?? t.density.cardPad;
  return (
    <div
      onClick={onClick}
      style={{
        background: accent ? t.accent : t.bgElev,
        color: accent ? t.accentOn : t.fg,
        borderRadius: 24,
        padding: pad,
        border: accent ? "none" : `0.5px solid ${t.border}`,
        boxShadow: t.dark
          ? "none"
          : elev === 0
            ? "none"
            : "0 1px 2px rgba(10,10,10,0.04)",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ── Eyebrow ───────────────────────────────────────────────

interface EyebrowProps {
  children: React.ReactNode;
  theme: Theme;
  color?: string;
  style?: React.CSSProperties;
}

export function Eyebrow({ children, theme, color, style }: EyebrowProps) {
  return (
    <div
      style={{
        fontFamily: theme.font.body,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: color ?? theme.fgMuted,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ── BigNumber ─────────────────────────────────────────────

interface BigNumberProps {
  value: React.ReactNode;
  unit?: string;
  theme: Theme;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

export function BigNumber({
  value,
  unit,
  theme,
  size = 56,
  color,
  style,
}: BigNumberProps) {
  const t = theme;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 6,
        fontFamily: t.font.display,
        fontWeight: t.font.displayWeight,
        letterSpacing: t.font.displayLetter,
        lineHeight: 1,
        color: color ?? t.fg,
        ...style,
      }}
    >
      <span style={{ fontSize: size, fontVariantNumeric: "tabular-nums" }}>
        {value}
      </span>
      {unit && (
        <span
          style={{
            fontSize: size * 0.32,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: color ? color : t.fgMuted,
            fontFamily: t.font.body,
          }}
        >
          {unit}
        </span>
      )}
    </div>
  );
}

// ── Segmented ─────────────────────────────────────────────

interface SegmentedOption {
  value: string;
  label: string;
}

interface SegmentedProps {
  value: string;
  options: (string | SegmentedOption)[];
  onChange: (v: string) => void;
  theme: Theme;
  fullWidth?: boolean;
}

export function Segmented({
  value,
  options,
  onChange,
  theme,
  fullWidth = true,
}: SegmentedProps) {
  const t = theme;
  const idx = Math.max(
    0,
    options.findIndex((o) => (typeof o === "object" ? o.value : o) === value),
  );
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        padding: 3,
        background: t.dark ? "rgba(255,255,255,0.06)" : "rgba(10,10,10,0.05)",
        borderRadius: 999,
        width: fullWidth ? "100%" : undefined,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 3,
          bottom: 3,
          left: `calc(3px + ${idx} * (100% - 6px) / ${options.length})`,
          width: `calc((100% - 6px) / ${options.length})`,
          background: t.bgElev,
          borderRadius: 999,
          boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 0.5px 0 rgba(0,0,0,0.04)",
          transition: "left 0.18s cubic-bezier(.3,.7,.4,1)",
        }}
      />
      {options.map((o) => {
        const v = typeof o === "object" ? o.value : o;
        const label = typeof o === "object" ? o.label : o;
        const active = v === value;
        return (
          <button
            key={v}
            onClick={() => onChange(v)}
            style={{
              flex: 1,
              position: "relative",
              zIndex: 1,
              padding: "8px 10px",
              background: "transparent",
              border: "none",
              fontFamily: t.font.body,
              fontSize: 13,
              fontWeight: 600,
              color: active ? t.fg : t.fgMuted,
              cursor: "pointer",
              letterSpacing: "-0.01em",
              transition: "color 0.15s",
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

// ── TabBar ────────────────────────────────────────────────

interface TabBarProps {
  active: RouteKey | "log";
  onChange: (key: RouteKey | "log") => void;
  theme: Theme;
  t: TFunction;
}

export function TabBar({ active, onChange, theme, t }: TabBarProps) {
  const items: { key: RouteKey | "log"; icon: IconName; label: string }[] = [
    { key: "dashboard", icon: "home", label: t("dashboard") },
    { key: "history", icon: "history", label: t("history") },
    { key: "log", icon: "plus", label: t("log") },
    { key: "rank", icon: "trophy", label: t("rank") },
    { key: "settings", icon: "settings", label: t("settings") },
  ];
  const th = theme;
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        paddingBottom: "max(24px, env(safe-area-inset-bottom))",
        paddingTop: 8,
        background: th.dark
          ? "linear-gradient(to top, rgba(0,0,0,0.95) 60%, rgba(0,0,0,0))"
          : "linear-gradient(to top, rgba(250,250,247,0.95) 60%, rgba(250,250,247,0))",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        zIndex: 30,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          padding: "0 12px",
          maxWidth: 600,
          margin: "0 auto",
        }}
      >
        {items.map((it) => {
          const isActive = active === it.key;
          const isLog = it.key === "log";
          if (isLog) {
            return (
              <button
                key={it.key}
                onClick={() => onChange(it.key)}
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 28,
                  background: th.accent,
                  color: th.accentOn,
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  marginTop: -16,
                  boxShadow:
                    "0 6px 20px " +
                    (th.dark ? "rgba(214,255,61,0.18)" : "rgba(0,0,0,0.10)"),
                }}
              >
                <Icon name="plus" size={26} strokeWidth={2.4} />
              </button>
            );
          }
          return (
            <button
              key={it.key}
              onClick={() => onChange(it.key)}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 3,
                padding: "6px 4px",
                background: "transparent",
                border: "none",
                color: isActive ? th.fg : th.fgSubtle,
                cursor: "pointer",
              }}
            >
              <Icon
                name={it.icon}
                size={22}
                strokeWidth={isActive ? 2.2 : 1.7}
              />
              <span
                style={{
                  fontSize: 10,
                  fontWeight: isActive ? 600 : 500,
                  fontFamily: th.font.body,
                  letterSpacing: "-0.01em",
                }}
              >
                {it.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── TopBar ────────────────────────────────────────────────

interface TopBarProps {
  title?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  theme: Theme;
  large?: boolean;
  eyebrow?: string;
  paddingTop?: number | string;
}

export function TopBar({
  title,
  leading,
  trailing,
  theme,
  large,
  eyebrow,
  paddingTop,
}: TopBarProps) {
  const t = theme;
  const pt = paddingTop ?? "max(20px, env(safe-area-inset-top))";
  return (
    <div
      style={{
        paddingTop: pt,
        paddingLeft: t.density.screenPad,
        paddingRight: t.density.screenPad,
        paddingBottom: large ? 14 : 10,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          minHeight: 32,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {leading}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {trailing}
        </div>
      </div>
      {large && (
        <>
          {eyebrow && (
            <div style={{ marginTop: 8 }}>
              <Eyebrow theme={t}>{eyebrow}</Eyebrow>
            </div>
          )}
          <div
            style={{
              marginTop: 6,
              fontFamily: t.font.display,
              fontWeight: t.font.displayWeight,
              fontSize: 38,
              letterSpacing: t.font.displayLetter,
              lineHeight: 1.05,
              color: t.fg,
            }}
          >
            {title}
          </div>
        </>
      )}
    </div>
  );
}

// ── RoundButton ───────────────────────────────────────────

interface RoundButtonProps {
  icon: IconName;
  onClick?: () => void;
  theme: Theme;
  size?: number;
  kind?: "subtle" | "outline";
}

export function RoundButton({
  icon,
  onClick,
  theme,
  size = 36,
  kind = "subtle",
}: RoundButtonProps) {
  const t = theme;
  const bg =
    kind === "subtle"
      ? t.dark
        ? "rgba(255,255,255,0.08)"
        : "rgba(10,10,10,0.05)"
      : t.bgElev;
  return (
    <button
      onClick={onClick}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        background: bg,
        border: kind === "outline" ? `0.5px solid ${t.border}` : "none",
        color: t.fg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      <Icon name={icon} size={Math.round(size * 0.5)} />
    </button>
  );
}

// ── ProgressRing ──────────────────────────────────────────

interface ProgressRingProps {
  value: number;
  max?: number;
  size?: number;
  stroke?: number;
  theme: Theme;
  color?: string;
  trackColor?: string;
  children?: React.ReactNode;
}

export function ProgressRing({
  value,
  max = 1,
  size = 80,
  stroke = 6,
  theme,
  color,
  trackColor,
  children,
}: ProgressRingProps) {
  const t = theme;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value / max));
  const dashOff = c * (1 - v);
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={
            trackColor ??
            (t.dark ? "rgba(255,255,255,0.10)" : "rgba(10,10,10,0.08)")
          }
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color ?? t.accent}
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={dashOff}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.4s ease" }}
        />
      </svg>
      {children && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

// ── ProgressBar ───────────────────────────────────────────

interface ProgressBarProps {
  value: number;
  max?: number;
  theme: Theme;
  color?: string;
  height?: number;
}

export function ProgressBar({
  value,
  max = 1,
  theme,
  color,
  height = 8,
}: ProgressBarProps) {
  const t = theme;
  const v = Math.max(0, Math.min(1, value / max));
  return (
    <div
      style={{
        height,
        borderRadius: height / 2,
        overflow: "hidden",
        background: t.dark ? "rgba(255,255,255,0.08)" : "rgba(10,10,10,0.06)",
        width: "100%",
      }}
    >
      <div
        style={{
          width: `${v * 100}%`,
          height: "100%",
          background: color ?? t.accent,
          borderRadius: height / 2,
          transition: "width 0.5s cubic-bezier(.3,.7,.4,1)",
        }}
      />
    </div>
  );
}

// ── StatRow ───────────────────────────────────────────────

interface StatRowProps {
  label: string;
  value: React.ReactNode;
  unit?: string;
  theme: Theme;
  mono?: boolean;
}

export function StatRow({
  label,
  value,
  unit,
  theme,
  mono = true,
}: StatRowProps) {
  const t = theme;
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        padding: "8px 0",
      }}
    >
      <span
        style={{
          fontFamily: t.font.body,
          fontSize: 13,
          color: t.fgMuted,
          fontWeight: 500,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: mono ? t.font.mono : t.font.body,
          fontSize: 15,
          fontWeight: 600,
          color: t.fg,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
        {unit && (
          <span
            style={{
              color: t.fgMuted,
              fontWeight: 500,
              marginLeft: 4,
              fontSize: 12,
            }}
          >
            {unit}
          </span>
        )}
      </span>
    </div>
  );
}

// ── Field ─────────────────────────────────────────────────

interface FieldProps {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  suffix?: string;
  type?: string;
  placeholder?: string;
  theme: Theme;
  autoFocus?: boolean;
}

export function Field({
  label,
  value,
  onChange,
  suffix,
  type = "text",
  placeholder,
  theme,
  autoFocus,
}: FieldProps) {
  const t = theme;
  const [focused, setFocused] = React.useState(false);
  return (
    <div>
      {label && (
        <div
          style={{
            fontFamily: t.font.body,
            fontSize: 12,
            fontWeight: 600,
            color: t.fgMuted,
            marginBottom: 6,
            letterSpacing: "0.02em",
          }}
        >
          {label}
        </div>
      )}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: 52,
          padding: "0 16px",
          background: t.bgElev,
          border: `1px solid ${focused ? t.fg : t.border}`,
          borderRadius: 14,
          transition: "border-color 0.15s",
        }}
      >
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          autoFocus={autoFocus}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          style={{
            flex: 1,
            height: "100%",
            border: "none",
            background: "transparent",
            outline: "none",
            fontFamily: t.font.mono,
            fontSize: 17,
            fontWeight: 500,
            color: t.fg,
            fontVariantNumeric: "tabular-nums",
          }}
        />
        {suffix && (
          <span
            style={{
              fontFamily: t.font.body,
              fontSize: 13,
              fontWeight: 500,
              color: t.fgMuted,
              marginLeft: 6,
            }}
          >
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

// ── WheelPicker ───────────────────────────────────────────

const WP_ITEM_H = 44
const WP_VISIBLE = 5
const WP_PAD = Math.floor(WP_VISIBLE / 2) * WP_ITEM_H  // 2 * 44 = 88

interface WheelPickerProps {
  items: string[]
  value: string
  onChange: (v: string) => void
  theme: Theme
  label?: string
  suffix?: string
  width?: number | string
}

export function WheelPicker({ items, value, onChange, theme, label, suffix, width }: WheelPickerProps) {
  const t = theme
  const containerH = WP_VISIBLE * WP_ITEM_H
  const ref = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  React.useEffect(() => {
    const i = items.indexOf(value)
    if (i >= 0 && ref.current) ref.current.scrollTop = i * WP_ITEM_H
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  React.useEffect(() => {
    const i = items.indexOf(value)
    if (i < 0 || !ref.current) return
    if (Math.abs(ref.current.scrollTop - i * WP_ITEM_H) > 4)
      ref.current.scrollTo({ top: i * WP_ITEM_H, behavior: 'smooth' })
  }, [value, items])

  const onScroll = () => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      if (!ref.current) return
      const i = Math.max(0, Math.min(items.length - 1, Math.round(ref.current.scrollTop / WP_ITEM_H)))
      ref.current.scrollTo({ top: i * WP_ITEM_H, behavior: 'smooth' })
      if (items[i] !== value) onChange(items[i])
    }, 100)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width }}>
      {label && (
        <div style={{
          fontSize: 11, fontWeight: 600, color: t.fgMuted, marginBottom: 8,
          letterSpacing: '0.1em', textTransform: 'uppercase' as const, fontFamily: t.font.body,
        }}>
          {label}
        </div>
      )}
      <div style={{
        position: 'relative', height: containerH, width: '100%',
        borderRadius: 18, overflow: 'hidden', background: t.bgElev,
        border: `0.5px solid ${t.border}`,
      }}>
        {/* center highlight band */}
        <div style={{
          position: 'absolute', top: '50%', left: 10, right: 10, height: WP_ITEM_H,
          transform: 'translateY(-50%)', borderRadius: 10, zIndex: 1,
          background: t.dark ? 'rgba(255,255,255,0.09)' : 'rgba(10,10,10,0.06)',
          pointerEvents: 'none',
        }} />
        {/* top fade */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: WP_PAD, zIndex: 2,
          background: `linear-gradient(to bottom, ${t.bgElev} 20%, transparent)`,
          pointerEvents: 'none',
        }} />
        {/* bottom fade */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: WP_PAD, zIndex: 2,
          background: `linear-gradient(to top, ${t.bgElev} 20%, transparent)`,
          pointerEvents: 'none',
        }} />
        {suffix && (
          <div style={{
            position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
            fontSize: 13, fontWeight: 600, color: t.fgMuted, fontFamily: t.font.body,
            pointerEvents: 'none', zIndex: 3,
          }}>
            {suffix}
          </div>
        )}
        <div
          ref={ref}
          className="wheel-scroll"
          onScroll={onScroll}
          style={{
            height: '100%', overflowY: 'scroll',
            scrollSnapType: 'y mandatory',
            paddingTop: WP_PAD, paddingBottom: WP_PAD,
            boxSizing: 'border-box' as const,
            scrollbarWidth: 'none' as const,
          }}
        >
          {items.map(it => (
            <div
              key={it}
              onClick={() => {
                const i = items.indexOf(it)
                ref.current?.scrollTo({ top: i * WP_ITEM_H, behavior: 'smooth' })
              }}
              style={{
                height: WP_ITEM_H, display: 'flex', alignItems: 'center', justifyContent: 'center',
                scrollSnapAlign: 'center' as const,
                fontSize: 22, fontFamily: t.font.mono, fontWeight: 600,
                color: it === value ? t.fg : t.fgMuted,
                cursor: 'pointer', userSelect: 'none' as const,
                transition: 'color 0.12s',
              }}
            >
              {it}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Need React for useState in Field
import React from "react";
