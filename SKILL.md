---
name: cole-design
description: Use this skill to generate well-branded interfaces and assets for Cole Mei's personal design system (warm editorial-technical, Rose Pine palette; for a security researcher's blog, research artifacts, and tooling), either for production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files (`styles.css` + `tokens/`, `guidelines/`, `components/`, `ui_kits/`, `slides/`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

Quick start:
- Link the token layer with one file: `<link rel="stylesheet" href="styles.css">`. Set `data-theme="light"` (default), `"dark"`, or `"auto"` on `<html>`.
- Everything resolves from CSS custom properties — see `readme.md` (Visual foundations) and the `guidelines/*.card.html` specimens.
- Reusable React components live in `components/` (Callout, CodeBlock, DataTable, Figure, Diagram + DiagramNode/DiagramArrow, TagChip). Each has a `.prompt.md` with usage.
- Full-screen references: `ui_kits/blog/` (Hugo post) and `slides/` (research deck slide types).

Non-negotiables: warm Rose Pine surfaces (never pure white/black); rose/terracotta primary + iris secondary, used sparingly; no green as a brand color (pine/foam are the semantic "safe/patched" state only); thin hairlines over heavy shadow; subtle 4–8px corners; Newsreader / DM Sans / JetBrains Mono; calm, understated tone; no dark-hacker security clichés.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
