"use client";

import { LOCALE_NAMES, LOCALES } from "@/lib/i18n";
import { useLocale } from "./LocaleProvider";

/** `pill`: rounded buttons for the start page header ("Horizon"); default: the compact bar on other screens. */
export function LanguageSwitch({ variant = "default" }: { variant?: "default" | "pill" }) {
  const { locale, setLocale, t } = useLocale();
  if (LOCALES.length < 2) return null;
  return (
    <nav aria-label={t.languageNav} className="flex gap-1">
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === locale}
          title={LOCALE_NAMES[l]}
          aria-label={LOCALE_NAMES[l]}
          onClick={() => setLocale(l)}
          className={
            variant === "pill"
              ? `min-h-9 rounded-full px-3.5 py-2 text-[13px] font-semibold uppercase transition-colors ${
                  l === locale ? "bg-ink text-paper" : "text-muted hover:bg-line/60 hover:text-ink"
                }`
              : `rounded-md px-2.5 py-1 text-sm font-semibold uppercase ${
                  l === locale ? "bg-water text-white" : "border border-line bg-card text-ink hover:border-water"
                }`
          }
        >
          {l}
        </button>
      ))}
    </nav>
  );
}
