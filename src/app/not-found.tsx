import type { Metadata } from "next";
import { InlineSvg } from "@/components/artwork/inline-svg";
import { TextLink } from "@/components/ui/text-link";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found | Hakim 'Azizan",
  icons: { icon: "/favicon.svg" },
};

export default function NotFound() {
  const { heading, link } = getContent().ui.notFound;
  return (
    <main id="main" className="gutter grid min-h-svh content-center">
      <div className="content grid w-full justify-items-start gap-(--space-7)">
        <InlineSvg name="wordmark" className="h-6 w-auto" />
        <div>
          <h1 className="text-h2">{heading}</h1>
          <TextLink href="/">{link}</TextLink>
        </div>
      </div>
    </main>
  );
}
