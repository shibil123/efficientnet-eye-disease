import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { DEMO_ACTIVITY_CHART } from '../../utils/helpers';
import { Info } from 'lucide-react';

export default function ActivityChart() {
  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-navy-800">
            Screening Activity
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Images uploaded per month
          </p>
        </div>
        <div className="flex items-center gap-1.5 badge-demo">
          <Info size={11} />
          <span>Demo Data</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={DEMO_ACTIVITY_CHART} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="uploadsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="analysesGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: '#0f1f33',
              border: 'none',
              borderRadius: '10px',
              color: '#fff',
              fontSize: '12px',
            }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span style={{ fontSize: '11px', color: '#6b7280', textTransform: 'capitalize' }}>{value}</span>
            )}
          />
          <Area
            type="monotone"
            dataKey="uploads"
            stroke="#14b8a6"
            strokeWidth={2}
            fill="url(#uploadsGrad)"
            dot={false}
          />
          <Area
            type="monotone"
            dataKey="analyses"
            stroke="#3b82f6"
            strokeWidth={2}
            fill="url(#analysesGrad)"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>

      <p className="text-xs text-amber-600 mt-2 text-center">
        ⚠ Demonstration data — analyses pending model integration
      </p>
    </div>
  );
}
