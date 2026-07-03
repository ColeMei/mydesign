import * as React from "react";

export type NodeTone =
  | "neutral" | "storage" | "accent" | "process"
  | "vulnerable" | "patched" | "warning";

export interface LegendItem {
  tone?: NodeTone;
  color?: string;
  label: React.ReactNode;
}

export interface DiagramProps extends React.HTMLAttributes<HTMLElement> {
  /** Uppercase eyebrow title above the canvas. */
  title?: React.ReactNode;
  /** Italic academic caption below the frame. */
  caption?: React.ReactNode;
  /** Legend swatches (tone or explicit color + label). */
  legend?: LegendItem[];
  /** SVG viewBox width. Default 700. */
  width?: number;
  /** SVG viewBox height. Default 480. */
  height?: number;
  /** Inner padding around the SVG. Default true. */
  padded?: boolean;
  /** SVG children — <DiagramNode/>, <DiagramArrow/>, or raw SVG. */
  children?: React.ReactNode;
}

export interface DiagramNodeProps {
  x: number; y: number; w?: number; h?: number;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Mono code line (shown when no subtitle). */
  code?: React.ReactNode;
  tone?: NodeTone;
  align?: "center" | "left";
}

export interface DiagramArrowProps {
  /** Start point [x, y]. */
  from: [number, number];
  /** End point [x, y]. */
  to: [number, number];
  tone?: NodeTone;
  dashed?: boolean;
  label?: React.ReactNode;
}

/**
 * Themed frame for clean architecture / pipeline SVG diagrams.
 *
 * @dsCard group="Components"
 */
export function Diagram(props: DiagramProps): JSX.Element;
/** A labeled rounded node inside a Diagram. */
export function DiagramNode(props: DiagramNodeProps): JSX.Element;
/** A connector arrow between two points inside a Diagram. */
export function DiagramArrow(props: DiagramArrowProps): JSX.Element;
