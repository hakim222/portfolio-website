import Link from "next/link";

type BreadcrumbProps = { label: string; parent: { label: string; href: string }; current: string };

export function Breadcrumb({ label, parent, current }: BreadcrumbProps) {
  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-(--space-3) text-text-secondary">
        <li>
          <Link
            href={parent.href}
            className="inline-flex min-h-(--size-target) items-center underline decoration-1 hover:decoration-2"
          >
            {parent.label}
          </Link>
        </li>
        <li aria-hidden="true">
          <svg
            viewBox="0 0 8 12"
            aria-hidden="true"
            className="h-3 fill-none stroke-2 stroke-current"
          >
            <path d="M1.5 1L6.5 6L1.5 11" />
          </svg>
        </li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
