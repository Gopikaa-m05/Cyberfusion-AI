import React from 'react';
import { 
  ShieldAlert, 
  LayoutDashboard, 
  Shield, 
  CreditCard, 
  Share2, 
  AlertOctagon, 
  Skull, 
  Cpu, 
  BrainCircuit, 
  FileSpreadsheet, 
  Settings as SettingsIcon,
  CircleDot
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  quantumRiskCount: number;
  criticalAlertsCount: number;
  liveActive: boolean;
}

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  quantumRiskCount, 
  criticalAlertsCount,
  liveActive 
}: SidebarProps) {
  
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'cyber', name: 'Cybersecurity', icon: Shield, badge: criticalAlertsCount > 0 ? `${criticalAlertsCount}!` : undefined, badgeColor: 'bg-rose-500/80 text-white' },
    { id: 'transactions', name: 'Transactions', icon: CreditCard },
    { id: 'correlation', name: 'AI Correlation', icon: Share2 },
    { id: 'fraud', name: 'Fraud Detection', icon: AlertOctagon },
    { id: 'intelligence', name: 'Threat Intelligence', icon: Skull },
    { id: 'quantum', name: 'Quantum Risk', icon: Cpu, badge: quantumRiskCount > 0 ? `${quantumRiskCount}` : undefined, badgeColor: 'bg-cyan-500/80 text-black font-semibold' },
    { id: 'explainable', name: 'Explainable AI', icon: BrainCircuit },
    { id: 'reports', name: 'Reports', icon: FileSpreadsheet },
    { id: 'settings', name: 'Settings', icon: SettingsIcon },
  ];

  return (
    <aside className="w-64 glass-panel flex flex-col justify-between h-screen fixed top-0 left-0 z-20">
      <div className="flex flex-col flex-1 overflow-y-auto">
        {/* Brand Header */}
        <div className="p-6 border-b border-white/5 flex items-center space-x-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 shadow-md">
            <ShieldAlert className="w-5 h-5 text-white animate-pulse" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full border-2 border-slate-950 animate-ping-slow" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-slate-200 to-cyan-400 bg-clip-text text-transparent">
              CyberFusion AI
            </h1>
            <p className="text-[10px] font-mono text-cyan-400 tracking-wider">BANKING SOC ENGINE</p>
          </div>
        </div>

        {/* Live Simulation Indicator */}
        <div className="px-6 py-3 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
          <span className="text-xs text-slate-400 flex items-center space-x-2">
            <CircleDot className={`w-3.5 h-3.5 ${liveActive ? 'text-emerald-500 animate-cyber-pulse' : 'text-slate-500'}`} />
            <span>Live Stream</span>
          </span>
          <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/30 text-emerald-400">
            {liveActive ? 'Active' : 'Paused'}
          </span>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 space-y-1 flex-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-tab-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-950/60 to-purple-950/40 border border-indigo-500/20 text-white shadow-[0_0_15px_-3px_rgba(99,102,241,0.2)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4.5 h-4.5 transition-colors ${isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-white'}`} />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${item.badgeColor} animate-pulse`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Developer and Project Info Footer */}
      <div className="p-4 border-t border-white/5 bg-slate-950/40 text-center">
        <p className="text-[10px] text-slate-500 font-mono">SOC CORE ENGINE v2.5</p>
        <p className="text-[10px] text-slate-600 font-mono mt-1">NO AUTH DEMO CHANNEL</p>
      </div>
    </aside>
  );
}
