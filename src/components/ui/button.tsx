import { type ComponentProps, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const buttonVariants = tv({
  base: [
    "inline-flex items-center justify-center font-mono",
    "cursor-pointer transition-colors",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  variants: {
    variant: {
      primary: [
        "bg-accent-green text-text-on-accent",
        "text-body font-medium",
        "hover:bg-accent-green-hover",
      ],
      secondary: [
        "border border-border-primary text-text-primary",
        "text-caption font-normal",
        "hover:bg-border-primary/50",
      ],
      ghost: [
        "border border-border-primary text-text-secondary",
        "text-caption font-normal",
        "hover:text-text-hover hover:border-border-hover",
      ],
    },
    size: {
      sm: "px-3 py-1.5",
      md: "px-4 py-2",
      lg: "px-6 py-2.5",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

type ButtonVariants = VariantProps<typeof buttonVariants>;

type ButtonProps = ComponentProps<"button"> &
  ButtonVariants & {
    asChild?: boolean;
  };

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={buttonVariants({ variant, size, className })}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button, type ButtonProps, buttonVariants };
