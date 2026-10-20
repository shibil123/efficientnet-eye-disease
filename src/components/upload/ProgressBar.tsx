interface ProgressBarProps {
  progress: number; // 0–100
  label?: string;
  color?: 'teal' | 'blue' | 'purple';
}

const colorMap = {
  teal: 'bg-gradient-to-r from-teal-400 to-teal-600',
  blue: 'bg-gradient-to-r from-blue-400 to-blue-600',
  purple: 'bg-gradient-to-r from-purple-400 to-purple-600',
};

export default function ProgressBar({
  progress,
  label,
  color = 'teal',
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, progress));
  return (
    <div>
      {label && (
        <div className="flex justify-between text-xs text-gray-500 mb-1.5">
          <span>{label}</span>
          <span className="font-semibold text-navy-700">{clamped}%</span>
        </div>
      )}
      <div className="progress-bar">
        <div
          className={`progress-fill ${colorMap[color]}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
