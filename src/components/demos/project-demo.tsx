import type { Project, Ui } from "@/lib/content";
import { ContrastDemo } from "./contrast-demo";
import { readContrastPalette } from "./contrast-palette";
import { TimetableDemo } from "./timetable-demo";

type ProjectDemoProps = { demo: NonNullable<Project["demo"]>; ui: Ui };

/** To add a demo: name it in the project schema, then return it here. */
export function ProjectDemo({ demo, ui }: ProjectDemoProps) {
  switch (demo) {
    case "timetable":
      return <TimetableDemo labels={ui.timetableDemo} />;
    case "contrast":
      return <ContrastDemo labels={ui.contrastDemo} palette={readContrastPalette()} />;
  }
}
