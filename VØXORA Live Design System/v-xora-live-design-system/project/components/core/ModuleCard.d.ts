/**
 * VOXORA module card. There are exactly five: Voice / Studio / Connect / Agent / Cloud.
 * @startingPoint section="Marketing" subtitle="Module card" viewport="360x160"
 */
export interface ModuleCardProps {
  name: string;
  description: string;
  color: string;
  icon: React.ReactNode;
}
export function ModuleCard(props: ModuleCardProps): JSX.Element;
