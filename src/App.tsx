import React from "react";
import type {
  Profile,
  Goal,
  Workout,
  Ranking,
  RouteKey,
  ModalKey,
  AccentKey,
  Lang,
  DashStyle,
  RankStyle,
} from "./types";
import { buildTheme, ACCENTS } from "./lib/tokens";
import { useT } from "./lib/i18n";
import { useTweaks } from "./hooks/useTweaks";
import { TabBar } from "./components/ui";
import {
  TweaksPanel,
  TweakSection,
  TweakToggle,
  TweakSelect,
  TweakRadio,
} from "./components/tweaks/TweaksPanel";
import { Onboarding } from "./screens/OnboardingScreen";
import { Dashboard } from "./screens/DashboardScreen";
import { GoalFlow } from "./screens/GoalFlowScreen";
import { LogScreen } from "./screens/LogScreen";
import { HistoryScreen } from "./screens/HistoryScreen";
import { RankScreen } from "./screens/RankScreen";
import { SettingsScreen } from "./screens/SettingsScreen";

const LS = {
  profile: "po_profile",
  workouts: "po_workouts",
  goal: "po_goal",
  ranking: "po_ranking",
} as const;

function loadLS<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function saveLS(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage unavailable (sandboxed iframe, private mode, etc.)
  }
}

const EMPTY_RANKING: Ranking = {
  bench: 0,
  squat: 0,
  deadlift: 0,
  ratios: { bench: 0, squat: 0, deadlift: 0 },
  overallRatio: 0,
  updatedAt: 0,
};

const TWEAK_DEFAULTS = {
  dark: false,
  accent: "electric" as AccentKey,
  type: "sans" as const,
  density: "regular" as const,
  rankStyle: "game" as RankStyle,
  dashStyle: "a" as DashStyle,
  lang: "en" as Lang,
  skipOnboarding: true,
};

