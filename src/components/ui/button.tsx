import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";
import type * as React from "react";

/** The shadcn/ui button, with variants from the brand kit's component specs. */
const buttonVariants = cva(
  "inline-flex min-h-(--size-target) items-center justify-center rounded-control transition-colors duration-(--duration-quick)",
  {
    variants: {
      variant: {
        primary:
          "bg-action-background px-(--space-5) font-semibold text-action-text hover:bg-action-background-hover active:translate-y-px",
        toggle:
          "border border-line-control px-(--space-3) font-medium hover:bg-surface-raised aria-pressed:border-action-background aria-pressed:bg-action-background aria-pressed:text-action-text",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

function Button({ className, variant, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : "button"}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
