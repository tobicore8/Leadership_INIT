"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { hasData, type Profile, type Run } from "@/lib/profile";
import { getScenario } from "@/lib/scenarios";
import { useLocale } from "./LocaleProvider";
import { Button, Card } from "./ui";

/** Intro video bundled under public/video (detected at build time). */
export interface VideoInfo {
  src?: string;
  /** Locales that have a subtitle file public/video/intro.<locale>.vtt */
  subtitles: Locale[];
}

const MAX_RUNS_SHOWN = 5;

export function WelcomeScreen({
  profile,
  video,
  onStart,
  onContinue,
  onOpenRun,
  onDeleteData,
}: {
  profile: Profile;
  video: VideoInfo;
  onStart: (name: string) => void;
  onContinue: () => void;
  onOpenRun: (run: Run) => void;
  onDeleteData: () => void;
}) {
  const { t, locale } = useLocale();
  const nameId = useId();
  const [name, setName] = useState(profile.name ?? "");
  // The profile loads after hydration; take over the saved name once it arrives.
  useEffect(() => setName(profile.name ?? ""), [profile.name]);

  const returning = hasData(profile);
  const current = profile.current;
  const dateFmt = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" });

  return (
    <div className="mx-auto max-w-5xl py-8">
      <header className="text-center">
        <p className="text-lg font-semibold text-accent">{t.welcomeCongrats}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{t.appTitle}</h1>
        <blockquote className="mt-4 space-y-1">
          <p className="text-2xl" lang="zh">
            {t.proverbOriginal}
          </p>
          <p className="text-lg italic">{t.proverb}</p>
          <p className="text-muted">{t.proverbGloss}</p>
        </blockquote>
      </header>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_380px]">
        {/* Left: why and what */}
        <div className="order-2 flex flex-col gap-5 lg:order-1">
          <Card>
            <h2 className="text-lg font-semibold">{t.challengeTitle}</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {t.challengePoints.map((p) => (
                <li key={p} className="border-l-4 border-accent pl-3">
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">{t.challengeSource}</p>
          </Card>
          <Card>
            <h2 className="text-lg font-semibold">{t.purposeTitle}</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {t.purposePoints.map((p) => (
                <li key={p} className="border-l-4 border-water pl-3">
                  {p}
                </li>
              ))}
            </ul>
          </Card>
          <VideoSlot video={video} />
        </div>

        {/* Right: start / continue */}
        <div className="order-1 flex flex-col gap-5 lg:order-2">
          {returning && (
            <Card>
              <h2 className="text-xl font-bold">{t.welcomeBack(profile.name)}</h2>
              {current && (
                <div className="mt-3 rounded-lg bg-paper p-3">
                  <p className="text-sm font-medium text-muted">{t.continueTitle}</p>
                  <p className="font-semibold">{t.continueRun(getScenario(current.role, locale).title, current.state.week)}</p>
                  <Button className="mt-3" onClick={onContinue}>
                    {t.continueButton}
                  </Button>
                </div>
              )}
              {profile.runs.length > 0 && (
                <>
                  <h3 className="mt-4 text-sm font-semibold uppercase tracking-wide text-muted">{t.pastRuns}</h3>
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {profile.runs.slice(0, MAX_RUNS_SHOWN).map((run) => (
                      <li key={run.id}>
                        <button
                          type="button"
                          onClick={() => onOpenRun(run)}
                          className="w-full rounded-md border border-line bg-paper px-3 py-2 text-left text-sm hover:border-water"
                        >
                          <span className="block font-semibold">{getScenario(run.role, locale).title}</span>
                          <span className="block text-muted">
                            {dateFmt.format(new Date(run.finishedAt))} ·{" "}
                            <span className={run.state.capsized ? "text-down" : "text-up"}>
                              {run.state.capsized ? t.runOutcome.capsized : t.runOutcome.afloat}
                            </span>{" "}
                            · {run.state.history.map((c) => c.optionId).join(" → ")}
                          </span>
                          <span className="sr-only">{t.openDebrief}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(t.deleteConfirm)) onDeleteData();
                }}
                className="mt-4 text-sm font-semibold text-down underline-offset-2 hover:underline"
              >
                {t.deleteData}
              </button>
            </Card>
          )}

          <Card>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onStart(name);
              }}
            >
              <label htmlFor={nameId} className="font-semibold">
                {t.nameLabel}
              </label>
              <input
                id={nameId}
                value={name}
                maxLength={40}
                autoComplete="given-name"
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full rounded-lg border border-line bg-paper px-3 py-2 text-base"
              />
              <Button type="submit" className="mt-4 w-full" variant={current ? "secondary" : "primary"}>
                {t.start}
              </Button>
              <p className="mt-3 text-xs text-muted">{t.privacyNote}</p>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}

function VideoSlot({ video }: { video: VideoInfo }) {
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
  }, [locale, video.src]);

  if (!video.src) {
    return (
      <div
        className="flex aspect-video items-center justify-center rounded-xl border-2 border-dashed border-line text-muted"
        role="img"
        aria-label={t.videoPlaceholder}
      >
        {t.videoPlaceholder}
      </div>
    );
  }
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-card">
      {/* No autoplay; subtitles in the current language are on by default. */}
      <video ref={ref} controls preload="metadata" className="block aspect-video w-full bg-black" aria-label={t.videoTitle}>
        <source src={video.src} type="video/mp4" />
        {video.subtitles.map((l) => (
          <track key={l} kind="subtitles" srcLang={l} src={`/video/intro.${l}.vtt`} label={l.toUpperCase()} default={l === locale} />
        ))}
      </video>
    </figure>
  );
}
