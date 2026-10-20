import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { DEMO_DISEASE_CHART } from '../../utils/helpers';
import { Info } from 'lucide-react';

export default function DiseaseChart() {
  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-navy-800">
            Disease Distribution
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Breakdown by condition type
          </p>
        </div>
        <div className="flex items-center gap-1.5 badge-demo">
          <Info size={11} />
          <span>Demo Data</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={DEMO_DISEASE_CHART}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {DEMO_DISEASE_CHART.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: '#0f1f33',
              border: 'none',
              borderRadius: '10px',
              color: '#fff',
              fontSize: '12px',
            }}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter={(value: any, name: any) => [`${value}%`, name]}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span style={{ fontSize: '11px', color: '#6b7280' }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      <p className="text-xs text-amber-600 mt-2 text-center">
        ⚠ Demonstration data — not real clinical results
      </p>
    </div>
  );
}
