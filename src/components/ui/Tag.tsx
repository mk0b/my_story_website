import { cn } from "@/lib/cn";
import { accentClasses, type Accent } from "@/lib/accent";

/** Small color-coded mono tag. */
export default function Tag({
  accent = "plum",
  className,
  children,
}: {
  accent?: Accent;
  className?: string;
  children: React.ReactNode;
}) {
  const a = accentClasses[accent];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[11px] font-medium leading-5",
        a.soft,
        a.text,
        className,
      )}
    >
      {children}
    </span>
  );
}
