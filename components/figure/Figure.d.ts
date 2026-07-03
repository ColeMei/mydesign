import * as React from "react";

export interface FigureProps extends React.HTMLAttributes<HTMLElement> {
  /** Image source (simple mode). */
  src?: string;
  /** Alt text for the image. */
  alt?: string;
  /** Bold figure label, e.g. "Figure 1". */
  label?: React.ReactNode;
  /** Descriptive caption text (rendered italic after the label). */
  caption?: React.ReactNode;
  /** Caption + content alignment. Default "center". */
  align?: "left" | "center";
  /** Draw a hairline frame around raster content. Default true. */
  frame?: boolean;
  /** Cap the figure width (CSS length). */
  maxWidth?: string;
  /** Arbitrary content (SVG, chart) instead of an <img>. */
  children?: React.ReactNode;
}

/**
 * Figure with academic caption ("Figure N — description").
 *
 * @dsCard group="Components"
 */
export function Figure(props: FigureProps): JSX.Element;
