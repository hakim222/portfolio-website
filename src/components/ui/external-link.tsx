import type * as React from "react";

type ExternalLinkProps = React.ComponentProps<"a"> & { hint: string };

export function ExternalLink({ hint, children, ...props }: ExternalLinkProps) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> ({hint})</span>
    </a>
  );
}
