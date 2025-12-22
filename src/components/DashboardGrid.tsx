'use client';

import { AIInsightsCard } from './widgets/AIInsightsCard';
import { BalanceOverviewCard } from './widgets/BalanceOverviewCard';
import { EarningsCard } from './widgets/EarningsCard';
import { TransactionsCard } from './widgets/TransactionsCard';
import { SpendingCard } from './widgets/SpendingCard';

export function DashboardGrid() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6 max-w-[1400px] mx-auto">
      {/* AI Insights - Large card spanning 2 columns */}
      <div className="lg:col-span-2">
        <AIInsightsCard />
      </div>

      {/* Balance Overview */}
      <div>
        <BalanceOverviewCard />
      </div>

      {/* Transactions */}
      <div className="lg:col-span-2">
        <TransactionsCard />
      </div>

      {/* Earnings */}
      <div>
        <EarningsCard />
      </div>

      {/* Spending */}
      <div className="lg:col-span-2">
        <SpendingCard />
      </div>
    </div>
  );
}
