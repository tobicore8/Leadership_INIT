"use client";

import { useState } from "react";
import { DebriefCard } from "./DebriefCard";
import { IntakeScreen } from "./IntakeScreen";
import { PlayScreen } from "./PlayScreen";
import { StartScreen } from "./StartScreen";
import type { FillContext } from "@/lib/fill";
import { SCENARIOS } from "@/lib/scenarios";
import type { GameState, Role } from "@/lib/types";

type Screen =
  | { kind: "start" }
  | { kind: "intake" }
  | { kind: "play"; role: Role; run: number }
  | { kind: "debrief"; role: Role; state: GameState };

export function Game({ samples }: { samples: Record<Role, string> }) {
  const [screen, setScreen] = useState<Screen>({ kind: "start" });
  const [context, setContext] = useState<FillContext>({});
  const [lastRole, setLastRole] = useState<Role | undefined>();

  return (
    <main className="px-4 sm:px-6">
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
          scenario={SCENARIOS[screen.role]}
          context={context}
          onFinish={(state) => setScreen({ kind: "debrief", role: screen.role, state })}
        />
      )}
      {screen.kind === "debrief" && (
        <DebriefCard
          scenario={SCENARIOS[screen.role]}
          state={screen.state}
          context={context}
          onReplay={() => setScreen({ kind: "play", role: screen.role, run: Date.now() })}
          onAnotherRole={() => setScreen({ kind: "intake" })}
        />
      )}
    </main>
  );
}
