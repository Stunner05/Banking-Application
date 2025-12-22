"use client"

import { ArrowUpRight, Filter } from "lucide-react"

const transactions = [
  {
    id: 1,
    name: "PlayStation",
    icon: "🎮",
    cardType: "Mastercard",
    cardLast4: "0224",
    date: "31 Mar, 3:20 PM",
    amount: -19.99,
  },
  {
    id: 2,
    name: "Netflix",
    icon: "🎬",
    cardType: "Mastercard",
    cardLast4: "0224",
    date: "29 Mar, 5:11 PM",
    amount: -30.0,
  },
  {
    id: 3,
    name: "Airbnb",
    icon: "🏠",
    cardType: "Visa",
    cardLast4: "4432",
    date: "29 Mar, 1:20 PM",
    amount: -300.0,
  },
  {
    id: 4,
    name: "Tommy C.",
    icon: "👤",
    cardType: "Mastercard",
    cardLast4: "0224",
    date: "27 Mar, 2:31 AM",
    amount: 27.0,
  },
  {
    id: 5,
    name: "Apple",
    icon: "🍎",
    cardType: "Visa",
    cardLast4: "4432",
    date: "27 Mar, 11:04 PM",
    amount: -10.0,
  },
]

export function TransactionsWidget() {
  return (
    <div className="rounded-2xl bg-[#0f1420] border border-white/5 p-6 hover:border-white/10 transition-colors">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white text-base font-semibold">Transactions</h3>
        <div className="flex items-center gap-2">
          <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
            <Filter className="w-4 h-4 text-white/60" />
          </button>
          <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
            <ArrowUpRight className="w-4 h-4 text-white/60" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
          >
            {/* Icon */}
            <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
              {transaction.icon}
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-white text-sm font-medium truncate">{transaction.name}</span>
                <span
                  className={`text-sm font-semibold whitespace-nowrap ${
                    transaction.amount > 0 ? "text-emerald-400" : "text-white"
                  }`}
                >
                  {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-xs text-white/40">
                <span className="flex items-center gap-1.5 truncate">
                  <span className={transaction.cardType === "Mastercard" ? "text-orange-400" : "text-blue-400"}>
                    ●●●●
                  </span>
                  {transaction.cardLast4}
                </span>
                <span className="whitespace-nowrap">{transaction.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
