import { profile } from "@/data/portfolio";
import Container from "@/components/ui/Container";
import SocialIcon from "@/components/ui/SocialIcon";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind.
        </p>
        <ul className="flex gap-1">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="inline-flex rounded-full p-2 transition-colors hover:bg-plum-soft hover:text-plum"
              >
                <SocialIcon label={s.label} className="size-[18px]" />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
