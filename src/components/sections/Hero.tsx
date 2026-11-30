import { ArrowDown, MapPin } from "lucide-react";
import { linkedInUrl, profile } from "@/data/portfolio";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";
import Reveal from "@/components/ui/Reveal";
import SocialIcon from "@/components/ui/SocialIcon";

export default function Hero() {
  return (
    <section id="about" className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <Reveal>
            <ul className="mb-7 flex flex-wrap gap-2" aria-label="What I do">
              {profile.taglines.map((t) => (
                <li key={t}>
                  <Pill>{t}</Pill>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="font-mono text-sm text-terracotta">Hi, I’m</p>
            <h1 className="mt-2 text-4xl font-extrabold leading-[1.05] text-ink sm:text-6xl">
              {profile.name}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-xl font-medium leading-snug text-ink sm:text-2xl">{profile.lead}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{profile.bio}</p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#projects">
                View My Work <ArrowDown className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="#career" variant="secondary">
                View My Career
              </ButtonLink>
              <ButtonLink href={linkedInUrl} variant="secondary" external>
                <SocialIcon label="LinkedIn" className="size-4" /> Connect on LinkedIn
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* Editorial photo frame */}
        <Reveal delay={0.1} y={24} className="mx-auto w-full max-w-sm lg:max-w-none">
          <figure className="relative">
            <div
              aria-hidden
              className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] bg-plum-soft sm:-right-5 sm:-top-5"
            />
            <div
              aria-hidden
              className="absolute -bottom-4 -left-4 size-24 rounded-full bg-terracotta-soft sm:size-28"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_30px_60px_-30px_rgba(24,24,27,0.35)]">
              {/* Plain img: static export with unoptimized images, so next/image adds nothing here. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.photo.src}
                alt={profile.photo.alt}
                width={1536}
                height={2048}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover object-[50%_35%]"
              />
            </div>
            <figcaption className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1.5 font-mono text-xs text-terracotta backdrop-blur">
              <MapPin className="size-3.5" aria-hidden /> Based in {profile.location}
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
