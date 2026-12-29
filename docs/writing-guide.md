# Writing Guide

This guide covers how to write and organize notes in `src/content/wiki/`. Use it when adding notes, editing existing ones, or reorganizing folders. The machine-readable contract is `src/content.config.ts`; existing notes in `src/content/wiki/` show the supported Markdown and MDX features.

## Voice and Style

- Write with a quiet, document-first voice: clear, concrete, and practical. Lead with what the note covers and why it matters, then give details.
- Use active voice, short paragraphs, and specific examples. Prefer explaining a decision and its trade-offs over restating definitions.
- Keep one main idea per note. If a note starts covering two unrelated topics, split it and link the notes to each other.
- Pick one language per garden and stay consistent. Notes under `src/content/wiki/` are written in Indonesian; repository docs, code identifiers, comments, and commit messages stay in English.
- Avoid filler introductions, marketing copy, and repeated summaries. A reader arriving from search should understand the first screen without scrolling.
- Use sentence-style or title case consistently for titles; keep titles specific and short enough to scan in the sidebar and cards.
- Update `updatedAt` whenever the content changes. It drives recently updated sections, changelog ordering, and related-note tie-breakers.

## Frontmatter

Every note requires YAML frontmatter:

```yaml
---
title: "Authentication Flow"
description: "How user authentication works in EduOS."
createdAt: 2026-07-06
updatedAt: 2026-07-06
tags: ["auth", "security", "architecture"]
isPinned: false
growthStage: "budding"
---
```

