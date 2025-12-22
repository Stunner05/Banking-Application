"use client";

import { Sidebar } from "@/components/SideBar";
import { TopBar } from "@/components/TopBar";
import { AIInsightsWidget } from "@/components/AIInsightsWidget";
import { BalanceOverviewWidget } from "@/components/BalanceOverviewWidget";
import { EarningsWidget } from "@/components/EarningsWidget";
import { TransactionsWidget } from "@/components/TransactionsWidget";
import { SpendingWidget } from "@/components/SpendingWidget";
import { useState } from "react";

export default function Page() {
	const [sidebarOpen, setSidebarOpen] = useState(false);

	return (
		<div className="flex h-screen bg-[#0a0e27] overflow-hidden">
			<Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
			<main className="flex-1 flex flex-col overflow-hidden">
				<TopBar onMenuClick={() => setSidebarOpen(true)} />
				<div className="flex-1 overflow-y-auto p-4 md:p-6">
					<div className="max-w-7xl mx-auto">
						{/* Dashboard Grid */}
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
							{/* AI Insights - Full Width */}
							<div className="lg:col-span-8">
								<AIInsightsWidget />
							</div>

							{/* Earnings - Right Sidebar */}
							<div className="lg:col-span-4">
								<EarningsWidget />
							</div>

							{/* Balance Overview */}
							<div className="lg:col-span-8">
								<BalanceOverviewWidget />
							</div>

							{/* Spending - Right Sidebar */}
							<div className="lg:col-span-4">
								<SpendingWidget />
							</div>

							{/* Transactions - Full Width */}
							<div className="lg:col-span-12">
								<TransactionsWidget />
							</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}
