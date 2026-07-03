**Diagram / DiagramNode / DiagramArrow** — themed primitives for clean architecture and pipeline diagrams (the system's signature figure type). Nodes and arrows resolve from brand tokens, so diagrams recolor correctly in light and dark without the blog's invert hack. Use `vulnerable`/`patched` tones for the security before/after pair.

```jsx
<Diagram
  title="Secret lifecycle architecture"
  caption="Figure 1 — 1Password owns the secrets; the distribution layer mediates access."
  width={700} height={300}
  legend={[
    { tone: "storage", label: "Storage" },
    { tone: "process", label: "Distribution" },
    { tone: "neutral", label: "Consumption" },
  ]}
>
  <DiagramNode x={170} y={20}  w={360} h={64} tone="storage"
    title="1Password Environments" subtitle="Single source of truth" />
  <DiagramArrow from={[350, 84]} to={[350, 118]} />
  <DiagramNode x={90}  y={120} w={520} h={60} tone="process"
    title="Distribution Layer" subtitle="FIFO · op run · SDK" />
</Diagram>
```

Nodes are positioned by top-left `x,y` in viewBox units. Tones: `neutral`, `storage` (iris), `accent` (rose), `process` (foam), plus security `vulnerable` (red), `patched` (pine), `warning` (amber). `DiagramArrow` takes `from`/`to` points, `dashed` for soft links, and a mono `label`. Wrap in `<Figure frame={false}>` if you want it in an academic figure flow.
