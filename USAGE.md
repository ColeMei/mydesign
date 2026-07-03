# Using this design system

Source of truth: this repo (`~/01.code/apps/mydesign`), exported from the
Claude Design project. The same folder is symlinked as the `cole-design`
Claude Code skill.

## Run the styleguide locally

`styles.css` uses `@import`, so serve over HTTP (not `file://`):

```sh
cd ~/01.code/apps/mydesign
python3 -m http.server 8000
# open http://localhost:8000/ui_kits/blog/index.html
```

## Consume it in a project

**Vendored (simplest):** copy `styles.css` + `tokens/` into the project
(e.g. Hugo: `static/css/`), then:

```html
<html data-theme="auto">
<link rel="stylesheet" href="/css/styles.css">
```

**CDN (once the repo is on GitHub):** any project can link one URL and
inherit the whole system. Pin to a tag so updates don't silently break
consumers:

```html
<link rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/ColeMei/mydesign@v1.0.0/styles.css">
```

React components live in `components/` (each has a `.prompt.md` with usage);
the compiled `_ds_bundle.js` is included, so card previews work offline.

## Multi-device workflow

- GitHub repo `ColeMei/mydesign` is the sync point. On any machine:
  `git clone git@github.com:ColeMei/mydesign.git ~/01.code/apps/mydesign`
- Install the skill on each machine (one-time):
  `ln -sfn ~/01.code/apps/mydesign ~/.claude/skills/cole-design`
- Edit flow: change tokens/components → commit → push → `git pull` elsewhere.
  Because the skill is a symlink, a pull updates the skill everywhere.
- Bigger design iterations: do them in the Claude Design project, re-export
  the zip, unzip over this repo, and review the diff before committing.
- Releases: tag (`git tag v1.0.0 && git push --tags`) and point CDN
  consumers at the tag, never `@main`.

## Known caveat

Fonts (Newsreader, DM Sans, JetBrains Mono) load from Google Fonts CDN —
fine online; a fully offline setup needs self-hosted `.woff2` files in
`tokens/fonts.css`.
