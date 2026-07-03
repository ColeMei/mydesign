/* @ds-bundle: {"format":3,"namespace":"ColeDesignSystem_ee837d","components":[{"name":"Callout","sourcePath":"components/callout/Callout.jsx"},{"name":"Tok","sourcePath":"components/code/CodeBlock.jsx"},{"name":"CodeBlock","sourcePath":"components/code/CodeBlock.jsx"},{"name":"Diagram","sourcePath":"components/diagram/Diagram.jsx"},{"name":"DiagramNode","sourcePath":"components/diagram/Diagram.jsx"},{"name":"DiagramArrow","sourcePath":"components/diagram/Diagram.jsx"},{"name":"Figure","sourcePath":"components/figure/Figure.jsx"},{"name":"DataTable","sourcePath":"components/table/DataTable.jsx"},{"name":"TagChip","sourcePath":"components/tag/TagChip.jsx"}],"sourceHashes":{"components/callout/Callout.jsx":"9ee7e31abedc","components/code/CodeBlock.jsx":"cc083b48b095","components/diagram/Diagram.jsx":"4239e8cd2cee","components/figure/Figure.jsx":"682437e6d8fd","components/table/DataTable.jsx":"0aa075a5fe3c","components/tag/TagChip.jsx":"c6493c8a826b","ui_kits/blog/BlogPost.jsx":"34449916e850"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ColeDesignSystem_ee837d = window.ColeDesignSystem_ee837d || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/callout/Callout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Lucide-style thin-stroke glyphs (MIT). One per admonition tone. */
const ICONS = {
  note: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8h.01"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M11 12h1v4h1"
  })),
  info: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8h.01"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M11 12h1v4h1"
  })),
  tip: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M9 18h6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 22h4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z"
  })),
  key: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L17 2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 2-9.6 9.6"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7.5",
    cy: "15.5",
    r: "5.5"
  })),
  warning: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 9v4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 17h.01"
  })),
  danger: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m15 9-6 6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 9 6 6"
  })),
  safe: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1 1 0 0 1 1.3 0C15.5 3.8 18 5 20 5a1 1 0 0 1 1 1Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 12 2 2 4-4"
  }))
};
const TONES = {
  note: {
    color: "var(--text-muted)",
    soft: "var(--surface-sunken)",
    accent: "var(--border-strong)",
    label: "Note"
  },
  info: {
    color: "var(--state-info)",
    soft: "var(--state-info-soft)",
    accent: "var(--state-info)",
    label: "Info"
  },
  tip: {
    color: "var(--accent-2)",
    soft: "var(--accent-2-soft)",
    accent: "var(--accent-2)",
    label: "Tip"
  },
  key: {
    color: "var(--accent-strong)",
    soft: "var(--accent-soft)",
    accent: "var(--accent)",
    label: "Key finding"
  },
  warning: {
    color: "var(--state-warning)",
    soft: "var(--state-warning-soft)",
    accent: "var(--state-warning)",
    label: "Warning"
  },
  danger: {
    color: "var(--state-danger)",
    soft: "var(--state-danger-soft)",
    accent: "var(--state-danger)",
    label: "Danger"
  },
  safe: {
    color: "var(--state-safe)",
    soft: "var(--state-safe-soft)",
    accent: "var(--state-safe)",
    label: "Secure"
  }
};

/**
 * Callout — admonition box for notes, key findings, and security states.
 * Thin left accent, quiet tinted fill, no heavy shadow.
 */
