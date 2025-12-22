"use client"

import { ArrowUpRight } from "lucide-react"

export function AIInsightsWidget() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600/90 via-purple-600/80 to-indigo-700/90 p-6 backdrop-blur-sm border border-white/10">
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white font-medium">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            AI Insights
          </span>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-semibold text-white leading-snug">
            Your Transaction Volume
            <br />
            has increased by 5%
            <br />
            Since last Month
          </h3>

          <button className="inline-flex items-center justify-center w-8 h-8 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full transition-colors group">
            <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Carousel indicators */}
        <div className="flex items-center gap-1.5 mt-8">
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
          <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
          <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
        </div>
      </div>
    </div>
  )
}
