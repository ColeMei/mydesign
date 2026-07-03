import React from "react";

/**
 * DataTable — academic / research data table.
 * Numeric columns right-align and use tabular mono figures.
 * Pass `columns` + `rows`, or compose <thead>/<tbody> as children.
 */
export function DataTable({
  columns,
  rows,
  caption,
  numberFrom,       // index (0-based) at/after which columns are numeric
  align = {},       // { colIndex: "left"|"right"|"center" }
  dense = false,
  children,
  style,
  ...rest
}) {
  const pad = dense ? "var(--space-2) var(--space-3)" : "var(--space-3) var(--space-4)";

  const colAlign = (i) =>
    align[i] || (numberFrom != null && i >= numberFrom ? "right" : "left");

  return (
    <figure style={{ margin: "var(--space-6) 0", ...style }} {...rest}>
      <div
        style={{
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            margin: 0,
            fontFamily: "var(--font-body)",
            fontSize: "var(--font-size-sm)",
          }}
        >
          {children != null ? (
            children
          ) : (
            <>
              <thead>
                <tr>
                  {columns.map((c, i) => (
                    <th
                      key={i}
                      style={{
                        textAlign: colAlign(i),
                        padding: pad,
                        background: "var(--surface-raised)",
                        borderBottom: "1px solid var(--border)",
                        fontFamily: "var(--font-ui)",
                        fontWeight: "var(--weight-semibold)",
                        fontSize: "var(--font-size-2xs)",
                        textTransform: "uppercase",
                        letterSpacing: "var(--tracking-wide)",
                        color: "var(--text-muted)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((cell, ci) => {
                      const numeric = colAlign(ci) === "right";
                      return (
                        <td
                          key={ci}
                          style={{
                            textAlign: colAlign(ci),
                            padding: pad,
                            borderBottom:
                              ri === rows.length - 1
                                ? "none"
                                : "1px solid var(--border)",
                            color: "var(--text-body)",
                            fontFamily: numeric ? "var(--font-mono)" : "inherit",
                            fontVariantNumeric: numeric ? "tabular-nums" : "normal",
                            whiteSpace: numeric ? "nowrap" : "normal",
                          }}
                        >
                          {cell}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </>
          )}
        </table>
      </div>
      {caption && (
        <figcaption
          style={{
            fontSize: "var(--font-size-xs)",
            color: "var(--text-faint)",
            fontStyle: "italic",
            marginTop: "var(--space-3)",
            lineHeight: "var(--leading-snug)",
          }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