function Callout({
  tone = "note",
  title,
  icon = true,
  children,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.note;
  const glyph = ICONS[tone] || ICONS.note;
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "note",
    style: {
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
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: t.color,
    strokeWidth: "1.75",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      flex: "none",
      marginTop: "1px"
    },
    "aria-hidden": "true"
  }, glyph), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-ui)",
      fontWeight: "var(--weight-semibold)",
      fontSize: "var(--font-size-xs)",
      textTransform: "uppercase",
      letterSpacing: "var(--tracking-label)",
      color: t.color,
      marginBottom: title || children ? "var(--space-2)" : 0
    }
  }, title || t.label), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--text-body)"
    }
  }, children)));
}
Object.assign(__ds_scope, { Callout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/callout/Callout.jsx", error: String((e && e.message) || e) }); }

// components/code/CodeBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* One Light / Rose Pine-tuned token colors, driven by CSS vars so both
   themes resolve automatically. Keys mirror common highlight scopes. */
const TOKEN = {
  keyword: "var(--accent-2)",
  string: "var(--state-safe)",
  number: "var(--state-warning)",
  comment: "var(--text-faint)",
  func: "var(--rp-pine)",
  operator: "var(--accent-strong)",
  plain: "var(--text-body)"
};

/** A syntax-colored span. `t` names a token scope (see TOKEN). */
function Tok({
  t = "plain",
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      color: TOKEN[t] || TOKEN.plain
    }
  }, children);
}

/**
 * CodeBlock — filename header, language tag, and a copy button.
 * Pass raw text via `code`, or pre-tokenized markup as children (using <Tok/>).
 */
