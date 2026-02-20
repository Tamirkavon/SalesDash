import { DollarSign, Building2, Globe, TrendingUp, ArrowRight } from 'lucide-react';
import KpiCard from '../KpiCard';
import { getTotalRevenue, getUniqueAccounts, getYoYGrowth, formatCurrency } from '../../data/salesData';

interface HeroSlideProps {
  onNext: () => void;
}

export default function HeroSlide({ onNext }: HeroSlideProps) {
  const totalRev = getTotalRevenue();
  const accounts = getUniqueAccounts();
  const yoy = getYoYGrowth();

  return (
    <div className="min-h-screen flex flex-col justify-center px-4 md:px-8 pb-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/95 to-navy/90" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Brand */}
        <div className="mb-4">
          <div className="inline-flex items-center gap-2 bg-gold/20 text-gold px-4 py-1.5 rounded-full text-sm font-body font-medium mb-6">
            <Building2 className="w-4 h-4" />
            Investor Presentation 2025
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white mb-4">
          Maakouda
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-body max-w-2xl mb-12">
          Institutional-Grade Real Estate Investment Platform
        </p>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <KpiCard icon={DollarSign} label="Total Revenue" value={formatCurrency(totalRev)} delay={200} />
          <KpiCard icon={Building2} label="Active Accounts" value={String(accounts)} delay={400} />
          <KpiCard icon={Globe} label="Global Regions" value="3" subtitle="APJ, EMEA, US" delay={600} />
          <KpiCard icon={TrendingUp} label="YoY Growth" value={`${yoy}%`} trend={`${yoy}% year-over-year`} trendUp={yoy > 0} delay={800} />
        </div>

        {/* CTA */}
        <button
          onClick={onNext}
          className="group inline-flex items-center gap-3 bg-gold hover:bg-gold/90 text-navy font-heading font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-gold/20"
        >
          View Full Report
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
