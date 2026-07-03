# Cole Design System

A personal, signature design system for **Cole Mei** — AI security researcher (Melbourne). Warm editorial-technical, built on the **Rose Pine** palette family. Used across a Hugo blog, research artifacts (paper figures, slide decks, HTML reports), and personal tooling.

Tone: precise, calm, understated. Generous whitespace, restrained accent, thin borders over heavy shadows, subtle 4–8px corners. Never pure white, never pure black. Deliberately avoids the "dark hacker" security cliché.

## Sources

Derived from the author's own work — explore these to build more faithfully:

- **Blog** — https://github.com/ColeMei/MyBlog (Hugo, `hermit-v2` theme). Structure, prose tone, SVG architecture diagrams, code/table/callout treatments were read from `content/` and `assets/scss/_userstyles.scss`. *(Access may be required.)*
- Live site: https://blog.colemei.com
- Related research repos (context, not imported): `ColeMei/SEC-bench`, `ColeMei/intellisa`, `ColeMei/agentic-exploit`.

> **Palette redirect.** The live blog currently ships a teal/green accent (`#018472`). Per the brief this system moves to Rose Pine **rose/iris** with *no green as a brand color*; pine/foam appear only as the semantic "safe / patched" state.

---

## Manifest

| Path | What |
| --- | --- |
| `styles.css` | Global entry point — `@import` manifest only. Consumers link this. |
| `tokens/fonts.css` | Newsreader · DM Sans · JetBrains Mono (Google Fonts CDN). |
| `tokens/colors.css` | Rose Pine Dawn (light) + Rose Pine main (dark) — raw scale + semantic aliases. |
| `tokens/typography.css` | Families, weights, reading scale, slide scale. |
| `tokens/spacing.css` | Space, radii, borders, elevation, motion, z-index. |
| `tokens/base.css` | Brand-correct defaults for raw HTML (prose, code, tables, figures). |
| `guidelines/*.card.html` | Foundation specimen cards (Colors, Type, Spacing). |
| `components/**` | Reusable React primitives (below). |
| `ui_kits/blog/` | Hugo blog-post recreation (light + dark), composing the primitives. |
| `slides/` | Research deck slide types (title, diagram, key finding) — 1280×720. |
| `SKILL.md` | Agent-Skills manifest for downloading into Claude Code. |

## Components

- **Callout** (`components/callout/`) — admonition box: note, info, tip, key finding, warning, and the security `danger`/`safe` (vulnerable/patched) pair.
- **CodeBlock** + **Tok** (`components/code/`) — framed snippet with filename header, language tag, copy button, and `Tok` syntax spans.
- **DataTable** (`components/table/`) — academic data table, tabular-mono numerics, rounded hairline frame, optional caption.
- **Figure** (`components/figure/`) — image/SVG wrapper with an academic "Figure N — description" caption.
- **Diagram** + **DiagramNode** + **DiagramArrow** (`components/diagram/`) — themed primitives for clean architecture/pipeline SVGs (the signature figure type).
- **TagChip** (`components/tag/`) — the blog's tag pill with optional count and active state.

**Full-screen references:** `ui_kits/blog/` (a Hugo post view with a live light/dark toggle) and `slides/` (research-deck slide types on the larger slide type scale).

**Intentional additions** beyond the source: the Diagram primitives — the brief names "clean SVG architecture/pipeline diagrams" as a first-class concern, so the system will provide themed node/arrow primitives rather than the blog's raw-SVG + dark-mode-invert approach.

Bundle namespace: `window.ColeDesignSystem_ee837d`.

---

## Content fundamentals

How Cole writes — match this voice in any generated copy.

