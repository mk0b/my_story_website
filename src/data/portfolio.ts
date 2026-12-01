/**
 * Single source of truth for all site content.
 * Edit text, links and projects here — components read from this file only.
 */

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/** Drives timeline filters and the color of tags/nodes site-wide. */
export type Category = "customer" | "technical" | "education";

export const categoryMeta: Record<
  Category,
  { label: string; color: "terracotta" | "plum" | "sage" }
> = {
  customer: { label: "Leadership & Customer Impact", color: "terracotta" },
  technical: { label: "Technical & Dev", color: "plum" },
  education: { label: "Education", color: "sage" },
};

export interface SocialLink {
  label: "GitHub" | "LinkedIn";
  href: string;
  handle: string;
}

export interface Profile {
  name: string;
  shortName: string;
  monogram: string;
  location: string;
  headline: string;
  /** Hero lead statement (larger, charcoal). */
  lead: string;
  /** Hero supporting bio (body size, muted). */
  bio: string;
  taglines: string[];
  photo: { src: string; alt: string };
  socials: SocialLink[];
  siteUrl: string;
}

export interface Role {
  title: string;
  dates: string;
  /** One-line impact summary. */
  summary: string;
  highlights: string[];
  categories: Category[];
  tags: string[];
}

/** A company (or program) block on the timeline. Roles are newest-first. */
export interface Milestone {
  id: string;
  organization: string;
  span: string;
  location?: string;
  roles: Role[];
}

export interface Project {
  id: string;
  title: string;
  problem: string;
  solution: string;
  stack: string[];
  image: { src: string; alt: string };
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  /** Lower numbers render first. */
  order: number;
}

export interface SkillGroup {
  title: string;
  accent: "plum" | "terracotta" | "sage";
  items: string[];
}

export interface Credential {
  name: string;
  issuer: string;
  date?: string;
  /** Short qualifier shown after the name, e.g. a team name. */
  detail?: string;
  kind: "certification" | "award";
  /** Optional image opened in a lightbox from the list item. */
  image?: { src: string; alt: string };
}

export interface Testimonial {
  quote: string;
  name: string;
  context: string;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

export const profile: Profile = {
  name: "Megan Katherine O'Brien",
  shortName: "Megan",
  monogram: "MKO",
  location: "Atlanta, GA",
  headline:
    "Implementation Manager II at OpenSesame · SaaS & LMS/LXP integrations · Full-stack JavaScript",
  lead: "I turn complex technical implementations into clear, confident customer experiences.",
  bio: "With experience spanning support, implementation, and full-stack JavaScript, I bridge the gap between engineering and enterprise customers—guiding SSO setups, API integrations, and platform onboardings from kickoff to launch.",
  taglines: [
    "Full-Stack JavaScript Developer",
    "Implementation & Integrations",
    "Customer Enablement",
    "Community Builder",
    "Lifelong Learner",
  ],
  photo: {
    src: "/images/megan_picture.jpg",
    alt: "Megan smiling at a café table, chin on her hand, coffee in the other, with a chess game in progress in front of her.",
  },
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/megankob/", handle: "in/megankob" },
    { label: "GitHub", href: "https://github.com/mk0b", handle: "mk0b" },
  ],
  siteUrl: "https://www.megankatherineobrien.com",
};

export const linkedInUrl =
  profile.socials.find((s) => s.label === "LinkedIn")?.href ?? profile.siteUrl;

