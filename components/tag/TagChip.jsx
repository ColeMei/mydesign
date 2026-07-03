import React from "react";

/**
 * TagChip — the blog's tag pill. Hairline border, subtle fill,
 * rose hover, optional count.
 */
export function TagChip({
  label,
  count,
  href,
  active = false,
  as,
  style,
  children,
  ...rest
}) {
  const Comp = as || (href ? "a" : "span");
  return (
    <Comp
      href={href}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.4em",
        padding: "0.35em 0.7em",
        border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
        borderRadius: "var(--radius-sm)",
        background: active ? "var(--accent-soft)" : "var(--surface-card)",
        color: active ? "var(--accent-strong)" : "var(--text-body)",
        fontFamily: "var(--font-ui)",
        fontSize: "var(--font-size-sm)",
        lineHeight: 1.3,
        textDecoration: "none",
        cursor: href ? "pointer" : "default",
        transition: "border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard)",
        ...style,
      }}
      {...rest}
    >
      {children || label}
      {count != null && (
        <span
          style={{
            color: "var(--text-faint)",
            fontSize: "var(--font-size-xs)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {count}
        </span>
      )}
    </Comp>
  );
}
