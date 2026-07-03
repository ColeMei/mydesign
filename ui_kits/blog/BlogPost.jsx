/* Blog post screen — composes the Cole Design System primitives.
   Exposed on window for the kit's index.html. */
const { Callout, CodeBlock, Tok, DataTable, Figure, Diagram, DiagramNode, DiagramArrow, TagChip } = window.ColeDesignSystem_ee837d;

function ThemeToggle({ theme, onToggle }) {
  return (
    <div style={{ position: "fixed", top: 22, right: 24, zIndex: 100 }}>
      <button
        onClick={onToggle}
        aria-label="Toggle theme"
        style={{
          width: 44, height: 24, borderRadius: 999, cursor: "pointer",
          border: "1px solid var(--border-strong)",
          background: "var(--surface-raised)",
          position: "relative", padding: 0,
          transition: "background var(--duration-normal) var(--ease-standard)",
        }}
      >
        <span style={{
          position: "absolute", top: 2, left: theme === "light" ? 22 : 2,
          width: 18, height: 18, borderRadius: "50%",
          background: theme === "light" ? "var(--state-warning)" : "var(--accent-2)",
          boxShadow: "var(--shadow-sm)",
          transition: "left var(--duration-normal) var(--ease-out)",
        }} />
      </button>
    </div>
  );
}

function SiteHeader() {
  const link = { fontFamily: "var(--font-ui)", fontSize: "var(--font-size-sm)", color: "var(--text-muted)", textDecoration: "none" };
  return (
    <header style={{
      display: "flex", alignItems: "baseline", justifyContent: "space-between",
      gap: "var(--space-5)", flexWrap: "wrap",
      padding: "var(--space-5) 0", marginBottom: "var(--space-7)",
      borderBottom: "1px solid var(--border)",
    }}>
      <a href="#" style={{ textDecoration: "none" }}>
        <span style={{
          fontFamily: "var(--font-serif)", fontSize: "var(--font-size-xl)",
          fontWeight: "var(--weight-medium)", color: "var(--text-body)", letterSpacing: "-0.01em",
        }}>Cole World</span>
      </a>
      <nav style={{ display: "flex", gap: "var(--space-5)" }}>
        <a href="#" style={{ ...link, color: "var(--accent-strong)" }}>Posts</a>
        <a href="#" style={link}>Collections</a>
        <a href="#" style={link}>Tags</a>
        <a href="#" style={link}>About</a>
      </nav>
    </header>
  );
}

function PostMeta() {
  const item = { fontFamily: "var(--font-ui)", fontSize: "var(--font-size-xs)", color: "var(--text-faint)" };
  return (
    <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "center", flexWrap: "wrap", marginBottom: "var(--space-6)" }}>
      <span style={item}>Feb 3, 2026</span>
      <span style={{ ...item, color: "var(--border-strong)" }}>·</span>
      <span style={item}>⏲ 12 min read</span>
      <span style={{ ...item, color: "var(--border-strong)" }}>·</span>
      <span style={{ ...item, color: "var(--accent-strong)", fontWeight: 600 }}>Security</span>
    </div>
  );
}

