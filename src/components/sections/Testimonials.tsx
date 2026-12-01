import { Quote } from "lucide-react";
import { testimonials } from "@/data/portfolio";
import { accentClasses, type Accent } from "@/lib/accent";
import { cn } from "@/lib/cn";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import BentoCard from "@/components/ui/BentoCard";
import Reveal from "@/components/ui/Reveal";

const accents: Accent[] = ["plum", "terracotta", "sage"];

export default function Testimonials() {
  return (
    <section aria-labelledby="kind-words" className="py-16 sm:py-22">
      <Container>
        <SectionHeading id="kind-words" eyebrow="Kind words" title="What colleagues say" />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => {
            const a = accentClasses[accents[i % accents.length]];
            return (
              <Reveal key={t.name} delay={i * 0.08} className="h-full">
                <BentoCard as="figure" className="flex h-full flex-col">
                  <Quote className={cn("size-6", a.text)} aria-hidden />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/90">{t.quote}</blockquote>
                  <figcaption className="mt-6 border-t border-border pt-4">
                    <p className="font-semibold text-ink">{t.name}</p>
                    <p className="font-mono text-xs text-muted">{t.context}</p>
                  </figcaption>
                </BentoCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
