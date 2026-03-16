import { type ComponentProps, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const cardVariants = tv({
  base: ["flex flex-col gap-3 p-5 font-mono", "border border-border-primary"],
});

type CardVariants = VariantProps<typeof cardVariants>;

type CardProps = ComponentProps<"div"> & CardVariants;

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cardVariants({ className })} {...props}>
        {children}
      </div>
    );
  },
);

Card.displayName = "Card";

export { Card, type CardProps, cardVariants };
