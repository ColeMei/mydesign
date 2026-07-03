import React from "react";

/* Lucide-style thin-stroke glyphs (MIT). One per admonition tone. */
const ICONS = {
  note: (
    <><circle cx="12" cy="12" r="9" /><path d="M12 8h.01" /><path d="M11 12h1v4h1" /></>
  ),
  info: (
    <><circle cx="12" cy="12" r="9" /><path d="M12 8h.01" /><path d="M11 12h1v4h1" /></>
  ),
  tip: (
    <><path d="M9 18h6" /><path d="M10 22h4" /><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z" /></>
  ),
  key: (
    <><path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L17 2" /><path d="m21 2-9.6 9.6" /><circle cx="7.5" cy="15.5" r="5.5" /></>
  ),
  warning: (
    <><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></>
  ),
  danger: (
    <><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></>
  ),
  safe: (
    <><path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1 1 0 0 1 1.3 0C15.5 3.8 18 5 20 5a1 1 0 0 1 1 1Z" /><path d="m9 12 2 2 4-4" /></>
  ),
};

const TONES = {
  note:    { color: "var(--text-muted)",     soft: "var(--surface-sunken)",       accent: "var(--border-strong)", label: "Note" },
  info:    { color: "var(--state-info)",     soft: "var(--state-info-soft)",      accent: "var(--state-info)",    label: "Info" },
  tip:     { color: "var(--accent-2)",       soft: "var(--accent-2-soft)",        accent: "var(--accent-2)",      label: "Tip" },
  key:     { color: "var(--accent-strong)",  soft: "var(--accent-soft)",          accent: "var(--accent)",        label: "Key finding" },
  warning: { color: "var(--state-warning)",  soft: "var(--state-warning-soft)",   accent: "var(--state-warning)", label: "Warning" },
  danger:  { color: "var(--state-danger)",   soft: "var(--state-danger-soft)",    accent: "var(--state-danger)",  label: "Danger" },
  safe:    { color: "var(--state-safe)",     soft: "var(--state-safe-soft)",      accent: "var(--state-safe)",    label: "Secure" },
};

/**
 * Callout — admonition box for notes, key findings, and security states.
 * Thin left accent, quiet tinted fill, no heavy shadow.
 */
export function Callout({
  tone = "note",
  title,
  icon = true,
  children,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.note;
  const glyph = ICONS[tone] || ICONS.note;

  return (
    <div
      role="note"
      style={{
        display: "flex",
        gap: "var(--space-4)",
        background: t.soft,
        borderRadius: "var(--radius-lg)",
        borderLeft: `3px solid ${t.accent}`,
        padding: "var(--space-4) var(--space-5)",
        margin: "var(--space-6) 0",
        color: "var(--text-body)",
        fontFamily: "var(--font-body)",
        fontSize: "var(--font-size-sm)",
        lineHeight: "var(--leading-normal)",
        ...style,
      }}
      {...rest}
    >
      {icon && (
        <svg
          width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke={t.color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
          style={{ flex: "none", marginTop: "1px" }}
          aria-hidden="true"
        >
          {glyph}
        </svg>
      )}
      <div style={{ minWidth: 0, flex: 1 }}>
        <div
          style={{
            fontFamily: "var(--font-ui)",
            fontWeight: "var(--weight-semibold)",
            fontSize: "var(--font-size-xs)",
            textTransform: "uppercase",
            letterSpacing: "var(--tracking-label)",
            color: t.color,
            marginBottom: title || children ? "var(--space-2)" : 0,
          }}
        >
          {title || t.label}
        </div>
        <div style={{ color: "var(--text-body)" }}>{children}</div>
      </div>
    </div>
  );
}