export default function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const theme = React.useMemo(() => buildTheme(tweaks), [tweaks]);
  const t = useT(tweaks.lang);

  const [profile, setProfile] = React.useState<Profile | null>(() =>
    loadLS<Profile>(LS.profile),
  );
  const [workouts, setWorkouts] = React.useState<Workout[]>(
    () => loadLS<Workout[]>(LS.workouts) ?? [],
  );
  const [goal, setGoal] = React.useState<Goal | null>(() =>
    loadLS<Goal>(LS.goal),
  );
  const [ranking, setRanking] = React.useState<Ranking>(
    () => loadLS<Ranking>(LS.ranking) ?? EMPTY_RANKING,
  );

  const [route, setRoute] = React.useState<RouteKey>(() =>
    profile !== null ? "dashboard" : "onboarding",
  );
  const [modal, setModal] = React.useState<ModalKey>(null);

  const handleOnboardingComplete = (p: Profile) => {
    saveLS(LS.profile, p);
    setProfile(p);
    setRoute("dashboard");
  };

  const handleSetGoal = (g: Goal) => {
    saveLS(LS.goal, g);
    setGoal(g);
    setModal(null);
  };

  const handleLogWorkout = (w: Workout) => {
    const updated = [w, ...workouts];
    saveLS(LS.workouts, updated);
    setWorkouts(updated);
    setModal(null);
    setRoute("dashboard");
  };

  const handleUpdateRanking = (r: Ranking) => {
    saveLS(LS.ranking, r);
    setRanking(r);
  };

  const handleResetData = () => {
    Object.values(LS).forEach((k) => localStorage.removeItem(k));
    setProfile(null);
    setWorkouts([]);
    setGoal(null);
    setRanking(EMPTY_RANKING);
    setRoute("onboarding");
  };

  const renderRoute = () => {
    if (route === "onboarding") {
      return (
        <Onboarding
          theme={theme}
          t={t}
          lang={tweaks.lang}
          onLangChange={(v) => setTweak("lang", v)}
          onComplete={handleOnboardingComplete}
        />
      );
    }
    if (route === "dashboard") {
      return (
        <Dashboard
          theme={theme}
          t={t}
          profile={profile!}
          goal={goal}
          workouts={workouts}
          ranking={ranking}
          dashStyle={tweaks.dashStyle}
          rankStyle={tweaks.rankStyle}
          onSetGoal={() => setModal("goal")}
          onLogWorkout={() => setModal("log")}
          onOpenRank={() => setRoute("rank")}
        />
      );
    }
    if (route === "history") {
      return <HistoryScreen theme={theme} t={t} workouts={workouts} />;
    }
    if (route === "rank") {
      return (
        <RankScreen
          theme={theme}
          t={t}
          profile={profile!}
          ranking={ranking}
          rankStyle={tweaks.rankStyle}
          onUpdateRanking={handleUpdateRanking}
        />
      );
    }
    if (route === "settings") {
      return (
        <SettingsScreen
          theme={theme}
          t={t}
          lang={tweaks.lang}
          onLang={(v) => setTweak("lang", v)}
          dark={tweaks.dark}
          onDark={(v) => setTweak("dark", v)}
          accent={tweaks.accent}
          onAccent={(v) => setTweak("accent", v)}
          dashStyle={tweaks.dashStyle}
          onDashStyle={(v) => setTweak("dashStyle", v)}
          rankStyle={tweaks.rankStyle}
          onRankStyle={(v) => setTweak("rankStyle", v)}
          onResetData={handleResetData}
        />
      );
    }
    return null;
  };

  const showTabBar = route !== "onboarding" && !modal;

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        background: theme.bg,
        color: theme.fg,
        fontFamily: theme.font.body,
        overflowX: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: 600,
          margin: "0 auto",
          position: "relative",
          minHeight: "100vh",
        }}
      >
        {renderRoute()}

        {modal === "goal" && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 40,
              background: theme.bg,
              overflowY: "auto",
            }}
          >
            <GoalFlow
              theme={theme}
              t={t}
              profile={profile!}
              onCancel={() => setModal(null)}
              onComplete={handleSetGoal}
            />
          </div>
        )}
        {modal === "log" && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 40,
              background: theme.bg,
              overflowY: "auto",
            }}
          >
            <LogScreen
              theme={theme}
              t={t}
              onCancel={() => setModal(null)}
              onSave={handleLogWorkout}
            />
          </div>
        )}

        {showTabBar && (
          <TabBar
            theme={theme}
            t={t}
            active={route}
            onChange={(r) => {
              if (r === "log") setModal("log");
              else setRoute(r as RouteKey);
            }}
          />
        )}
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme" />
        <TweakToggle
          label="Dark mode"
          value={tweaks.dark}
          onChange={(v) => setTweak("dark", v)}
        />
        <TweakSelect
          label="Accent"
          value={tweaks.accent}
          options={Object.entries(ACCENTS).map(([v, a]) => ({
            value: v,
            label: (a as { name: string }).name,
          }))}
          onChange={(v) => setTweak("accent", v as AccentKey)}
        />
        <TweakSection label="Type" />
        <TweakRadio
          label="Family"
          value={tweaks.type}
          options={[
            { value: "sans", label: "Sans" },
            { value: "display", label: "Display" },
            { value: "serif", label: "Serif" },
          ]}
          onChange={(v) => setTweak("type", v as "sans" | "display" | "serif")}
        />
        <TweakSection label="Layout" />
        <TweakRadio
          label="Density"
          value={tweaks.density}
          options={[
            { value: "compact", label: "Compact" },
            { value: "regular", label: "Regular" },
            { value: "spacious", label: "Spacious" },
          ]}
          onChange={(v) =>
            setTweak("density", v as "compact" | "regular" | "spacious")
          }
        />
        <TweakRadio
          label="Dashboard"
          value={tweaks.dashStyle}
          options={[
            { value: "a", label: "A · Hero" },
            { value: "b", label: "B · Editorial" },
            { value: "c", label: "C · Bold" },
          ]}
          onChange={(v) => setTweak("dashStyle", v as DashStyle)}
        />
        <TweakRadio
          label="Rank style"
          value={tweaks.rankStyle}
          options={[
            { value: "game", label: "Badge" },
            { value: "editorial", label: "Type" },
            { value: "data", label: "Data" },
          ]}
          onChange={(v) => setTweak("rankStyle", v as RankStyle)}
        />
        <TweakSection label="Locale" />
        <TweakRadio
          label="Language"
          value={tweaks.lang}
          options={[
            { value: "en", label: "English" },
            { value: "th", label: "ไทย" },
          ]}
          onChange={(v) => setTweak("lang", v as Lang)}
        />
        <TweakSection label="Flow" />
        <TweakSelect
          label="Jump to"
          value={route}
          options={[
            { value: "onboarding", label: "Onboarding" },
            { value: "dashboard", label: "Dashboard" },
            { value: "history", label: "History" },
            { value: "rank", label: "Rank" },
            { value: "settings", label: "Settings" },
          ]}
          onChange={(v) => {
            setRoute(v as RouteKey);
            setModal(null);
          }}
        />
      </TweaksPanel>
    </div>
  );
}
