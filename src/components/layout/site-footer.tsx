import { SocialLinks } from "@/components/ui/social-links";
import type { Content } from "@/lib/content";
import { fill } from "@/lib/text";

export function SiteFooter({ site, ui }: Pick<Content, "site" | "ui">) {
  return (
    <footer className="gutter border-line-quiet border-t py-(--space-5)">
      <div className="content flex flex-wrap items-center justify-between gap-x-(--space-6) gap-y-(--space-3)">
        <p>{fill(ui.footer.copyright, { year: new Date().getFullYear() })}</p>
        <SocialLinks site={site} ui={ui} showEmail />
      </div>
    </footer>
  );
}
