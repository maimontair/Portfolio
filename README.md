# Tair Larson portfolio

Personal site for Tair Larson, live at https://tairlarsonportfolio.netlify.app.

Built with Gatsby 5, React 18, TypeScript (strict) and styled-components, hosted on Netlify. The design started from [Brittany Chiang's v4](https://github.com/bchiang7/v4), credited in the site footer as she asks.

## Run it

Needs Node 22 (see `.nvmrc`).

```sh
npm install
npm run develop   # http://localhost:8000
```

## Commands

| Command             | What it does                                                                       |
| ------------------- | ---------------------------------------------------------------------------------- |
| `npm run develop`   | Dev server with hot reload                                                         |
| `npm run build`     | Production build into `public/`                                                    |
| `npm run serve`     | Serve the production build on port 9000                                            |
| `npm run typecheck` | TypeScript, no output                                                              |
| `npm run lint`      | ESLint (typescript-eslint strict, React, a11y), zero warnings allowed              |
| `npm run format`    | Prettier, write                                                                    |
| `npm test`          | Unit and component tests (Vitest + Testing Library)                                |
| `npm run test:e2e`  | End-to-end and accessibility tests (Playwright + axe) against the production build |
| `npm run check`     | Typecheck, lint, format check, unit tests and build: the gate CI runs on every PR  |

Run `npm run build` before `npm run test:e2e`; the e2e tests serve `public/`.

## Layout

- `src/pages/`: Gatsby pages (`index.tsx`, `404.tsx`)
- `src/app/`: layout, head tags, error boundary
- `src/features/<name>/`: one folder per section (hero, about, jobs, contact, nav, side, footer, loader), with its styles and tests
- `src/components/icons/`: shared SVG icons
- `src/lib/`: site config, Zod schemas, helpers
- `src/styles/`: global styles and design tokens (`variables.ts`)
- `content/jobs/<company>/index.md`: work history; frontmatter is checked by the Zod schema in `src/features/jobs/jobs.ts`
- `e2e/`: Playwright tests

## Edit content

- Work history: add or edit `content/jobs/<company>/index.md`. Leave `url: ''` for no link.
- Resume: replace `static/resume.pdf`.
- Links, email and nav: `src/lib/config.ts`.

## Deploy

Netlify builds `main` with `npm run build` and publishes `public/` (`netlify.toml`). Pull requests run CI in GitHub Actions.
