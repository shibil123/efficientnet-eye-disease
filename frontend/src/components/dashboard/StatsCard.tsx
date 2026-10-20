interface StatsCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  iconBg: string;
  subtitle?: string;
  trend?: { value: number; label: string };
}

export default function StatsCard({
  title,
  value,
  icon,
  iconBg,
  subtitle,
  trend,
}: StatsCardProps) {
  return (
    <div className="stat-card animate-slide-up">
      <div className={`stat-icon-wrap ${iconBg}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-500 font-medium truncate">{title}</p>
        <p className="text-3xl font-bold text-navy-900 mt-0.5">{value}</p>
        {subtitle && (
          <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
        )}
        {trend && (
          <p className="text-xs mt-1">
            <span className={trend.value >= 0 ? 'text-emerald-600' : 'text-red-500'}>
              {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}%
            </span>
            <span className="text-gray-400 ml-1">{trend.label}</span>
          </p>
        )}
      </div>
    </div>
  );
}
