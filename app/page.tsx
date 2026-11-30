import { existsSync } from "node:fs";
import path from "node:path";
import { Game } from "@/components/Game";
import type { VideoInfo } from "@/components/WelcomeScreen";
import { LOCALES } from "@/lib/i18n";
import { loadSamples } from "@/lib/samples";

/** Detects an intro video in public/video at build time (works offline, no external hosting). */
function findVideo(): VideoInfo {
  const dir = path.join(process.cwd(), "public", "video");
  if (!existsSync(path.join(dir, "intro.mp4"))) return { subtitles: [] };
  return {
    src: "/video/intro.mp4",
    subtitles: LOCALES.filter((l) => existsSync(path.join(dir, `intro.${l}.vtt`))),
  };
}

export default function Home() {
  return <Game samples={loadSamples()} video={findVideo()} />;
}
