import { cn } from "@/lib/cn";

export default function BentoCard({
  className,
  children,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "div" | "article" | "li" | "figure";
}) {
  return (
    <Tag
      className={cn(
        "rounded-[var(--radius-card)] border border-border bg-surface p-6 transition duration-300 sm:p-7",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
