import React from "react";

/**
 * Figure — image or arbitrary content with an academic caption.
 * Caption supports a bold "Figure N —" label plus descriptive text,
 * suitable for papers, reports, and blog posts.
 */
export function Figure({
  src,
  alt = "",
  label,          // e.g. "Figure 1"
  caption,        // descriptive text
  align = "center",
  frame = true,   // hairline frame around raster content
  maxWidth,
  children,
  style,
  ...rest
}) {
  return (
    <figure
      style={{
        margin: "var(--space-6) auto",
        maxWidth: maxWidth || "100%",
        textAlign: align,
        ...style,
      }}
      {...rest}
    >
      <div
        style={{
          border: frame ? "1px solid var(--border)" : "none",
          borderRadius: frame ? "var(--radius-lg)" : 0,
          overflow: "hidden",
          background: frame ? "var(--surface-card)" : "transparent",
          display: "inline-block",
          maxWidth: "100%",
          lineHeight: 0,
        }}
      >
        {children != null ? (
          children
        ) : (
          <img src={src} alt={alt} style={{ display: "block", maxWidth: "100%", height: "auto" }} />
        )}
      </div>
      {(label || caption) && (
        <figcaption
          style={{
            fontSize: "var(--font-size-xs)",
            color: "var(--text-faint)",
            marginTop: "var(--space-3)",
            lineHeight: "var(--leading-snug)",
            maxWidth: "var(--measure)",
            marginLeft: align === "center" ? "auto" : 0,
            marginRight: align === "center" ? "auto" : 0,
            textAlign: align === "center" ? "center" : "left",
          }}
        >
          {label && (
            <span
              style={{
                fontFamily: "var(--font-ui)",
                fontWeight: "var(--weight-semibold)",
                fontStyle: "normal",
                color: "var(--text-muted)",
              }}
            >
              {label}
              {caption ? " — " : ""}
            </span>
          )}
          {caption && <span style={{ fontStyle: "italic" }}>{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
