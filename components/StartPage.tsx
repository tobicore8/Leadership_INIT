"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { chapterMinutes } from "@/lib/playtime";
import type { Profile, Run } from "@/lib/profile";
import { chapterLabel } from "@/lib/chapterTitle";
import { CHAPTERS, chaptersFor } from "@/lib/scenarios";
import type { ChapterDef, Environment, Level } from "@/lib/types";
import { ENVIRONMENTS, LEVELS } from "@/lib/types";
import { HeroWaves } from "./HeroWaves";
import { LanguageSwitch } from "./LanguageSwitch";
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

/** Shortest and longest estimated playing time over all roles, for the hero's meta line. */
const MINUTES = CHAPTERS.map(chapterMinutes);
const MIN_MINUTES = Math.min(...MINUTES);
const MAX_MINUTES = Math.max(...MINUTES);

const pillPrimary =
  "inline-flex min-h-12 items-center gap-2.5 rounded-full bg-ink px-[22px] py-3 text-left text-base font-semibold text-paper transition-colors hover:bg-water-deep";
const pillSecondary =
  "inline-flex min-h-12 items-center gap-2.5 rounded-full border-[1.5px] border-line px-5 py-2.5 text-left text-base font-semibold text-ink transition-colors hover:border-ink";

function ArrowDown() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
      <path d="M8 2v11M3 8.5 8 13l5-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight({ color = "currentColor" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
      <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BoatMark() {
  return (
    <svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true" className="shrink-0">
      <path d="M13 1 L13 15" stroke="#3b2f25" strokeWidth="1.6" />
      <path d="M14 2 L22 14 L14 14 Z" fill="#fbfaf7" stroke="#b9b2a4" />
      <path d="M12 4 L6 14 L12 14 Z" fill="var(--color-accent)" />
      <path d="M3 16 L23 16 L20 21 L6 21 Z" fill="#6b3f22" />
    </svg>
  );
}

