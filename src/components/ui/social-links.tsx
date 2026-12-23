import { cn } from "cn";
import type { Content } from "@/lib/content";
import { SOCIAL_ICONS } from "@/lib/icons";
import { ExternalLink } from "./external-link";
import { Icon } from "./icon";
import { Tooltip } from "./tooltip";

const linkStyle =
  "inline-flex size-(--size-target) items-center justify-center hover:text-accent-link";

type SocialLinksProps = Pick<Content, "site" | "ui"> & {
  showEmail?: boolean;
  className?: string;
};

export function SocialLinks({ site, ui, showEmail = false, className }: SocialLinksProps) {
  return (
    <ul className={cn("-mx-(--space-3) flex flex-wrap", className)}>
      {showEmail && (
        <li>
          <Tooltip label={ui.footer.email}>
            <a href={`mailto:${site.email}`} className={linkStyle}>
              <Icon icon={SOCIAL_ICONS.Email} className="size-5" />
              <span className="sr-only">{ui.footer.email}</span>
            </a>
          </Tooltip>
        </li>
      )}
      {site.links.map(({ label, url }) => (
        <li key={url}>
          <Tooltip label={label}>
            <ExternalLink href={url} hint={ui.newTab.hint} className={linkStyle}>
              <Icon icon={SOCIAL_ICONS[label]} className="size-5" />
              <span className="sr-only">{label}</span>
            </ExternalLink>
          </Tooltip>
        </li>
      ))}
    </ul>
  );
}
