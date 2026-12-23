import { DetailsProvider } from "@/components/details/details-provider";
import { RepairBar } from "@/components/details/repair-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata();

export default function HomePage() {
  const { site, ui, projects, experience, education, skills } = getContent();

  return (
    <DetailsProvider repairBar={<RepairBar labels={ui.details} />}>
      <SiteHeader labels={ui.nav} isHome />
      <Hero site={site} ui={ui} />
      <main id="main">
        <Work projects={projects} ui={ui} />
        <Experience experience={experience} education={education} skills={skills} ui={ui} />
        <About site={site} ui={ui} />
      </main>
      <div className="bg-surface-raised">
        <SiteFooter site={site} heading={ui.contact.heading} />
      </div>
    </DetailsProvider>
  );
}
