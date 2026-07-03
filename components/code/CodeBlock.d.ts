import * as React from "react";

export type TokenScope =
  | "keyword" | "string" | "number" | "comment" | "func" | "operator" | "plain";

export interface TokProps {
  /** Highlight scope → resolves to a themed color. Default "plain". */
  t?: TokenScope;
  children?: React.ReactNode;
}
/** Inline syntax-colored span for hand-tokenized snippets. */
export function Tok(props: TokProps): JSX.Element;

export interface CodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Raw code as a string (used for copy + default render). */
  code?: string;
  /** Language tag shown in the header (e.g. "bash", "python"). */
  language?: string;
  /** Filename / path shown at the left of the header. */
  filename?: string;
  /** Show the copy button. Default true. */
  showCopy?: boolean;
  /** Pre-tokenized markup (overrides `code` for display). Use <Tok/>. */
  children?: React.ReactNode;
}

/**
 * Code block with filename header, language tag, and copy button.
 *
 * @dsCard group="Components"
 */
export function CodeBlock(props: CodeBlockProps): JSX.Element;
