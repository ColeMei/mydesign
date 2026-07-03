**Figure** — wraps an image (or arbitrary SVG/chart content) with an academic caption in the "**Figure N** — description" form used in papers and reports.

```jsx
<Figure
  src="/img/architecture.png"
  alt="Three-layer secret architecture"
  label="Figure 1"
  caption="1Password owns the secrets; the distribution layer mediates access; each consumption pattern enforces a different lifetime."
  maxWidth="640px"
/>

{/* wrap a diagram instead of an image */}
<Figure label="Figure 2" caption="Detection pipeline." frame={false}>
  <Diagram title="…">…</Diagram>
</Figure>
```

Pass `src`/`alt` for images or `children` for SVG/diagram content. `frame` (default true) draws the hairline card around raster content — set `false` for diagrams that own their own background. `align="left"` for inline figures.
