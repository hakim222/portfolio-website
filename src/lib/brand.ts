import { readFileSync } from "node:fs";
import { join } from "node:path";

export type Artwork = "monogram" | "wordmark";

export function readArtwork(name: Artwork) {
  return readFileSync(join(process.cwd(), "src/assets/brand", `${name}.svg`), "utf8").trim();
}
