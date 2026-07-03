**TagChip** — the blog's tag pill: hairline border, subtle fill, 4px radius, rose hover, optional faint count. Use in tag clouds, post meta, and filter bars.

```jsx
<TagChip label="Security" href="/tags/security" count={12} />
<TagChip label="Tutorial" active />
```

Renders as an `<a>` when `href` is set, otherwise a `<span>`. `active` applies the rose border + wash for the selected state.
