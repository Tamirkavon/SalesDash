import { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';

interface KpiCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  subtitle?: string;
  trend?: string;
  trendUp?: boolean;
  delay?: number;
}

export default function KpiCard({ icon: Icon, label, value, subtitle, trend, trendUp, delay = 0 }: KpiCardProps) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`bg-white rounded-2xl p-5 shadow-sm border border-gray-100 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-navy/5 flex items-center justify-center">
          <Icon className="w-5 h-5 text-navy" />
        </div>
        <span className="text-sm font-medium text-gray-500 font-body">{label}</span>
      </div>
      <div className="text-2xl md:text-3xl font-bold text-navy font-heading">{value}</div>
      {subtitle && <div className="text-xs text-gray-400 mt-1 font-body">{subtitle}</div>}
      {trend && (
        <div className={`text-sm font-semibold mt-2 font-body ${trendUp ? 'text-teal' : 'text-coral'}`}>
          {trendUp ? '\u2191' : '\u2193'} {trend}
        </div>
      )}
    </div>
  );
}
