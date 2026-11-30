import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { linkedInUrl, milestones, profile } from "@/data/portfolio";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

/** GA4 measurement ID. Public by design; override locally with NEXT_PUBLIC_GA_ID in .env.local. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-ZWKRQ4876X";

const title = `${profile.name} · Implementation Manager & Full-Stack JavaScript Developer`;
const description =
  "Megan Katherine O'Brien turns complex enterprise SaaS implementations into clear, confident customer experiences, guiding SSO/OAuth setups, API integrations and platform onboardings with a full-stack JavaScript background.";

/** 1200×630 crop of the hero photo, sized for LinkedIn / Open Graph link previews. */
const ogImage = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Megan Katherine O'Brien smiling at a café table with a coffee in hand.",
};

const githubUrl = profile.socials.find((s) => s.label === "GitHub")?.href;
const currentRole = milestones[0].roles[0];

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  keywords: [
    "Megan Katherine O'Brien",
    "Megan O'Brien",
    "Implementation Manager",
    "Enterprise SaaS implementations",
    "SaaS onboarding",
    "SSO",
    "OAuth",
    "API integrations",
    "LMS integrations",
    "LXP integrations",
    "Customer enablement",
    "Solutions engineering",
    "Full-stack JavaScript",
    "React",
    "Node.js",
    "Atlanta",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title,
    description,
    locale: "en_US",
    firstName: "Megan",
    lastName: "O'Brien",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export const viewport: Viewport = { themeColor: "#faf9f6" };

/** schema.org Person for search engines. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: "Megan O'Brien",
  url: profile.siteUrl,
  image: new URL(profile.photo.src, profile.siteUrl).toString(),
  jobTitle: currentRole.title,
  worksFor: { "@type": "Organization", name: milestones[0].organization },
  description,
  address: { "@type": "PostalAddress", addressLocality: "Atlanta", addressRegion: "GA", addressCountry: "US" },
  knowsAbout: [
    "Enterprise SaaS implementation",
    "Single sign-on (SSO)",
    "OAuth",
    "API integrations",
    "LMS and LXP integrations",
    "Customer onboarding",
    "JavaScript",
    "React",
    "Node.js",
  ],
  alumniOf: { "@type": "EducationalOrganization", name: "Treehouse" },
  sameAs: [linkedInUrl, githubUrl].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-dvh">
        {children}

        <script
          type="application/ld+json"
          // Static, trusted object; escape "<" so the JSON can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />

        {/* Google Analytics 4 */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
