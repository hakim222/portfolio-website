import { InlineSvg } from "@/components/artwork/inline-svg";
import { TextLink } from "@/components/ui/text-link";
import type { Content } from "@/lib/content";

type SiteFooterProps = { site: Content["site"]; heading: string };

/** The page's one band of strong blue, with a row of pines along its top edge. */
export function SiteFooter({ site, heading }: SiteFooterProps) {
  const links = [{ label: site.email, url: `mailto:${site.email}` }, ...site.links];

  return (
    <footer id="contact">
      <InlineSvg name="pines" className="-mb-px block h-[clamp(4rem,9vw,8rem)] w-full" />
      <div className="gutter bg-surface-field pt-(--space-7) pb-(--space-9) text-text-on-field">
        <div className="content">
          <h2 className="mb-(--space-3) text-h1">{heading}</h2>
          <p className="text-text-on-field-quiet">{site.contact.text}</p>
          <ul className="mt-(--space-5) flex flex-wrap gap-x-(--space-6) gap-y-(--space-2) font-semibold text-h3">
            {links.map(({ label, url }) => (
              <li key={url}>
                <TextLink href={url} className="text-text-on-field">
                  {label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
