import { type ComponentProps, forwardRef, type ReactNode } from "react";
import { tv } from "tailwind-variants";

const codeWindowVariants = tv({
  slots: {
    root: "flex flex-col border border-border-primary overflow-hidden",
    header: [
      "flex items-center h-10 px-4",
      "border-b border-border-primary bg-surface",
    ],
    trafficLights: "flex items-center gap-2",
    dot: "size-[10px] rounded-full",
    headerSpacer: "flex-1",
    filename: "font-mono text-caption text-text-tertiary",
    body: "flex-1 min-h-0",
  },
});

type CodeWindowProps = ComponentProps<"div"> & {
  filename?: string;
  children: ReactNode;
};

const CodeWindow = forwardRef<HTMLDivElement, CodeWindowProps>(
  ({ className, filename, children, ...props }, ref) => {
    const styles = codeWindowVariants();

    return (
      <div ref={ref} className={styles.root({ className })} {...props}>
        <div className={styles.header()}>
          <div className={styles.trafficLights()}>
            <div className={styles.dot({ className: "bg-accent-red" })} />
            <div className={styles.dot({ className: "bg-accent-amber" })} />
            <div className={styles.dot({ className: "bg-accent-green" })} />
          </div>
          <div className={styles.headerSpacer()} />
          {filename && <span className={styles.filename()}>{filename}</span>}
        </div>
        <div className={styles.body()}>{children}</div>
      </div>
    );
  },
);

CodeWindow.displayName = "CodeWindow";

export { CodeWindow, type CodeWindowProps, codeWindowVariants };
