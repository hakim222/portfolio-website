import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { About } from "@/components/sections/about";
import { Articles } from "@/components/sections/articles";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Work } from "@/components/sections/work";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata();

export default function HomePage() {
  const { site, ui, projects, experience, education, skills, articles } = getContent();

  return (
    <>
      <SiteHeader labels={ui.nav} isHome />
      <Hero site={site} ui={ui} />
      <main id="main">
        <Work projects={projects} ui={ui} />
        <Skills skills={skills} ui={ui} />
        <Experience site={site} experience={experience} ui={ui} />
        <Education education={education} ui={ui} />
        <Articles articles={articles} ui={ui} />
        <About site={site} ui={ui} />
      </main>
      <SiteFooter site={site} ui={ui} />
    </>
  );
}