function BlogPost() {
  const [theme, setTheme] = React.useState("light");
  React.useEffect(() => { document.documentElement.setAttribute("data-theme", theme); }, [theme]);

  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", transition: "background var(--duration-normal) var(--ease-standard)" }}>
      <ThemeToggle theme={theme} onToggle={() => setTheme(t => t === "light" ? "dark" : "light")} />
      <article style={{ maxWidth: 760, margin: "0 auto", padding: "0 var(--space-5) var(--space-9)" }}>
        <SiteHeader />

        <p style={{ fontFamily: "var(--font-ui)", fontSize: "var(--font-size-xs)", fontWeight: 600,
          textTransform: "uppercase", letterSpacing: "var(--tracking-label)", color: "var(--accent-strong)", margin: "0 0 var(--space-3)" }}>
          Engineering · Secrets
        </p>
        <h1 style={{ margin: "0 0 var(--space-4)" }}>A Clean, Low-Leakage API Key Workflow for Local Dev</h1>
        <p style={{ fontFamily: "var(--font-serif)", fontSize: "var(--font-size-md)", fontStyle: "italic",
          color: "var(--text-muted)", margin: "0 0 var(--space-5)", maxWidth: "62ch" }}>
          Integrating 1Password Environments into a practical engineering workflow.
        </p>
        <PostMeta />

        <p>In 2026, local development commonly involves multiple API providers and multiple identities. Despite this, key management is still largely informal — <code>.env</code> files are copied around and secrets quietly accumulate in the shell.</p>

        <Callout tone="key" title="Key finding">
          The core problem is not <em>where</em> to store secrets — it is <strong>lifecycle control</strong>: scope, lifetime, and the friction that makes people bypass good hygiene.
        </Callout>

        <h2>High-level architecture</h2>
        <p>The system separates responsibility into three layers. 1Password owns the secrets; a distribution layer mediates access; each consumption pattern enforces a different lifetime.</p>

        <Figure label="Figure 1" frame={false}
          caption="Three-layer architecture — one source of truth, mediated distribution, scoped consumption. The rightmost path shows a leak surface to avoid.">
          <Diagram title="Secret lifecycle architecture" width={680} height={300}
            legend={[
              { tone: "storage", label: "Storage" },
              { tone: "process", label: "Distribution" },
              { tone: "neutral", label: "Consumption" },
              { tone: "vulnerable", label: "Leak surface" },
            ]}>
            <DiagramNode x={160} y={10} w={360} h={60} tone="storage"
              title="1Password Environments" subtitle="Single source of truth · encrypted" />
            <DiagramArrow from={[340,70]} to={[340,100]} />
            <DiagramNode x={80} y={102} w={520} h={56} tone="process"
              title="Distribution Layer" subtitle="FIFO .env · op run · SDK" />
            <DiagramArrow from={[190,158]} to={[140,196]} />
            <DiagramArrow from={[340,158]} to={[340,196]} />
            <DiagramArrow from={[490,158]} to={[540,196]} dashed label="avoid" />
            <DiagramNode x={50} y={198} w={180} h={64} tone="neutral"
              title="Project-scoped" code=".env FIFO + direnv" />
            <DiagramNode x={250} y={198} w={180} h={64} tone="neutral"
              title="Command-scoped" code="op run --env" />
            <DiagramNode x={450} y={198} w={180} h={64} tone="vulnerable"
              title="Shell export" code="leaks to history" />
          </Diagram>
        </Figure>

        <h2>Pattern 1 — Project-scoped mount</h2>
        <p>A 1Password Environment is mounted to the project root as <code>./.env</code>. Under the hood it is a UNIX named pipe (FIFO), so no plaintext ever lands on disk.</p>

        <CodeBlock language="bash" filename="project/.envrc">
          <Tok t="comment"># load project secrets when you enter the directory</Tok>{"\n"}
          use <Tok t="func">1password_env</Tok>{"\n"}
          <Tok t="comment"># then, once:</Tok>{"\n"}
          direnv <Tok t="keyword">allow</Tok>
        </CodeBlock>

        <Callout tone="warning">
          If a plaintext <code>.env</code> is already tracked by Git, delete and commit its removal <em>before</em> mounting — otherwise <code>git status</code> reports noise on the FIFO.
        </Callout>

        <h2>When to use which pattern</h2>
        <DataTable
          caption="Table 1 — Each pattern trades ergonomics for a tighter secret lifetime."
          columns={["Pattern", "Best for", "Lifetime", "Leaks"]}
          numberFrom={3}
          rows={[
            ["Project mount", "Daily work in one project", "While in dir", "0"],
            ["op run", "One-off calls, CI steps", "1 command", "0"],
            ["SDK / CLI read", "Internal tools, automation", "App-controlled", "0"],
          ]}
        />

        <Callout tone="safe" title="Takeaway">
          Treat local secret handling as an engineering system, not a pile of habits: one source of truth, scoped injection, explicit lifetimes.
        </Callout>

        <div style={{ marginTop: "var(--space-8)", paddingTop: "var(--space-5)", borderTop: "1px solid var(--border)" }}>
          <p style={{ fontFamily: "var(--font-ui)", fontSize: "var(--font-size-xs)", textTransform: "uppercase",
            letterSpacing: "var(--tracking-label)", color: "var(--text-faint)", margin: "0 0 var(--space-3)" }}>Tags</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
            <TagChip label="Security" count={12} href="#" />
            <TagChip label="Tutorial" count={7} href="#" />
            <TagChip label="Tooling" count={9} href="#" />
            <TagChip label="1Password" count={2} href="#" />
          </div>
        </div>
      </article>
    </div>
  );
}

window.BlogPost = BlogPost;
