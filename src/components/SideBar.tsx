'use client'

import {
  LayoutDashboard,
  Brain,
  Wallet,
  ArrowLeftRight,
  FileText,
  TrendingUp,
  Landmark,
  Receipt,
  Moon,
  Settings,
  X
} from 'lucide-react';
import { useState } from 'react';

const navigationItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Brain, label: 'Neuro AI', active: false },
  { icon: Wallet, label: 'Accounts', active: false },
  { icon: ArrowLeftRight, label: 'Transactions', active: false },
  { icon: FileText, label: 'Reports', active: false },
  { icon: TrendingUp, label: 'Investments', active: false },
  { icon: Landmark, label: 'Loans', active: false },
  { icon: Receipt, label: 'Taxes', active: false },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [activeItem, setActiveItem] = useState('Dashboard');

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-[#0d1230] border-r border-white/5 flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 lg:hidden text-white/60 hover:text-white/90"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Logo */}
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-semibold">BankApp</span>
          </div>
        </div>

        {/* User Profile Section */}
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white font-medium">G</span>
            </div>
            <div>
              <p className="text-white/90 text-sm">Welcome back,</p>
              <p className="text-white font-medium">George!</p>
            </div>
          </div>
          <p className="text-white/40 text-xs mt-3 tracking-wide">MONDAY, MARCH 24</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.label;

              return (
                <li key={item.label}>
                  <button
                    onClick={() => setActiveItem(item.label)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      isActive
                        ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                        : 'text-white/60 hover:bg-white/5 hover:text-white/90'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Settings */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center justify-between gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white/60 hover:bg-white/5 hover:text-white/90 transition-all">
              <Moon className="w-4 h-4" />
              <span className="text-sm">Dark</span>
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white/60 hover:bg-white/5 hover:text-white/90 transition-all">
              <Settings className="w-4 h-4" />
              <span className="text-sm">Settings</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}