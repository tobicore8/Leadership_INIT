"use client";

import { useCallback, useEffect, useState } from "react";
import { DebriefCard } from "./DebriefCard";
import { PlayScreen } from "./PlayScreen";
import { StartPage, type VideoInfo } from "./StartPage";
import { isFinished, stepForWeek } from "@/lib/engine";
import type { FillContext } from "@/lib/fill";
import {
  deleteAllData,
  EMPTY_PROFILE,
  hasProgress,
  loadProfile,
  saveProfile,
  withCurrent,
  withFinishedRun,
  withIntroSeen,
  type Profile,
  type Run,
} from "@/lib/profile";
import { getScenario, SCENARIOS } from "@/lib/scenarios";
import { LanguageSwitch } from "./LanguageSwitch";
import { LocaleProvider, useLocale } from "./LocaleProvider";
import type { GameState, Role } from "@/lib/types";

type Screen =
  | { kind: "start" }
  | { kind: "play"; role: Role; run: number; initial?: GameState }
  | { kind: "debrief"; role: Role; state: GameState };

export function Game({ video }: { video: VideoInfo }) {
  return (
    <LocaleProvider>
      <GameScreens video={video} />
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

function GameScreens({ video }: { video: VideoInfo }) {
  const { locale } = useLocale();
  const [screen, setScreen] = useState<Screen>({ kind: "start" });
  const [context, setContext] = useState<FillContext>({});
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);
  // The intro is open for first-time visitors; returning players open it via a link.
  const [introOpen, setIntroOpen] = useState(true);

  // Load the on-device profile after hydration.
  useEffect(() => {
    let p = loadProfile();
    // A game that was finished but not yet recorded (e.g. tab closed on the last step) becomes a run.
    const c = p.current;
    if (c && isFinished(c.state, SCENARIOS[c.role])) p = withFinishedRun(p, c, new Date());
    p = { ...p, current: resumable(p) };
    saveProfile(p);
    setProfile(p);
    setIntroOpen(!hasProgress(p));
  }, []);

  const update = useCallback((change: (p: Profile) => Profile) => {
    setProfile((prev) => {
      const next = change(prev);
      saveProfile(next);
      return next;
    });
  }, []);

  // Each new screen starts at the top of the page.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [screen]);

  function startPlay(role: Role, domain: string | undefined, initial?: GameState) {
    setContext({ domain });
    setIntroOpen(false);
    setScreen({ kind: "play", role, run: Date.now(), initial });
  }

  const current = profile.current;

  return (
    <main className="px-4 sm:px-6">
      <div className="mx-auto flex max-w-5xl justify-end pt-3">
        <LanguageSwitch />
      </div>
      {screen.kind === "start" && (
        <StartPage
          profile={profile}
          video={video}
          returning={hasProgress(profile)}
          showIntro={introOpen}
          onToggleIntro={() => setIntroOpen((o) => !o)}
          onIntroEnded={() => update(withIntroSeen)}
          onChooseRole={(role) => startPlay(role, undefined)}
          onContinue={() => current && startPlay(current.role, current.domain, current.state)}
          onOpenRun={(run: Run) => {
            setContext({ domain: run.domain });
            setScreen({ kind: "debrief", role: run.role, state: run.state });
          }}
          onDeleteData={() => {
            deleteAllData();
            setProfile(EMPTY_PROFILE);
            setIntroOpen(true);
          }}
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
          onAnotherRole={() => setScreen({ kind: "start" })}
        />
      )}
    </main>
  );
}
