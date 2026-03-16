"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { type ComponentProps, forwardRef, useId } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const toggleVariants = tv({
  slots: {
    root: [
      "relative inline-flex h-[22px] w-10 shrink-0 rounded-full",
      "bg-toggle-track cursor-pointer",
      "transition-colors duration-200",
      "data-[checked]:bg-accent-green",
      "disabled:pointer-events-none disabled:opacity-50",
    ],
    thumb: [
      "pointer-events-none block size-4 rounded-full",
      "bg-toggle-thumb translate-x-[3px] translate-y-[3px]",
      "transition-all duration-200",
      "data-[checked]:bg-text-on-accent data-[checked]:translate-x-[21px]",
    ],
    label: "font-mono text-caption text-text-secondary select-none",
    wrapper: "inline-flex items-center gap-3",
  },
});

type ToggleVariants = VariantProps<typeof toggleVariants>;

type ToggleProps = Omit<
  ComponentProps<typeof SwitchPrimitive.Root>,
  "className"
> &
  ToggleVariants & {
    className?: string;
    label?: string;
  };

const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  ({ className, label, id, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const styles = toggleVariants();

    const toggleElement = (
      <SwitchPrimitive.Root
        ref={ref}
        id={inputId}
        className={styles.root({ className: label ? undefined : className })}
        {...props}
      >
        <SwitchPrimitive.Thumb className={styles.thumb()} />
      </SwitchPrimitive.Root>
    );

    if (!label) return toggleElement;

    return (
      <label htmlFor={inputId} className={styles.wrapper({ className })}>
        {toggleElement}
        <span className={styles.label()}>{label}</span>
      </label>
    );
  },
);

Toggle.displayName = "Toggle";

export { Toggle, type ToggleProps, toggleVariants };
