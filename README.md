# 🌲 Veka Wiki

**Personal Development Standards & Knowledge Base — powered by the [Veka](https://github.com/masmuss/veka) template.**

A curated wiki documenting software development standards, architecture decisions, stack-specific guidelines, and tooling configurations used across personal projects. Built with Astro as a fast, static, framework-free digital garden.

![Astro](https://img.shields.io/badge/Astro-7+-FF7E33?style=flat-square&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Pagefind](https://img.shields.io/badge/Search-Pagefind-blue?style=flat-square)

---

## ⚡ Features

- **Zero-Config Routing:** Create nested folders under `src/content/wiki/` and URLs, navigation, categories, and sidebar trees are derived automatically.
- **Ultra-Fast Static Search:** Powered by [Pagefind](https://pagefind.app/), indexed locally during the build with no third-party services. Filter results by category or tag, revisit recent searches, prioritize title matches, and press `?` for shortcut help.
- **Zod Schema Validation:** Frontmatter is validated strictly, including tags, aliases, slugs, redirects, drafts, and growth stages.
- **"Digital Garden" Concept:** Track note maturity with `growthStage` (`seedling`, `budding`, `evergreen`) and get contextual backlinks, related notes, an all-notes index with sorting and filters, a changelog, and pinned/recently updated sections on the home page.
- **Minimalist Editorial UI:** Warm stone palette, Spectral headings, Geist body text, Geist Mono metadata, hairline cards, sticky sidebars, and full light/dark themes.
- **Wiki Links:** Use `[[note]]`, `[[note|alias]]`, and `[[note#heading]]` links. Rendered links show hover/focus previews with the note title, description, and growth stage. Unresolved links are highlighted, and `bun run check:links` reports broken links, ambiguous basenames, missing anchors, draft links, conflicting aliases, duplicate titles/slugs, and reversed dates.
- **Feeds & Discovery:** RSS feed at `/rss.xml`, per-tag feeds, tag pages, category pages, sitemap, `llms.txt`, `robots.txt`, and raw Markdown endpoints.
- **Static Mermaid Diagrams:** ` ```mermaid ` fences render to build-time SVG via [Pele](https://pele.run/) with no client JavaScript.
- **Automated Quality Gates:** Playwright smoke tests, axe accessibility checks in light and dark modes, Lighthouse CI, weekly external link checks, scale testing, and unit tests.

---

## 📚 Wiki Content

```text
src/content/wiki/
├── getting-started/          # Local environment, git hooks, lint/format, commit, editor
├── standards/                # Naming, project structure, API design
├── git/                      # Branching and collaboration workflow
├── architecture/             # Auth/SSO, RBAC, clean architecture, DI, database, caching, file storage
├── stacks/                   # Per-stack standards + stack-specific guides
│   ├── golang/               # lint, testing, CI/CD, structure, security, troubleshooting
│   ├── svelte/               # lint, testing, CI/CD, structure
│   ├── astro/                # lint, testing, CI/CD, structure
│   ├── react-router/         # lint, testing, CI/CD, structure
│   ├── bun-elysia/           # lint, CI/CD
│   ├── react-next/           # reference
│   ├── laravel/              # reference: local env, lint, CI/CD, structure
│   ├── bun-hono/             # reference
│   ├── nestjs/               # reference
│   └── flutter/              # reference
├── project-management/       # Jira playbook: scoping, tickets, templates, roles, workflow
├── projects/                 # Dated case studies and source evidence (not normative rules)
├── agents/                   # AI agents, skills, MCP servers, AGENTS.md & docs conventions
├── guides/                   # Onboarding, testing, CI/CD, deployment, Docker, design system, Excel, offline-first, filterable tables
└── notes/                    # Security, performance, troubleshooting, analytics & monitoring
```

Stack-specific how-tos live inside their stack folder; shared tool references (for example Biome) and cross-stack guides stay at the top level. Agents and MCP servers are documented in `agents/` (see `agents/agents-md.mdx` for the `AGENTS.md`/`docs/` conventions).

Notes use `.md` or `.mdx` frontmatter with `title`, `description`, `createdAt`, `updatedAt`, `tags`, `isPinned`, and `growthStage`. Optional fields include `draft`, `aliases`, `slug`, and `redirectFrom`. See [`docs/writing-guide.md`](./docs/writing-guide.md) for authoring conventions.

---

## 🚀 Quick Start

Requires Bun 1.5.0+ and Node.js 26.13+ (pinned in `.nvmrc`).

```bash
# 1. Install dependencies
bun install

# 2. Start the dev server
bun run dev

# 3. Build (required for Pagefind search)
bun run build && bun run preview
```

Search only works against the production build because Pagefind indexes the generated static output.

### Useful scripts

| Command                        | Description                                                      |
| ------------------------------ | ---------------------------------------------------------------- |
| `bun run dev`                  | Start the dev server                                             |
| `bun run build`                | Build the site and Pagefind index                                |
| `bun run preview`              | Preview the production build                                     |
| `bun run deploy:cloudflare`    | Deploy the build to Cloudflare Pages via Wrangler                |
| `bun run validate`             | Run lint, format check, links, tests, typecheck, and build       |
| `bun run lint`                 | Type-aware Oxlint check                                          |
| `bun run format:check`         | Prettier check (`bun fmt --no-script` to fix)                    |
| `bun run check`                | Type-check TS, JS, and Astro files with Bun and the Astro mapper |
| `bun run check:links`          | Validate wiki links, metadata, aliases, slugs, and anchors       |
| `bun run check:external-links` | Check external URLs in wiki content                              |
| `bun run test`                 | Run unit tests with `bun:test`                                   |
| `bun run test:affected`        | Run only tests reachable from changed files                      |
| `bun run test:e2e`             | Run Playwright smoke and axe tests against `dist/`               |
| `bun run test:lighthouse`      | Run Lighthouse CI against `dist/`                                |
| `bun run test:quality`         | Build, then run Playwright, axe, and Lighthouse CI               |
| `bun run test:scale`           | Build 500–1000 synthetic notes in temporary directories          |
| `bun run audit:ci`             | Audit recent GitHub Actions waiting/setup/running timings        |
| `bun run audit:code`           | Audit changed code with fallow against `origin/dev`              |

Local git hooks are managed by [hk](https://hk.jdx.dev) via `hk.pkl`. `bun install` installs the hooks when `hk` is available: pre-commit formats and lints staged files, commit-msg runs Commitlint, and pre-push runs `bun run validate`.

Browser quality checks require Playwright Chromium once per machine (`bunx playwright install chromium`). CI runs `bun run test:quality` in the `quality` job and checks external links every Monday.

---

## 🏗️ Project Structure

```text
├── src/
│   ├── components/          # Header, search, ThemeToggle, SEO, wiki components
│   │   ├── shell/           # Site-wide head, theme, and site links
│   │   ├── search/          # Command-palette search dialog and shortcut reference
│   │   ├── seo/             # Meta, Open Graph, and JSON-LD
│   │   ├── ui/              # Shared UI primitives (including Bejamas Select)
│   │   └── wiki/            # Wiki UI grouped by role
│   │       ├── page/        # Route-level templates: note, category, redirect
│   │       ├── shell/       # Header, sidebars, and colophon
│   │       ├── nav/         # Nav tree, breadcrumbs, and pager
│   │       ├── note/        # Note cards, grid, and growth badges
│   │       └── prose/       # Copy code, heading anchors, and file tree
│   ├── content/wiki/        # Markdown and MDX notes
│   ├── content.config.ts    # Zod schema validation
│   ├── layouts/
│   │   ├── BaseLayout.astro # HTML shell, delegates head to BaseHead
│   │   ├── WikiShell.astro  # Wiki chrome and mobile drawer
│   │   └── WikiLayout.astro # 3-column grid (nav, reading column, TOC)
│   ├── lib/
│   │   ├── wiki/            # Wiki links, backlinks, related notes, remark plugins
│   │   ├── seo.ts           # Title/description normalization & canonical URL
│   │   └── site-config.ts   # Site-wide configuration (name, URL, OG image, etc.)
│   └── pages/
│       ├── index.astro      # Dashboard / Home
│       ├── all.astro        # All-notes index with filters and sorting
│       ├── changelog.astro  # Timeline of recently updated notes
│       ├── 404.astro        # Minimal not-found page
│       ├── rss.xml.ts       # Site RSS feed
│       ├── llms.txt.ts      # AI-readable note index
│       ├── robots.txt.ts    # Generated from SITE.url
│       ├── tags/            # Alphabetical tag index
│       ├── tag/[tag].astro  # Tag detail page
│       ├── tag/[tag]/rss.xml.ts # Per-tag RSS feed
│       ├── raw/[...slug].md.ts # Raw note source endpoint
│       └── wiki/[...slug].astro # Dynamic note/category/redirect routing
├── docs/                    # Maintainer and authoring documentation
├── e2e/                     # Playwright smoke and axe accessibility tests
├── scripts/                 # Link, validation, CI budget, and quality scripts
├── tests/                   # Unit tests (bun:test)
├── public/_headers          # Security and cache headers for static hosts
├── lighthouserc.json        # Lighthouse CI assertions
├── playwright.config.ts     # Playwright browser test configuration
├── hk.pkl                   # Git hooks (format, lint, commitlint, validate)
├── wrangler.jsonc           # Cloudflare Pages project settings
└── astro.config.mjs
```

---

## ⚙️ Configuration

Edit `src/lib/site-config.ts` to customize the site identity:

```ts
export const SITE = {
  name: "Veka", // Site name (used in <title> suffix & og:site_name)
  title: "Veka", // Default page title
  description: "Minimalist Digital Garden", // Fallback meta description
  author: "Veka", // JSON-LD author
  url: "https://wiki.khoirul.me", // Canonical base URL
  image: "/og-image.png", // Default Open Graph image
  favicon: "/favicon.svg", // Favicon path
  repository: {
    url: "https://github.com/masmuss/wiki", // Source repository for Edit and History links
    branch: "main", // Base branch for edit and commit-history URLs
  },
};
```

Set `repository.url` to your GitHub repository to enable the per-note Edit and History actions. Leave `url` empty to hide those links.

Design tokens live in `src/assets/styles/global.css`, and prose typography lives in `src/assets/styles/prose.css`. Maintainer and agent references live in [`docs/index.md`](./docs/index.md).

---

## 🌍 Deployment

The site builds as a static site into `dist/`.

```bash
bun run build
bun run deploy:cloudflare
```

Cloudflare Pages project settings live in `wrangler.jsonc` (`wiki`, output `./dist`). `public/_headers` adds baseline security headers and long-lived caching for `/_astro/*` on Cloudflare Pages and Netlify.

---

## 🙏 Acknowledgements

Built on top of **[Veka](https://github.com/masmuss/veka)** — a minimalist digital garden & wiki starter for Astro by [Masmuss](https://github.com/masmuss).

---

## License

MIT
