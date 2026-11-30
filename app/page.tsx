"use client";

import { useState } from "react";
import { DebriefCard } from "@/components/DebriefCard";
import { PlayScreen } from "@/components/PlayScreen";
import { StartScreen } from "@/components/StartScreen";
import type { FillContext } from "@/lib/fill";
import { SCENARIOS } from "@/lib/scenarios";
import type { GameState, Role } from "@/lib/types";

type Screen =
  | { kind: "start" }
  | { kind: "play"; run: number }
  | { kind: "debrief"; state: GameState };

export default function Home() {
  const [screen, setScreen] = useState<Screen>({ kind: "start" });
  const [role] = useState<Role>("project_lead");
  const [context] = useState<FillContext>({});
  const scenario = SCENARIOS[role];

  return (
    <main className="px-4 sm:px-6">
      {screen.kind === "start" && <StartScreen onStart={() => setScreen({ kind: "play", run: 1 })} />}
      {screen.kind === "play" && (
        <PlayScreen
          key={screen.run}
          scenario={scenario}
          context={context}
          onFinish={(state) => setScreen({ kind: "debrief", state })}
        />
      )}
      {screen.kind === "debrief" && (
        <DebriefCard
          scenario={scenario}
          state={screen.state}
          context={context}
          onReplay={() => setScreen({ kind: "play", run: Date.now() })}
          onAnotherRole={() => setScreen({ kind: "start" })}
        />
      )}
    </main>
  );
}
