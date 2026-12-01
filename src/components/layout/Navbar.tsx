"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import Container from "@/components/ui/Container";
import SocialIcon from "@/components/ui/SocialIcon";

const navSocials = profile.socials;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  /** Section to scroll to once the mobile menu has finished collapsing. */
  const pendingTarget = useRef<string | null>(null);
  const fallbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /**
   * The mobile menu lives inside the sticky header, so collapsing it shrinks the header and
   * shifts the page. iOS Safari cancels a native anchor/smooth scroll when layout shifts mid-scroll,
   * so we close the menu first and scroll only after the exit animation completes.
   */
  function scrollToPending() {
    if (fallbackTimer.current) {
      clearTimeout(fallbackTimer.current);
      fallbackTimer.current = null;
    }
    const id = pendingTarget.current;
    pendingTarget.current = null;
    if (!id) return;
    // (No body scroll lock exists on this site, so there is nothing to clear here.)
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      window.history.pushState(null, "", `#${id}`);
    });
  }

  function handleMobileNav(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    pendingTarget.current = href.replace(/^#/, "");
    setOpen(false);
    // Safety net in case the exit animation callback never fires (e.g. interrupted).
    fallbackTimer.current = setTimeout(scrollToPending, 400);
  }

  useEffect(() => {
    return () => {
      if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-border bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#about"
          className="font-display text-lg font-extrabold tracking-tight text-ink"
          aria-label={`${profile.name}, back to top`}
        >
          {profile.monogram}
          <span className="text-terracotta">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-plum-soft hover:text-plum"
            >
              {l.label}
            </a>
          ))}
          <span className="mx-2 h-5 w-px bg-border" aria-hidden />
          {navSocials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="rounded-full p-2 text-muted transition-colors hover:bg-plum-soft hover:text-plum"
            >
              <SocialIcon label={s.label} className="size-[18px]" />
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-full p-2 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </Container>

      <AnimatePresence onExitComplete={scrollToPending}>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => handleMobileNav(e, l.href)}
                  className="rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-plum-soft hover:text-plum"
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-2 flex gap-2 px-1">
                {navSocials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="rounded-full border border-border bg-surface p-2.5 text-muted"
                  >
                    <SocialIcon label={s.label} className="size-[18px]" />
                  </a>
                ))}
              </div>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
