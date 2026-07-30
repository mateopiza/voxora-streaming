/**
 * VØXORA wordmark with the cyan LIVE tag. The mark is type — never draw a glyph.
 * @startingPoint section="Foundations" subtitle="Wordmark" viewport="420x120"
 */
export interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl" | string;
  /** The small caps after the wordmark. Set "" to hide. Default "LIVE". */
  tag?: string;
}
export function Logo(props: LogoProps): JSX.Element;
