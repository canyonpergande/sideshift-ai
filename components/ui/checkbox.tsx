import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
}

export function Checkbox({
  label,
  description,
  className,
  ...props
}: CheckboxProps) {
  return (
    <label
      className={cn(
        "flex cursor-pointer gap-3 rounded-xl border border-border bg-white p-3 transition-colors hover:bg-muted",
        className
      )}
    >
      <input
        type="checkbox"
        className="mt-1 size-4 rounded border-border accent-[hsl(214_95%_56%)]"
        {...props}
      />
      <span>
        <span className="block text-sm font-semibold text-brand-ink">{label}</span>
        {description ? (
          <span className="text-xs text-slate-500">{description}</span>
        ) : null}
      </span>
    </label>
  );
}
