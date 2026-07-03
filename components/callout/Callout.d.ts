import * as React from "react";

export type CalloutTone =
  | "note"
  | "info"
  | "tip"
  | "key"
  | "warning"
  | "danger"
  | "safe";

export interface CalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Admonition tone. `key` = "key finding" (rose), `danger`/`safe` map to the
   * security vulnerable/patched pair, `warning` to amber. Default "note".
   */
  tone?: CalloutTone;
  /** Override the uppercase label. Falls back to the tone's default label. */
  title?: React.ReactNode;
  /** Show the leading glyph. Default true. */
  icon?: boolean;
  children?: React.ReactNode;
}

/**
 * Admonition / callout box — note, key finding, warning, and security states.
 *
 * @dsCard group="Components"
 */
export function Callout(props: CalloutProps): JSX.Element;
