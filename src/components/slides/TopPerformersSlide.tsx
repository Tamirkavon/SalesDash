import { Award } from 'lucide-react';
import SlideContainer from '../SlideContainer';
import SectionTitle from '../SectionTitle';
import SellerBarChart from '../charts/SellerBarChart';
import { getSellerSummary, formatCurrency } from '../../data/salesData';

export default function TopPerformersSlide() {
  const sellers = getSellerSummary();

  return (
    <SlideContainer className="bg-surface">
      <SectionTitle title="Top Performers" subtitle="Sales team performance rankings and key metrics" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <SellerBarChart />

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 overflow-x-auto">
          <h3 className="text-lg font-heading font-semibold text-navy mb-4">Team Leaderboard</h3>
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 pr-4 text-gray-500 font-medium">#</th>
                <th className="text-left py-2 pr-4 text-gray-500 font-medium">Seller</th>
                <th className="text-right py-2 pr-4 text-gray-500 font-medium">Revenue</th>
                <th className="text-right py-2 pr-4 text-gray-500 font-medium">Deals</th>
                <th className="text-right py-2 pr-4 text-gray-500 font-medium hidden md:table-cell">Avg Deal</th>
                <th className="text-left py-2 text-gray-500 font-medium hidden lg:table-cell">Top Segment</th>
              </tr>
            </thead>
            <tbody>
              {sellers.map((s, i) => (
                <tr key={s.seller} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-3 pr-4">
                    {i < 3 ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gold/10 text-gold">
                        <Award className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <span className="text-gray-400 pl-1">{i + 1}</span>
                    )}
                  </td>
                  <td className="py-3 pr-4 font-medium text-navy">{s.seller}</td>
                  <td className="py-3 pr-4 text-right font-semibold text-navy">{formatCurrency(s.totalRevenue)}</td>
                  <td className="py-3 pr-4 text-right text-gray-600">{s.dealCount}</td>
                  <td className="py-3 pr-4 text-right text-gray-600 hidden md:table-cell">{formatCurrency(s.avgDealSize)}</td>
                  <td className="py-3 text-gray-600 hidden lg:table-cell">{s.topSegment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SlideContainer>
  );
}
