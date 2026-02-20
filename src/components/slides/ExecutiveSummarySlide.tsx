import { DollarSign, BarChart3, TrendingUp, Users } from 'lucide-react';
import SlideContainer from '../SlideContainer';
import SectionTitle from '../SectionTitle';
import KpiCard from '../KpiCard';
import RevenueAreaChart from '../charts/RevenueAreaChart';
import { getTotalRevenue, getUniqueAccounts, getYoYGrowth, formatCurrency, SALES_DATA, getRevenue2024, getRevenue2025 } from '../../data/salesData';

export default function ExecutiveSummarySlide() {
  const totalRev = getTotalRevenue();
  const avgDeal = Math.round(totalRev / SALES_DATA.length);
  const accounts = getUniqueAccounts();
  const yoy = getYoYGrowth();
  const rev2024 = getRevenue2024();
  const rev2025 = getRevenue2025();

  return (
    <SlideContainer className="bg-surface">
      <SectionTitle title="Executive Summary" subtitle="Key performance metrics and revenue trajectory" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <KpiCard icon={DollarSign} label="Total Revenue" value={formatCurrency(totalRev)} delay={100} />
        <KpiCard icon={BarChart3} label="Avg Deal Size" value={formatCurrency(avgDeal)} delay={200} />
        <KpiCard icon={TrendingUp} label="YoY Growth" value={`${yoy}%`} trend={`${yoy}% growth`} trendUp={yoy > 0} delay={300} />
        <KpiCard icon={Users} label="Active Accounts" value={String(accounts)} delay={400} />
      </div>

      <RevenueAreaChart />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm font-body text-gray-500 mb-1">2024 Revenue</div>
          <div className="text-2xl font-heading font-bold text-navy">{formatCurrency(rev2024)}</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm font-body text-gray-500 mb-1">2025 Revenue</div>
          <div className="text-2xl font-heading font-bold text-navy">{formatCurrency(rev2025)}</div>
          <div className="text-sm font-semibold text-teal mt-1">{'\u2191'} {yoy}% year-over-year</div>
        </div>
      </div>
    </SlideContainer>
  );
}
