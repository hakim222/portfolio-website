import { Picture } from "@/components/ui/picture";

export type FigureProps = { src: string; alt: string; caption?: string };

export function Figure({ project, src, alt, caption }: FigureProps & { project: string }) {
  return (
    <figure className="my-(--space-6) max-w-[60rem]">
      <Picture
        folder={`projects/${project}`}
        src={src}
        alt={alt}
        sizes="(width >= 62.5rem) 60rem, 90vw"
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
