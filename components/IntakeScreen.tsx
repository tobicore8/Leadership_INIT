"use client";

import { useState } from "react";
import { z } from "zod";
import { classifyByKeywords, intakeSchema, MAX_JOB_TEXT, type IntakeResponse } from "@/lib/intake";
import type { Locale } from "@/lib/i18n";
import { useLocale } from "./LocaleProvider";
import type { Role } from "@/lib/types";
import { ROLES } from "@/lib/types";
import type { Samples } from "@/lib/samples";
import { Button, Card } from "./ui";

/** Calls the intake API; falls back to the local keyword classifier if offline or on any error. */
export async function analyzeJobText(text: string, locale: Locale): Promise<IntakeResponse> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const res = await fetch("/api/intake", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, locale }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = intakeSchema.extend({ source: z.enum(["ai", "keywords"]) }).parse(await res.json());
    return data;
  } catch {
    return { ...classifyByKeywords(text, locale), source: "keywords" };
  }
}

export function IntakeScreen({
  samples,
  initialRole,
  onPlay,
  onBack,
}: {
  samples: Samples;
  initialRole?: Role;
  onPlay: (role: Role, domain: string | null) => void;
  onBack: () => void;
}) {
  const { t, locale } = useLocale();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<IntakeResponse | null>(null);
  const [role, setRole] = useState<Role | null>(initialRole ?? null);

  async function analyze() {
    setBusy(true);
    try {
      const r = await analyzeJobText(text, locale);
      setResult(r);
      setRole(r.role);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 py-8">
      <header>
        <h1 className="text-3xl font-bold">{t.intakeTitle}</h1>
        <p className="mt-1 text-muted">{t.intakeHelp}</p>
      </header>

      <Card>
        <label htmlFor="job" className="font-semibold">
          {t.intakeLabel}
        </label>
        <textarea
          id="job"
          value={text}
          maxLength={MAX_JOB_TEXT}
          onChange={(e) => setText(e.target.value)}
          placeholder={t.intakePlaceholder}
          rows={9}
          className="mt-2 w-full rounded-lg border border-line bg-paper p-3 text-base"
        />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted">{t.tryExample}</span>
          {ROLES.map((r) => (
            <Button
              key={r}
              variant="secondary"
              className="!px-3 !py-1.5 !text-sm"
              onClick={() => {
                setText(samples[locale][r]);
                setResult(null);
              }}
            >
              {t.sampleLabels[r]}
            </Button>
          ))}
        </div>
        <Button className="mt-4" onClick={analyze} disabled={busy || text.trim().length === 0}>
          {busy ? t.analyzing : t.analyze}
        </Button>
      </Card>

      {result && (
        <Card>
          <div aria-live="polite">
            <p className="text-sm font-medium text-muted">{t.detectedRole}</p>
            <p className="text-2xl font-bold">{t.roleNames[result.role]}</p>
            <p className="mt-1 text-sm text-muted">
              {t.confidence}: {Math.round(result.confidence * 100)}% · {t.source[result.source]}
            </p>
            {result.reasons.length > 0 && (
              <>
                <p className="mt-3 text-sm font-medium text-muted">{t.reasons}</p>
                <ul className="list-disc pl-5">
                  {result.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </>
            )}
            {result.context.domain && (
              <p className="mt-3">
                <span className="text-sm font-medium text-muted">{t.domain}: </span>
                {result.context.domain}
              </p>
            )}
          </div>
        </Card>
      )}

      <Card>
        <fieldset>
          <legend className="font-semibold">{result ? t.overrideRole : t.chooseRole}</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={role === r}
                onClick={() => setRole(r)}
                className={`rounded-lg border px-3 py-3 text-left transition-colors ${
                  role === r ? "border-water bg-water text-white" : "border-line bg-paper hover:border-water"
                }`}
              >
                {t.roleNames[r]}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button disabled={!role} onClick={() => role && onPlay(role, result?.context.domain ?? null)}>
            {t.play}
          </Button>
          <Button variant="secondary" onClick={onBack}>
            {t.back}
          </Button>
        </div>
      </Card>
    </div>
  );
}
