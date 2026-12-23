import { Button } from "./button";

type ResumeButtonProps = { href: string; label: string; className?: string };

export function ResumeButton({ href, label, className }: ResumeButtonProps) {
  return (
    <Button asChild variant="secondary" className={className}>
      <a href={href} download>
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="size-4 shrink-0 fill-none stroke-2 stroke-current"
        >
          <path d="M8 1V10.5M3.5 6.5L8 11L12.5 6.5M1.5 14.5H14.5" />
        </svg>
        {label}
      </a>
    </Button>
  );
}