export function StartPage({
  profile,
  video,
  environment,
  onEnvironment,
  onIntroEnded,
  onChooseChapter,
  onContinue,
  onOpenRun,
  onDeleteData,
}: {
  profile: Profile;
  video: VideoInfo;
  environment: Environment;
  onEnvironment: (e: Environment) => void;
  onIntroEnded: () => void;
  onChooseChapter: (chapterId: string) => void;
  onContinue: () => void;
  onOpenRun: (run: Run) => void;
  onDeleteData: () => void;
}) {
  const { t, locale } = useLocale();
  const current = profile.current;
  const dateFmt = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" });
  const hasStoredData = Boolean(profile.name || profile.introSeen || current || profile.runs.length);
  const chapterTitle = (chapterId: string) => chapterLabel(t, chapterId);
  const chapterLength = (chapterId: string) => {
    const def = CHAPTERS.find((c) => c.id === chapterId);
    return def ? def.scenarios.length + def.floating.length : 0;
  };

  // A role with several chapters opens a chapter list in place of the cards.
  const [openRole, setOpenRole] = useState<Level | null>(null);
  const roleCardRefs = useRef<Partial<Record<Level, HTMLButtonElement | null>>>({});
  const chapterListHeading = useRef<HTMLHeadingElement>(null);
  const returnFocusTo = useRef<Level | null>(null);
  useEffect(() => setOpenRole(null), [environment]);
  useEffect(() => {
    if (openRole) chapterListHeading.current?.focus();
    else if (returnFocusTo.current) {
      roleCardRefs.current[returnFocusTo.current]?.focus();
      returnFocusTo.current = null;
    }
  }, [openRole]);
  function chooseRole(level: Level) {
    const defs = chaptersFor(environment, level);
    if (defs.length === 1) onChooseChapter(defs[0]!.id);
    else setOpenRole(level);
  }
  function closeChapterList() {
    returnFocusTo.current = openRole;
    setOpenRole(null);
  }
  const playedChapters = new Set(profile.runs.map((r) => r.chapterId));

  // "Choose your role": scroll to the roles and move focus to their heading.
  const rolesHeading = useRef<HTMLHeadingElement>(null);
  function goToRoles() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("roles")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    rolesHeading.current?.focus({ preventScroll: true });
  }

  // Intro video in a native modal dialog: Esc closes it, focus returns to the button.
  const dialogRef = useRef<HTMLDialogElement>(null);
  const introButton = useRef<HTMLButtonElement>(null);
  const [introOpen, setIntroOpen] = useState(false);
  function openIntro() {
    setIntroOpen(true);
    dialogRef.current?.showModal();
  }
  function closeIntro() {
    dialogRef.current?.close();
  }

  const introButtonEl = (className: string) => (
    <button ref={introButton} type="button" onClick={openIntro} className={className} aria-haspopup="dialog">
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
        <path d="M3 1.5v11l9-5.5z" fill="var(--color-accent)" />
      </svg>
      {t.watchIntro}
      {video.duration && <span className="font-medium text-muted">{video.duration}</span>}
    </button>
  );

  const chooseButton = (
    <button type="button" onClick={goToRoles} className={current ? pillSecondary : pillPrimary}>
      {t.chooseRole}
      <ArrowDown />
    </button>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 pt-5 sm:px-10 sm:pt-7">
        <div className="flex items-center gap-2.5">
          <BoatMark />
          <span className="font-display text-[21px] font-semibold tracking-[-0.01em]">
            Leadership <span className="font-normal italic text-water">INIT</span>
          </span>
        </div>
        <LanguageSwitch variant="pill" />
      </header>

      {/* Hero */}
      <section className="hero-pad mx-auto flex w-full max-w-[1200px] flex-wrap items-start justify-between gap-x-10 gap-y-8 px-6 sm:px-10">
        <div className="min-w-0 max-w-[760px] flex-[999_1_560px]">
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[.14em] text-accent-text sm:mb-[18px]">{t.heroEyebrow}</p>
          <h1 className="hero-title font-display font-semibold leading-[1.02] tracking-[-0.025em]">
            {t.heroTitle} <span className="font-normal italic text-water">{t.heroTitleEm}</span>
          </h1>
          <p className="hero-text max-w-[560px] text-ink-soft">{t.heroText}</p>
          <div className="hero-buttons flex flex-wrap items-center gap-3">
            {current && (
              <button type="button" onClick={onContinue} className={pillPrimary}>
                {t.continueButton(chapterTitle(current.chapterId), current.state.index + 1, chapterLength(current.chapterId))}
                <ArrowRight />
              </button>
            )}
            {chooseButton}
            {video.src && !current && introButtonEl(pillSecondary)}
          </div>
          <p className="hero-meta flex flex-wrap items-center gap-y-1 text-sm text-muted">
            {t.metaLine(MIN_MINUTES, MAX_MINUTES)
              .split(" · ")
              .map((part, i, all) => (
                // The dot trails each item, so a wrapped line never starts with one.
                <span key={i} className="whitespace-nowrap">
                  {part}
                  {(i < all.length - 1 || (video.src && current)) && (
                    <span aria-hidden="true" className="mx-2.5">
                      ·
                    </span>
                  )}
                </span>
              ))}
            {/* Returning players: the intro moves into this line so the hero stays short. */}
            {video.src && current && (
              <span className="whitespace-nowrap">
                {introButtonEl("inline-flex items-center gap-1.5 font-semibold text-ink underline-offset-2 hover:underline")}
              </span>
            )}
          </p>
        </div>

        <figure className="m-0 flex flex-[1_1_200px] flex-col items-start gap-3 sm:flex-row sm:items-start sm:justify-end sm:gap-[18px] sm:pt-1.5">
          <figcaption className="font-display text-[17px] italic leading-[1.45] text-ink-soft sm:max-w-[200px] sm:pt-2 sm:text-right">
            {t.quote(t.proverb)}
            <span className="mt-3 block whitespace-pre-line font-sans text-[13px] not-italic leading-[1.5] text-muted">{t.proverbGloss}</span>
          </figcaption>
          {/* Vertical on wider screens, one horizontal line on phones. System CJK fonts only. */}
          <p
            lang="zh"
            className="m-0 text-2xl leading-[1.25] tracking-[.18em] text-ink [font-family:'Songti_SC','Noto_Serif_SC','Noto_Serif_CJK_SC',serif] sm:text-[34px] sm:[writing-mode:vertical-rl]"
          >
            <span className="sr-only" lang={locale}>
              {t.heroLabel}:{" "}
            </span>
            <span className="sm:block">水能载舟</span>
            <span className="sm:hidden">，</span>
            <span className="sm:block">亦能覆舟</span>
          </p>
        </figure>
      </section>

      <HeroWaves className="waves-band mt-6 shrink-0" />

      {/* Roles on deep water, joined to the front wave */}
      <section id="roles" aria-labelledby="where-work" className="on-dark -mt-px flex-1 bg-water-deep text-paper">
        <div className="roles-pad mx-auto max-w-[1200px] px-6 pb-14 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-2 text-[13px] font-semibold uppercase tracking-[.14em] text-accent-light">{t.step1}</p>
              <h2
                id="where-work"
                ref={rolesHeading}
                tabIndex={-1}
                className="font-display text-[30px] font-semibold leading-tight tracking-[-0.015em] sm:text-[36px]"
              >
                {t.whereNow}
              </h2>
            </div>
            <div role="group" aria-labelledby="where-work" className="inline-flex flex-wrap rounded-full border border-white/20 bg-white/10 p-[5px]">
              {ENVIRONMENTS.map((e) => (
                <button
                  key={e}
                  type="button"
                  aria-pressed={environment === e}
                  onClick={() => onEnvironment(e)}
                  className={`min-h-11 rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors ${
                    environment === e ? "bg-paper text-water-deep" : "text-paper hover:bg-white/10"
                  }`}
                >
                  {t.environments[e]}
                </button>
              ))}
            </div>
          </div>

          <p className="roles-step2 mb-3.5 text-[13px] font-semibold uppercase tracking-[.14em] text-accent-light">{t.step2}</p>
          {openRole ? (
            <ChapterList
              environment={environment}
              level={openRole}
              played={playedChapters}
              headingRef={chapterListHeading}
              onChoose={onChooseChapter}
              onBack={closeChapterList}
            />
          ) : (
          <ul className="grid gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
            {LEVELS.map((level, i) => {
              const card = t.roleCards[environment][level];
              const defs = chaptersFor(environment, level);
              const def = defs[0]!;
              const minutes = chapterMinutes(def);
              const range = defs.map(chapterMinutes);
              return (
                <li key={`${environment}-${level}`} className="flex">
                  <button
                    ref={(el) => {
                      roleCardRefs.current[level] = el;
                    }}
                    type="button"
                    aria-haspopup={defs.length > 1 ? "true" : undefined}
                    onClick={() => chooseRole(level)}
                    className="flex min-h-[250px] w-full flex-col gap-3 rounded-[18px] bg-paper px-[26px] pb-[22px] pt-[26px] text-left text-ink shadow-[0_6px_18px_rgba(8,30,48,.25)] transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_14px_30px_rgba(8,30,48,.35)]"
                  >
                    <span className="font-display text-[15px] italic text-accent-text">{t.roleNumber(i + 1)}</span>
                    <span className="font-display text-2xl font-semibold leading-[1.15] tracking-[-0.01em] [overflow-wrap:anywhere]">{card.title}</span>
                    <span className="text-base leading-[1.55] text-ink-soft">{card.conflict}</span>
                    <span className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3.5 text-sm text-muted">
                      {defs.length > 1 ? (
                        <span>
                          {t.chapterCount(defs.length)} · {t.minutesEach(Math.min(...range), Math.max(...range))}
                        </span>
                      ) : (
                        <span>
                          {t.situations(def.scenarios.length + def.floating.length)} · <span aria-hidden="true">{t.playTime(minutes)}</span>
                          <span className="sr-only">{t.playTimeLabel(minutes)}</span>
                        </span>
                      )}
                      <span aria-hidden="true" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-water">
                        <ArrowRight color="#fff" />
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          )}
          {environment === "shopfloor" && <p className="mt-3 text-sm text-water-text">{t.shopfloorTitlesNote}</p>}

          {profile.runs.length > 0 && (
            <section aria-labelledby="past-runs" className="mt-10 max-w-2xl">
              <h2 id="past-runs" className="text-[13px] font-semibold uppercase tracking-[.14em] text-accent-light">
                {t.pastRuns}
              </h2>
              <ul className="mt-3 flex flex-col gap-1.5">
                {profile.runs.slice(0, MAX_RUNS_SHOWN).map((run) => (
                  <li key={run.id}>
                    <button
                      type="button"
                      onClick={() => onOpenRun(run)}
                      className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-left text-sm text-water-text transition-colors hover:border-white/50"
                    >
                      <span className="font-semibold text-paper">{chapterTitle(run.chapterId)}</span> · {dateFmt.format(new Date(run.finishedAt))} ·{" "}
                      <span className={run.state.capsized ? "font-semibold text-accent-light" : "font-semibold text-paper"}>
                        {run.state.capsized ? t.runOutcome.capsized : t.runOutcome.afloat}
                      </span>{" "}
                      · {run.state.history.map((c) => c.optionId).join(" → ")}
                      <span className="sr-only"> ({t.openDebrief})</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <footer className="mt-12 flex flex-wrap gap-x-7 gap-y-2 border-t border-white/15 pt-5 text-[13px] text-water-text">
            <span>{t.settingNote}</span>
            <span>{t.privacyNote}</span>
            {hasStoredData && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(t.deleteConfirm)) onDeleteData();
                }}
                className="font-semibold text-accent-light underline underline-offset-2 hover:text-paper"
              >
                {t.deleteData}
              </button>
            )}
          </footer>
        </div>
      </section>

      {video.src && (
        <dialog
          ref={dialogRef}
          aria-label={t.videoTitle}
          onClose={() => {
            setIntroOpen(false);
            introButton.current?.focus();
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeIntro(); // click on the backdrop
          }}
          className="m-auto w-[min(960px,calc(100vw-32px))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-ink/75"
        >
          <div className="mb-2 flex justify-end">
            <button
              type="button"
              onClick={closeIntro}
              className="min-h-10 rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink hover:bg-white"
            >
              {t.close} <span aria-hidden="true">✕</span>
            </button>
          </div>
          {introOpen && <IntroVideo video={video} onEnded={onIntroEnded} />}
        </dialog>
      )}
    </div>
  );
}

/** The chapters of one role, in order, on the dark roles section. Esc or "Back" returns to the role cards. */
function ChapterList({
  environment,
  level,
  played,
  headingRef,
  onChoose,
  onBack,
}: {
  environment: Environment;
  level: Level;
  played: Set<string>;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onChoose: (chapterId: string) => void;
  onBack: () => void;
}) {
  const { t } = useLocale();
  const defs: ChapterDef[] = chaptersFor(environment, level);
  const next = defs.find((d) => !played.has(d.id));
  return (
    <section
      aria-labelledby="chapter-list-title"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onBack();
        }
      }}
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-10 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-white/10"
        >
          {t.backToRoles}
        </button>
        <h3 id="chapter-list-title" ref={headingRef} tabIndex={-1} className="font-display text-2xl font-semibold text-paper">
          {t.roleCards[environment][level].title}
          <span className="sr-only"> · {t.pickChapter}</span>
        </h3>
      </div>
      <ol className="mt-4 grid gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
        {defs.map((def, i) => {
          const minutes = chapterMinutes(def);
          const isPlayed = played.has(def.id);
          const isNext = def === next;
          return (
            <li key={def.id} className="flex">
              <button
                type="button"
                onClick={() => onChoose(def.id)}
                className={`flex min-h-[190px] w-full flex-col gap-2.5 rounded-[18px] bg-paper px-[26px] pb-[22px] pt-[22px] text-left text-ink shadow-[0_6px_18px_rgba(8,30,48,.25)] transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_14px_30px_rgba(8,30,48,.35)]`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="font-display text-[15px] italic text-accent-text">{t.chapterNumber(i + 1)}</span>
                  {isPlayed && (
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-up">
                      <span aria-hidden="true">✓</span> {t.played}
                    </span>
                  )}
                  {isNext && (
                    <span className="rounded-full bg-water px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-white">{t.nextChapter}</span>
                  )}
                </span>
                <span className="font-display text-2xl font-semibold leading-[1.15] tracking-[-0.01em]">{t.chapterTitles[def.id] ?? def.id}</span>
                <span className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3.5 text-sm text-muted">
                  <span>
                    {t.situations(def.scenarios.length + def.floating.length)} · <span aria-hidden="true">{t.playTime(minutes)}</span>
                    <span className="sr-only">{t.playTimeLabel(minutes)}</span>
                  </span>
                  <span aria-hidden="true" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-water">
                    <ArrowRight color="#fff" />
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function IntroVideo({ video, onEnded }: { video: VideoInfo; onEnded: () => void }) {
  const { t, locale } = useLocale();
  const ref = useRef<HTMLVideoElement>(null);

  // Show only the subtitles of the current language, also after switching language. Applied again once
  // the metadata has loaded, because the browser may switch on another track by itself at that point.
  const showLocaleTrack = useCallback(() => {
    const tracks = ref.current?.textTracks;
    if (!tracks) return;
    for (let i = 0; i < tracks.length; i++) {
      const track = tracks[i]!;
      track.mode = track.language === locale ? "showing" : "disabled";
    }
  }, [locale]);
  useEffect(showLocaleTrack, [showLocaleTrack]);

  // The browser's own player: still image (poster) with its native play button, no autoplay.
  // Playback is started only by the browser's controls; no script calls play(), which Safari can refuse.
  return (
    <figure className="overflow-hidden rounded-xl bg-black shadow-lg">
      <video
        ref={ref}
        controls
        preload="metadata"
        poster={video.poster}
        playsInline
        onEnded={onEnded}
        onLoadedMetadata={showLocaleTrack}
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
