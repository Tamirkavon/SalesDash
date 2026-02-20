import { Treemap, ResponsiveContainer, Tooltip } from 'recharts';
import { getAccountSummary, formatCurrency } from '../../data/salesData';

const SEGMENT_COLORS: Record<string, string> = {
  Enterprise: '#1A8A7D',
  'Mid-Market': '#E07A5F',
  Micro: '#5B9BD5',
};

interface TreemapContentProps {
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  fill: string;
}

function CustomContent({ x, y, width, height, name, fill }: TreemapContentProps) {
  if (width < 40 || height < 25) return null;
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={fill} rx={4} stroke="#fff" strokeWidth={2} />
      {width > 60 && height > 30 && (
        <text x={x + width / 2} y={y + height / 2} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize={width > 100 ? 11 : 9} fontWeight={600}>
          {name.length > 12 ? name.slice(0, 10) + '...' : name}
        </text>
      )}
    </g>
  );
}

export default function AccountTreemap() {
  const accounts = getAccountSummary().slice(0, 25);
  const data = accounts.map(a => ({
    name: a.account,
    size: a.totalRevenue,
    fill: SEGMENT_COLORS[a.segment] || '#5B9BD5',
    segment: a.segment,
  }));

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-heading font-semibold text-navy mb-4">Account Portfolio</h3>
      <ResponsiveContainer width="100%" height={350}>
        <Treemap
          data={data}
          dataKey="size"
          aspectRatio={4 / 3}
          content={<CustomContent x={0} y={0} width={0} height={0} name="" fill="" />}
        >
          <Tooltip
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
          />
        </Treemap>
      </ResponsiveContainer>
      <div className="flex justify-center gap-6 mt-4">
        {Object.entries(SEGMENT_COLORS).map(([seg, color]) => (
          <div key={seg} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
            <span className="text-sm font-body text-gray-600">{seg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
