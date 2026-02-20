import { Building2, Briefcase, Store } from 'lucide-react';
import SlideContainer from '../SlideContainer';
import SectionTitle from '../SectionTitle';
import KpiCard from '../KpiCard';
import SegmentStackedBar from '../charts/SegmentStackedBar';
import SegmentDonut from '../charts/SegmentDonut';
import { getSegmentSummary, formatCurrency } from '../../data/salesData';

const ICONS = [Building2, Briefcase, Store];

export default function SegmentAnalysisSlide() {
  const segments = getSegmentSummary();

  return (
    <SlideContainer className="bg-surface">
      <SectionTitle title="Segment Analysis" subtitle="Revenue distribution across Enterprise, Mid-Market, and Micro segments" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {segments.map((seg, i) => (
          <KpiCard
            key={seg.segment}
            icon={ICONS[i]}
            label={seg.segment}
            value={formatCurrency(seg.totalRevenue)}
            subtitle={`${seg.dealCount} deals \u00B7 ${formatCurrency(seg.avgDealSize)} avg`}
            delay={i * 150}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SegmentStackedBar />
        </div>
        <div>
          <SegmentDonut />
        </div>
      </div>
    </SlideContainer>
  );
}
