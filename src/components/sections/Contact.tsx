import { ArrowUpRight } from "lucide-react";
import { linkedInUrl, profile } from "@/data/portfolio";
import ButtonLink from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import CopyButton from "@/components/ui/CopyButton";
import Reveal from "@/components/ui/Reveal";
import SocialIcon from "@/components/ui/SocialIcon";

const githubUrl = profile.socials.find((s) => s.label === "GitHub")?.href ?? "https://github.com/mk0b";

export default function Contact() {
  return (
    <section id="contact" className="pb-20 pt-2 sm:pb-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-14 sm:px-12 sm:py-20">
            <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-plum-soft" />
            <div aria-hidden className="absolute -bottom-20 right-24 size-40 rounded-full bg-terracotta-soft" />
            <div aria-hidden className="absolute bottom-10 right-6 size-16 rounded-full bg-sage-soft" />

            <div className="relative max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-plum">Contact</p>
              <h2 className="mt-3 text-3xl font-bold text-ink sm:text-5xl">Let’s build something clear together.</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Implementations, integrations, or just swapping notes on making technology feel human. The
                best way to reach me is a message on LinkedIn.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-light"
                >
                  <SocialIcon label="LinkedIn" className="size-4" /> Message me on LinkedIn
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
                <CopyButton value={linkedInUrl} label="Copy LinkedIn URL" />
                <ButtonLink href={githubUrl} variant="secondary" external>
                  <SocialIcon label="GitHub" className="size-4" /> GitHub
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
