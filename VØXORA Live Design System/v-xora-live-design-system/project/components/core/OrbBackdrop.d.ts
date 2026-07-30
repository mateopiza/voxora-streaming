/**
 * Three soft pastel orbs behind glass surfaces — VØXORA canvas texture.
 * @startingPoint section="Foundations" subtitle="Pastel orb backdrop" viewport="700x360"
 */
export interface OrbBackdropProps {
  /** trio = cyan + violet + pink (default landing look). duo = cyan + violet (calmer). */
  variant?: "trio" | "duo";
}
export function OrbBackdrop(props: OrbBackdropProps): JSX.Element;
