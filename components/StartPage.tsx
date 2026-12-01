"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import type { Profile, Run } from "@/lib/profile";
import { CHAPTERS, chapterFor } from "@/lib/scenarios";
import type { Environment, Level } from "@/lib/types";
import { ENVIRONMENTS, LEVELS } from "@/lib/types";
import { useLocale } from "./LocaleProvider";

/** Intro video bundled under public/video (detected at build time). */
export interface VideoInfo {
  src?: string;
  poster?: string;
  /** Locales that have a subtitle file public/video/intro.<locale>.vtt */
  subtitles: Locale[];
}

const MAX_RUNS_SHOWN = 5;

export function StartPage({
  profile,
  video,
  environment,
  onEnvironment,
  returning,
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
  /** Has progress on this device (played, or watched the intro to the end). */
  returning: boolean;
  /** First visit: the video is shown. Returning players: hidden until they ask for it. */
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

  return (
    <div className="mx-auto max-w-4xl pb-10">
      {/* Hero: the proverb */}
      <header className="pt-6 text-center">
        <h1 className="text-lg font-semibold uppercase tracking-[0.2em] text-muted">{t.appTitle}</h1>
        <p lang="zh" aria-label={`${t.heroLabel}: ${t.proverbOriginal}`} className="mt-4 text-5xl font-bold leading-tight sm:text-7xl">
          {/* Break only after the comma, never inside a half of the proverb. */}
          {t.proverbOriginal.split("，").map((part, i, all) => (
            <span key={i} className="inline-block whitespace-nowrap">
              {part}
              {i < all.length - 1 ? "，" : ""}
            </span>
          ))}
        </p>
        <p className="mt-4 text-xl italic sm:text-2xl">{t.proverb}</p>
        <p className="mt-2 text-lg text-muted">{t.proverbGloss}</p>
      </header>

      {/* Returning players: continue instead of the video */}
      {current && (
        <div className="mt-8 text-center">
          {profile.name && <p className="mb-2 font-semibold">{t.welcomeBack(profile.name)}</p>}
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex flex-col items-center rounded-xl bg-water px-6 py-3 text-white transition-colors hover:bg-water-deep"
          >
            <span className="text-lg font-semibold">{t.continueWhereLeft}</span>
            <span className="text-sm opacity-90">
              {t.continueScenario(chapterTitle(current.chapterId), current.state.index + 1, chapterLength(current.chapterId))}
            </span>
          </button>
        </div>
      )}

      {video.src && (
        <div className="mt-8">
          {returning && (
            <p className="text-center">
              <button
                type="button"
                aria-expanded={showIntro}
                onClick={onToggleIntro}
                className="text-sm font-semibold text-water underline underline-offset-2"
              >
                {showIntro ? t.hideIntro : t.watchIntroAgain}
              </button>
            </p>
          )}
          {showIntro && <IntroVideo video={video} onEnded={onIntroEnded} />}
        </div>
      )}

      {/* Role choice: one click starts the first scenario of that role */}
      <section aria-labelledby="where-now" className="mt-10">
        <h2 id="where-now" className="text-center text-2xl font-bold">
          {t.whereNow}
        </h2>
        <div role="group" aria-label={t.environmentLabel} className="mt-4 flex justify-center">
          <div className="inline-flex rounded-xl border border-line bg-card p-1">
            {ENVIRONMENTS.map((e) => (
              <button
                key={e}
                type="button"
                aria-pressed={environment === e}
                onClick={() => onEnvironment(e)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  environment === e ? "bg-water text-white" : "text-ink hover:bg-paper"
                }`}
              >
                {t.environments[e]}
              </button>
            ))}
          </div>
        </div>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {LEVELS.map((level) => {
            const card = t.roleCards[environment][level];
            const def = chapterFor(environment, level);
            return (
              <li key={`${environment}-${level}`}>
                <button
                  type="button"
                  onClick={() => onChooseRole(environment, level)}
                  className="flex h-full w-full flex-col rounded-xl border-2 border-line bg-card p-5 text-left shadow-sm transition-colors hover:border-water"
                >
                  <span className="text-lg font-bold">{card.title}</span>
                  <span className="mt-2 text-muted">{card.conflict}</span>
                  <span className="mt-auto flex items-center justify-between pt-3">
                    <span className="text-sm text-muted">{t.scenarioCount(def.scenarios.length + def.floating.length)}</span>
                    <span aria-hidden="true" className="text-xl font-bold text-water">
                      →
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {environment === "shopfloor" && <p className="mt-3 text-center text-sm text-muted">{t.shopfloorTitlesNote}</p>}
      </section>

      <p className="mt-8 text-center text-lg font-semibold">{t.noGradeLine}</p>
      <p className="mt-2 text-center text-muted">{t.statLine}</p>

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
        <p>
          {t.sourcesLabel}: {t.statSource}
        </p>
        <p className="mt-1">{t.settingNote}</p>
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
    <figure className="mx-auto mt-3 max-w-3xl overflow-hidden rounded-xl border border-line bg-black shadow-sm">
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
