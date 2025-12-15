import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { useState } from 'react';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0a0e27] overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <TopBar onMenuClick={() => setSidebarOpen(true)} />
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-white/90">Dashboard Content Area</h1>
            <p className="text-white/60 mt-2">Widgets will appear here</p>
          </div>
        </div>
      </main>
    </div>
  );
}