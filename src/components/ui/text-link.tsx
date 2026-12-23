import { cn } from "cn";
import { Slot } from "radix-ui";
import type * as React from "react";

type TextLinkProps = React.ComponentProps<"a"> & { asChild?: boolean };

/** An underlined link with a full-size touch target. */
export function TextLink({ className, asChild = false, ...props }: TextLinkProps) {
  const Comp = asChild ? Slot.Root : "a";
  return (
    <Comp
      className={cn(
        "inline-flex min-h-(--size-target) items-center text-accent-link underline decoration-1 hover:decoration-2",
        className,
      )}
      {...props}
    />
  );
}
