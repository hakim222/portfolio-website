import { cp, rm } from "node:fs/promises";
import { join, resolve } from "node:path";

const kit = resolve(process.env.BRAND_KIT_PATH ?? "../personal-brand-kit");

const copies = [
  ["dist/tokens.css", "src/styles/tokens.css"],
  ["art/slope.svg", "src/assets/brand/slope.svg"],
  ["art/pines.svg", "src/assets/brand/pines.svg"],
  ["art/keyboard.svg", "src/assets/brand/keyboard.svg"],
  ["logo/monogram-on-dark.svg", "src/assets/brand/monogram.svg"],
  ["logo/wordmark-on-dark.svg", "src/assets/brand/wordmark.svg"],
  ["art/share-en.png", "public/share-en.png"],
  ["logo/favicon.svg", "public/favicon.svg"],
  ["logo/favicon-32.png", "public/favicon-32.png"],
  ["logo/apple-touch-icon.png", "public/apple-touch-icon.png"],
] as const;

await rm("src/assets/brand", { recursive: true, force: true });
for (const [from, to] of copies) {
  await cp(join(kit, from), to);
}

const tokens = Bun.file("src/styles/tokens.css");
await Bun.write(tokens, (await tokens.text()).replace(/\/\*[\s\S]*?\*\/\s*/g, ""));

console.log(`Copied ${copies.length} brand files from ${kit}`);
