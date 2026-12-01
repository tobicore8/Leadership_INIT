"use client";

import { useCallback, useEffect, useState } from "react";
import { ChapterSummary } from "./ChapterSummary";
import { PlayScreen } from "./PlayScreen";
import { StartPage, type VideoInfo } from "./StartPage";
import { isOver } from "@/lib/engine";
import {
  deleteAllData,
  EMPTY_PROFILE,
  hasProgress,
  loadProfile,
  saveProfile,
  withCurrent,
  withEnvironment,
  withFinishedRun,
  withIntroSeen,
  type Profile,
  type Run,
} from "@/lib/profile";
import { CHAPTERS, chapterFor, getChapter } from "@/lib/scenarios";
import { LanguageSwitch } from "./LanguageSwitch";
import { LocaleProvider, useLocale } from "./LocaleProvider";
import type { Environment, GameState } from "@/lib/types";

type Screen =
  | { kind: "start" }
  | { kind: "play"; chapterId: string; run: number; initial?: GameState }
  | { kind: "summary"; chapterId: string; state: GameState };

export function Game({ video }: { video: VideoInfo }) {
  return (
    <LocaleProvider>
      <GameScreens video={video} />
    </LocaleProvider>
  );
}

/** A saved game is resumable only if its chapter still exists and fits the current content. */
function resumable(p: Profile): Profile["current"] {
  const c = p.current;
  if (!c || isOver(c.state)) return undefined;
  const def = CHAPTERS.find((d) => d.id === c.chapterId);
  if (!def || c.state.index >= def.scenarios.length + def.floating.length) return undefined;
  return c;
}

function GameScreens({ video }: { video: VideoInfo }) {
  const { locale, t } = useLocale();
  const [screen, setScreen] = useState<Screen>({ kind: "start" });
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);
  const [environment, setEnvironment] = useState<Environment>("office");
  // The intro is open for first-time visitors; returning players open it via a link.
  const [introOpen, setIntroOpen] = useState(true);

  // Load the on-device profile after hydration.
  useEffect(() => {
    let p = loadProfile();
    // A game that ended but was not yet recorded (e.g. tab closed on the last step) becomes a run.
    const c = p.current;
    if (c && isOver(c.state)) p = withFinishedRun(p, c, new Date());
    p = { ...p, current: resumable(p) };
    saveProfile(p);
    setProfile(p);
    if (p.environment) setEnvironment(p.environment);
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

  function startPlay(chapterId: string, initial?: GameState) {
    setIntroOpen(false);
    setScreen({ kind: "play", chapterId, run: Date.now(), initial });
  }

  const titleOf = (chapterId: string) => {
    const def = CHAPTERS.find((c) => c.id === chapterId);
    return def ? t.roleCards[def.environment][def.level].title : chapterId;
  };
  const current = profile.current;

  return (
    <main className="px-4 sm:px-6">
      <header className="mx-auto flex max-w-5xl items-center justify-between gap-4 pt-3">
        <span className="text-base font-bold tracking-tight">{t.appTitle}</span>
        <LanguageSwitch />
      </header>
      {screen.kind === "start" && (
        <StartPage
          profile={profile}
          video={video}
          environment={environment}
          onEnvironment={(e) => {
            setEnvironment(e);
            update((p) => withEnvironment(p, e));
          }}
          returning={hasProgress(profile)}
          showIntro={introOpen}
          onToggleIntro={() => setIntroOpen((o) => !o)}
          onIntroEnded={() => update(withIntroSeen)}
          onChooseRole={(env, level) => startPlay(chapterFor(env, level).id)}
          onContinue={() => current && startPlay(current.chapterId, current.state)}
          onOpenRun={(run: Run) => setScreen({ kind: "summary", chapterId: run.chapterId, state: run.state })}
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
          chapter={getChapter(screen.chapterId, locale)}
          title={titleOf(screen.chapterId)}
          initial={screen.initial}
          onProgress={(state) =>
            update((p) =>
              withCurrent(p, {
                chapterId: screen.chapterId,
                startedAt: p.current?.chapterId === screen.chapterId ? p.current.startedAt : new Date().toISOString(),
                state,
              }),
            )
          }
          onFinish={(state) => {
            update((p) => withFinishedRun(p, { chapterId: screen.chapterId, state }));
            setScreen({ kind: "summary", chapterId: screen.chapterId, state });
          }}
          onBack={() => setScreen({ kind: "start" })}
        />
      )}
      {screen.kind === "summary" && (
        <ChapterSummary
          chapter={getChapter(screen.chapterId, locale)}
          title={titleOf(screen.chapterId)}
          state={screen.state}
          onReplay={() => startPlay(screen.chapterId)}
          onAnotherRole={() => setScreen({ kind: "start" })}
        />
      )}
    </main>
  );
}
