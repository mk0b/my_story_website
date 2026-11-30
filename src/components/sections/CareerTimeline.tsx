"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { categoryMeta, milestones, type Category } from "@/data/portfolio";
import { accentClasses } from "@/lib/accent";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FilterToggle, { type FilterOption } from "@/components/ui/FilterToggle";
import TimelineNode from "@/components/ui/TimelineNode";

type Filter = "all" | Category;

const options: FilterOption<Filter>[] = [
  { value: "all", label: "All Milestones" },
  ...(Object.keys(categoryMeta) as Category[]).map((c) => ({
    value: c,
    label: categoryMeta[c].label,
    dotClass: accentClasses[categoryMeta[c].color].bg,
  })),
];

export default function CareerTimeline() {
  const [filter, setFilter] = useState<Filter>("all");
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const visible = useMemo(
    () =>
      milestones
        .map((m) => ({
          ...m,
          roles: m.roles.filter((r) => filter === "all" || r.categories.includes(filter)),
        }))
        .filter((m) => m.roles.length > 0),
    [filter],
  );

  return (
    <section id="career" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Career"
          title="From support desk to enterprise integrations"
          description="Ten-plus years of promotions across SaaS customer success and implementation, with a full-stack JavaScript detour that made me the technical translator in the room."
        />

        <div className="mb-12">
          <FilterToggle label="Filter career milestones" options={options} value={filter} onChange={setFilter} />
        </div>

        <div className="relative ml-1.5 sm:ml-2">
          {/* Spine + scroll-linked progress fill */}
          <span aria-hidden className="absolute left-0 top-0 h-full w-px bg-border" />
          {!reduce && (
            <motion.span
              aria-hidden
              style={{ scaleY: progress }}
              className="absolute left-0 top-0 h-full w-px origin-top bg-linear-to-b from-plum via-terracotta to-sage"
            />
          )}

        <ol ref={listRef} className="relative">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((m) => (
              <motion.li
                key={m.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative pb-14 last:pb-0"
              >
                <div className="mb-6 pl-8 sm:pl-10">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                    {m.span}
                    {m.location ? ` · ${m.location}` : ""}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-ink">{m.organization}</h3>
                </div>

                <div className="space-y-9">
                  {m.roles.map((role, i) => (
                    <motion.div
                      key={role.title}
                      layout={!reduce}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4 }}
                    >
                      <TimelineNode
                        role={role}
                        promoted={filter === "all" && i < m.roles.length - 1 && isPromotion(m.id)}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
        </div>
      </Container>
    </section>
  );
}

/** Companies where consecutive roles were internal promotions. */
function isPromotion(milestoneId: string) {
  return milestoneId === "opensesame" || milestoneId === "tapclicks";
}
