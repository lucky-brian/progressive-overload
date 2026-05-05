import type {
  Theme,
  TFunction,
  Profile,
  Goal,
  Workout,
  Ranking,
  Tier,
  DashStyle,
  RankStyle,
} from "../types";
import { Card, Eyebrow, BigNumber, Icon, ProgressRing } from "../components/ui";
import { TierBadgeGame, TierBadgeData, TierChip } from "../components/rank";
import { ACTIVITY_MULT, tierForRatio, timeAgo } from "../lib/tokens";

interface DashboardProps {
  theme: Theme;
  t: TFunction;
  profile: Profile;
  goal: Goal | null;
  workouts: Workout[];
  ranking: Ranking;
  dashStyle: DashStyle;
  rankStyle: RankStyle;
  onSetGoal: () => void;
  onLogWorkout: () => void;
  onOpenRank: () => void;
}

export function Dashboard({
  theme,
  t,
  profile,
  goal,
  workouts,
  ranking,
  dashStyle,
  onSetGoal,
  onLogWorkout,
  onOpenRank,
}: DashboardProps) {
  const th = theme;
  const sp = th.density.screenPad;
  const overall = ranking.overallRatio;
  const overallTier = tierForRatio(overall);

  return (
    <div
      style={{
        height: "100%",
        overflowY: "auto",
        background: th.bg,
        color: th.fg,
        fontFamily: th.font.body,
        paddingBottom: 110,
      }}
    >
      <div style={{ padding: `max(20px, env(safe-area-inset-top)) ${sp}px 0` }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <Eyebrow theme={th}>{t("hello")}</Eyebrow>
          </div>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              background: th.dark
                ? "rgba(255,255,255,0.08)"
                : "rgba(10,10,10,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: th.font.body,
              fontWeight: 700,
              fontSize: 14,
              color: th.fg,
            }}
          >
            A
          </div>
        </div>
      </div>

      {dashStyle === "a" && (
        <DashStyleA
          theme={th}
          t={t}
          profile={profile}
          goal={goal}
          workouts={workouts}
          overall={overall}
          overallTier={overallTier}
          onSetGoal={onSetGoal}
          onLogWorkout={onLogWorkout}
          onOpenRank={onOpenRank}
        />
      )}
      {dashStyle === "b" && (
        <DashStyleB
          theme={th}
          t={t}
          profile={profile}
          goal={goal}
          workouts={workouts}
          overall={overall}
          overallTier={overallTier}
          onSetGoal={onSetGoal}
          onLogWorkout={onLogWorkout}
          onOpenRank={onOpenRank}
        />
      )}
      {dashStyle === "c" && (
        <DashStyleC
          theme={th}
          t={t}
          profile={profile}
          goal={goal}
          workouts={workouts}
          overall={overall}
          overallTier={overallTier}
          onSetGoal={onSetGoal}
          onLogWorkout={onLogWorkout}
          onOpenRank={onOpenRank}
        />
      )}
    </div>
  );
}

interface StyleProps {
  theme: Theme;
  t: TFunction;
  profile: Profile;
  goal: Goal | null;
  workouts: Workout[];
  overall: number;
  overallTier: Tier;
  onSetGoal: () => void;
  onLogWorkout: () => void;
  onOpenRank: () => void;
}

