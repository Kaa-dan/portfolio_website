import type { ComponentProps } from "react";

type Props = ComponentProps<"a"> & { variant?: "primary" | "secondary"; external?: boolean };

// Slightly offset "ink" shadow that presses in on hover, like a rubber stamp.
const styles = {
  primary:
    "border-foreground bg-accent text-on-accent shadow-[3px_3px_0_var(--foreground)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_var(--foreground)]",
  secondary:
    "border-foreground bg-surface text-foreground shadow-[3px_3px_0_var(--foreground)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_var(--foreground)]",
};

export function Button({ variant = "primary", external, className = "", ...props }: Props) {
  return (
    <a
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl border-2 px-5 py-3 text-sm font-semibold transition-all ${styles[variant]} ${className}`}
    />
  );
}
