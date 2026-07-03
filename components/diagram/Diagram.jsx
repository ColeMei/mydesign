import React from "react";

/* Tone → { fill, stroke, text } resolved from brand tokens.
   Neutral/storage/process are structural; vulnerable/patched/warning
   are the security-semantic set. */
const NODE_TONES = {
  neutral:    { fill: "var(--surface-card)",   stroke: "var(--border-strong)", text: "var(--text-body)",   sub: "var(--text-muted)" },
  storage:    { fill: "var(--accent-2-soft)",  stroke: "var(--accent-2)",      text: "var(--accent-2)",    sub: "var(--text-muted)" },
  accent:     { fill: "var(--accent-soft)",    stroke: "var(--accent)",        text: "var(--accent-strong)", sub: "var(--text-muted)" },
  process:    { fill: "var(--state-info-soft)",stroke: "var(--state-info)",    text: "var(--state-info)",  sub: "var(--text-muted)" },
  vulnerable: { fill: "var(--state-danger-soft)", stroke: "var(--state-danger)", text: "var(--state-danger)", sub: "var(--text-muted)" },
  patched:    { fill: "var(--state-safe-soft)", stroke: "var(--state-safe)",    text: "var(--state-safe)",  sub: "var(--text-muted)" },
  warning:    { fill: "var(--state-warning-soft)", stroke: "var(--state-warning)", text: "var(--state-warning)", sub: "var(--text-muted)" },
};

/**
 * Diagram — themed frame for clean architecture / pipeline SVGs.
 * Provides the coordinate space, an arrowhead marker (id="dg-arrow"),
 * an optional uppercase title, caption, and legend. Compose with
 * <DiagramNode/> and <DiagramArrow/> (or raw SVG) as children.
 */
export function Diagram({
  title,
  caption,
  legend,          // [{ tone|color, label }]
  width = 700,
  height = 480,
  padded = true,
  children,
  style,
  ...rest
}) {
  return (
    <figure style={{ margin: "var(--space-6) 0", ...style }} {...rest}>
      <div
        style={{
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          background: "var(--surface-page)",
          padding: padded ? "var(--space-5)" : 0,
        }}
      >
        {title && (
          <div
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "var(--font-size-2xs)",
              fontWeight: "var(--weight-semibold)",
              textTransform: "uppercase",
              letterSpacing: "var(--tracking-label)",
              color: "var(--text-muted)",
              marginBottom: "var(--space-3)",
            }}
          >
            {title}
          </div>
        )}
        <svg
          viewBox={`0 0 ${width} ${height}`}
          width="100%"
          style={{ display: "block", overflow: "visible" }}
          fontFamily="var(--font-ui)"
        >
          <defs>
            <marker
              id="dg-arrow" viewBox="0 0 10 10" refX="8" refY="5"
              markerWidth="7" markerHeight="7" orient="auto-start-reverse"
            >
              <path d="M2 1 L8 5 L2 9" fill="none" stroke="context-stroke"
                    strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>
          {children}
        </svg>
        {legend && legend.length > 0 && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "var(--space-2) var(--space-5)",
              marginTop: "var(--space-4)",
            }}
          >
            {legend.map((item, i) => {
              const c = item.color || (NODE_TONES[item.tone] || NODE_TONES.neutral).stroke;
              const f = item.color ? "transparent" : (NODE_TONES[item.tone] || NODE_TONES.neutral).fill;
              return (
                <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: "0.45em" }}>
                  <span style={{ width: 11, height: 11, borderRadius: 3, background: f, border: `1px solid ${c}` }} />
                  <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--font-size-xs)", color: "var(--text-faint)" }}>
                    {item.label}
                  </span>
                </span>
              );
            })}
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          style={{
            fontSize: "var(--font-size-xs)",
            color: "var(--text-faint)",
            fontStyle: "italic",
            marginTop: "var(--space-3)",
            lineHeight: "var(--leading-snug)",
            maxWidth: "var(--measure)",
          }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * DiagramNode — a labeled rounded box inside a <Diagram/>.
 * Positioned by top-left (x, y). Title + optional subtitle + mono code line.
 */
export function DiagramNode({
  x, y, w = 180, h = 64,
  title, subtitle, code,
  tone = "neutral",
  align = "center",
}) {
  const t = NODE_TONES[tone] || NODE_TONES.neutral;
  const cx = align === "center" ? x + w / 2 : x + 14;
  const anchor = align === "center" ? "middle" : "start";
  const hasSub = subtitle || code;
  const titleY = hasSub ? y + h / 2 - 6 : y + h / 2 + 5;

  return (
    <g>
      <rect
        x={x} y={y} width={w} height={h} rx="8"
        fill={t.fill} stroke={t.stroke} strokeWidth="1"
      />
      <text x={cx} y={titleY} textAnchor={anchor}
            fontFamily="var(--font-ui)" fontSize="14" fontWeight="600" fill={t.text}>
        {title}
      </text>
      {subtitle && (
        <text x={cx} y={y + h / 2 + 14} textAnchor={anchor}
              fontFamily="var(--font-ui)" fontSize="11" fill={t.sub}>
          {subtitle}
        </text>
      )}
      {code && !subtitle && (
        <text x={cx} y={y + h / 2 + 14} textAnchor={anchor}
              fontFamily="var(--font-mono)" fontSize="11" fill={t.sub}>
          {code}
        </text>
      )}
    </g>
  );
}

/**
 * DiagramArrow — a connector between two points with an arrowhead.
 * from/to are [x, y]. dashed for soft/optional links; label centered.
 */
export function DiagramArrow({
  from, to,
  tone = "neutral",
  dashed = false,
  label,
}) {
  const stroke =
    tone === "neutral" ? "var(--border-strong)"
    : (NODE_TONES[tone] || NODE_TONES.neutral).stroke;
  const [x1, y1] = from;
  const [x2, y2] = to;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;

  return (
    <g>
      <line
        x1={x1} y1={y1} x2={x2} y2={y2}
        stroke={stroke} strokeWidth="1.5"
        strokeDasharray={dashed ? "5 4" : undefined}
        markerEnd="url(#dg-arrow)"
      />
      {label && (
        <text x={mx + 6} y={my - 4} textAnchor="start"
              fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--text-faint)">
          {label}
        </text>
      )}
    </g>
  );
}
