import { Picture } from "@/components/ui/picture";

export type FigureProps = { src: string; alt: string; caption?: string };

export function Figure({ folder, src, alt, caption }: FigureProps & { folder: string }) {
  return (
    <figure className="my-(--space-6)">
      <Picture
        folder={folder}
        src={src}
        alt={alt}
        sizes="(width >= 47.5rem) 40rem, 90vw"
        className="h-auto w-full rounded-tr-media"
      />
      {caption && (
        <figcaption className="mt-(--space-3) text-small text-text-secondary">{caption}</figcaption>
      )}
    </figure>
  );
}
