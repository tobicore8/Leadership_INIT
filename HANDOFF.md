# HANDOFF – Boot & Wasser

**Ziel:** Hackathon-MVP (Škoda × 42 Prague, 3.–4.12.2026): Dilemma-Simulator für neue Führungskräfte, offline-fähig auf dem Laptop, EN/CS/DE. Spielsystem und Inhalte: `docs/leadership_init_v2*.md`, überschrieben durch `docs/claude_code_tasks_v2_1.md`. Regeln für Folgesessions: `CLAUDE.md`. Branches: `dev` (Arbeit), `main` (stabil); beide online, siehe README.

## Erledigt
- v2-Spielsystem (Team/Standing/Result, Energy, Flags/Callbacks, verzögerte Effekte, Kentern bei 0), 25 Szenarien in 6 Kapiteln (Büro + Shopfloor) – `d92b481`, Engine `lib/engine.ts`, Inhalte `content/`
- CS/DE-Texte für alle Szenarien und die Oberfläche – `87fa3b6`, `content/scenarios/i18n/`, `lib/i18n/`
- Update v2.1: Heute/Später-Texte, Callbacks innerhalb der Kapitel, Shop-Varianten S12/S13/S15/S16, Kompetenz erst nach der Entscheidung, Zurück-Link mit Bestätigung, Verlaufsdiagramm, Demo-Route – `fb62030`
- Startseite mit Sprichwort, Video und Rollenkarten; JD-Analyse/KI vollständig entfernt, keine externen Requests – `c96a790`, `b8f288b` (Safari-Videofix)
- Fortschritt nur im Browser (`lib/profile.ts`), „Meine Daten löschen“ – `df9b2f0`
- README mit Zweck, Demo-Skript und Inhaltsstand – `README.md`

## Offen
- Native-Check der tschechischen Texte: Liste in `docs/CS_NATIVE_CHECK.md`, in `lib/i18n/cs.ts` mit `// TODO: native check` markiert
- Review meiner eigenen Formulierungen: Shop-Variante S13 (Leo als Meister, Ines als Werkerin); Callback-Notizen („Because you once …“); Kontextsatz in S22
- Mit HR klären: Shopfloor-Titel bei Škoda (Teamsprecher/Meister/*mistr*), in v2 mit „(verify)“ markierte Quellen
- Optional: Karrieremodus (Kapitel 1 → 2 → 3, Flags über Kapitel hinweg); offene Designfragen siehe Chatverlauf (Metriken zurücksetzen? S15/S16 einmal oder pro Kapitel? Kentern beendet Karriere?)

## Bekannte Probleme
- Videowiedergabe im echten Safari nicht hier geprüft (nur Chromium); nach dem Fix auf dem Mac einmal abspielen
- Video-Ende-Flag (`introSeen`) nur per simuliertem `ended`-Event getestet
- Spielstände von vor v2 werden verworfen (`bw-profile-v1` wird gelöscht)
- Kein Linter eingerichtet (bewusst); „Lint“ = `npm run typecheck`

## Teststatus (Stand `fb62030`)
252 Tests grün (`npm test`), Typecheck sauber, `npm run build` erfolgreich. Browsercheck (Chromium, Laptop + Handy) inkl. Demo-Route; 0 externe Requests.

## Nächster konkreter Schritt
Auf dem Demo-Laptop `git pull`, `npm run build && npm start`, in Safari „Meine Daten löschen“, Video abspielen und die README-Demo-Route (Teamsprecher: S17 C → S18 C → S19 C → S15) einmal komplett durchspielen.

## Befehle
```bash
npm install                      # einmalig, braucht Internet
npm run dev                      # Entwicklung, http://localhost:3000
npm run build && npm start       # Demo/Offline (Produktion, Port 3000)
npm test                         # Vitest
npm run typecheck                # TypeScript strict
node tools/gen-scenario-index.mjs  # nach neuen Szenario-/Übersetzungsdateien
```