export const milestones: Milestone[] = [
  {
    id: "opensesame",
    organization: "OpenSesame",
    span: "Mar 2021 – Present",
    location: "Remote",
    roles: [
      {
        title: "Implementation Manager II",
        dates: "Mar 2025 – Present",
        summary:
          "Lead complex SaaS implementations and strategic integration initiatives for enterprise customers.",
        highlights: [
          "Led a four-month migration of 60 customers from Bridge Embedded to Direct Integration.",
          "Manage a portfolio of ~20 concurrent implementation projects.",
          "Partner across Product, Engineering, Sales and Customer Success.",
        ],
        categories: ["customer", "technical"],
        tags: ["Enterprise SaaS", "LMS/LXP", "Migrations"],
      },
      {
        title: "Implementation Manager I",
        dates: "Mar 2023 – Mar 2025",
        summary:
          "Owned technical implementations while expanding into process improvement, presales and team leadership.",
        highlights: [
          "Redesigned the implementation request and tracking process in Asana for consistency and visibility.",
          "Coordinated ~20 implementation tasks per month across six internal teams and external partners.",
        ],
        categories: ["customer"],
        tags: ["Process Design", "Presales", "Asana"],
      },
      {
        title: "Implementation Specialist",
        dates: "Mar 2021 – Mar 2023",
        summary:
          "Built a foundation in technical onboarding, customer integrations and solution design.",
        highlights: [
          "Led customer and presales discussions on OAuth, APIs, web services and SSO.",
          "Translated technical concepts for both technical and non-technical audiences.",
        ],
        categories: ["technical", "customer"],
        tags: ["OAuth", "SSO", "APIs"],
      },
    ],
  },
  {
    id: "workstep",
    organization: "WorkStep",
    span: "Oct 2020 – Mar 2021",
    roles: [
      {
        title: "Customer Support Associate",
        dates: "Oct 2020 – Mar 2021",
        summary: "Delivered responsive SaaS support from small businesses to enterprise.",
        highlights: [
          "Consistently exceeded KPIs for resolution, customer feedback and response-time SLAs.",
          "Built a centralized internal knowledge base and customer-facing documentation.",
        ],
        categories: ["customer"],
        tags: ["SaaS Support", "Documentation"],
      },
    ],
  },
  {
    id: "treehouse",
    organization: "Treehouse",
    span: "2019 – 2021",
    location: "Remote",
    roles: [
      {
        title: "Mentor Code Reviewer",
        dates: "Feb 2020 – Aug 2020",
        summary:
          "Combined full-stack JavaScript expertise with mentorship for Techdegree students.",
        highlights: [
          "Mentored learners in the Full Stack JavaScript Techdegree community.",
          "Reviewed full-stack JS projects with clear, actionable feedback.",
        ],
        categories: ["technical"],
        tags: ["Code Review", "Mentorship", "JavaScript"],
      },
      {
        title: "Slack Champion (Volunteer)",
        dates: "Nov 2019 – Jan 2021",
        summary: "Student ambassador trusted to support and encourage the Techdegree community.",
        highlights: [
          "Answered student questions and code-reviewed peer projects.",
          "Organized weekly video meetups and in-person gatherings for the cohort.",
        ],
        categories: ["customer"],
        tags: ["Community"],
      },
      {
        title: "Full Stack JavaScript Techdegree",
        dates: "2019 – Mar 2020",
        summary: "First in my cohort to finish — all 10 projects graded “Exceeds Expectations.”",
        highlights: ["JavaScript, Node.js, React, Express and SQL."],
        categories: ["education", "technical"],
        tags: ["Node.js", "React", "Express", "SQL"],
      },
    ],
  },
  {
    id: "tapclicks",
    organization: "TapClicks",
    span: "May 2015 – Apr 2019",
    roles: [
      {
        title: "Implementation Business Analyst",
        dates: "Oct 2018 – Apr 2019",
        summary:
          "Moved from enterprise customer success into implementation process design.",
        highlights: [
          "Created a standardized enterprise implementation framework for the full product suite.",
          "Established handoffs across Product, Engineering, CS, Sales, Support and Implementation.",
        ],
        categories: ["customer"],
        tags: ["Implementation", "Frameworks"],
      },
      {
        title: "Customer Success Manager",
        dates: "Jul 2017 – Oct 2018",
        summary: "Managed strategic relationships with TapClicks' largest enterprise customers.",
        highlights: [
          "Primary partner for enterprise accounts across support, training and managed services.",
          "Led single- and multi-product onboarding programs end to end.",
        ],
        categories: ["customer"],
        tags: ["Enterprise CS", "Onboarding"],
      },
      {
        title: "Manager of Customer Success",
        dates: "Sep 2016 – Jul 2017",
        summary: "Led the Support and Onboarding functions.",
        highlights: [
          "Coached the Support and Onboarding teams through complex customer issues.",
          "Built customer and employee training programs on products and integrations.",
        ],
        categories: ["customer"],
        tags: ["Leadership", "Training"],
      },
      {
        title: "Supervisor of Customer Success",
        dates: "Dec 2015 – Sep 2016",
        summary: "Promoted into leadership: team performance, training and process improvement.",
        highlights: ["Supervised and coached the Customer Success team."],
        categories: ["customer"],
        tags: ["Leadership"],
      },
      {
        title: "Customer Success Support Associate",
        dates: "May 2015 – Dec 2015",
        summary: "Built a foundation in SaaS support and technical troubleshooting.",
        highlights: ["Developed product and integration knowledge across support channels."],
        categories: ["customer", "technical"],
        tags: ["Troubleshooting", "Integrations"],
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "fullstack-courses",
    title: "Full Stack Courses App + REST API",
    problem:
      "Learners needed a way to browse, create and manage courses, with ownership rules so only authors can edit their own content.",
    solution:
      "A React client on top of an Express + Sequelize REST API with user authentication, protected routes and server-side validation.",
    stack: ["React", "Node.js", "Express", "Sequelize", "REST API"],
    image: {
      src: "/images/projects/fullstack-courses.png",
      alt: "Courses dashboard showing a grid of purple course cards and a New Course tile.",
    },
    githubUrl: "https://github.com/mk0b/full-stack-react-rest-api-project-10",
    featured: true,
    order: 1,
  },
  {
    id: "sql-library",
    title: "SQL Library Manager",
    problem: "A library needed a simple way to catalog its books and keep records current.",
    solution:
      "A server-rendered Node/Express app with full CRUD over a SQL database via Sequelize, plus search, pagination and form validation.",
    stack: ["Node.js", "Express", "Sequelize", "SQL"],
    image: {
      src: "/images/projects/sql-library.png",
      alt: "The Book Storage App: a searchable, paginated table of book titles, authors, genres and years.",
    },
    githubUrl: "https://github.com/mk0b/sql-library-manager-project-8",
    featured: true,
    order: 2,
  },
  {
    id: "react-gallery",
    title: "React Gallery · Giphy API Search",
    problem: "Searching a third-party GIF API should feel instant, and every search should be shareable by URL.",
    solution:
      "A React app with client-side routing that queries the Giphy API and renders animated GIF results, so every search and topic tag is a linkable route.",
    stack: ["React", "React Router", "Giphy API"],
    image: {
      src: "/images/projects/react-gallery.jpg",
      alt: "Giphy search app with a search bar, topic tags and a grid of horse GIF results.",
    },
    githubUrl: "https://github.com/mk0b/react-gallery-app-project-7",
    liveUrl: "https://mk0b.github.io/react-gallery-app-project-7/#/horses",
    featured: true,
    order: 3,
  },
  {
    id: "public-api",
    title: "Public API Requests · Employee Directory",
    problem: "Show a browsable employee directory from live data without a backend.",
    solution:
      "Vanilla JavaScript using the Fetch API against the Random User API, with search and a modal detail view.",
    stack: ["JavaScript", "Fetch API", "REST API"],
    image: {
      src: "/images/projects/public-api.png",
      alt: "Employee directory with a search box and cards showing profile photos, emails and locations.",
    },
    githubUrl: "https://github.com/mk0b/Public-API-Requests-Project-5",
    liveUrl: "https://mk0b.github.io/Public-API-Requests-Project-5/",
    featured: true,
    order: 4,
  },
  {
    id: "phrase-game",
    title: "OOP Phrase Hunter Game",
    problem: "Build an interactive browser game that stays easy to read and extend.",
    solution:
      "An object-oriented JavaScript word game with Game and Phrase classes driving keyboard and on-screen input.",
    stack: ["JavaScript", "OOP", "DOM"],
    image: {
      src: "/images/projects/phrase-game.png",
      alt: "Phrase Hunter game with partially revealed letter tiles, an on-screen keyboard and heart-shaped lives.",
    },
    githubUrl: "https://github.com/mk0b/OOP-Game-Show-Project-4",
    liveUrl: "https://mk0b.github.io/OOP-Game-Show-Project-4/",
    featured: true,
    order: 5,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Technical & APIs",
    accent: "plum",
    items: [
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "SQL / Sequelize",
      "REST APIs",
      "OAuth",
      "SSO",
      "LMS / LXP integrations",
      "Linux & web ops",
    ],
  },
  {
    title: "Customer & Partner Strategy",
    accent: "terracotta",
    items: [
      "Enterprise SaaS implementations",
      "Customer migrations",
      "Presales & solution design",
      "Customer enablement",
      "Process design",
      "Training programs",
      "Cross-functional leadership",
    ],
  },
];

export const credentials: Credential[] = [
  { name: "Catalyst Club (3x Selected)", issuer: "OpenSesame", date: "2022 · 2024 · 2026", kind: "award" },
  {
    name: "Hackweek “Most Creative” Award",
    detail: "Team Hidden Gems",
    issuer: "OpenSesame",
    date: "Jul 2021",
    kind: "award",
    image: {
      src: "/images/hackweek-award.jpg",
      alt: "Terminal-style Hackweek award card from OpenSesame with an ASCII trophy: Award, Most Creative; Team, Hidden Gems; Date, July 2021.",
    },
  },
  { name: "AI Foundations Master Certification", issuer: "Boot Camp Digital", date: "2026", kind: "certification" },
  { name: "Connect for Emerging Leaders", issuer: "Eager Labs", date: "2021 · 2023", kind: "certification" },
  { name: "Full Stack JavaScript Techdegree", issuer: "Treehouse", date: "2020", kind: "certification" },
  {
    name: "A.S. Computer Networking Systems, with honors",
    issuer: "ITT Technical Institute",
    date: "2011",
    kind: "certification",
  },
];

/** `icon` maps to a Lucide icon in the Snapshot section. */
export interface Interest {
  label: string;
  icon: "runner" | "guitar" | "gamer" | "animals" | "baker" | "traveler";
}

export const beyondWork: Interest[] = [
  { label: "Runner", icon: "runner" },
  { label: "Guitar & Ukulele", icon: "guitar" },
  { label: "Gamer", icon: "gamer" },
  { label: "Animal Lover", icon: "animals" },
  { label: "Bread Baker", icon: "baker" },
  { label: "Traveler", icon: "traveler" },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "She was the first to complete the FSJT program, completing each of the 10 required projects with a grade of “exceeds expectations.” … Megan is also an exceptional community builder.",
    name: "Julian Johannesen",
    context: "Treehouse Techdegree cohort peer",
  },
  {
    quote:
      "Megan is super detail oriented and passionate about ensuring a positive experience for our customers… I was always blown away by the level of detail she would go to.",
    name: "Adam B.",
    context: "Cross-department colleague, TapClicks",
  },
  {
    quote:
      "I hired Megan for 2 main reasons. First, she is extremely intelligent. Second was her desire to learn and improve herself… She is smart, hardworking and versatile.",
    name: "Bob Lentini",
    context: "Hiring manager",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#career", label: "Career" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
] as const;
