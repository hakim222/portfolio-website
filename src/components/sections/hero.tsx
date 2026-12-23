import type { ReactNode } from "react";
import { InlineSvg } from "@/components/artwork/inline-svg";
import { SceneMotion } from "@/components/artwork/scene-motion";
import { NameMark } from "@/components/details/name-mark";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import type { Content } from "@/lib/content";

type HeroProps = Pick<Content, "site" | "ui"> & { header: ReactNode };

export function Hero({ site, ui, header }: HeroProps) {
  return (
    <div className="gutter relative isolate overflow-clip md:min-h-[clamp(46rem,100svh,62rem)]">
      <div className="content">
        {header}
        <div className="grid justify-items-start gap-(--space-5) pt-(--space-6) md:pt-[clamp(2rem,9svh,6rem)]">
          <h1 className="name" aria-label={site.name}>
            <NameArtwork markLabel={ui.details.pull} />
          </h1>
          <p className="max-w-[27em] text-lead">{site.hero.introduction}</p>
          <div className="flex flex-wrap items-center gap-x-(--space-5) gap-y-(--space-3)">
            <Button asChild>
              <a href="#work">{ui.hero.seeWork}</a>
            </Button>
            <TextLink href="#contact" className="font-medium text-text-primary">
              {ui.hero.contact}
            </TextLink>
          </div>
          <p className="max-w-[32em]">{site.hero.hint}</p>
        </div>
      </div>
      <SceneMotion>
        <InlineSvg
          name="slope"
          className="-mx-[max(5vw,16px)] -z-10 block h-[max(25rem,56.25vw)] w-[calc(100%+2*max(5vw,16px))] max-w-none md:absolute md:inset-0 md:mx-0 md:h-[calc(100%+2px)] md:w-full"
        />
      </SceneMotion>
    </div>
  );
}

/** The wordmark's letters, split so the mark between them can be pulled out. */
function NameArtwork({ markLabel }: { markLabel: string }) {
  return (
    <>
      <span>
        <svg viewBox="0 0 384 104" aria-hidden="true">
          <path fillRule="evenodd" d={HAKIM} />
        </svg>
      </span>
      <span>
        <svg viewBox="0 0 422 104" aria-hidden="true">
          <path fillRule="evenodd" d={AZIZAN} />
        </svg>
        <NameMark label={markLabel} />
      </span>
    </>
  );
}

const HAKIM =
  "M0 0H17V44H59V0H76V104H59V60H17V104H0ZM157 32H119A28 28 0 0 0 91 60V76A28 28 0 0 0 119 104H157ZM140 48V88H120A12 12 0 0 1 108 76V60A12 12 0 0 1 120 48ZM172 0H189V61L215 32H236L209 62.5L239 104H218.5L197 74.5L189 83V104H172ZM248 32H265V104H248ZM248 0H265V17H248ZM280 32H356A28 28 0 0 1 384 60V104H367V60A12 12 0 0 0 355 48H340.5V104H323.5V48H297V104H280Z";
const AZIZAN =
  "M41 0H61L97 104H78.7L72 84.5H30L23.3 104H5ZM51 24L66.4 68.5H35.6ZM104 32H164V46L127 88H164V104H104V90L141 48H104ZM176 32H193V104H176ZM176 0H193V17H176ZM205 32H265V46L228 88H265V104H205V90L242 48H205ZM343 32H305A28 28 0 0 0 277 60V76A28 28 0 0 0 305 104H343ZM326 48V88H306A12 12 0 0 1 294 76V60A12 12 0 0 1 306 48ZM358 32H394A28 28 0 0 1 422 60V104H405V60A12 12 0 0 0 393 48H375V104H358Z";
