import { Globe } from 'lucide-react';
import SlideContainer from '../SlideContainer';
import SectionTitle from '../SectionTitle';
import KpiCard from '../KpiCard';
import RegionalGroupedBar from '../charts/RegionalGroupedBar';
import RegionalRadar from '../charts/RegionalRadar';
import { getRegionSummary, formatCurrency, getTotalRevenue } from '../../data/salesData';

export default function RegionalBreakdownSlide() {
  const regions = getRegionSummary();
  const total = getTotalRevenue();

  return (
    <SlideContainer className="bg-surface">
      <SectionTitle title="Regional Breakdown" subtitle="Performance across Asia-Pacific, EMEA, and the United States" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {regions.map((reg, i) => (
          <KpiCard
            key={reg.region}
            icon={Globe}
            label={reg.region}
            value={formatCurrency(reg.totalRevenue)}
            subtitle={`${Math.round(reg.totalRevenue / total * 100)}% of total \u00B7 ${reg.dealCount} deals`}
            delay={i * 150}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RegionalGroupedBar />
        </div>
        <div>
          <RegionalRadar />
        </div>
      </div>
    </SlideContainer>
  );
}
