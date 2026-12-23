import { Picture } from "@/components/ui/picture";

type Mark = { x: number; y: number; width: number; height: number; note: string };

export type MarkedFigureProps = { src: string; alt: string; marks: Mark[] };

const badge =
  "grid size-6 place-items-center rounded-full bg-callout font-semibold text-small text-white";

export function MarkedFigure({ folder, src, alt, marks }: MarkedFigureProps & { folder: string }) {
  return (
    <figure className="my-(--space-6)">
      <div className="relative">
        <Picture
          folder={folder}
          src={src}
          alt={alt}
          sizes="(width >= 47.5rem) 40rem, 90vw"
          className="h-auto w-full rounded-tr-media"
        />
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 size-full fill-none stroke-3 stroke-callout"
        >
          {marks.map(({ x, y, width, height, note }) => (
            <ellipse
              key={note}
              cx={x}
              cy={y}
              rx={width / 2}
              ry={height / 2}
              transform={`rotate(-2 ${x} ${y})`}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        {marks.map(({ x, y, width, note }, index) => (
          <span
            key={note}
            aria-hidden="true"
            className={`${badge} -translate-1/2 absolute`}
            style={{ left: `${x - width / 2}%`, top: `${y}%` }}
          >
            {index + 1}
          </span>
        ))}
      </div>
      <figcaption>
        <ol className="mt-(--space-4) grid gap-(--space-3)">
          {marks.map(({ note }, index) => (
            <li key={note} className="flex gap-(--space-3)">
              <span aria-hidden="true" className={`${badge} shrink-0`}>
                {index + 1}
              </span>
              {note}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
