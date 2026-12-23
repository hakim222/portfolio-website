import { mkdir, readdir, rm } from "node:fs/promises";
import { basename, dirname, extname, join } from "node:path";
import sharp from "sharp";
import { imageVariants } from "../src/lib/content/images";

const OUTPUT = "public/generated";

async function buildImages() {
  const root = "content";
  const files = (await readdir(root, { recursive: true })).filter((file) =>
    [".png", ".jpg", ".jpeg"].includes(extname(file).toLowerCase()),
  );

  await Promise.all(
    files.map(async (file) => {
      const input = join(root, file);
      const { width } = await sharp(input).metadata();
      const variants = imageVariants(dirname(file).replaceAll("\\", "/"), basename(file), width);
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
console.log(`Prepared ${await buildImages()} images`);
