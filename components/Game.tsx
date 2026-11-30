"use client";

import { useCallback, useEffect, useState } from "react";
import { DebriefCard } from "./DebriefCard";
import { IntakeScreen } from "./IntakeScreen";
import { PlayScreen } from "./PlayScreen";
import { WelcomeScreen, type VideoInfo } from "./WelcomeScreen";
import { isFinished, stepForWeek } from "@/lib/engine";
import type { FillContext } from "@/lib/fill";
import {
  deleteAllData,
  EMPTY_PROFILE,
  loadProfile,
  saveProfile,
  withCurrent,
  withFinishedRun,
  withName,
  type Profile,
  type Run,
} from "@/lib/profile";
import { getScenario, SCENARIOS } from "@/lib/scenarios";
import type { Samples } from "@/lib/samples";
import { LanguageSwitch } from "./LanguageSwitch";
import { LocaleProvider, useLocale } from "./LocaleProvider";
import type { GameState, Role } from "@/lib/types";

type Screen =
  | { kind: "start" }
  | { kind: "intake" }
  | { kind: "play"; role: Role; run: number; initial?: GameState }
  | { kind: "debrief"; role: Role; state: GameState };

export function Game({ samples, video }: { samples: Samples; video: VideoInfo }) {
  return (
    <LocaleProvider>
      <GameScreens samples={samples} video={video} />
    </LocaleProvider>
  );
}

/** A saved game is resumable only if it still fits the current scenario content. */
function resumable(p: Profile): Profile["current"] {
  const c = p.current;
  if (!c) return undefined;
  const sc = SCENARIOS[c.role];
  if (isFinished(c.state, sc) || !stepForWeek(sc, c.state.week)) return undefined;
  return c;
}

function GameScreens({ samples, video }: { samples: Samples; video: VideoInfo }) {
  const { locale } = useLocale();
  const [screen, setScreen] = useState<Screen>({ kind: "start" });
  const [context, setContext] = useState<FillContext>({});
  const [lastRole, setLastRole] = useState<Role | undefined>();
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);

  // Load the on-device profile after hydration.
  useEffect(() => {
    let p = loadProfile();
    // A game that was finished but not yet recorded (e.g. tab closed on the last step) becomes a run.
    const c = p.current;
    if (c && isFinished(c.state, SCENARIOS[c.role])) p = withFinishedRun(p, c, new Date());
    p = { ...p, current: resumable(p) };
    saveProfile(p);
    setProfile(p);
  }, []);

  const update = useCallback((change: (p: Profile) => Profile) => {
    setProfile((prev) => {
      const next = change(prev);
      saveProfile(next);
      return next;
    });
  }, []);

  function startPlay(role: Role, domain: string | undefined, initial?: GameState) {
    setContext({ domain });
    setLastRole(role);
    setScreen({ kind: "play", role, run: Date.now(), initial });
  }

  const current = profile.current;

  // Each new screen starts at the top of the page.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [screen]);

  return (
    <main className="px-4 sm:px-6">
      <div className="mx-auto flex max-w-5xl justify-end pt-3">
        <LanguageSwitch />
      </div>
      {screen.kind === "start" && (
        <WelcomeScreen
          profile={profile}
          video={video}
          onStart={(name) => {
            update((p) => withName(p, name));
            setScreen({ kind: "intake" });
          }}
          onContinue={() => current && startPlay(current.role, current.domain, current.state)}
          onOpenRun={(run: Run) => {
            setContext({ domain: run.domain });
            setScreen({ kind: "debrief", role: run.role, state: run.state });
          }}
          onDeleteData={() => {
            deleteAllData();
            setProfile(EMPTY_PROFILE);
          }}
        />
      )}
      {screen.kind === "intake" && (
        <IntakeScreen
          samples={samples}
          initialRole={lastRole}
          onBack={() => setScreen({ kind: "start" })}
          onPlay={(role, domain) => startPlay(role, domain ?? undefined)}
        />
      )}
      {screen.kind === "play" && (
        <PlayScreen
          key={screen.run}
          scenario={getScenario(screen.role, locale)}
          context={context}
          initial={screen.initial}
          onProgress={(state) =>
            update((p) =>
              withCurrent(p, {
                role: screen.role,
                domain: context.domain,
                startedAt: p.current?.role === screen.role ? p.current.startedAt : new Date().toISOString(),
                state,
              }),
            )
          }
          onFinish={(state) => {
            update((p) => withFinishedRun(p, { role: screen.role, domain: context.domain, state }));
            setScreen({ kind: "debrief", role: screen.role, state });
          }}
        />
      )}
      {screen.kind === "debrief" && (
        <DebriefCard
          scenario={getScenario(screen.role, locale)}
          state={screen.state}
          context={context}
          onReplay={() => startPlay(screen.role, context.domain)}
          onAnotherRole={() => setScreen({ kind: "intake" })}
          onHome={() => setScreen({ kind: "start" })}
        />
      )}
    </main>
  );
}