| Field          | Required | Rules and recommendations                                                                                                                                                               |
| -------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`        | Yes      | 1-120 characters. Rendered as the page's only H1. Aim for under ~50 characters so SEO title normalization fits cleanly.                                                                 |
| `description`  | No       | Maximum 160 characters (longer values fail schema validation). Aim for 120-160 characters; shorter values are padded for SEO metadata. This is the card, changelog, and search snippet. |
| `createdAt`    | Yes      | Date, preferably `YYYY-MM-DD`. Must not be later than `updatedAt`.                                                                                                                      |
| `updatedAt`    | Yes      | Date, preferably `YYYY-MM-DD`. Update on meaningful edits.                                                                                                                              |
| `tags`         | No       | String array, trimmed and deduplicated. Defaults to `[]`. See [Tags](#tags).                                                                                                            |
| `isPinned`     | No       | Defaults to `false`. Pin only hub or high-value entry notes; the home page shows every pinned note.                                                                                     |
| `order`        | No       | Integer for manual sorting in the sidebar, category lists, and pager. Lower values come first; tied or unordered items fall back to the default alphabetical order.                     |
| `growthStage`  | No       | `seedling`, `budding`, or `evergreen`. Defaults to `seedling`.                                                                                                                          |
| `draft`        | No       | Defaults to `false`. `true` hides the note from production routes, navigation, tags, feeds, and search; it stays visible in dev.                                                        |
| `aliases`      | No       | Alternate names accepted by `[[wiki links]]`. Not redirect routes. Use only for real synonyms or old names.                                                                             |
| `slug`         | No       | URL override under `/wiki/`. Lowercase letters, numbers, hyphens, and slash-separated segments; cannot be `index`. Does not change note identity or wiki-link targeting.                |
| `redirectFrom` | No       | Old wiki paths to redirect here with a static `noindex` page. Use when moving or renaming published paths.                                                                              |

Growth stages are editorial signals, not formal review states:

- **seedling**: an early idea or partial note; useful to publish if it has a clear point, or keep as `draft: true` while unfinished.
- **budding**: mostly complete, with the main explanation and enough context to be useful.
- **evergreen**: stable reference material you would link to without caveats.

Do not use tags to express status (`pinned`, `new`, `draft`, `seedling`); use the dedicated frontmatter fields instead.

## Folders and Categories

Folders under `src/content/wiki/` are the URL and navigation structure. Folder names define labels and URLs; only manual ordering uses the optional `_nav.json`.

- `src/content/wiki/architecture/auth-flow.md` becomes `/wiki/architecture/auth-flow/` and appears under the `architecture` section on the home page and sidebar tree.
- Nested folders create nested sections and category pages, for example `architecture/decisions/0001-client-only.md` appears beneath `architecture`.
- A category page (`/wiki/architecture/`) is generated automatically for each folder and lists child categories plus notes directly in that folder. Folder labels are humanized from the kebab-case segment (`ci-cd` -> `Ci Cd`).
- The root `src/content/wiki/index.md` is special: it renders `/wiki/`. It is the natural hub for pinned links to major notes and a short map of top-level sections.
- A note can override its URL with `slug`, but keep the file path meaningful because folder membership drives home sections, category lists, and the sidebar tree.

Recommended folder habits:

- Use lowercase kebab-case folder names and keep the tree shallow: one or two levels is usually enough for a personal garden.
- Keep the tree shallow: two levels under `src/content/wiki/` are enough for this garden.
- Reuse these top-level folders:
  - `getting-started/` for local environment setup, git hooks, linting/formatting, commit convention, and editor config.
  - `standards/` for cross-stack conventions: naming, project structure, and API design.
  - `git/` for branching and collaboration workflow.
  - `architecture/` for auth/SSO, RBAC, clean architecture, dependency injection, database, caching, and file storage.
  - `stacks/` for per-technology standards. Keep stack-specific guides (linting, testing, CI/CD, structure, security, troubleshooting) inside that stack's folder, for example `stacks/golang/testing-guide.mdx`. Inactive stacks such as `react-next/`, `laravel/`, `bun-hono/`, `nestjs/`, and `flutter/` are kept as references.
  - `project-management/` for the Jira playbook: scoping from URD to requirement stories, ticket conventions, copyable templates, roles and status workflow, and JQL/automation.
  - `projects/` for dated case studies and raw evidence (snapshots, retrospective metrics, real examples) that back the playbooks; name files `<topic>-<YYYY-MM>.mdx`, never put normative rules here, and set `draft: true` when a case study contains internal ticket IDs, people, private paths or domains, or organization-specific data.
  - `agents/` for AI agents, skills locations and categories, MCP servers, and `AGENTS.md`/docs conventions.
  - `guides/` for practical how-tos: onboarding, testing overview, CI/CD overview, deployment, Docker, design system, Excel import/export, offline-first backup, and filterable tables.
  - `notes/` for security, performance, troubleshooting, and analytics/monitoring.
- Shared tool references used by several stacks (for example Biome) and cross-stack overview notes stay at `getting-started/` or `guides/`; those notes link to the stack-specific notes instead of duplicating them.
- Add a new top-level folder only when a new domain is clearly distinct; avoid creating near-duplicate sections such as both `guide/` and `guides/`.
- Moving a published file changes its URL. Add the old path to `redirectFrom` and update wiki links in the same change.

### Manual Ordering

Notes and categories are sorted alphabetically by default. To pin a custom order, set `order` in a note's frontmatter and/or add `src/content/wiki/_nav.json` for categories:

```json
{
  "getting-started": 10,
  "getting-started/local-environment": 10,
  "standards": 20,
  "architecture": 30,
  "guides": 40,
  "guides/testing": 10,
  "stacks": 50
}
```

- Keys are folder paths relative to the content root, using lowercase slash-separated segments. Nested keys target subcategories and sub-subcategories: `guides/testing` orders that subcategory among the children of `guides`. Each level is sorted independently. Unknown paths fail `bun run check:links` and the build.
- Numbers sort ascending. Items with an explicit order come before items without one; ties and unordered items keep the default order (notes before folders, then alphabetical).
- Notes and categories share one ordering space among siblings. If ordered categories should stay below a root note such as `index`, give that note an explicit `order` too.
- The same order drives the sidebar tree, prev/next pager, and notes/subcategories on category pages. The config file is optional.
- This wiki gives every note and category an explicit `order`, spaced in steps of 10 and unique among siblings so sorting never falls back to alphabetical. Keep overview notes first in each folder; when inserting an item, renumber the siblings or use an integer gap instead of reusing a value.

## Tags

Tags are cross-cutting topics for browsing, per-tag RSS feeds, search, and related notes. They are case-sensitive as written, so keep them canonical:

- Use lowercase kebab-case: `ci-cd`, `go`, `db`, `design`, `security`.
- Reuse existing tags from `/tags/` before inventing a new one. Avoid synonyms and spelling variants (`auth` vs `authentication`, `db` vs `database`).
- Use 2-4 tags per note: usually one broad area plus one or two specific technologies or concepts.
- Prefer topic tags over document-type tags. Tags such as `guide`, `qa`, `hub`, and `index` exist in the sample content, but use them sparingly so they remain useful filters.
- Tags contribute weight 2 to related-note scoring, while wiki links contribute weight 4. Tag notes around the connections you want readers to discover next.

## Links, Backlinks, and Related Notes

Wiki links connect the garden automatically:

```markdown
See [[authentication-flow]] for the full flow.
Read [[auth-flow|the auth flow]] with a custom label.
Jump to [[authentication-flow#Token refresh]] when your token expires.
```

- Target a note by path when basenames collide, for example `[[architecture/caching]]` vs `[[notes/caching]]`.
- Use `[[note|label]]` when the surrounding sentence needs a natural phrase.
- Use `[[note#Heading]]` to link to an exact heading; the heading text is matched against the note's rendered headings.
- Wiki links inside fenced code or inline code are ignored.
- Hovering or focusing a rendered wiki link shows a small preview with the target note's title, description, and growth stage; press `Escape` to dismiss it.
- Backlinks are listed with the sentence context around each link, so you can see why one note points at another without opening the source.
- Links create backlinks automatically. A plain Markdown link does not count as a wiki-link backlink, though it still renders.
- Related notes are computed from shared tags and bidirectional wiki links, ordered by score and then recency, with a maximum of three. Aim for two to five purposeful wiki links per note instead of a link dump.
- Run `bun run check:links` after edits. It reports broken links, ambiguous basenames, missing heading anchors, links to drafts, duplicate slugs/titles, conflicting aliases, and bad dates.

## Recommended Note Structure

The page already renders the title, description, metadata, TOC, related notes, backlinks, and pager from frontmatter and derived data. Do not hand-write those sections in the note body.

A reliable pattern:

1. Start with one or two short intro paragraphs explaining the point of the note.
2. Use H2 for main sections and H3 for detail. The TOC includes H2-H4; body H1 headings are stripped (use the frontmatter title instead).
3. Add examples, commands, tables, or diagrams where they make the idea concrete.
4. Link to prerequisites and follow-up notes naturally in the prose.
5. Finish with practical caveats or next steps only if they add information; no boilerplate "Conclusion" section is required.

Recommended content by note type:

| Note type                | What to include                                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------ |
| Project overview         | Purpose, scope, current status, key links, main components, and open questions.                        |
| Architecture or decision | Context, current design, data/request flow, trade-offs, alternatives considered, and consequences.     |
| How-to or runbook        | Goal, prerequisites, numbered steps with exact commands, verification step, and troubleshooting notes. |
| Reference or API         | Scope, tables or definition lists, edge cases, examples, and related contracts.                        |
| General note or essay    | One clear claim or practice, short sections, concrete examples, and links to related notes.            |

## Markdown and MDX Features

Veka supports standard Markdown plus these extensions:

- **Callouts**: `> [!note]`, `> [!tip]`, `> [!important]`, `> [!warning]`, `> [!caution]`. Use them for real side notes or risks, not as decoration.
- **Footnotes**: `[^1]` with `[^1]: text` at the bottom, useful for references and caveats.
- **Code**: fenced code blocks with a language identifier; copy button appears automatically. Use inline code for commands, paths, identifiers, and field names.
- **Tables and definition lists**: use tables for comparisons and reference matrices; use definition lists for term/definition pairs.
- **Task lists**: `- [ ]` and `- [x]` render with accessible labels.
- **Collapsible details**: `<details><summary>...</summary>` for supplementary material that would clutter the flow.
- **Math**: inline `$...$` and block `$$...$$` via KaTeX.
- **Highlights and sub/superscripts**: `==highlighted==`, `H,,2,,O`, `X^2^`.
- **Keyboard keys**: `<kbd>Ctrl</kbd> + <kbd>C</kbd>`.
- **Mermaid**: ` ```mermaid ` blocks render to static SVG at build time through Pele. Pele supports every built-in Mermaid 12.1 diagram type (flowchart, sequence, state, gitGraph, mindmap, ER, timeline, and others); pick the type that matches the content and check the [compatibility page](https://pele.run/compatibility) before relying on newer syntax. Add `accTitle` and `accDescr` where the diagram type supports them; the renderer prefixes SVG IDs per diagram and injects zoom controls (50–300%), a Mermaid source toggle, and a larger dialog view with its own zoom controls.
- **File trees**: in `.mdx`, import `FileTree` from `@/components/wiki/prose/FileTree.astro` after frontmatter and wrap an indented Markdown list in `<FileTree>...</FileTree>`.
- **Images**: provide meaningful alt text. Images are lazy-loaded and styled with constrained width and radius.

Use `.mdx` only when a note needs an Astro component such as `FileTree`. Ordinary notes should stay `.md` for simplicity.

## Drafts, Renames, and Metadata Cleanup

- Publish work in progress as `draft: true` while restructuring; remember it is still visible in `bun run dev` so you can preview it.
- A published note linking to a draft fails `check:links`; publish the target or remove the link before shipping.
- Use `aliases` for alternate wiki-link names, not for URL redirects. Use `redirectFrom` for moved pages.
- Keep note basenames unique where possible. Duplicate basenames produce a warning and require path-qualified wiki links.
- Update `updatedAt` and keep `createdAt` stable. Never set `updatedAt` earlier than `createdAt`.
- Keep descriptions distinct. Duplicate titles are warned by content validation; duplicate slugs and aliases are errors.
- Check both light and dark themes when adding wide tables, diagrams, or callouts, and test mobile width to avoid horizontal overflow.

## Publication, Redaction, and Case Studies

This wiki is published to the public web (`wiki.khoirul.me`) and its content lives in git history. Treat every note as public unless it is explicitly `draft: true` — and still never commit secrets, tokens, API keys, passwords, or personal data to a draft.

### Normative Notes vs. Case Studies

Normative notes (`getting-started/`, `standards/`, `architecture/`, `stacks/`, `guides/`, `notes/`, `agents/`, `project-management/`) describe reusable practice. Keep project-specific or sensitive details out of them:

- Internal ticket IDs, project keys, and requirement codes from a specific organization.
- Real people's names, emails, usernames, or performance data.
- Private vault paths, home directories, and machine-specific absolute paths.
- Internal hostnames, domains, repository names, or private URLs.
- Organization-specific role/permission matrices, org charts, or approval chains.
- Point-in-time snapshot statistics, baselines, percentiles, or one-off benchmark numbers.

Use generic roles (`layanan Go`, `aplikasi lokal-first`, `boilerplate SaaS`, `referensi wiki`), placeholders (`<PROJECT_KEY>`, `<domain>`, `[REQ-<domain>-NNN]`), and links to public references or dated case studies. A concrete detail belongs in a labeled `Contoh nyata` callout only if it is already public or anonymized.

### Dated Case Studies (`projects/`)

Use `projects/<topic>-<YYYY-MM>.mdx` for evidence that backs a playbook: snapshot metrics, benchmark results, or retrospective observations.

- State the observation window, scope, and method; note that numbers are a snapshot, not a target.
- Link back to the playbook that uses the evidence, and link from the playbook to the case study when it is published.
- Set `draft: true` (plus an internal-only warning) when the note contains real ticket IDs, organization or client names, people, private paths/domains, org role matrices, or sensitive product details from private work. Drafts stay available locally and in the repo for the maintainer but are hidden from production routes, search, feeds, and navigation.
- A published note linking to a draft fails `check:links`; either publish a redacted version or refer to the draft without a wiki link.
- Anonymous, dated benchmark or setup notes may stay published without `draft: true`.

### Periodic Redaction Audit

Before publishing new or edited notes, run these greps from the repository root and review the matches manually (grep cannot detect person names or project vocabulary):

```bash
# Ticket-like keys and requirement codes (adjust the pattern to your tracker)
rg -n -g '*.mdx' -g '!**/projects/**' '\b[A-Z][A-Z0-9]{1,9}-[0-9]{1,5}\b' src/content/wiki
# Home directories, private paths, and internal-looking hosts
rg -n -g '*.mdx' -g '!**/projects/**' '(~/[^ `]+|/Users/|/www/|\.internal\b|\.corp\b)' src/content/wiki
# Secret-like assignments in every note, including drafts
rg -n -g '*.mdx' '(?i)(api[_-]?key|secret|password|token)\s*[:=]\s*[A-Za-z0-9_./+-]{8,}' src/content/wiki
```

Review matches manually: standard tool paths such as `~/.config/...`, `~/.agents/...`, or `~/.bun/...` and dummy CI values (for example `ci-secret`) are expected; private vault/project paths, `/Users/` or `/www/` paths, real credentials, internal project names, collaborator names, ticket IDs, and raw snapshot numbers are not. Also spot-check `git diff` for those. Run this audit when refreshing content, before releases, and when adding a new stack or case study.

## Pre-Publish Checklist

1. Frontmatter has accurate `title`, `description` (120-160 characters), dates, growth stage, and canonical tags.
2. The note has a clear intro, H2/H3 structure, and no duplicate H1.
3. Internal links use `[[...]]` with correct targets/headings, and the note links to at least one relevant neighbor.
4. New or renamed paths have appropriate `redirectFrom` entries.
5. `bun run check:links` passes.
6. Normative notes pass the redaction audit: no internal ticket IDs, people, private paths/domains, org role matrices, or snapshot stats; case studies with internal evidence are `draft: true`.
7. Preview at `/wiki/<path>/` in light and dark themes; verify TOC, related notes, backlinks, and mobile layout.
8. Run `bun run validate` before pushing.
