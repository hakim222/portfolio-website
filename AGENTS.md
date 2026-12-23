<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## This project

- Read `README.md` first. All words and facts live in `content/`, never in components.
- The design rules are in `../personal-brand-kit/DESIGN.md`. That kit is private: don't copy its `brand/` notes here.
- Style with the brand tokens. Colours, type sizes and radii have Tailwind names in `src/styles/globals.css`; spacing uses `p-(--space-5)`.
- Write no comments, except in YAML files. Lint exceptions go in `biome.json`.
- Never invent projects, dates or results, and never name a client.
- The site is a static export: no server actions, cookies, redirects in Next.js or default image optimisation.
- Run `bun run check` and `bun run build` before finishing.
