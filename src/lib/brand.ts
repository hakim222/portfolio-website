import { readFileSync } from "node:fs";
import { join } from "node:path";

export type Artwork = "keyboard" | "monogram" | "pines" | "slope" | "wordmark";

export function readArtwork(name: Artwork) {
  return readFileSync(join(process.cwd(), "src/assets/brand", `${name}.svg`), "utf8").trim();
}
