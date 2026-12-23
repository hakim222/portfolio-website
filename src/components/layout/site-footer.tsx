import { Icon } from "@/components/ui/icon";
import { Tooltip } from "@/components/ui/tooltip";
import type { Content, Ui } from "@/lib/content";
import { SOCIAL_ICONS } from "@/lib/icons";
import { fill } from "@/lib/text";

type SiteFooterProps = { site: Content["site"]; labels: Ui["footer"] };

export function SiteFooter({ site, labels }: SiteFooterProps) {
  const links = [
    { label: labels.email, url: `mailto:${site.email}`, icon: SOCIAL_ICONS.Email },
    ...site.links.map((link) => ({ ...link, icon: SOCIAL_ICONS[link.label] })),
  ];

  return (
    <footer id="contact" className="gutter border-line-quiet border-t py-(--space-5)">
      <div className="content flex flex-wrap items-center justify-between gap-x-(--space-6) gap-y-(--space-3)">
        <p>{fill(labels.copyright, { year: new Date().getFullYear() })}</p>
        <ul className="-mx-(--space-3) flex flex-wrap">
          {links.map(({ label, url, icon }) => (
            <li key={url}>
              <Tooltip label={label}>
                <a
                  href={url}
                  aria-label={label}
                  className="inline-flex size-(--size-target) items-center justify-center hover:text-accent-link"
                >
                  <Icon icon={icon} className="size-5" />
                </a>
              </Tooltip>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
