import { ExternalLink } from "lucide-react";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";
import Reveal from "@/components/ui/Reveal";
import SocialIcon from "@/components/ui/SocialIcon";

const featured = projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);

export default function Projects() {
  return (
    <section id="projects" className="border-t border-border bg-surface/50 py-16 sm:py-22">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Things I’ve built"
          description="Full-stack and API-driven builds from my JavaScript training, where I first got hands-on with the REST APIs, auth and data modeling I work with every day."
        />

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => {
            const hero = i === 0;
            return (
              <li key={p.id} className={cn(hero && "md:col-span-2")}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <article
                    className={cn(
                      "group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition duration-300 hover:-translate-y-0.5 hover:border-plum/40 hover:shadow-[0_20px_40px_-24px_rgba(91,42,134,0.35)]",
                      hero && "lg:flex-row",
                    )}
                  >
                    <div
                      className={cn(
                        "relative overflow-hidden border-b border-border bg-bg",
                        hero && "lg:w-[58%] lg:border-b-0 lg:border-r",
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.image.src}
                        alt={p.image.alt}
                        width={1313}
                        height={825}
                        loading="lazy"
                        className="aspect-[16/10] h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-bold text-ink">{p.title}</h3>
                      <dl className="mt-3 space-y-2 text-sm leading-relaxed">
                        <div>
                          <dt className="inline font-mono text-xs font-medium uppercase tracking-wider text-terracotta">
                            Problem ·{" "}
                          </dt>
                          <dd className="inline text-muted">{p.problem}</dd>
                        </div>
                        <div>
                          <dt className="inline font-mono text-xs font-medium uppercase tracking-wider text-plum">
                            Solution ·{" "}
                          </dt>
                          <dd className="inline text-muted">{p.solution}</dd>
                        </div>
                      </dl>

                      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
                        {p.stack.map((s) => (
                          <li key={s}>
                            <Pill className="font-mono text-[11px]">{s}</Pill>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex flex-wrap gap-2 pt-6">
                        {p.liveUrl && (
                          <ButtonLink href={p.liveUrl} external className="px-4 py-2" aria-label={`Live demo of ${p.title}`}>
                            <ExternalLink className="size-4" aria-hidden /> Live Demo
                          </ButtonLink>
                        )}
                        <ButtonLink
                          href={p.githubUrl}
                          variant="secondary"
                          external
                          className="px-4 py-2"
                          aria-label={`Source code for ${p.title} on GitHub`}
                        >
                          <SocialIcon label="GitHub" className="size-4" /> Source Code
                        </ButtonLink>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
