import { Game } from "@/components/Game";
import { loadSamples } from "@/lib/samples";

export default function Home() {
  return <Game samples={loadSamples()} />;
}
