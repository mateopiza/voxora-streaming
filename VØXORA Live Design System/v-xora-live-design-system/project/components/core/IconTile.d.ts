/**
 * Tinted icon square — module glyph holder.
 * @startingPoint section="Core" subtitle="Icon tile" viewport="360x120"
 */
export interface IconTileProps {
  color?: string;
  size?: number;
  radius?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function IconTile(props: IconTileProps): JSX.Element;
