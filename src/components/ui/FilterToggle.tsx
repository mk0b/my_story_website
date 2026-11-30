"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export interface FilterOption<T extends string> {
  value: T;
  label: string;
  dotClass?: string;
}

/** Segmented pill toggle with an animated active indicator. */
export default function FilterToggle<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: FilterOption<T>[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative isolate inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active ? "border-navy text-white" : "border-border bg-surface text-muted hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId="filter-active"
                className="absolute inset-0 -z-10 rounded-full bg-navy"
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
              />
            )}
            {opt.dotClass && <span className={cn("size-2 rounded-full", opt.dotClass)} aria-hidden />}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
