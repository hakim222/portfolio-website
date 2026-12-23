import { Button } from "@/components/ui/button";
import { Picture } from "@/components/ui/picture";
import { SocialLinks } from "@/components/ui/social-links";
import type { Content } from "@/lib/content";

export function Hero({ site, ui }: Pick<Content, "site" | "ui">) {
  return (
    <div className="gutter relative overflow-clip md:grid md:min-h-[calc(clamp(40rem,100svh,58rem)-var(--size-header))] md:items-center">
      <div className="content w-full">
        <div className="grid justify-items-start gap-(--space-5) py-(--space-7) md:w-[52%] md:py-(--space-8)">
          <h1 className="name" aria-label={site.name}>
            <NameArtwork />
          </h1>
          <p className="max-w-[27em] text-lead">{site.hero.introduction}</p>
          <div className="flex flex-wrap items-center gap-(--space-3)">
            <Button asChild>
              <a href="#work">{ui.hero.seeWork}</a>
            </Button>
            <Button asChild variant="secondary">
              <a href={`mailto:${site.email}`}>{ui.hero.contact}</a>
            </Button>
          </div>
          <SocialLinks site={site} ui={ui} />
        </div>
      </div>
      <Picture
        folder="photos"
        {...site.hero.portrait}
        isPriority
        sizes="(width >= 47.5rem) 50vw, 100vw"
        className="hero-portrait"
      />
    </div>
  );
}

function NameArtwork() {
  return (
    <>
      <svg viewBox="0 0 384 104" aria-hidden="true">
        <path fillRule="evenodd" d={HAKIM} />
      </svg>
      <svg viewBox="0 0 422 104" aria-hidden="true">
        <path fillRule="evenodd" d={AZIZAN} />
        <path d="M2.5 0L23.5 0L11 36L0 36Z" className="fill-accent-mark" />
      </svg>
    </>
  );
}

const HAKIM =
  "M0 0H17V44H59V0H76V104H59V60H17V104H0ZM157 32H119A28 28 0 0 0 91 60V76A28 28 0 0 0 119 104H157ZM140 48V88H120A12 12 0 0 1 108 76V60A12 12 0 0 1 120 48ZM172 0H189V61L215 32H236L209 62.5L239 104H218.5L197 74.5L189 83V104H172ZM248 32H265V104H248ZM248 0H265V17H248ZM280 32H356A28 28 0 0 1 384 60V104H367V60A12 12 0 0 0 355 48H340.5V104H323.5V48H297V104H280Z";
const AZIZAN =
  "M41 0H61L97 104H78.7L72 84.5H30L23.3 104H5ZM51 24L66.4 68.5H35.6ZM104 32H164V46L127 88H164V104H104V90L141 48H104ZM176 32H193V104H176ZM176 0H193V17H176ZM205 32H265V46L228 88H265V104H205V90L242 48H205ZM343 32H305A28 28 0 0 0 277 60V76A28 28 0 0 0 305 104H343ZM326 48V88H306A12 12 0 0 1 294 76V60A12 12 0 0 1 306 48ZM358 32H394A28 28 0 0 1 422 60V104H405V60A12 12 0 0 0 393 48H375V104H358Z";
