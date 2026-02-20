import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { getSellerSummary, formatCurrency } from '../../data/salesData';

const BAR_COLORS = ['#D4A843', '#D4A843', '#D4A843', '#1A8A7D', '#1A8A7D', '#1A8A7D', '#5B9BD5', '#5B9BD5', '#5B9BD5'];

export default function SellerBarChart() {
  const data = getSellerSummary().map(s => ({
    name: s.seller.split(' ')[0],
    fullName: s.seller,
    revenue: s.totalRevenue,
  }));

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-heading font-semibold text-navy mb-4">Revenue by Seller</h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 20, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
          <XAxis type="number" tickFormatter={(v) => formatCurrency(v)} tick={{ fontSize: 12, fill: '#6B7280' }} />
          <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#374151' }} width={70} />
          <Tooltip
            formatter={(value: number) => [formatCurrency(value), 'Revenue']}
            labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName || ''}
            contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
          />
          <Bar dataKey="revenue" radius={[0, 6, 6, 0]} barSize={28}>
            {data.map((_, i) => (
              <Cell key={i} fill={BAR_COLORS[i] || '#5B9BD5'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
