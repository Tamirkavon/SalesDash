import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { getRegionSummary } from '../../data/salesData';

export default function RegionalRadar() {
  const regions = getRegionSummary();
  const maxRevenue = Math.max(...regions.map(r => r.totalRevenue));
  const maxDeals = Math.max(...regions.map(r => r.dealCount));
  const maxAvg = Math.max(...regions.map(r => r.avgDealSize));

  const data = [
    { metric: 'Revenue', APJ: 0, EMEA: 0, US: 0 },
    { metric: 'Deal Count', APJ: 0, EMEA: 0, US: 0 },
    { metric: 'Avg Deal Size', APJ: 0, EMEA: 0, US: 0 },
  ];

  for (const r of regions) {
    data[0][r.region as 'APJ' | 'EMEA' | 'US'] = Math.round((r.totalRevenue / maxRevenue) * 100);
    data[1][r.region as 'APJ' | 'EMEA' | 'US'] = Math.round((r.dealCount / maxDeals) * 100);
    data[2][r.region as 'APJ' | 'EMEA' | 'US'] = Math.round((r.avgDealSize / maxAvg) * 100);
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-heading font-semibold text-navy mb-4">Regional Comparison</h3>
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={data}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12, fill: '#6B7280' }} />
          <PolarRadiusAxis tick={false} axisLine={false} />
          <Radar name="APJ" dataKey="APJ" stroke="#D4A843" fill="#D4A843" fillOpacity={0.15} strokeWidth={2} />
          <Radar name="EMEA" dataKey="EMEA" stroke="#1A8A7D" fill="#1A8A7D" fillOpacity={0.15} strokeWidth={2} />
          <Radar name="US" dataKey="US" stroke="#E07A5F" fill="#E07A5F" fillOpacity={0.15} strokeWidth={2} />
          <Legend wrapperStyle={{ fontSize: 13 }} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
