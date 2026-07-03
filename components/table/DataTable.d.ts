import * as React from "react";

export interface DataTableProps
  extends React.HTMLAttributes<HTMLElement> {
  /** Column header labels (simple mode). */
  columns?: React.ReactNode[];
  /** Row data as a 2D array (simple mode). */
  rows?: React.ReactNode[][];
  /** Academic caption, e.g. "Table 1 — …". */
  caption?: React.ReactNode;
  /** 0-based column index from which columns are numeric (right + mono). */
  numberFrom?: number;
  /** Per-column alignment override, keyed by column index. */
  align?: Record<number, "left" | "right" | "center">;
  /** Tighter cell padding. */
  dense?: boolean;
  /** Compose <thead>/<tbody> manually instead of columns/rows. */
  children?: React.ReactNode;
}

/**
 * Research data table — rounded hairline frame, tabular-mono numerics,
 * optional academic caption.
 *
 * @dsCard group="Components"
 */
export function DataTable(props: DataTableProps): JSX.Element;
