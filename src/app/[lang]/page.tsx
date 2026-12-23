import type { Metadata } from "next";
import { DetailsProvider } from "@/components/details/details-provider";
import { RepairBar } from "@/components/details/repair-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { getContent } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type HomeProps = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: HomeProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata({ lang });
}

export default async function HomePage({ params }: HomeProps) {
  const { lang } = await params;
  const { site, ui, projects, experience, education, skills } = getContent(lang);

  return (
    <DetailsProvider repairBar={<RepairBar labels={ui.details} />}>
      <Hero site={site} ui={ui} header={<SiteHeader lang={lang} labels={ui.nav} />} />
      <main id="main">
        <Work projects={projects} ui={ui} lang={lang} />
        <Experience
          experience={experience}
          education={education}
          skills={skills}
          ui={ui}
          lang={lang}
        />
        <About site={site} ui={ui} />
      </main>
      <div className="bg-surface-raised">
        <SiteFooter site={site} heading={ui.contact.heading} />
      </div>
    </DetailsProvider>
  );
}
