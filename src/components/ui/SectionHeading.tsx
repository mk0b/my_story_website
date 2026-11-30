import { cn } from "@/lib/cn";
import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  id?: string;
}) {
  return (
    <Reveal className={cn("mb-10 max-w-2xl sm:mb-14", className)}>
      <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-plum">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold text-ink sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </Reveal>
  );
}
