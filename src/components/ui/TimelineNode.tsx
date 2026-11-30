import { categoryMeta, type Role } from "@/data/portfolio";
import { accentClasses } from "@/lib/accent";
import { cn } from "@/lib/cn";
import Tag from "./Tag";

/** One role on the timeline. The dot color comes from the role's primary category. */
export default function TimelineNode({ role, promoted }: { role: Role; promoted?: boolean }) {
  const primary = accentClasses[categoryMeta[role.categories[0]].color];

  return (
    <div className="relative pl-8 sm:pl-10">
      {/* node dot sits on the spine */}
      <span
        aria-hidden
        className={cn(
          "absolute left-[-5px] top-1.5 size-[11px] rounded-full ring-4 ring-bg sm:left-[-6px] sm:size-[13px]",
          primary.bg,
        )}
      />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="font-mono text-xs text-muted">{role.dates}</p>
        {promoted && (
          <span className="rounded-full border border-border bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            ↑ Promoted
          </span>
        )}
      </div>
      <h4 className="mt-1 text-lg font-semibold text-ink">{role.title}</h4>
      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{role.summary}</p>
      {role.highlights.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {role.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-ink/85">
              <span aria-hidden className={cn("mt-2 size-1 shrink-0 rounded-full", primary.bg)} />
              {h}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {role.categories.map((c) => (
          <Tag key={c} accent={categoryMeta[c].color}>
            {categoryMeta[c].label}
          </Tag>
        ))}
        {role.tags.map((t) => (
          <span key={t} className="rounded-md bg-bg px-2 py-0.5 font-mono text-[11px] leading-5 text-muted">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
