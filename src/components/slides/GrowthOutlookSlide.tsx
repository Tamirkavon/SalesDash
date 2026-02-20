import { TrendingUp, Globe, Users, Building2, Mail } from 'lucide-react';
import SlideContainer from '../SlideContainer';
import SectionTitle from '../SectionTitle';
import GrowthTrendLine from '../charts/GrowthTrendLine';
import { getYoYGrowth, getSegmentSummary, getTotalRevenue, getUniqueSellers } from '../../data/salesData';

export default function GrowthOutlookSlide() {
  const yoy = getYoYGrowth();
  const segments = getSegmentSummary();
  const total = getTotalRevenue();
  const enterprisePct = Math.round(segments[0].totalRevenue / total * 100);
  const sellerCount = getUniqueSellers();

  return (
    <SlideContainer className="bg-surface">
      <SectionTitle title="Growth Outlook" subtitle="Forward-looking projections and investment thesis" />

      {/* Big metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-navy to-navy/90 rounded-2xl p-6 text-white">
          <TrendingUp className="w-8 h-8 text-gold mb-3" />
          <div className="text-4xl font-heading font-bold mb-1">{yoy}%</div>
          <div className="text-gray-300 font-body">Year-over-Year Revenue Growth</div>
        </div>
        <div className="bg-gradient-to-br from-teal to-teal/90 rounded-2xl p-6 text-white">
          <Globe className="w-8 h-8 text-white/80 mb-3" />
          <div className="text-4xl font-heading font-bold mb-1">3</div>
          <div className="text-white/80 font-body">Global Regions with Active Operations</div>
        </div>
        <div className="bg-gradient-to-br from-coral to-coral/90 rounded-2xl p-6 text-white">
          <Building2 className="w-8 h-8 text-white/80 mb-3" />
          <div className="text-4xl font-heading font-bold mb-1">{enterprisePct}%</div>
          <div className="text-white/80 font-body">Enterprise Revenue Anchor</div>
        </div>
      </div>

      <GrowthTrendLine />

      {/* Investment thesis cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
            <Globe className="w-5 h-5 text-gold" />
          </div>
          <h4 className="font-heading font-bold text-navy text-lg mb-2">Market Diversification</h4>
          <p className="text-sm font-body text-gray-500">Operations across 3 regions with balanced revenue distribution, reducing geographic concentration risk.</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center mb-4">
            <Users className="w-5 h-5 text-teal" />
          </div>
          <h4 className="font-heading font-bold text-navy text-lg mb-2">Scalable Sales Force</h4>
          <p className="text-sm font-body text-gray-500">{sellerCount} high-performing sellers managing a growing pipeline across Enterprise, Mid-Market, and Micro segments.</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="w-10 h-10 rounded-xl bg-coral/10 flex items-center justify-center mb-4">
            <TrendingUp className="w-5 h-5 text-coral" />
          </div>
          <h4 className="font-heading font-bold text-navy text-lg mb-2">Consistent Growth</h4>
          <p className="text-sm font-body text-gray-500">{yoy}% year-over-year growth with strong Enterprise anchoring and expanding Mid-Market presence.</p>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 text-center">
        <div className="inline-block bg-gradient-to-br from-navy to-navy/90 rounded-2xl p-8 text-center">
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-3">Partner with Maakouda</h3>
          <p className="text-gray-300 font-body mb-6 max-w-md mx-auto">Join us in building the future of institutional real estate investment.</p>
          <button className="inline-flex items-center gap-2 bg-gold hover:bg-gold/90 text-navy font-heading font-bold px-8 py-3 rounded-full transition-all shadow-lg shadow-gold/20">
            <Mail className="w-5 h-5" />
            Get in Touch
          </button>
        </div>
      </div>
    </SlideContainer>
  );
}
