import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { getRevenueByQuarter, formatCurrency } from '../../data/salesData';

export default function GrowthTrendLine() {
  const actual = getRevenueByQuarter();

  // Simple linear regression for projection
  const n = actual.length;
  const xVals = actual.map((_, i) => i);
  const yVals = actual.map(d => d.revenue);
  const xMean = xVals.reduce((a, b) => a + b, 0) / n;
  const yMean = yVals.reduce((a, b) => a + b, 0) / n;
  const slope = xVals.reduce((sum, x, i) => sum + (x - xMean) * (yVals[i] - yMean), 0) /
    xVals.reduce((sum, x) => sum + (x - xMean) ** 2, 0);
  const intercept = yMean - slope * xMean;

  const projectedQuarters = ['2026-Q1', '2026-Q2', '2026-Q3', '2026-Q4'];
  const data = [
    ...actual.map((d, i) => ({ quarter: d.quarter, actual: d.revenue, projected: null as number | null, trend: Math.round(intercept + slope * i) })),
    ...projectedQuarters.map((q, i) => ({ quarter: q, actual: null as number | null, projected: Math.round(intercept + slope * (n + i)), trend: Math.round(intercept + slope * (n + i)) })),
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-heading font-semibold text-navy mb-1">Revenue Trajectory</h3>
      <p className="text-sm font-body text-gray-400 mb-4">Actual performance with projected growth trend</p>
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: '#6B7280' }} />
          <YAxis tickFormatter={(v) => formatCurrency(v)} tick={{ fontSize: 12, fill: '#6B7280' }} />
          <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
          <ReferenceLine x="2025-Q4" stroke="#D4A843" strokeDasharray="5 5" label={{ value: 'Now', fill: '#D4A843', fontSize: 12 }} />
          <Line type="monotone" dataKey="actual" stroke="#1A8A7D" strokeWidth={3} dot={{ fill: '#1A8A7D', r: 4 }} name="Actual" connectNulls={false} />
          <Line type="monotone" dataKey="projected" stroke="#D4A843" strokeWidth={3} strokeDasharray="8 4" dot={{ fill: '#D4A843', r: 4 }} name="Projected" connectNulls={false} />
          <Line type="monotone" dataKey="trend" stroke="#E07A5F" strokeWidth={1.5} strokeDasharray="3 3" dot={false} name="Trend Line" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
