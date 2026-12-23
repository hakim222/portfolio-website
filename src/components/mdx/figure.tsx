import { join } from "node:path";
import sharp from "sharp";
import { imageVariants } from "@/lib/content/images";

export type FigureProps = { src: string; alt: string; caption?: string };

export async function Figure({ project, src, alt, caption }: FigureProps & { project: string }) {
  const { width, height } = await sharp(
    join(process.cwd(), "content/projects", project, src),
  ).metadata();
  const variants = imageVariants(project, src, width);

  return (
    <figure className="my-(--space-6) max-w-[60rem]">
      <img
        src={variants.at(-1)?.url}
        srcSet={variants.map((variant) => `${variant.url} ${variant.width}w`).join(", ")}
        sizes="(width >= 62.5rem) 60rem, 90vw"
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        className="h-auto w-full rounded-tr-media"
      />
      {caption && (
        <figcaption className="mt-(--space-3) max-w-(--size-measure) text-small text-text-secondary">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
