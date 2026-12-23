import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";
import type * as React from "react";

const buttonVariants = cva(
  "inline-flex min-h-(--size-target) items-center justify-center gap-(--space-2) rounded-control transition-colors duration-(--duration-quick)",
  {
    variants: {
      variant: {
        primary:
          "bg-action-background px-(--space-5) font-semibold text-action-text hover:bg-action-background-hover active:translate-y-px",
        secondary:
          "border border-line-control px-(--space-4) font-semibold hover:bg-surface-overlay active:translate-y-px",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      type={asChild ? undefined : "button"}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}
