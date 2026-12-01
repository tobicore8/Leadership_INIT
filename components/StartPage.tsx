"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import type { Profile, Run } from "@/lib/profile";
import { CHAPTERS, chapterFor } from "@/lib/scenarios";
import type { Environment, Level } from "@/lib/types";
import { ENVIRONMENTS, LEVELS } from "@/lib/types";
import { chapterMinutes } from "@/lib/playtime";
import { Boat } from "./Boat";
import { useLocale } from "./LocaleProvider";

/** Intro video bundled under public/video (detected at build time). */
export interface VideoInfo {
  src?: string;
  poster?: string;
  /** Locales that have a subtitle file public/video/intro.<locale>.vtt */
  subtitles: Locale[];
  /** Length shown on the intro button, e.g. "0:32". */
  duration?: string;
}

const MAX_RUNS_SHOWN = 5;

/** The start page's boat: calm water, all metrics at 7. */
const CALM = { team: 7, standing: 7, result: 7 } as const;

export function StartPage({
  profile,
  video,
  environment,
  onEnvironment,
  showIntro,
  onToggleIntro,
  onIntroEnded,
  onChooseRole,
  onContinue,
  onOpenRun,
  onDeleteData,
}: {
  profile: Profile;
  video: VideoInfo;
  environment: Environment;
  onEnvironment: (e: Environment) => void;
  /** The intro video replaces the boat card (or the continue button) until hidden again. */
  showIntro: boolean;
  onToggleIntro: () => void;
  onIntroEnded: () => void;
  onChooseRole: (environment: Environment, level: Level) => void;
  onContinue: () => void;
  onOpenRun: (run: Run) => void;
  onDeleteData: () => void;
}) {
  const { t, locale } = useLocale();
  const current = profile.current;
  const dateFmt = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" });
  const hasStoredData = Boolean(profile.name || profile.introSeen || current || profile.runs.length);
  const chapterTitle = (chapterId: string) => {
    const def = CHAPTERS.find((c) => c.id === chapterId);
    return def ? t.roleCards[def.environment][def.level].title : chapterId;
  };
  const chapterLength = (chapterId: string) => {
    const def = CHAPTERS.find((c) => c.id === chapterId);
    return def ? def.scenarios.length + def.floating.length : 0;
  };
  const hasVideo = Boolean(video.src);
  const watchLabel = video.duration ? t.watchIntro(video.duration) : t.videoTitle;

  // Right hero column: the intro video, the continue button (game in progress) or the boat card.
  let slot: ReactNode;
  if (showIntro && hasVideo) {
    slot = (
      <div>
        <IntroVideo video={video} onEnded={onIntroEnded} />
        <p className="mt-1 text-right">
          <button type="button" onClick={onToggleIntro} className="text-sm font-semibold text-water underline underline-offset-2">
            {t.hideIntro}
          </button>
        </p>
      </div>
    );
  } else if (current) {
    slot = (
      <div className="flex flex-col items-start gap-2 sm:items-center">
        {profile.name && <p className="font-semibold">{t.welcomeBack(profile.name)}</p>}
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex w-full flex-col items-center rounded-xl bg-water px-6 py-3 text-white transition-colors hover:bg-water-deep"
        >
          <span className="text-lg font-semibold">{t.continueWhereLeft}</span>
          <span className="text-sm opacity-90">
            {t.continueScenario(chapterTitle(current.chapterId), current.state.index + 1, chapterLength(current.chapterId))}
          </span>
        </button>
        {hasVideo && (
          <button type="button" onClick={onToggleIntro} className="text-sm font-semibold text-water underline underline-offset-2">
            {t.watchIntroAgain}
          </button>
        )}
      </div>
    );
  } else {
    slot = (
      <>
        {/* Wide screens: calm boat with the intro button */}
        <div className="hidden rounded-xl border border-line bg-card p-3 shadow-sm sm:block">
          <div aria-hidden="true">
            <Boat metrics={CALM} capsized={false} />
          </div>
          {hasVideo && (
            <button
              type="button"
              onClick={onToggleIntro}
              className="mt-2 w-full rounded-lg bg-water px-4 py-2 font-semibold text-white transition-colors hover:bg-water-deep"
            >
              <span aria-hidden="true">▶ </span>
              {watchLabel}
            </button>
          )}
        </div>
        {/* Phones: just a link */}
        {hasVideo && (
          <button type="button" onClick={onToggleIntro} className="font-semibold text-water underline underline-offset-2 sm:hidden">
            <span aria-hidden="true">▶ </span>
            {watchLabel}
          </button>
        )}
      </>
    );
  }

  return (
    <div className="mx-auto max-w-5xl pb-10">
      {/* Phones: hero text → roles → intro link (continue button before the roles).
          sm+: hero text and the right column side by side, roles below. */}
      <div className="grid gap-x-8 gap-y-6 pt-5 sm:grid-cols-[minmax(0,1fr)_20rem] sm:items-center sm:gap-y-5 sm:pt-6">
        <div className="order-1">
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{t.heroTitle}</h1>
          <p className="mt-3 text-lg">{t.heroText}</p>
          <p className="mt-4 text-sm font-semibold">{t.proverbGloss}</p>
          <p className="mt-0.5 text-xs text-muted">
            <span lang="zh">{t.proverbOriginal}</span>
            <span className="sr-only"> ({t.heroLabel})</span> · {t.proverb}
          </p>
          <p className="mt-3 text-sm text-muted">{t.heroFacts}</p>
        </div>

        <div className={`${current && !showIntro ? "order-2" : "order-3"} sm:order-2`}>{slot}</div>

        {/* Role choice: one click starts the first scenario of that role */}
        <section aria-labelledby="where-work" className={`${current && !showIntro ? "order-3" : "order-2"} sm:order-3 sm:col-span-2`}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h2 id="where-work" className="text-xl font-bold">
              {t.whereNow}
            </h2>
            <div role="group" aria-labelledby="where-work" className="inline-flex rounded-xl border border-line bg-card p-1">
              {ENVIRONMENTS.map((e) => (
                <button
                  key={e}
                  type="button"
                  aria-pressed={environment === e}
                  onClick={() => onEnvironment(e)}
                  className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors ${
                    environment === e ? "bg-water text-white" : "text-ink hover:bg-paper"
                  }`}
                >
                  {t.environments[e]}
                </button>
              ))}
            </div>
          </div>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {LEVELS.map((level) => {
              const card = t.roleCards[environment][level];
              const minutes = chapterMinutes(chapterFor(environment, level));
              return (
                <li key={`${environment}-${level}`}>
                  <button
                    type="button"
                    onClick={() => onChooseRole(environment, level)}
                    className="flex h-full w-full flex-col rounded-xl border-2 border-line bg-card p-4 text-left shadow-sm transition-colors hover:border-water"
                  >
                    <span className="text-lg font-bold leading-snug">{card.title}</span>
                    <span className="mt-1.5 text-muted">{card.conflict}</span>
                    <span className="mt-auto flex items-center justify-between pt-3">
                      <span className="text-sm text-muted">
                        <span aria-hidden="true">{t.playTime(minutes)}</span>
                        <span className="sr-only">{t.playTimeLabel(minutes)}</span>
                      </span>
                      <span aria-hidden="true" className="text-xl font-bold text-water">
                        →
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {environment === "shopfloor" && <p className="mt-2 text-sm text-muted">{t.shopfloorTitlesNote}</p>}
        </section>
      </div>

      {profile.runs.length > 0 && (
        <section aria-labelledby="past-runs" className="mx-auto mt-10 max-w-xl">
          <h2 id="past-runs" className="text-sm font-semibold uppercase tracking-wide text-muted">
            {t.pastRuns}
          </h2>
          <ul className="mt-2 flex flex-col gap-1.5">
            {profile.runs.slice(0, MAX_RUNS_SHOWN).map((run) => (
              <li key={run.id}>
                <button
                  type="button"
                  onClick={() => onOpenRun(run)}
                  className="w-full rounded-md border border-line bg-card px-3 py-2 text-left text-sm hover:border-water"
                >
                  <span className="font-semibold">{chapterTitle(run.chapterId)}</span>
                  <span className="text-muted">
                    {" "}
                    · {dateFmt.format(new Date(run.finishedAt))} ·{" "}
                    <span className={run.state.capsized ? "text-down" : "text-up"}>
                      {run.state.capsized ? t.runOutcome.capsized : t.runOutcome.afloat}
                    </span>{" "}
                    · {run.state.history.map((c) => c.optionId).join(" → ")}
                  </span>
                  <span className="sr-only"> ({t.openDebrief})</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="mt-12 border-t border-line pt-4 text-xs text-muted">
        <p>{t.settingNote}</p>
        <p className="mt-1">{t.privacyNote}</p>
        {hasStoredData && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm(t.deleteConfirm)) onDeleteData();
            }}
            className="mt-1 font-semibold text-down underline underline-offset-2"
          >
            {t.deleteData}
          </button>
        )}
      </footer>
    </div>
  );
}

function IntroVideo({ video, onEnded }: { video: VideoInfo; onEnded: () => void }) {
  const { t, locale } = useLocale();
  const ref = useRef<HTMLVideoElement>(null);

  // Show the subtitles of the current language, also after switching language.
  useEffect(() => {
    const tracks = ref.current?.textTracks;
    if (!tracks) return;
    for (let i = 0; i < tracks.length; i++) {
      const track = tracks[i]!;
      track.mode = track.language === locale ? "showing" : "disabled";
    }
  }, [locale]);

  // The browser's own player: still image (poster) with its native play button, no autoplay.
  // Playback is started only by the browser's controls; no script calls play(), which Safari can refuse.
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-black shadow-sm">
      <video
        ref={ref}
        controls
        preload="metadata"
        poster={video.poster}
        playsInline
        onEnded={onEnded}
        className="block aspect-video w-full"
        aria-label={t.videoTitle}
      >
        <source src={video.src} type="video/mp4" />
        {video.subtitles.map((l) => (
          <track key={l} kind="subtitles" srcLang={l} src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/video/intro.${l}.vtt`} label={l.toUpperCase()} default={l === locale} />
        ))}
      </video>
    </figure>
  );
}
