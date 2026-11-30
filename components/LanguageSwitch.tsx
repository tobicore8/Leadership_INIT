"use client";

import { LOCALE_NAMES, LOCALES } from "@/lib/i18n";
import { useLocale } from "./LocaleProvider";

export function LanguageSwitch() {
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
          className={`rounded-md px-2.5 py-1 text-sm font-semibold uppercase ${
            l === locale ? "bg-water text-white" : "border border-line bg-card text-ink hover:border-water"
          }`}
        >
          {l}
        </button>
      ))}
    </nav>
  );
}