function DashStyleA({
  theme: th,
  t,
  profile,
  goal,
  workouts,
  overall,
  overallTier,
  onSetGoal,
  onLogWorkout,
  onOpenRank,
}: StyleProps) {
  const sp = th.density.screenPad;
  const last = workouts[0];
  return (
    <div style={{ padding: `20px ${sp}px 0` }}>
      <div
        onClick={onOpenRank}
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 28,
          padding: 22,
          background: th.dark ? "#0E0E10" : "#0A0A0A",
          color: "#FAFAF7",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 220,
            height: 220,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${overallTier.glow} 0%, transparent 70%)`,
            filter: "blur(10px)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.55)",
              }}
            >
              {t("overallRank")}
            </div>
            <div
              style={{
                fontFamily: th.font.display,
                fontWeight: th.font.displayWeight,
                fontSize: 38,
                letterSpacing: th.font.displayLetter,
                marginTop: 8,
                color: "#FAFAF7",
              }}
            >
              {t(overallTier.key)}
            </div>
            <div
              style={{
                fontFamily: th.font.mono,
                fontSize: 14,
                fontWeight: 500,
                color: overallTier.hex,
                marginTop: 6,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {overall.toFixed(2)}× body weight
            </div>
          </div>
          <TierBadgeGame tier={overallTier} size={84} theme={th} />
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10,
          marginTop: 12,
        }}
      >
        <Card theme={th} padding={16}>
          <Eyebrow theme={th} style={{ fontSize: 10 }}>
            {t("bodyWeight")}
          </Eyebrow>
          <BigNumber
            value={profile.weight}
            unit="kg"
            size={32}
            theme={th}
            style={{ marginTop: 8 }}
          />
        </Card>
        <Card theme={th} padding={16}>
          <Eyebrow theme={th} style={{ fontSize: 10 }}>
            {t("activity")}
          </Eyebrow>
          <div
            style={{
              fontFamily: th.font.display,
              fontWeight: th.font.displayWeight,
              fontSize: 20,
              marginTop: 12,
              letterSpacing: th.font.displayLetter,
              textTransform: "capitalize",
            }}
          >
            {t(profile.activity)}
          </div>
          <div style={{ fontSize: 11, color: th.fgMuted, marginTop: 2 }}>
            ×{ACTIVITY_MULT[profile.activity]}
          </div>
        </Card>
      </div>

      <div style={{ marginTop: 12 }}>
        <GoalCard
          theme={th}
          t={t}
          goal={goal}
          profile={profile}
          onSetGoal={onSetGoal}
        />
      </div>
      <div style={{ marginTop: 12 }}>
        <LatestWorkoutCard
          theme={th}
          t={t}
          last={last}
          onLogWorkout={onLogWorkout}
        />
      </div>
    </div>
  );
}

function DashStyleB({
  theme: th,
  t,
  profile,
  goal,
  workouts,
  overall,
  overallTier,
  onSetGoal,
  onLogWorkout,
  onOpenRank,
}: StyleProps) {
  const sp = th.density.screenPad;
  const last = workouts[0];
  return (
    <div style={{ padding: `28px ${sp}px 0` }}>
      <div onClick={onOpenRank} style={{ cursor: "pointer" }}>
        <Eyebrow theme={th}>{t("overallRank")}</Eyebrow>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 8,
            marginTop: 8,
          }}
        >
          <span
            style={{
              fontFamily: th.font.display,
              fontWeight: th.font.displayWeight,
              fontSize: 84,
              letterSpacing: th.font.displayLetter,
              lineHeight: 0.9,
              color: th.fg,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {overall.toFixed(2)}
          </span>
          <span
            style={{
              fontFamily: th.font.body,
              fontSize: 18,
              fontWeight: 500,
              color: th.fgMuted,
            }}
          >
            ×
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginTop: 12,
          }}
        >
          <TierChip tier={overallTier} theme={th} label={t(overallTier.key)} />
          <span style={{ fontSize: 12, color: th.fgMuted }}>{t("ofBw")}</span>
        </div>
        <div style={{ marginTop: 16 }}>
          <TierBadgeData tier={overallTier} ratio={overall} theme={th} />
        </div>
      </div>

      <div style={{ height: 1, background: th.border, margin: "24px 0" }} />

      <div
        style={{ display: "flex", justifyContent: "space-between", gap: 16 }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              color: th.fgMuted,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {t("bodyWeight")}
          </div>
          <div
            style={{
              fontFamily: th.font.mono,
              fontSize: 22,
              fontWeight: 600,
              marginTop: 4,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {profile.weight}{" "}
            <span style={{ fontSize: 13, color: th.fgMuted }}>kg</span>
          </div>
        </div>
        <div>
          <div
            style={{
              fontSize: 11,
              color: th.fgMuted,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {t("height")}
          </div>
          <div
            style={{
              fontFamily: th.font.mono,
              fontSize: 22,
              fontWeight: 600,
              marginTop: 4,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {profile.height}{" "}
            <span style={{ fontSize: 13, color: th.fgMuted }}>cm</span>
          </div>
        </div>
        <div>
          <div
            style={{
              fontSize: 11,
              color: th.fgMuted,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {t("activity")}
          </div>
          <div
            style={{
              fontFamily: th.font.body,
              fontSize: 18,
              fontWeight: 600,
              marginTop: 4,
              textTransform: "capitalize",
            }}
          >
            {t(profile.activity)}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <GoalCard
          theme={th}
          t={t}
          goal={goal}
          profile={profile}
          onSetGoal={onSetGoal}
          compact
        />
      </div>
      <div style={{ marginTop: 12 }}>
        <LatestWorkoutCard
          theme={th}
          t={t}
          last={last}
          onLogWorkout={onLogWorkout}
        />
      </div>
    </div>
  );
}

function DashStyleC({
  theme: th,
  t,
  profile,
  goal,
  workouts,
  overall,
  overallTier,
  onSetGoal,
  onLogWorkout,
  onOpenRank,
}: StyleProps) {
  const sp = th.density.screenPad;
  const last = workouts[0];
  return (
    <div style={{ padding: `20px ${sp}px 0` }}>
      <div
        onClick={onOpenRank}
        style={{
          background: overallTier.hex,
          color: "#0A0A0A",
          borderRadius: 28,
          padding: 22,
          position: "relative",
          overflow: "hidden",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                opacity: 0.7,
              }}
            >
              Tier {overallTier.sym} · {t("overallRank")}
            </div>
            <div
              style={{
                fontFamily: th.font.display,
                fontWeight: th.font.displayWeight,
                fontSize: 44,
                lineHeight: 0.95,
                letterSpacing: th.font.displayLetter,
                marginTop: 10,
              }}
            >
              {t(overallTier.key)}
            </div>
          </div>
          <Icon name="chevronRight" size={22} color="#0A0A0A" />
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 8,
            marginTop: 22,
            fontFamily: th.font.mono,
          }}
        >
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {overall.toFixed(2)}×
          </span>
          <span
            style={{
              fontSize: 12,
              opacity: 0.7,
              fontFamily: th.font.body,
              fontWeight: 600,
            }}
          >
            {t("ofBw")}
          </span>
        </div>
      </div>

      <div
        style={{
          marginTop: 12,
          display: "flex",
          background: th.bgElev,
          borderRadius: 20,
          border: `0.5px solid ${th.border}`,
        }}
      >
        {[
          { l: t("bodyWeight"), v: profile.weight, u: "kg" },
          { l: t("height"), v: profile.height, u: "cm" },
          { l: t("age"), v: profile.age, u: t("years") },
        ].map((s, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              padding: "14px 12px",
              textAlign: "center",
              borderLeft: i > 0 ? `0.5px solid ${th.border}` : "none",
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: th.fgMuted,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {s.l}
            </div>
            <div
              style={{
                fontFamily: th.font.mono,
                fontSize: 18,
                fontWeight: 600,
                marginTop: 4,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {s.v}
              <span style={{ fontSize: 11, color: th.fgMuted, marginLeft: 2 }}>
                {s.u}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12 }}>
        <GoalCard
          theme={th}
          t={t}
          goal={goal}
          profile={profile}
          onSetGoal={onSetGoal}
        />
      </div>
      <div style={{ marginTop: 12 }}>
        <LatestWorkoutCard
          theme={th}
          t={t}
          last={last}
          onLogWorkout={onLogWorkout}
        />
      </div>
    </div>
  );
}

function GoalCard({
  theme: th,
  t,
  goal,
  profile,
  onSetGoal,
  compact,
}: {
  theme: Theme;
  t: TFunction;
  goal: Goal | null;
  profile: Profile;
  onSetGoal: () => void;
  compact?: boolean;
}) {
  if (!goal) {
    return (
      <Card
        theme={th}
        onClick={onSetGoal}
        style={{
          border: `1.5px dashed ${th.borderStrong}`,
          background: "transparent",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            background: th.accent,
            color: th.accentOn,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="target" size={22} strokeWidth={2.2} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: th.fg }}>
            {t("setGoal")}
          </div>
          <div style={{ fontSize: 12, color: th.fgMuted, marginTop: 2 }}>
            {t("setGoalSub")}
          </div>
        </div>
        <Icon name="chevronRight" size={18} color={th.fgSubtle} />
      </Card>
    );
  }

  const pct = Math.max(0, Math.min(1, goal.progress));
  const isLose = goal.type === "lose";

  return (
    <Card theme={th}>
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <div>
          <Eyebrow theme={th}>
            {t("goal")} · {isLose ? t("loseWeight") : t("gainWeight")}
          </Eyebrow>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 8,
              marginTop: 8,
            }}
          >
            <span
              style={{
                fontFamily: th.font.mono,
                fontSize: 22,
                fontWeight: 600,
                color: th.fgMuted,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {profile.weight}
            </span>
            <Icon name="arrowDown" size={14} color={th.fgMuted} />
            <span
              style={{
                fontFamily: th.font.display,
                fontWeight: th.font.displayWeight,
                fontSize: 32,
                letterSpacing: th.font.displayLetter,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {goal.targetWeight}
              <span
                style={{
                  fontSize: 14,
                  color: th.fgMuted,
                  marginLeft: 4,
                  fontFamily: th.font.body,
                  fontWeight: 500,
                }}
              >
                kg
              </span>
            </span>
          </div>
        </div>
        <ProgressRing value={pct} theme={th} size={64} stroke={6}>
          <div
            style={{
              fontFamily: th.font.mono,
              fontSize: 14,
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {Math.round(pct * 100)}%
          </div>
        </ProgressRing>
      </div>
      {!compact && (
        <div
          style={{
            marginTop: 18,
            paddingTop: 14,
            borderTop: `0.5px solid ${th.border}`,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 10,
          }}
        >
          <Stat theme={th} label={t("daysLeft")} value={goal.daysLeft} mono />
          <Stat theme={th} label={t("kcalDay")} value={goal.kcalTarget} mono />
          <Stat theme={th} label="TDEE" value={goal.tdee} mono />
        </div>
      )}
    </Card>
  );
}

function Stat({
  theme: th,
  label,
  value,
  mono,
}: {
  theme: Theme;
  label: string;
  value: React.ReactNode;
  mono?: boolean;
}) {
  return (
    <div>
      <div
        style={{
          fontSize: 10,
          color: th.fgMuted,
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: mono ? th.font.mono : th.font.body,
          fontSize: 18,
          fontWeight: 600,
          marginTop: 4,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
      </div>
    </div>
  );
}

function LatestWorkoutCard({
  theme: th,
  t,
  last,
  onLogWorkout,
}: {
  theme: Theme;
  t: TFunction;
  last?: Workout;
  onLogWorkout: () => void;
}) {
  if (!last) {
    return (
      <Card
        theme={th}
        onClick={onLogWorkout}
        style={{ display: "flex", alignItems: "center", gap: 14 }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            background: th.dark
              ? "rgba(255,255,255,0.06)"
              : "rgba(10,10,10,0.04)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="dumbbell" size={22} color={th.fg} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 600 }}>
            {t("noWorkoutsYet")}
          </div>
          <div style={{ fontSize: 12, color: th.fgMuted, marginTop: 2 }}>
            {t("startLogging")}
          </div>
        </div>
        <Icon name="chevronRight" size={18} color={th.fgSubtle} />
      </Card>
    );
  }
  const totalReps = last.sets.reduce((a, s) => a + Number(s.reps || 0), 0);
  const setCount = last.sets.length;
  const heaviest = Math.max(...last.sets.map((s) => Number(s.weight) || 0));
  return (
    <Card theme={th}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <Eyebrow theme={th}>{t("latestWorkout")}</Eyebrow>
        <span style={{ fontSize: 11, color: th.fgSubtle }}>
          {timeAgo(last.timestamp, t)}
        </span>
      </div>
      <div
        style={{
          fontFamily: th.font.display,
          fontWeight: th.font.displayWeight,
          fontSize: 24,
          letterSpacing: th.font.displayLetter,
        }}
      >
        {last.exercise}
      </div>
      <div
        style={{
          marginTop: 14,
          display: "flex",
          gap: 14,
          fontFamily: th.font.mono,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        <span>
          <b style={{ fontWeight: 700, fontSize: 17 }}>{heaviest}</b>
          <span style={{ color: th.fgMuted, fontSize: 12, marginLeft: 3 }}>
            kg
          </span>
        </span>
        <span style={{ color: th.fgMuted }}>·</span>
        <span>
          <b style={{ fontWeight: 700, fontSize: 17 }}>{setCount}</b>
          <span style={{ color: th.fgMuted, fontSize: 12, marginLeft: 3 }}>
            {t("sets")}
          </span>
        </span>
        <span style={{ color: th.fgMuted }}>·</span>
        <span>
          <b style={{ fontWeight: 700, fontSize: 17 }}>{totalReps}</b>
          <span style={{ color: th.fgMuted, fontSize: 12, marginLeft: 3 }}>
            {t("reps")}
          </span>
        </span>
      </div>
    </Card>
  );
}

import React from "react";
