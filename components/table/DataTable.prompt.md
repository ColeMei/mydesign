**DataTable** — a research/academic data table with a rounded hairline frame, uppercase column headers, tabular-mono numeric columns, and an optional academic caption. Use for results tables in reports, posts, and paper figures.

```jsx
<DataTable
  caption="Table 1 — Secret lifetime by injection pattern."
  columns={["Pattern", "Scope", "Lifetime", "Leaks"]}
  numberFrom={3}
  rows={[
    ["Project mount", "Directory", "While cwd", "0"],
    ["op run", "Command", "1 process", "0"],
    ["SDK read", "App", "Controlled", "0"],
  ]}
/>
```

Use `columns` + `rows` for the common case; `numberFrom` right-aligns and mono-sets numeric columns. For full control (spans, grouped headers), pass `<thead>`/`<tbody>` as children instead. `dense` tightens padding for large tables.
