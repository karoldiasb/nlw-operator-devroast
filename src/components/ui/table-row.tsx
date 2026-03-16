import { type ComponentProps, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const tableRowVariants = tv({
  base: [
    "flex items-center gap-6 px-5 py-4 font-mono",
    "border-b border-border-primary",
  ],
});

type TableRowVariants = VariantProps<typeof tableRowVariants>;

type TableRowProps = ComponentProps<"div"> & TableRowVariants;

const TableRow = forwardRef<HTMLDivElement, TableRowProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={tableRowVariants({ className })} {...props}>
        {children}
      </div>
    );
  },
);

TableRow.displayName = "TableRow";

/* ── Cell ────────────────────────────────────────────── */

const tableCellVariants = tv({
  base: "shrink-0",
  variants: {
    grow: {
      true: "min-w-0 flex-1",
    },
  },
  defaultVariants: {
    grow: false,
  },
});

type TableCellVariants = VariantProps<typeof tableCellVariants>;

type TableCellProps = ComponentProps<"div"> &
  TableCellVariants & {
    width?: number;
  };

const TableCell = forwardRef<HTMLDivElement, TableCellProps>(
  ({ className, grow, width, style, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={tableCellVariants({ grow, className })}
        style={grow ? style : { width, ...style }}
        {...props}
      >
        {children}
      </div>
    );
  },
);

TableCell.displayName = "TableCell";

export {
  TableCell,
  type TableCellProps,
  TableRow,
  type TableRowProps,
  tableCellVariants,
  tableRowVariants,
};
