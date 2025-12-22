"use client"

import { ArrowUpRight, TrendingUp, Tag } from "lucide-react"

export function BalanceOverviewWidget() {
  return (
    <div className="rounded-2xl bg-[#0f1420] border border-white/5 p-6 hover:border-white/10 transition-colors">
      <div className="flex items-start justify-between mb-6">
        <h3 className="text-white/60 text-sm font-medium">Balance Overview</h3>
        <button className="text-white/40 hover:text-white/60 transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-4xl font-bold text-white">$40111</span>
            <span className="inline-flex items-center gap-1 text-sm text-emerald-400 font-medium">
              <TrendingUp className="w-3 h-3" />
              12%
              <span className="text-white/40 font-normal">From last month</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-white/60" />
            </div>
            <span className="text-sm text-white/60">44 transactions</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center">
              <Tag className="w-4 h-4 text-white/60" />
            </div>
            <span className="text-sm text-white/60">12 categories</span>
          </div>
        </div>
      </div>
    </div>
  )
}
