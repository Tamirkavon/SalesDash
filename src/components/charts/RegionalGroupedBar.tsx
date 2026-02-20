import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { getRevenueByQuarterAndRegion, formatCurrency } from '../../data/salesData';

const COLORS = { APJ: '#D4A843', EMEA: '#1A8A7D', US: '#E07A5F' };

export default function RegionalGroupedBar() {
  const data = getRevenueByQuarterAndRegion();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-heading font-semibold text-navy mb-4">Revenue by Region</h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: '#6B7280' }} />
          <YAxis tickFormatter={(v) => formatCurrency(v)} tick={{ fontSize: 12, fill: '#6B7280' }} />
          <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
          <Legend wrapperStyle={{ fontSize: 13 }} />
          <Bar dataKey="APJ" fill={COLORS.APJ} radius={[4, 4, 0, 0]} />
          <Bar dataKey="EMEA" fill={COLORS.EMEA} radius={[4, 4, 0, 0]} />
          <Bar dataKey="US" fill={COLORS.US} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
