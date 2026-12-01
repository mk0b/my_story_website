import { Award, Code2, Footprints, Gamepad2, Guitar, Handshake, PawPrint, Plane, Trophy, Wheat } from "lucide-react";
import ImageLightbox from "@/components/ui/ImageLightbox";
import { beyondWork, credentials, skillGroups, type Interest } from "@/data/portfolio";
import { accentClasses } from "@/lib/accent";
import { cn } from "@/lib/cn";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import BentoCard from "@/components/ui/BentoCard";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";

const groupIcons = [Code2, Handshake];

/** Most recent 4-digit year in a date label ("2022 · 2024 · 2026" -> 2026); undated items sort last. */
function latestYear(date?: string) {
  const years = date?.match(/\d{4}/g)?.map(Number) ?? [];
  return years.length ? Math.max(...years) : 0;
}

/** Newest first. Array.prototype.sort is stable, so same-year items keep their order from portfolio.ts. */
const sortedCredentials = [...credentials].sort((a, b) => latestYear(b.date) - latestYear(a.date));

const interestIcons: Record<Interest["icon"], typeof Footprints> = {
  runner: Footprints,
  guitar: Guitar,
  gamer: Gamepad2,
  animals: PawPrint,
  baker: Wheat,
  traveler: Plane,
};

export default function Snapshot() {
  return (
    <section
      id="skills"
      aria-labelledby="snapshot-title"
      className="border-t border-border bg-surface/50 py-16 sm:py-22"
    >
      <Container>
        <SectionHeading id="snapshot-title" eyebrow="Skills" title="Where I add value" />

        <div className="grid gap-5 md:grid-cols-6">
          {skillGroups.map((g, i) => {
            const Icon = groupIcons[i] ?? Code2;
            const a = accentClasses[g.accent];
            return (
              <Reveal key={g.title} delay={i * 0.06} className="md:col-span-3">
                <BentoCard className={cn("h-full", a.hoverBorder)}>
                  <div className={cn("inline-flex rounded-xl p-2.5", a.soft)}>
                    <Icon className={cn("size-5", a.text)} aria-hidden />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-ink">{g.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {g.items.map((item) => (
                      <li key={item}>
                        <Tag accent={g.accent}>{item}</Tag>
                      </li>
                    ))}
                  </ul>
                </BentoCard>
              </Reveal>
            );
          })}

          <Reveal delay={0.12} className="md:col-span-4">
            <BentoCard className="h-full hover:border-sage/40">
              <div className="inline-flex rounded-xl bg-sage-soft p-2.5">
                <Award className="size-5 text-sage" aria-hidden />
              </div>
              <h3 className="mt-4 text-xl font-bold text-ink">Credentials &amp; Awards</h3>
              <ul className="mt-4 divide-y divide-border">
                {sortedCredentials.map((c) => (
                  <li
                    key={c.name}
                    className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="flex items-start gap-2 text-sm font-medium text-ink">
                      {c.kind === "award" && (
                        <Trophy className="mt-0.5 size-3.5 shrink-0 text-terracotta" aria-label="Award" />
                      )}
                      <span>
                        {c.name}
                        {c.detail && <span className="font-normal text-muted"> · {c.detail}</span>}
                        <span className="font-normal text-muted"> · {c.issuer}</span>
                      </span>
                    </span>
                    {(c.date || c.image) && (
                      <span className="flex shrink-0 items-center gap-2">
                        {c.date && <span className="font-mono text-xs text-muted">{c.date}</span>}
                        {c.image && (
                          <ImageLightbox src={c.image.src} alt={c.image.alt} label={`View ${c.name} image`} />
                        )}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </BentoCard>
          </Reveal>

          <Reveal delay={0.18} className="md:col-span-2">
            <BentoCard className="flex h-full flex-col border-[#2C4A75] bg-navy text-white">
              <h3 className="text-xl font-bold">Beyond Work</h3>
              <ul className="mt-5 grid flex-1 grid-cols-2 auto-rows-fr gap-2.5">
                {beyondWork.map((b) => {
                  const Icon = interestIcons[b.icon];
                  return (
                    <li
                      key={b.label}
                      className="flex flex-col justify-center gap-2 rounded-xl border border-[#3D5F8F] bg-[#24456F] px-3.5 py-3 text-sm font-medium text-white"
                    >
                      <Icon className="size-[18px] text-[#F3C7BB]" aria-hidden />
                      {b.label}
                    </li>
                  );
                })}
              </ul>
            </BentoCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
