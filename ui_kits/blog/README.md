# Blog UI Kit — blog.colemei.com

High-fidelity recreation of a **Cole World** Hugo blog post (theme: `hermit-v2`), rebuilt on the Cole Design System with the Rose Pine palette.

- `index.html` — a full post view: fixed theme toggle, site header, post title + meta, prose with inline `<code>`, a `Callout`, a `CodeBlock`, a `DataTable`, a themed `Diagram` figure, and a `TagChip` cloud footer. Toggle light/dark with the switch top-right.
- `BlogPost.jsx` — the composed screen.

Screens compose the published components (`Callout`, `CodeBlock`, `DataTable`, `Figure`, `Diagram`, `TagChip`) — the kit does not re-implement them.

Recreated from structure in `ColeMei/MyBlog` (`content/posts/…`, `assets/scss/_userstyles.scss`). The live site's teal accent is intentionally replaced by the system's rose accent.
