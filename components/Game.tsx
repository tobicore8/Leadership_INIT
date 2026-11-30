"use client";

import { useState } from "react";
import { DebriefCard } from "./DebriefCard";
import { IntakeScreen } from "./IntakeScreen";
import { PlayScreen } from "./PlayScreen";
import { StartScreen } from "./StartScreen";
import type { FillContext } from "@/lib/fill";
import { getScenario } from "@/lib/scenarios";
import type { Samples } from "@/lib/samples";
import { LanguageSwitch } from "./LanguageSwitch";
import { LocaleProvider, useLocale } from "./LocaleProvider";
import type { GameState, Role } from "@/lib/types";

type Screen =
  | { kind: "start" }
  | { kind: "intake" }
  | { kind: "play"; role: Role; run: number }
  | { kind: "debrief"; role: Role; state: GameState };

export function Game({ samples }: { samples: Samples }) {
  return (
    <LocaleProvider>
      <GameScreens samples={samples} />
    </LocaleProvider>
  );
}

function GameScreens({ samples }: { samples: Samples }) {
  const { locale } = useLocale();
  const [screen, setScreen] = useState<Screen>({ kind: "start" });
  const [context, setContext] = useState<FillContext>({});
  const [lastRole, setLastRole] = useState<Role | undefined>();

  return (
    <main className="px-4 sm:px-6">
      <div className="mx-auto flex max-w-5xl justify-end pt-3">
        <LanguageSwitch />
      </div>
      {screen.kind === "start" && <StartScreen onStart={() => setScreen({ kind: "intake" })} />}
      {screen.kind === "intake" && (
        <IntakeScreen
          samples={samples}
          initialRole={lastRole}
          onBack={() => setScreen({ kind: "start" })}
          onPlay={(role, domain) => {
            setContext({ domain: domain ?? undefined });
            setLastRole(role);
            setScreen({ kind: "play", role, run: Date.now() });
          }}
        />
      )}
      {screen.kind === "play" && (
        <PlayScreen
          key={screen.run}
          scenario={getScenario(screen.role, locale)}
          context={context}
          onFinish={(state) => setScreen({ kind: "debrief", role: screen.role, state })}
        />
      )}
      {screen.kind === "debrief" && (
        <DebriefCard
          scenario={getScenario(screen.role, locale)}
          state={screen.state}
          context={context}
          onReplay={() => setScreen({ kind: "play", role: screen.role, run: Date.now() })}
          onAnotherRole={() => setScreen({ kind: "intake" })}
        />
      )}
    </main>
  );
}
