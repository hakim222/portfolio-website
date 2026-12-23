import type { ReactNode } from "react";
import { getContent } from "@/lib/content";
import "@/styles/globals.css";

export const viewport = { themeColor: "#172544", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:z-20 focus:bg-surface-overlay focus:p-(--space-4)"
        >
          {getContent().ui.nav.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
