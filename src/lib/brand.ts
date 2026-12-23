import { readFileSync } from "node:fs";
import { join } from "node:path";

export type Artwork = "keyboard" | "monogram" | "pines" | "slope" | "wordmark";

export function readArtwork(name: Artwork) {
  return readFileSync(join(process.cwd(), "src/assets/brand", `${name}.svg`), "utf8").trim();
}

/** Reads the hex value of a `--color-*` token from the brand kit's CSS. */
export function readColorToken(name: string) {
  const css = readFileSync(join(process.cwd(), "src/styles/tokens.css"), "utf8");
  const value = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6});`))?.[1];
  if (!value) throw new Error(`The brand kit has no colour called ${name}`);
  return value;
}
