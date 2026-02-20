import { Building, Target, PieChart } from 'lucide-react';
import SlideContainer from '../SlideContainer';
import SectionTitle from '../SectionTitle';
import KpiCard from '../KpiCard';
import AccountTreemap from '../charts/AccountTreemap';
import { getAccountSummary, getUniqueAccounts, getTotalRevenue, formatCurrency } from '../../data/salesData';

export default function AccountPortfolioSlide() {
  const accounts = getAccountSummary();
  const uniqueCount = getUniqueAccounts();
  const total = getTotalRevenue();
  const top10Revenue = accounts.slice(0, 10).reduce((s, a) => s + a.totalRevenue, 0);
  const concentration = Math.round(top10Revenue / total * 100);

  return (
    <SlideContainer className="bg-surface">
      <SectionTitle title="Account Portfolio" subtitle="Client diversification and revenue concentration analysis" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <KpiCard icon={Building} label="Unique Accounts" value={String(uniqueCount)} delay={100} />
        <KpiCard icon={Target} label="Top Account" value={accounts[0]?.account || ''} subtitle={formatCurrency(accounts[0]?.totalRevenue || 0)} delay={200} />
        <KpiCard icon={PieChart} label="Top 10 Concentration" value={`${concentration}%`} subtitle="of total revenue" delay={300} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AccountTreemap />

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 overflow-x-auto">
          <h3 className="text-lg font-heading font-semibold text-navy mb-4">Top 15 Accounts</h3>
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 pr-3 text-gray-500 font-medium">Account</th>
                <th className="text-right py-2 pr-3 text-gray-500 font-medium">Revenue</th>
                <th className="text-right py-2 pr-3 text-gray-500 font-medium">Deals</th>
                <th className="text-left py-2 text-gray-500 font-medium hidden md:table-cell">Segment</th>
              </tr>
            </thead>
            <tbody>
              {accounts.slice(0, 15).map(a => (
                <tr key={a.account} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-2.5 pr-3 font-medium text-navy">{a.account}</td>
                  <td className="py-2.5 pr-3 text-right font-semibold text-navy">{formatCurrency(a.totalRevenue)}</td>
                  <td className="py-2.5 pr-3 text-right text-gray-600">{a.dealCount}</td>
                  <td className="py-2.5 text-gray-600 hidden md:table-cell">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                      a.segment === 'Enterprise' ? 'bg-teal/10 text-teal' :
                      a.segment === 'Mid-Market' ? 'bg-coral/10 text-coral' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {a.segment}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SlideContainer>
  );
}
