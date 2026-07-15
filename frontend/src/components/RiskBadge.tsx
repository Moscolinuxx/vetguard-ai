import { RiskLevel } from '@/lib/types';

const styles: Record<RiskLevel, string> = {
  'Low Risk': 'bg-successSoft text-success',
  'Moderate Risk': 'bg-amberSoft text-amber',
  'High Risk': 'bg-dangerSoft text-danger',
  'Emergency Warning': 'bg-danger text-white'
};

export function RiskBadge({ level }: { level: RiskLevel }) {
  return <span className={`badge ${styles[level]}`}>{level}</span>;
}
