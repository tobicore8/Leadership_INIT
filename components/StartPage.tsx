"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { Profile, Run } from "@/lib/profile";
import { getScenario } from "@/lib/scenarios";
import type { Role } from "@/lib/types";
import { ROLES } from "@/lib/types";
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
  /** Has progress on this device (played, or watched the intro to the end). */
  returning: boolean;
  /** First visit: the video is shown. Returning players: hidden until they ask for it. */
  showIntro: boolean;
  onToggleIntro: () => void;
  onIntroEnded: () => void;
  onChooseRole: (role: Role) => void;
  onContinue: () => void;
  onOpenRun: (run: Run) => void;
  onDeleteData: () => void;
}) {
  const { t, locale } = useLocale();
  const current = profile.current;
  const dateFmt = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" });
  const hasStoredData = Boolean(profile.name || profile.introSeen || current || profile.runs.length);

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
            <span className="text-sm opacity-90">{t.continueScenario(getScenario(current.role, locale).title, current.state.week)}</span>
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
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {ROLES.map((r) => (
            <li key={r}>
              <button
                type="button"
                onClick={() => onChooseRole(r)}
                className="flex h-full w-full flex-col rounded-xl border-2 border-line bg-card p-5 text-left shadow-sm transition-colors hover:border-water"
              >
                <span className="text-lg font-bold">{t.roleCards[r].title}</span>
                <span className="mt-2 text-muted">{t.roleCards[r].conflict}</span>
                <span aria-hidden="true" className="mt-auto pt-3 text-xl font-bold text-water">
                  →
                </span>
              </button>
            </li>
          ))}
        </ul>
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
                  <span className="font-semibold">{getScenario(run.role, locale).title}</span>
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
  const [started, setStarted] = useState(false);

  // Show the subtitles of the current language, also after switching language.
  useEffect(() => {
    const tracks = ref.current?.textTracks;
    if (!tracks) return;
    for (let i = 0; i < tracks.length; i++) {
      const track = tracks[i]!;
      track.mode = track.language === locale ? "showing" : "disabled";
    }
  }, [locale, started]);

  return (
    <figure className="relative mx-auto mt-3 max-w-3xl overflow-hidden rounded-xl border border-line bg-black shadow-sm">
      {/* Still image with a play button; no autoplay. Controls appear once playing. */}
      <video
        ref={ref}
        controls={started}
        preload="metadata"
        poster={video.poster}
        playsInline
        onEnded={onEnded}
        onPlay={() => setStarted(true)}
        className="block aspect-video w-full"
        aria-label={t.videoTitle}
      >
        <source src={video.src} type="video/mp4" />
        {video.subtitles.map((l) => (
          <track key={l} kind="subtitles" srcLang={l} src={`/video/intro.${l}.vtt`} label={l.toUpperCase()} default={l === locale} />
        ))}
      </video>
      {!started && (
        <button
          type="button"
          onClick={() => {
            setStarted(true);
            void ref.current?.play();
          }}
          aria-label={t.playIntro}
          className="group absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="var(--color-water)" />
            </svg>
          </span>
        </button>
      )}
    </figure>
  );
}
