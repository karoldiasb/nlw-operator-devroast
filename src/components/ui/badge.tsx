import { type ComponentProps, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const badgeVariants = tv({
  base: ["inline-flex items-center gap-2", "font-mono text-caption"],
  slots: {
    dot: "size-2 rounded-full shrink-0",
    text: "font-mono text-caption",
  },
  variants: {
    severity: {
      critical: {
        dot: "bg-accent-red",
        text: "text-accent-red",
      },
      warning: {
        dot: "bg-accent-amber",
        text: "text-accent-amber",
      },
      good: {
        dot: "bg-accent-green",
        text: "text-accent-green",
      },
    },
  },
  defaultVariants: {
    severity: "good",
  },
});

type BadgeVariants = VariantProps<typeof badgeVariants>;

type BadgeProps = ComponentProps<"span"> &
  BadgeVariants & {
    label: string;
  };

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, severity, label, ...props }, ref) => {
    const styles = badgeVariants({ severity });

    return (
      <span ref={ref} className={styles.base({ className })} {...props}>
        <span className={styles.dot()} />
        <span className={styles.text()}>{label}</span>
      </span>
    );
  },
);

Badge.displayName = "Badge";

export { Badge, type BadgeProps, badgeVariants };
