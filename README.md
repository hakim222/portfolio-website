# Hakim 'Azizan portfolio

A static portfolio. Next.js, TypeScript, Tailwind CSS and Radix UI, built with Bun and hosted on Cloudflare Workers.

## Change the content

Everything you read on the site is in `content/`. Edit a file, check it with `bun run dev`, then push.

| To change                              | Edit                       |
| -------------------------------------- | -------------------------- |
| Introduction, about text, email, links | `content/site.yaml`        |
| Jobs                                   | `content/experience.yaml`  |
| Education                              | `content/education.yaml`   |
| Skills                                 | `content/skills.yaml`      |
| Buttons and labels                     | `content/ui.yaml`          |
| Projects                               | `content/projects/<name>/` |
| Articles                               | `content/articles/<name>/` |
| Photos                                 | `content/photos/`          |
| Company and university logos           | `content/logos/`           |
| Resume                                 | `public/` (keep the name)  |

A missing text, an impossible date or an unknown field stops the build and names the file.

### Add a project

1. Copy a folder in `content/projects/`. The folder name becomes the address: `/work/<name>`.
2. Edit `project.yaml`. Use `order` to place it, `featured: true` to show it at full width, `image` for its picture, `links` for its demo and GitHub addresses, and `status: draft` to hide it from the live site.
3. For a case study page, write `case-study.mdx`. Without it, the project appears on the home page only.
4. Put images in the same folder and show them with `<Figure src="name.png" alt="..." caption="..." />`. They are resized for you.

### Add an article

1. Copy a folder in `content/articles/`. The folder name becomes the address: `/articles/<name>`.
2. Edit `article.yaml` for the title, summary, date and picture. The newest date comes first, and `status: draft` hides it from the live site.
3. Write the text in `article.mdx`. Images work the same way as in a case study, and `<Arabic>...</Arabic>` shows Arabic text on its own large line. Code blocks marked `js` or `sql` are coloured; add other languages in `src/components/mdx/mdx-body.tsx`. `content/articles/ai-slop` shows the other blocks you can use: `<MarkedFigure>`, `<BarChart>`, `<Compare>`, `<Stages>`, `<Points>`, `<Ratio>`, `<Checklist>`, `<Highlight>` and `<Platforms>`.

Photos are published as they are, so remove location data before adding one.

To give a skill or tool its logo, add it to `src/lib/icons.ts`. Names without one show as text. Flags are in `public/flags/`.

A draft is hidden on the site, but anyone can read it if this repository is public.

## Commands

| Command              | What it does                                          |
| -------------------- | ----------------------------------------------------- |
| `bun run dev`        | Starts the site at http://localhost:3000, with drafts |
| `bun run check`      | Lint, types and tests                                 |
| `bun run format`     | Fixes formatting                                      |
| `bun run build`      | Writes the static site to `out/`                      |
| `bun run preview`    | Serves `out/` as Cloudflare would                     |
| `bun run brand:sync` | Copies tokens and logos from `../personal-brand-kit`  |

## Folders

```text
content/            words, facts and project images
src/app/            pages and metadata
src/components/
  sections/         the parts of the home page
  layout/           header, footer and shared layout
  artwork/  mdx/    brand SVGs, case study styles
  ui/               buttons, badges, tooltips and other shared parts
src/lib/            content loading, dates, SEO
src/styles/         global CSS and brand tokens
scripts/            brand sync and images
tests/              bun test
```

Files copied by `brand:sync` are never edited here. Change them in the brand kit.

## Put it online

In the Cloudflare dashboard, create a Worker from this GitHub repository, then set:

- **Worker name:** `portfolio-website`, the same as in `wrangler.jsonc`
- **Build command:** `bun run build`
- **Deploy command:** `bunx wrangler deploy`

Every push to `main` then updates the site. If the address changes, update `url` in `content/site.yaml`.

Let Cloudflare do the build. On Windows, Next.js gives some prefetch files the wrong name, so in `bun run preview` a page can open empty after several visits. Refresh to fix it. The live site is built on Linux and isn't affected.

## If packages go missing on Windows

OneDrive can tag files in Bun's shared cache, and Bun then installs empty packages without an error. Keep the project outside OneDrive. To repair it, run `bun pm cache rm`, delete `node_modules`, then run `bun install`.
