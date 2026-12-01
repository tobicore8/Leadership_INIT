"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { LOCALE_KEY } from "@/lib/profile";
import { DEFAULT_LOCALE, detectLocale, getStrings, isLocale, type Locale, type Strings } from "@/lib/i18n";

const STORAGE_KEY = LOCALE_KEY;

interface LocaleValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Strings;
}

const LocaleContext = createContext<LocaleValue>({ locale: DEFAULT_LOCALE, setLocale: () => {}, t: getStrings(DEFAULT_LOCALE) });

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  // After hydration: saved choice (per-browser convenience), else browser language.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // storage unavailable (private mode etc.): ignore
    }
    setLocaleState(isLocale(saved) ? saved : detectLocale(navigator.languages ?? [navigator.language]));
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo(() => ({ locale, setLocale, t: getStrings(locale) }), [locale, setLocale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleValue {
  return useContext(LocaleContext);
}
