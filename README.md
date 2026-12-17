# SEYOFI Intelligent Core

Bilingual Arabic/English company website built with Next.js 16, React 19 and TypeScript. The landing page is statically rendered; its selected-work collection is managed as Markdown through v0 CMS.

## Content

Portfolio entries live in `.v0-cms/work/` and are validated by `v0-cms.config.ts`. The workspace includes a separate CMS dashboard preview for editing the collection. When running the project locally, start the dashboard with `pnpm exec v0-cms start --no-open`.

## Development

Install dependencies with `pnpm install`, then start the website with `pnpm dev`. `pnpm exec tsc --noEmit` checks types and `pnpm build` creates the production build.

The particle mark uses the existing plain-WebGL renderer in `public/hero.js`, with a reduced-motion fallback. IBM Plex Sans Arabic is bundled under the SIL Open Font License (`public/fonts/OFL.txt`).

The existing GitHub Pages deployment remains on the production branch; this rebuild is developed and previewed separately until an owner-approved migration.
