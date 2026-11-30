import { existsSync } from "node:fs";
import path from "node:path";
import { Game } from "@/components/Game";
import type { VideoInfo } from "@/components/StartPage";
import { LOCALES } from "@/lib/i18n";

/** Detects the intro video in public/video at build time (served locally, works offline). */
function findVideo(): VideoInfo {
  const dir = path.join(process.cwd(), "public", "video");
  if (!existsSync(path.join(dir, "intro.mp4"))) return { subtitles: [] };
  return {
    src: "/video/intro.mp4",
    poster: existsSync(path.join(dir, "intro-poster.jpg")) ? "/video/intro-poster.jpg" : undefined,
    subtitles: LOCALES.filter((l) => existsSync(path.join(dir, `intro.${l}.vtt`))),
  };
}

export default function Home() {
  return <Game video={findVideo()} />;
}