function CodeBlock({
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
    const text = code != null ? code : preRef.current?.innerText || "";
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  const hasHeader = filename || language || showCopy;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      background: "var(--surface-card)",
      margin: "var(--space-5) 0",
      fontFamily: "var(--font-mono)",
      ...style
    }
  }, rest), hasHeader && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      padding: "var(--space-2) var(--space-3) var(--space-2) var(--space-4)",
      borderBottom: "1px solid var(--border)",
      background: "var(--surface-raised)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--font-size-xs)",
      color: "var(--text-muted)",
      flex: 1,
      minWidth: 0,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, filename), language && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--font-size-2xs)",
      textTransform: "uppercase",
      letterSpacing: "var(--tracking-label)",
      color: "var(--text-faint)"
    }
  }, language), showCopy && /*#__PURE__*/React.createElement("button", {
    onClick: copy,
    style: {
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
      transition: "all var(--duration-fast) var(--ease-standard)"
    }
  }, copied ? "Copied" : "Copy")), /*#__PURE__*/React.createElement("pre", {
    ref: preRef,
    style: {
      margin: 0,
      border: "none",
      borderRadius: 0,
      background: "transparent",
      padding: "var(--space-4) var(--space-5)",
      overflowX: "auto",
      fontSize: "var(--font-size-sm)",
      lineHeight: "var(--leading-code)",
      color: "var(--text-body)"
    }
  }, /*#__PURE__*/React.createElement("code", null, children != null ? children : code)));
}
Object.assign(__ds_scope, { Tok, CodeBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/code/CodeBlock.jsx", error: String((e && e.message) || e) }); }

// components/diagram/Diagram.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Tone → { fill, stroke, text } resolved from brand tokens.
   Neutral/storage/process are structural; vulnerable/patched/warning
   are the security-semantic set. */
const NODE_TONES = {
  neutral: {
    fill: "var(--surface-card)",
    stroke: "var(--border-strong)",
    text: "var(--text-body)",
    sub: "var(--text-muted)"
  },
  storage: {
    fill: "var(--accent-2-soft)",
    stroke: "var(--accent-2)",
    text: "var(--accent-2)",
    sub: "var(--text-muted)"
  },
  accent: {
    fill: "var(--accent-soft)",
    stroke: "var(--accent)",
    text: "var(--accent-strong)",
    sub: "var(--text-muted)"
  },
  process: {
    fill: "var(--state-info-soft)",
    stroke: "var(--state-info)",
    text: "var(--state-info)",
    sub: "var(--text-muted)"
  },
  vulnerable: {
    fill: "var(--state-danger-soft)",
    stroke: "var(--state-danger)",
    text: "var(--state-danger)",
    sub: "var(--text-muted)"
  },
  patched: {
    fill: "var(--state-safe-soft)",
    stroke: "var(--state-safe)",
    text: "var(--state-safe)",
    sub: "var(--text-muted)"
  },
  warning: {
    fill: "var(--state-warning-soft)",
    stroke: "var(--state-warning)",
    text: "var(--state-warning)",
    sub: "var(--text-muted)"
  }
};

/**
 * Diagram — themed frame for clean architecture / pipeline SVGs.
 * Provides the coordinate space, an arrowhead marker (id="dg-arrow"),
 * an optional uppercase title, caption, and legend. Compose with
 * <DiagramNode/> and <DiagramArrow/> (or raw SVG) as children.
 */
function Diagram({
  title,
  caption,
  legend,
  // [{ tone|color, label }]
  width = 700,
  height = 480,
  padded = true,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: "var(--space-6) 0",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      background: "var(--surface-page)",
      padding: padded ? "var(--space-5)" : 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--font-size-2xs)",
      fontWeight: "var(--weight-semibold)",
      textTransform: "uppercase",
      letterSpacing: "var(--tracking-label)",
      color: "var(--text-muted)",
      marginBottom: "var(--space-3)"
    }
  }, title), /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${width} ${height}`,
    width: "100%",
    style: {
      display: "block",
      overflow: "visible"
    },
    fontFamily: "var(--font-ui)"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("marker", {
    id: "dg-arrow",
    viewBox: "0 0 10 10",
    refX: "8",
    refY: "5",
    markerWidth: "7",
    markerHeight: "7",
    orient: "auto-start-reverse"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 1 L8 5 L2 9",
    fill: "none",
    stroke: "context-stroke",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), children), legend && legend.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-2) var(--space-5)",
      marginTop: "var(--space-4)"
    }
  }, legend.map((item, i) => {
    const c = item.color || (NODE_TONES[item.tone] || NODE_TONES.neutral).stroke;
    const f = item.color ? "transparent" : (NODE_TONES[item.tone] || NODE_TONES.neutral).fill;
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: "0.45em"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 11,
        height: 11,
        borderRadius: 3,
        background: f,
        border: `1px solid ${c}`
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-ui)",
        fontSize: "var(--font-size-xs)",
        color: "var(--text-faint)"
      }
    }, item.label));
  }))), caption && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontSize: "var(--font-size-xs)",
      color: "var(--text-faint)",
      fontStyle: "italic",
      marginTop: "var(--space-3)",
      lineHeight: "var(--leading-snug)",
      maxWidth: "var(--measure)"
    }
  }, caption));
}

/**
 * DiagramNode — a labeled rounded box inside a <Diagram/>.
 * Positioned by top-left (x, y). Title + optional subtitle + mono code line.
 */
function DiagramNode({
  x,
  y,
  w = 180,
  h = 64,
  title,
  subtitle,
  code,
  tone = "neutral",
  align = "center"
}) {
  const t = NODE_TONES[tone] || NODE_TONES.neutral;
  const cx = align === "center" ? x + w / 2 : x + 14;
  const anchor = align === "center" ? "middle" : "start";
  const hasSub = subtitle || code;
  const titleY = hasSub ? y + h / 2 - 6 : y + h / 2 + 5;
  return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
    x: x,
    y: y,
    width: w,
    height: h,
    rx: "8",
    fill: t.fill,
    stroke: t.stroke,
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("text", {
    x: cx,
    y: titleY,
    textAnchor: anchor,
    fontFamily: "var(--font-ui)",
    fontSize: "14",
    fontWeight: "600",
    fill: t.text
  }, title), subtitle && /*#__PURE__*/React.createElement("text", {
    x: cx,
    y: y + h / 2 + 14,
    textAnchor: anchor,
    fontFamily: "var(--font-ui)",
    fontSize: "11",
    fill: t.sub
  }, subtitle), code && !subtitle && /*#__PURE__*/React.createElement("text", {
    x: cx,
    y: y + h / 2 + 14,
    textAnchor: anchor,
    fontFamily: "var(--font-mono)",
    fontSize: "11",
    fill: t.sub
  }, code));
}

/**
 * DiagramArrow — a connector between two points with an arrowhead.
 * from/to are [x, y]. dashed for soft/optional links; label centered.
 */
function DiagramArrow({
  from,
  to,
  tone = "neutral",
  dashed = false,
  label
}) {
  const stroke = tone === "neutral" ? "var(--border-strong)" : (NODE_TONES[tone] || NODE_TONES.neutral).stroke;
  const [x1, y1] = from;
  const [x2, y2] = to;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("line", {
    x1: x1,
    y1: y1,
    x2: x2,
    y2: y2,
    stroke: stroke,
    strokeWidth: "1.5",
    strokeDasharray: dashed ? "5 4" : undefined,
    markerEnd: "url(#dg-arrow)"
  }), label && /*#__PURE__*/React.createElement("text", {
    x: mx + 6,
    y: my - 4,
    textAnchor: "start",
    fontFamily: "var(--font-mono)",
    fontSize: "10.5",
    fill: "var(--text-faint)"
  }, label));
}
Object.assign(__ds_scope, { Diagram, DiagramNode, DiagramArrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/diagram/Diagram.jsx", error: String((e && e.message) || e) }); }

// components/figure/Figure.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Figure — image or arbitrary content with an academic caption.
 * Caption supports a bold "Figure N —" label plus descriptive text,
 * suitable for papers, reports, and blog posts.
 */
function Figure({
  src,
  alt = "",
  label,
  // e.g. "Figure 1"
  caption,
  // descriptive text
  align = "center",
  frame = true,
  // hairline frame around raster content
  maxWidth,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: "var(--space-6) auto",
      maxWidth: maxWidth || "100%",
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      border: frame ? "1px solid var(--border)" : "none",
      borderRadius: frame ? "var(--radius-lg)" : 0,
      overflow: "hidden",
      background: frame ? "var(--surface-card)" : "transparent",
      display: "inline-block",
      maxWidth: "100%",
      lineHeight: 0
    }
  }, children != null ? children : /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      display: "block",
      maxWidth: "100%",
      height: "auto"
    }
  })), (label || caption) && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontSize: "var(--font-size-xs)",
      color: "var(--text-faint)",
      marginTop: "var(--space-3)",
      lineHeight: "var(--leading-snug)",
      maxWidth: "var(--measure)",
      marginLeft: align === "center" ? "auto" : 0,
      marginRight: align === "center" ? "auto" : 0,
      textAlign: align === "center" ? "center" : "left"
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontWeight: "var(--weight-semibold)",
      fontStyle: "normal",
      color: "var(--text-muted)"
    }
  }, label, caption ? " — " : ""), caption && /*#__PURE__*/React.createElement("span", {
    style: {
      fontStyle: "italic"
    }
  }, caption)));
}
Object.assign(__ds_scope, { Figure });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/figure/Figure.jsx", error: String((e && e.message) || e) }); }

// components/table/DataTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * DataTable — academic / research data table.
 * Numeric columns right-align and use tabular mono figures.
 * Pass `columns` + `rows`, or compose <thead>/<tbody> as children.
 */
function DataTable({
  columns,
  rows,
  caption,
  numberFrom,
  // index (0-based) at/after which columns are numeric
  align = {},
  // { colIndex: "left"|"right"|"center" }
  dense = false,
  children,
  style,
  ...rest
}) {
  const pad = dense ? "var(--space-2) var(--space-3)" : "var(--space-3) var(--space-4)";
  const colAlign = i => align[i] || (numberFrom != null && i >= numberFrom ? "right" : "left");
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: "var(--space-6) 0",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: "100%",
      borderCollapse: "collapse",
      margin: 0,
      fontFamily: "var(--font-body)",
      fontSize: "var(--font-size-sm)"
    }
  }, children != null ? children : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map((c, i) => /*#__PURE__*/React.createElement("th", {
    key: i,
    style: {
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
      whiteSpace: "nowrap"
    }
  }, c)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, ri) => /*#__PURE__*/React.createElement("tr", {
    key: ri
  }, r.map((cell, ci) => {
    const numeric = colAlign(ci) === "right";
    return /*#__PURE__*/React.createElement("td", {
      key: ci,
      style: {
        textAlign: colAlign(ci),
        padding: pad,
        borderBottom: ri === rows.length - 1 ? "none" : "1px solid var(--border)",
        color: "var(--text-body)",
        fontFamily: numeric ? "var(--font-mono)" : "inherit",
        fontVariantNumeric: numeric ? "tabular-nums" : "normal",
        whiteSpace: numeric ? "nowrap" : "normal"
      }
    }, cell);
  }))))))), caption && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontSize: "var(--font-size-xs)",
      color: "var(--text-faint)",
      fontStyle: "italic",
      marginTop: "var(--space-3)",
      lineHeight: "var(--leading-snug)"
    }
  }, caption));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/table/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/tag/TagChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TagChip — the blog's tag pill. Hairline border, subtle fill,
 * rose hover, optional count.
 */
function TagChip({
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
  return /*#__PURE__*/React.createElement(Comp, _extends({
    href: href,
    style: {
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
      ...style
    }
  }, rest), children || label, count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-faint)",
      fontSize: "var(--font-size-xs)",
      fontVariantNumeric: "tabular-nums"
    }
  }, count));
}
Object.assign(__ds_scope, { TagChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/tag/TagChip.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/BlogPost.jsx
try { (() => {
/* Blog post screen — composes the Cole Design System primitives.
   Exposed on window for the kit's index.html. */
const {
  Callout,
  CodeBlock,
  Tok,
  DataTable,
  Figure,
  Diagram,
  DiagramNode,
  DiagramArrow,
  TagChip
} = window.ColeDesignSystem_ee837d;
function ThemeToggle({
  theme,
  onToggle
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      top: 22,
      right: 24,
      zIndex: 100
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onToggle,
    "aria-label": "Toggle theme",
    style: {
      width: 44,
      height: 24,
      borderRadius: 999,
      cursor: "pointer",
      border: "1px solid var(--border-strong)",
      background: "var(--surface-raised)",
      position: "relative",
      padding: 0,
      transition: "background var(--duration-normal) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 2,
      left: theme === "light" ? 22 : 2,
      width: 18,
      height: 18,
      borderRadius: "50%",
      background: theme === "light" ? "var(--state-warning)" : "var(--accent-2)",
      boxShadow: "var(--shadow-sm)",
      transition: "left var(--duration-normal) var(--ease-out)"
    }
  })));
}
function SiteHeader() {
  const link = {
    fontFamily: "var(--font-ui)",
    fontSize: "var(--font-size-sm)",
    color: "var(--text-muted)",
    textDecoration: "none"
  };
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: "var(--space-5)",
      flexWrap: "wrap",
      padding: "var(--space-5) 0",
      marginBottom: "var(--space-7)",
      borderBottom: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-serif)",
      fontSize: "var(--font-size-xl)",
      fontWeight: "var(--weight-medium)",
      color: "var(--text-body)",
      letterSpacing: "-0.01em"
    }
  }, "Cole World")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      ...link,
      color: "var(--accent-strong)"
    }
  }, "Posts"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: link
  }, "Collections"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: link
  }, "Tags"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: link
  }, "About")));
}
function PostMeta() {
  const item = {
    fontFamily: "var(--font-ui)",
    fontSize: "var(--font-size-xs)",
    color: "var(--text-faint)"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-4)",
      alignItems: "center",
      flexWrap: "wrap",
      marginBottom: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: item
  }, "Feb 3, 2026"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...item,
      color: "var(--border-strong)"
    }
  }, "\xB7"), /*#__PURE__*/React.createElement("span", {
    style: item
  }, "\u23F2 12 min read"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...item,
      color: "var(--border-strong)"
    }
  }, "\xB7"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...item,
      color: "var(--accent-strong)",
      fontWeight: 600
    }
  }, "Security"));
}
function BlogPost() {
  const [theme, setTheme] = React.useState("light");
  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: "100vh",
      background: "var(--surface-page)",
      transition: "background var(--duration-normal) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement(ThemeToggle, {
    theme: theme,
    onToggle: () => setTheme(t => t === "light" ? "dark" : "light")
  }), /*#__PURE__*/React.createElement("article", {
    style: {
      maxWidth: 760,
      margin: "0 auto",
      padding: "0 var(--space-5) var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement(SiteHeader, null), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--font-size-xs)",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "var(--tracking-label)",
      color: "var(--accent-strong)",
      margin: "0 0 var(--space-3)"
    }
  }, "Engineering \xB7 Secrets"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "0 0 var(--space-4)"
    }
  }, "A Clean, Low-Leakage API Key Workflow for Local Dev"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-serif)",
      fontSize: "var(--font-size-md)",
      fontStyle: "italic",
      color: "var(--text-muted)",
      margin: "0 0 var(--space-5)",
      maxWidth: "62ch"
    }
  }, "Integrating 1Password Environments into a practical engineering workflow."), /*#__PURE__*/React.createElement(PostMeta, null), /*#__PURE__*/React.createElement("p", null, "In 2026, local development commonly involves multiple API providers and multiple identities. Despite this, key management is still largely informal \u2014 ", /*#__PURE__*/React.createElement("code", null, ".env"), " files are copied around and secrets quietly accumulate in the shell."), /*#__PURE__*/React.createElement(Callout, {
    tone: "key",
    title: "Key finding"
  }, "The core problem is not ", /*#__PURE__*/React.createElement("em", null, "where"), " to store secrets \u2014 it is ", /*#__PURE__*/React.createElement("strong", null, "lifecycle control"), ": scope, lifetime, and the friction that makes people bypass good hygiene."), /*#__PURE__*/React.createElement("h2", null, "High-level architecture"), /*#__PURE__*/React.createElement("p", null, "The system separates responsibility into three layers. 1Password owns the secrets; a distribution layer mediates access; each consumption pattern enforces a different lifetime."), /*#__PURE__*/React.createElement(Figure, {
    label: "Figure 1",
    frame: false,
    caption: "Three-layer architecture \u2014 one source of truth, mediated distribution, scoped consumption. The rightmost path shows a leak surface to avoid."
  }, /*#__PURE__*/React.createElement(Diagram, {
    title: "Secret lifecycle architecture",
    width: 680,
    height: 300,
    legend: [{
      tone: "storage",
      label: "Storage"
    }, {
      tone: "process",
      label: "Distribution"
    }, {
      tone: "neutral",
      label: "Consumption"
    }, {
      tone: "vulnerable",
      label: "Leak surface"
    }]
  }, /*#__PURE__*/React.createElement(DiagramNode, {
    x: 160,
    y: 10,
    w: 360,
    h: 60,
    tone: "storage",
    title: "1Password Environments",
    subtitle: "Single source of truth \xB7 encrypted"
  }), /*#__PURE__*/React.createElement(DiagramArrow, {
    from: [340, 70],
    to: [340, 100]
  }), /*#__PURE__*/React.createElement(DiagramNode, {
    x: 80,
    y: 102,
    w: 520,
    h: 56,
    tone: "process",
    title: "Distribution Layer",
    subtitle: "FIFO .env \xB7 op run \xB7 SDK"
  }), /*#__PURE__*/React.createElement(DiagramArrow, {
    from: [190, 158],
    to: [140, 196]
  }), /*#__PURE__*/React.createElement(DiagramArrow, {
    from: [340, 158],
    to: [340, 196]
  }), /*#__PURE__*/React.createElement(DiagramArrow, {
    from: [490, 158],
    to: [540, 196],
    dashed: true,
    label: "avoid"
  }), /*#__PURE__*/React.createElement(DiagramNode, {
    x: 50,
    y: 198,
    w: 180,
    h: 64,
    tone: "neutral",
    title: "Project-scoped",
    code: ".env FIFO + direnv"
  }), /*#__PURE__*/React.createElement(DiagramNode, {
    x: 250,
    y: 198,
    w: 180,
    h: 64,
    tone: "neutral",
    title: "Command-scoped",
    code: "op run --env"
  }), /*#__PURE__*/React.createElement(DiagramNode, {
    x: 450,
    y: 198,
    w: 180,
    h: 64,
    tone: "vulnerable",
    title: "Shell export",
    code: "leaks to history"
  }))), /*#__PURE__*/React.createElement("h2", null, "Pattern 1 \u2014 Project-scoped mount"), /*#__PURE__*/React.createElement("p", null, "A 1Password Environment is mounted to the project root as ", /*#__PURE__*/React.createElement("code", null, "./.env"), ". Under the hood it is a UNIX named pipe (FIFO), so no plaintext ever lands on disk."), /*#__PURE__*/React.createElement(CodeBlock, {
    language: "bash",
    filename: "project/.envrc"
  }, /*#__PURE__*/React.createElement(Tok, {
    t: "comment"
  }, "# load project secrets when you enter the directory"), "\n", "use ", /*#__PURE__*/React.createElement(Tok, {
    t: "func"
  }, "1password_env"), "\n", /*#__PURE__*/React.createElement(Tok, {
    t: "comment"
  }, "# then, once:"), "\n", "direnv ", /*#__PURE__*/React.createElement(Tok, {
    t: "keyword"
  }, "allow")), /*#__PURE__*/React.createElement(Callout, {
    tone: "warning"
  }, "If a plaintext ", /*#__PURE__*/React.createElement("code", null, ".env"), " is already tracked by Git, delete and commit its removal ", /*#__PURE__*/React.createElement("em", null, "before"), " mounting \u2014 otherwise ", /*#__PURE__*/React.createElement("code", null, "git status"), " reports noise on the FIFO."), /*#__PURE__*/React.createElement("h2", null, "When to use which pattern"), /*#__PURE__*/React.createElement(DataTable, {
    caption: "Table 1 \u2014 Each pattern trades ergonomics for a tighter secret lifetime.",
    columns: ["Pattern", "Best for", "Lifetime", "Leaks"],
    numberFrom: 3,
    rows: [["Project mount", "Daily work in one project", "While in dir", "0"], ["op run", "One-off calls, CI steps", "1 command", "0"], ["SDK / CLI read", "Internal tools, automation", "App-controlled", "0"]]
  }), /*#__PURE__*/React.createElement(Callout, {
    tone: "safe",
    title: "Takeaway"
  }, "Treat local secret handling as an engineering system, not a pile of habits: one source of truth, scoped injection, explicit lifetimes."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-8)",
      paddingTop: "var(--space-5)",
      borderTop: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--font-size-xs)",
      textTransform: "uppercase",
      letterSpacing: "var(--tracking-label)",
      color: "var(--text-faint)",
      margin: "0 0 var(--space-3)"
    }
  }, "Tags"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement(TagChip, {
    label: "Security",
    count: 12,
    href: "#"
  }), /*#__PURE__*/React.createElement(TagChip, {
    label: "Tutorial",
    count: 7,
    href: "#"
  }), /*#__PURE__*/React.createElement(TagChip, {
    label: "Tooling",
    count: 9,
    href: "#"
  }), /*#__PURE__*/React.createElement(TagChip, {
    label: "1Password",
    count: 2,
    href: "#"
  })))));
}
window.BlogPost = BlogPost;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/BlogPost.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Callout = __ds_scope.Callout;

__ds_ns.Tok = __ds_scope.Tok;

__ds_ns.CodeBlock = __ds_scope.CodeBlock;

__ds_ns.Diagram = __ds_scope.Diagram;

__ds_ns.DiagramNode = __ds_scope.DiagramNode;

__ds_ns.DiagramArrow = __ds_scope.DiagramArrow;

__ds_ns.Figure = __ds_scope.Figure;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.TagChip = __ds_scope.TagChip;

})();