- **Person & stance.** First person singular for opinion and workflow ("a workflow **I** use daily"); second person for instruction ("**you** just want to run this once"). Confident but self-aware — the site subtitle is *"To be just a little less arrogant."*
- **Register.** Precise and technical, never breathless. States the real problem before the fix ("The core problem is not *where to store keys*… the real problems are subtler"). Design-principle-first: constraints, then decisions.
- **Emphasis.** **Bold** for the load-bearing noun in a sentence; *italics* for asides and quoted terms. Callouts open with a bold lead-in — "**How the FIFO works.**", "**Practical impact.**".
- **Casing.** Sentence case for headings and UI. UPPERCASE only for small eyebrow labels and diagram titles (letter-spaced).
- **Structure.** Short sections under `##`/`###`; comparison **tables** for "when to use which"; liberal fenced **code**; a closing "Final notes / takeaway".
- **Emoji.** The blog enables them for personal posts, but the *design-system* voice (research, security, tooling) is emoji-free. Don't add emoji to generated technical artifacts.
- **Vibe words:** explicit, low-leakage, scoped, lifecycle, ergonomic, understated, clean.

---

## Visual foundations

- **Color.** Rose Pine. Light = Dawn warm paper (`--surface-page #faf4ed`); dark = main deep ink (`#191724`). Primary accent **rose/terracotta** (`--accent`, `#d7827e` / `#ebbcba`), emphatic **love** (`--accent-strong`), secondary **iris/dusty-violet** (`--accent-2`). Accents are restrained — links, one highlighted word, a callout edge, diagram emphasis. Semantic states are reserved and never brand: `--state-danger` (love/red), `--state-warning` (gold/amber), `--state-safe` (pine), `--state-info` (foam). Security diagrams pair `--diagram-vulnerable` vs `--diagram-patched`.
- **Type.** Newsreader (serif, optical-sized) for display/headings; DM Sans for body/UI at 16px / 1.65 generous leading; JetBrains Mono for code and diagram labels (ligatures off). Display headings track tight (`-0.02em`); eyebrows track wide (`0.09em`) uppercase.
- **Space & measure.** 4px base scale that opens to 96–128px for editorial breathing room. Prose capped at `--measure` 68ch.
- **Corners.** Subtle — 4px inputs/chips, 6px buttons/cards, 8px panels/callouts/code, 12px feature cards.
- **Borders over shadows.** Default is a 1px hairline (`--border`). Shadows are quiet, warm-tinted, and used only to lift interactive surfaces — never decorative. Callouts use a 3px left accent + tinted fill, no drop shadow.
- **Backgrounds.** Flat warm/ink fills. No gradients, no textures, no full-bleed hero imagery. Tinted `-soft` washes for callout/state fills.
- **Motion.** Calm and short — 120–320ms, `cubic-bezier(0.2,0,0,1)`, no bounce. The blog cross-fades color/background on theme switch (0.3s). Honors `prefers-reduced-motion`.
- **Hover / press.** Links darken rose → love and gain a soft underline. Buttons shift fill tint; copy button flips to a rose wash + "Copied". No scale-bounce; focus uses a 3px rose ring (`--focus-ring`).
- **Cards.** Surface fill + 1px hairline + subtle radius; shadow only when raised/interactive.

---

## Iconography

- **Approach:** minimal, thin-stroke line icons — calm and editorial, matching the type. No filled/duotone glyphs, no emoji in technical artifacts.
- **Set:** components use **Lucide** (MIT, ~1.75px stroke) glyphs, inlined as SVG in the component source (e.g. Callout's note/warning/key/shield marks). Lucide is CDN-available (`https://unpkg.com/lucide-static`) if consumers want more.
  - *Substitution flag:* the blog's own icons are Hugo/`hermit-v2` theme partials (not portable assets); Lucide is the closest thin-stroke match and is used as the system's icon language. Swap in if you prefer another set.
- **Diagrams:** architecture/pipeline diagrams are hand-authored inline SVG using brand tokens (DM Sans / JetBrains Mono labels, `--diagram-*` colors) — not an icon font.
- **Logo / brand mark:** the sources contain **no logo**. Render the name in Newsreader wherever a mark would go ("Cole", "Cole Mei", or "Cole World"). Do not fabricate a mark.

---

## Fonts — substitution note

Newsreader, DM Sans, and JetBrains Mono are all loaded from the **Google Fonts CDN** via `@import` in `tokens/fonts.css` (works online; no self-hosted `@font-face` shipped). If you want offline/self-hosted `.woff2` bundled with the system, provide the files and they'll be wired into `tokens/fonts.css`.
