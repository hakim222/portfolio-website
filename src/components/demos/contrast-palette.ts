import { readColorToken } from "@/lib/brand";
import { type Palette, SURFACES, TEXT_COLORS } from "./contrast-colors";

/** Reads the real token values while the page is built. */
export function readContrastPalette(): Palette {
  return Object.fromEntries(
    [...TEXT_COLORS, ...SURFACES].map((name) => [name, readColorToken(name)]),
  ) as Palette;
}
