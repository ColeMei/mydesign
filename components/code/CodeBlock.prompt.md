**CodeBlock** — a framed code snippet with an optional filename header, language tag, and copy button. Matches the blog's `code_copy_button` treatment. Use for shell, config, and source in posts, reports, and widgets.

```jsx
<CodeBlock language="bash" filename="~/.zshrc">
  <Tok t="comment"># scoped, ephemeral</Tok>{"\n"}
  <Tok t="func">op</Tok> run --environment <Tok t="string">"$ENV_ID"</Tok> -- curl -s …
</CodeBlock>

{/* or plain text — still copyable */}
<CodeBlock code={"brew install direnv"} language="bash" showCopy />
```

Pass `code` (string) for the simple case, or hand-tokenize with `<Tok t="keyword|string|number|comment|func|operator" />` children for color. Header hides itself when `filename`, `language`, and `showCopy` are all absent.
