# my_story_website

Source for [www.megankatherineobrien.com](https://www.megankatherineobrien.com): a personal portfolio built with Next.js (App Router, TypeScript), Tailwind CSS v4, Framer Motion and Lucide. It is exported as a fully static site and deployed to GitHub Pages.

## Develop

Requires **Node 20.9+**.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
npm start        # serve ./out locally
```

## Edit content

All text, links, career milestones, projects, skills and testimonials live in
[`src/data/portfolio.ts`](src/data/portfolio.ts). To add a project, drop a screenshot in
`public/images/projects/` and add an object to `projects` (set `featured: true` and an `order`).

Design tokens (colors, fonts, radius) are in [`src/app/globals.css`](src/app/globals.css) under `@theme`.

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds `out/` and publishes it with
`actions/deploy-pages`. `public/CNAME` keeps the custom domain. In the repo settings, **Pages → Source** must be set to **GitHub Actions**.

The legacy Gatsby site is preserved on the `legacy-gatsby` branch.
