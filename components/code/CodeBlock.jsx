import React from "react";

/* One Light / Rose Pine-tuned token colors, driven by CSS vars so both
   themes resolve automatically. Keys mirror common highlight scopes. */
const TOKEN = {
  keyword:  "var(--accent-2)",
  string:   "var(--state-safe)",
  number:   "var(--state-warning)",
  comment:  "var(--text-faint)",
  func:     "var(--rp-pine)",
  operator: "var(--accent-strong)",
  plain:    "var(--text-body)",
};

/** A syntax-colored span. `t` names a token scope (see TOKEN). */
export function Tok({ t = "plain", children }) {
  return <span style={{ color: TOKEN[t] || TOKEN.plain }}>{children}</span>;
}

/**
 * CodeBlock — filename header, language tag, and a copy button.
 * Pass raw text via `code`, or pre-tokenized markup as children (using <Tok/>).
 */
export function CodeBlock({
  code,
  language,
  filename,
  showCopy = true,
  children,
  style,
  ...rest
}) {
  const [copied, setCopied] = React.useState(false);
  const preRef = React.useRef(null);

  const copy = () => {
    const text = code != null ? code : (preRef.current?.innerText || "");
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const hasHeader = filename || language || showCopy;

  return (
    <div
      style={{
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        background: "var(--surface-card)",
        margin: "var(--space-5) 0",
        fontFamily: "var(--font-mono)",
        ...style,
      }}
      {...rest}
    >
      {hasHeader && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            padding: "var(--space-2) var(--space-3) var(--space-2) var(--space-4)",
            borderBottom: "1px solid var(--border)",
            background: "var(--surface-raised)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--font-size-xs)",
              color: "var(--text-muted)",
              flex: 1,
              minWidth: 0,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {filename}
          </span>
          {language && (
            <span
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "var(--font-size-2xs)",
                textTransform: "uppercase",
                letterSpacing: "var(--tracking-label)",
                color: "var(--text-faint)",
              }}
            >
              {language}
            </span>
          )}
          {showCopy && (
            <button
              onClick={copy}
              style={{
                appearance: "none",
                cursor: "pointer",
                border: "1px solid var(--border)",
                background: copied ? "var(--accent-soft)" : "var(--surface-card)",
                color: copied ? "var(--accent-strong)" : "var(--text-muted)",
                borderRadius: "var(--radius-sm)",
                padding: "3px 9px",
                fontFamily: "var(--font-ui)",
                fontSize: "var(--font-size-2xs)",
                fontWeight: "var(--weight-medium)",
                transition: "all var(--duration-fast) var(--ease-standard)",
              }}
            >
              {copied ? "Copied" : "Copy"}
            </button>
          )}
        </div>
      )}
      <pre
        ref={preRef}
        style={{
          margin: 0,
          border: "none",
          borderRadius: 0,
          background: "transparent",
          padding: "var(--space-4) var(--space-5)",
          overflowX: "auto",
          fontSize: "var(--font-size-sm)",
          lineHeight: "var(--leading-code)",
          color: "var(--text-body)",
        }}
      >
        <code>{children != null ? children : code}</code>
      </pre>
    </div>
  );
}
