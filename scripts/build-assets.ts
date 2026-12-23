/**
 * Prepares files the static site serves as they are:
 * - Japanese font slices, so only Japanese pages load their stylesheet
 * - resized WebP copies of the images in content/projects
 */
import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { basename, dirname, extname, join } from "node:path";
import sharp from "sharp";
import { imageVariants } from "../src/lib/content/images";

const OUTPUT = "public/generated";
const FONT_WEIGHTS = [400, 500, 600];

async function buildFonts() {
  const source = "node_modules/@fontsource/ibm-plex-sans-jp";
  const target = join(OUTPUT, "fonts");
  await mkdir(join(target, "files"), { recursive: true });

  let css = "";
  for (const weight of FONT_WEIGHTS) {
    const sheet = await Bun.file(join(source, `${weight}.css`)).text();
    // Every supported browser reads WOFF2, so the WOFF fallbacks are dropped.
    css += sheet.replace(/,\s*url\([^)]+\.woff\)\s*format\('woff'\)/g, "");
  }
  await Bun.write(join(target, "ibm-plex-sans-jp.css"), css);

  const files = new Set([...css.matchAll(/url\(\.\/(files\/[^)]+)\)/g)].map((m) => m[1]));
  await Promise.all([...files].map((file) => cp(join(source, file), join(target, file))));
  return files.size;
}

async function buildImages() {
  const root = "content/projects";
  const files = (await readdir(root, { recursive: true })).filter((file) =>
    [".png", ".jpg", ".jpeg"].includes(extname(file).toLowerCase()),
  );

  await Promise.all(
    files.map(async (file) => {
      const input = join(root, file);
      const { width } = await sharp(input).metadata();
      const variants = imageVariants(basename(dirname(file)), basename(file), width);
      for (const variant of variants) {
        const output = join("public", variant.url);
        await mkdir(dirname(output), { recursive: true });
        await sharp(input).resize(variant.width).webp({ quality: 82 }).toFile(output);
      }
    }),
  );
  return files.length;
}

await rm(OUTPUT, { recursive: true, force: true });
const [fonts, images] = await Promise.all([buildFonts(), buildImages()]);
console.log(`Prepared ${fonts} font files and ${images} images`);
