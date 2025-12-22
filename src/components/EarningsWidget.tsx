"use client"

import { ArrowUpRight, TrendingUp } from "lucide-react"

export function EarningsWidget() {
  const percentage = 58

  return (
    <div className="rounded-2xl bg-[#0f1420] border border-white/5 p-6 hover:border-white/10 transition-colors">
      <div className="flex items-start justify-between mb-6">
        <h3 className="text-white/60 text-sm font-medium">Earnings</h3>
        <button className="text-white/40 hover:text-white/60 transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-col items-center">
        {/* Circular Progress Chart */}
        <div className="relative w-40 h-40 mb-6">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background circle */}
            <circle cx="80" cy="80" r="70" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="12" />
            {/* Progress circle */}
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="#4169E1"
              strokeWidth="12"
              strokeDasharray={`${2 * Math.PI * 70}`}
              strokeDashoffset={`${2 * Math.PI * 70 * (1 - percentage / 100)}`}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs text-white/40 mb-1">Percentage</span>
            <span className="text-3xl font-bold text-white">{percentage}%</span>
          </div>
        </div>

        {/* Amount */}
        <div className="text-center mb-4">
          <div className="text-3xl font-bold text-white mb-2">$40111</div>
          <div className="inline-flex items-center gap-1 text-sm text-emerald-400">
            <TrendingUp className="w-3 h-3" />
            7%
            <span className="text-white/40">From last month</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-600 rounded-full" />
            <span className="text-white/60">Current</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-white/10 rounded-full" />
            <span className="text-white/60">Month goal</span>
          </div>
        </div>
      </div>
    </div>
  )
}
