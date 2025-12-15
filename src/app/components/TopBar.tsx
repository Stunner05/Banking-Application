import { ChevronDown, Settings, Plus, Menu } from "lucide-react";

interface TopBarProps {
	onMenuClick: () => void;
}

export function TopBar({ onMenuClick }: TopBarProps) {
	return (
		<div className="bg-[#0d1230] border-b border-white/5 px-4 lg:px-6 py-4">
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-4">
					{/* Mobile menu button */}
					<button
						onClick={onMenuClick}
						className="lg:hidden text-white/60 hover:text-white/90"
					>
						<Menu className="w-6 h-6" />
					</button>

					<button className="flex items-center gap-2 px-4 py-2 bg-[#1a1f3a] hover:bg-[#222847] rounded-lg text-white/90 transition-all border border-white/10">
						<span className="hidden sm:inline">This Month</span>
						<span className="sm:hidden">Month</span>
						<ChevronDown className="w-4 h-4" />
					</button>
				</div>

				<div className="flex items-center gap-2 lg:gap-3">
					<button className="hidden md:flex items-center gap-2 px-4 py-2 bg-[#1a1f3a] hover:bg-[#222847] rounded-lg text-white/90 transition-all border border-white/10">
						<Settings className="w-4 h-4" />
						<span className="hidden lg:inline">Manage Widgets</span>
					</button>
					<button className="flex items-center gap-2 px-3 lg:px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition-all">
						<Plus className="w-4 h-4" />
						<span className="hidden sm:inline">Add new Widget</span>
						<span className="sm:hidden">Add</span>
					</button>
				</div>
			</div>
		</div>
	);
}
