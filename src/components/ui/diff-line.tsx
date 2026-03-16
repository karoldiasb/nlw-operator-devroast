import { type ComponentProps, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const diffLineVariants = tv({
  base: ["flex items-center gap-2 px-4 py-2 font-mono text-body"],
  variants: {
    type: {
      removed: "bg-diff-removed",
      added: "bg-diff-added",
      context: "",
    },
  },
  defaultVariants: {
    type: "context",
  },
});

type DiffLineVariants = VariantProps<typeof diffLineVariants>;

type DiffLineProps = Omit<ComponentProps<"div">, "children"> &
  DiffLineVariants & {
    code: string;
  };

const prefixMap = {
  removed: "-",
  added: "+",
  context: " ",
} as const;

const prefixColorMap = {
  removed: "text-accent-red",
  added: "text-accent-green",
  context: "text-text-tertiary",
} as const;

const codeColorMap = {
  removed: "text-text-secondary",
  added: "text-text-primary",
  context: "text-text-secondary",
} as const;

const DiffLine = forwardRef<HTMLDivElement, DiffLineProps>(
  ({ className, type = "context", code, ...props }, ref) => {
    const lineType = type ?? "context";

    return (
      <div
        ref={ref}
        className={diffLineVariants({ type, className })}
        {...props}
      >
        <span className={prefixColorMap[lineType]}>{prefixMap[lineType]}</span>
        <span className={codeColorMap[lineType]}>{code}</span>
      </div>
    );
  },
);

DiffLine.displayName = "DiffLine";

export { DiffLine, type DiffLineProps, diffLineVariants };
