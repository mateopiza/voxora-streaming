/**
 * Two-color balance tile — Créditos VOX / Horas Live style.
 * @startingPoint section="Data" subtitle="Balance tile" viewport="360x120"
 */
export interface StatTileProps {
  value: React.ReactNode;
  unit?: string;
  label: string;
  tone?: "cyan" | "violet" | "pink" | "amber" | "emerald";
  icon?: React.ReactNode;
}
export function StatTile(props: StatTileProps): JSX.Element;
