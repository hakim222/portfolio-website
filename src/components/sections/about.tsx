import { cn } from "cn";
import { Section } from "@/components/layout/section";
import { PhotoTrigger, PhotoViewer } from "@/components/ui/photo-viewer";
import { Picture } from "@/components/ui/picture";
import type { Content } from "@/lib/content";

export function About({ site, ui }: Pick<Content, "site" | "ui">) {
  const { paragraphs, photos } = site.about;
  const [lead, ...others] = photos;

  return (
    <Section id="about" heading={ui.about.heading} className="bg-surface-raised">
      <PhotoViewer
        photos={photos.map(({ src, alt, caption }) => ({
          caption,
          image: (
            <Picture
              folder="photos"
              src={src}
              alt={alt}
              sizes="90vw"
              isLazy={false}
              className="max-h-[78svh] w-auto rounded-tr-media object-contain"
            />
          ),
        }))}
        labels={{
          open: ui.about.openPhoto,
          close: ui.about.closePhoto,
          previous: ui.about.previousPhoto,
          next: ui.about.nextPhoto,
        }}
      >
        <div className="grid items-start gap-(--space-7) lg:grid-cols-[5fr_7fr]">
          <div data-reveal className="grid gap-(--space-5) text-lead">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {lead && <Photo {...lead} index={0} sizes="(width >= 62.5rem) 45vw, 90vw" />}
        </div>
        <div className="mt-(--space-7) grid gap-(--space-5) md:grid-cols-3">
          {others.map((photo, position) => (
            <Photo
              key={photo.src}
              {...photo}
              index={position + 1}
              sizes="(width >= 47.5rem) 30vw, 90vw"
              className="aspect-[4/3]"
            />
          ))}
        </div>
      </PhotoViewer>
    </Section>
  );
}

type PhotoProps = Content["site"]["about"]["photos"][number] & {
  index: number;
  sizes: string;
  className?: string;
};

function Photo({ src, alt, caption, index, sizes, className }: PhotoProps) {
  return (
    <figure data-reveal>
      <PhotoTrigger index={index}>
        <Picture
          folder="photos"
          src={src}
          alt={alt}
          sizes={sizes}
          className={cn("reveal-image h-auto w-full object-cover", className)}
        />
      </PhotoTrigger>
      <figcaption className="mt-(--space-3) text-small text-text-secondary">{caption}</figcaption>
    </figure>
  );
}
