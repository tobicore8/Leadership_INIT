"use client";

import { useLocale } from "./LocaleProvider";
import { Button } from "./ui";

export function StartScreen({ onStart }: { onStart: () => void }) {
  const { t } = useLocale();
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 py-16 text-center">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t.appTitle}</h1>
      <blockquote className="space-y-2">
        <p className="text-2xl" lang="zh">
          {t.proverbOriginal}
        </p>
        <p className="text-lg italic">{t.proverb}</p>
        <p className="text-muted">{t.proverbGloss}</p>
      </blockquote>
      <p className="max-w-xl text-lg">{t.intro}</p>
      <Button onClick={onStart} autoFocus>
        {t.start}
      </Button>
    </div>
  );
}
