import type { ReactNode } from "react";
import { InlineSvg } from "@/components/artwork/inline-svg";
import { Loader } from "@/components/layout/loader";
import { ScrollReveal } from "@/components/layout/scroll-reveal";
import { getContent } from "@/lib/content";
import "@/styles/globals.css";

export const viewport = { themeColor: "#172544", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{".loader { display: none }"}</style>
        </noscript>
        <Loader>
          <InlineSvg name="monogram" className="h-20 w-auto overflow-visible" />
        </Loader>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:z-20 focus:bg-surface-overlay focus:p-(--space-4)"
        >
          {getContent().ui.nav.skip}
        </a>
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
