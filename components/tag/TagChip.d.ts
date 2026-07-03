import * as React from "react";

export interface TagChipProps
  extends React.HTMLAttributes<HTMLElement> {
  /** Chip text (or use children). */
  label?: React.ReactNode;
  /** Optional count shown faint on the right. */
  count?: number;
  /** Renders as an <a> when set. */
  href?: string;
  /** Selected/active styling (rose border + wash). */
  active?: boolean;
  /** Override the element type. */
  as?: any;
  children?: React.ReactNode;
}

/**
 * Tag pill — hairline border, subtle fill, rose hover, optional count.
 *
 * @dsCard group="Components"
 */
export function TagChip(props: TagChipProps): JSX.Element;
