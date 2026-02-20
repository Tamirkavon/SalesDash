import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { getRevenueByQuarterAndSegment, formatCurrency } from '../../data/salesData';

const COLORS = { Enterprise: '#1A8A7D', 'Mid-Market': '#E07A5F', Micro: '#5B9BD5' };

export default function SegmentStackedBar() {
  const data = getRevenueByQuarterAndSegment();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-heading font-semibold text-navy mb-4">Revenue by Segment</h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: '#6B7280' }} />
          <YAxis tickFormatter={(v) => formatCurrency(v)} tick={{ fontSize: 12, fill: '#6B7280' }} />
          <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
          <Legend wrapperStyle={{ fontSize: 13 }} />
          <Bar dataKey="Enterprise" stackId="a" fill={COLORS.Enterprise} radius={[0, 0, 0, 0]} />
          <Bar dataKey="Mid-Market" stackId="a" fill={COLORS['Mid-Market']} />
          <Bar dataKey="Micro" stackId="a" fill={COLORS.Micro} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
