import { type Artwork, readArtwork } from "@/lib/brand";

type InlineSvgProps = { name: Artwork; className?: string };

/** Puts a brand SVG in the page, so it follows the CSS variables and can move. */
export function InlineSvg({ name, className = "" }: InlineSvgProps) {
  const svg = readArtwork(name)
    .replace(/ role="img" aria-label="[^"]*"/, "")
    .replace("<svg ", `<svg class="${className}" aria-hidden="true" focusable="false" `);
  // biome-ignore lint/security/noDangerouslySetInnerHtml: our own files, read during the build
  return <span className="contents" dangerouslySetInnerHTML={{ __html: svg }} />;
}
