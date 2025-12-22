"use client"

import { ArrowUpRight, TrendingDown, ShoppingBag, ShoppingCart, PawPrint, Receipt } from "lucide-react"

const categories = [
  { name: "Clothing", icon: ShoppingBag },
  { name: "Groceries", icon: ShoppingCart },
  { name: "Pets", icon: PawPrint },
  { name: "Bills", icon: Receipt },
]

export function SpendingWidget() {
  return (
    <div className="rounded-2xl bg-[#0f1420] border border-white/5 p-6 hover:border-white/10 transition-colors">
      <div className="flex items-start justify-between mb-6">
        <h3 className="text-white/60 text-sm font-medium">Spending</h3>
        <button className="text-white/40 hover:text-white/60 transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-6">
        {/* Amount */}
        <div>
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-4xl font-bold text-white">47411</span>
            <span className="inline-flex items-center gap-1 text-sm text-red-400 font-medium">
              <TrendingDown className="w-3 h-3" />2<span className="text-white/40 font-normal">From last month</span>
            </span>
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.name}
                className="inline-flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-sm text-white/80"
              >
                <category.icon className="w-3.5 h-3.5" />
                {category.name}
              </button>
            ))}
            <button className="inline-flex items-center justify-center w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-sm text-white/60 font-medium">
              +8
            </button>
          </div>

          {/* Category Icons */}
          <div className="flex items-center gap-2 pt-2">
            <div className="flex items-center -space-x-2">
              <div className="w-8 h-8 bg-white/5 rounded-lg border-2 border-[#0f1420] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white/40" />
              </div>
              <div className="w-8 h-8 bg-white/5 rounded-lg border-2 border-[#0f1420] flex items-center justify-center">
                <ShoppingCart className="w-4 h-4 text-white/40" />
              </div>
              <div className="w-8 h-8 bg-white/5 rounded-lg border-2 border-[#0f1420] flex items-center justify-center">
                <PawPrint className="w-4 h-4 text-white/40" />
              </div>
              <div className="w-8 h-8 bg-white/5 rounded-lg border-2 border-[#0f1420] flex items-center justify-center">
                <Receipt className="w-4 h-4 text-white/40" />
              </div>
            </div>
            <span className="text-xs text-white/40 ml-2">+8</span>
          </div>
        </div>
      </div>
    </div>
  )
}
