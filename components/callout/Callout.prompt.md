**Callout** — admonition box for notes, key findings, warnings, and security states (vulnerable / patched). Use inline in blog prose, reports, and widget UIs to lift a caveat or finding out of the body flow.

```jsx
<Callout tone="key" title="Key finding">
  FIFO-mounted <code>.env</code> files never write plaintext to disk — Git
  cannot stage them even without a <code>.gitignore</code> entry.
</Callout>

<Callout tone="warning">
  <code>op run</code> masking is on by default; pass <code>--no-masking</code>
  only when debugging.
</Callout>
```

Tones: `note` (neutral), `info` (foam), `tip` (iris), `key` (rose — key finding), `warning` (amber), `danger` (love — vulnerable), `safe` (pine — patched/secure). Omit `title` to use the tone's default label; set `icon={false}` to drop the glyph. Calm by design — thin left accent, tinted fill, no drop shadow.
