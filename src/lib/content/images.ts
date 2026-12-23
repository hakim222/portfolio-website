const WIDTHS = [640, 1280];

/** The resized copies `scripts/build-assets.ts` makes for one content image. */
export function imageVariants(project: string, file: string, originalWidth: number) {
  const name = file.replace(/\.[^.]+$/, "");
  const widths = WIDTHS.filter((width) => width < originalWidth);
  if (widths.length < WIDTHS.length) widths.push(originalWidth);
  return widths.map((width) => ({
    width,
    url: `/generated/images/${project}/${name}-${width}.webp`,
  }));
}
