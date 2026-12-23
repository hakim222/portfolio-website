import { type Artwork, readArtwork } from "@/lib/brand";

type InlineSvgProps = { name: Artwork; className?: string };

export function InlineSvg({ name, className = "" }: InlineSvgProps) {
  const svg = readArtwork(name)
    .replace(/ role="img" aria-label="[^"]*"/, "")
    .replace("<svg ", `<svg class="${className}" aria-hidden="true" focusable="false" `);
  return <span className="contents" dangerouslySetInnerHTML={{ __html: svg }} />;
}
