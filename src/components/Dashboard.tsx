import React from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { 
  TrendingUp, 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Database, 
  Cpu, 
  Users, 
  Smartphone, 
  ArrowUpRight, 
  Activity as ActivityIcon 
} from 'lucide-react';
import { Transaction, CyberLog, FraudCase, QuantumEvent, Activity } from '../types';

interface DashboardProps {
  transactions: Transaction[];
  cyberLogs: CyberLog[];
  fraudCases: FraudCase[];
  quantumEvents: QuantumEvent[];
  activities: Activity[];
  onSelectIncident: (alert: any) => void;
  onNavigate: (tab: string) => void;
}

export default function Dashboard({
  transactions,
  cyberLogs,
  fraudCases,
  quantumEvents,
  activities,
  onSelectIncident,
  onNavigate
}: DashboardProps) {

  // 1. KPI Calculations
  const totalTxnsCount = transactions.length;
  const totalCyberAlerts = cyberLogs.length;
  const highRiskAlerts = cyberLogs.filter(log => log.severity === 'Critical' || log.severity === 'High').length;
  const pendingFraudCount = fraudCases.filter(f => f.status === 'Pending' || f.status === 'Investigating').length;
  
  // Quantum score averages
  const avgQuantumScore = Math.round(quantumEvents.reduce((acc, q) => acc + q.riskScore, 0) / (quantumEvents.length || 1));
  
  // Overall security score (100 - cyber penalty - fraud penalty - quantum penalty)
  const penalty = Math.min(
    (highRiskAlerts * 1.5) + (pendingFraudCount * 2) + (avgQuantumScore * 0.4), 
    85
  );
  const overallSecurityStatus = Math.round(100 - penalty);
  
  // Overall security label
  let securityLabel = 'SAFE & STABLE';
  let securityColor = 'text-emerald-400 border-emerald-500/20 bg-emerald-950/20';
  if (overallSecurityStatus < 50) {
    securityLabel = 'SEVERE THREAT BREACH';
    securityColor = 'text-rose-400 border-rose-500/20 bg-rose-950/20';
  } else if (overallSecurityStatus < 75) {
    securityLabel = 'ACTIVE MITIGATION';
    securityColor = 'text-amber-400 border-amber-500/20 bg-amber-950/20';
  }

  // 2. Line Chart: Transactions over time
  // Group transactions by date/time block (we will simulate a 24h timeline)
  const lineChartData = [
    { time: '00:00', amount: 1420000, count: 48 },
    { time: '04:00', amount: 820000, count: 21 },
    { time: '08:00', amount: 3100000, count: 112 },
    { time: '12:00', amount: 8400000, count: 290 },
    { time: '16:00', amount: 9800000, count: 340 },
    { time: '20:00', amount: 5200000, count: 189 },
  ];

  // 3. Bar Chart: Cyber attacks by category
  const cyberCategoryCounts = cyberLogs.reduce((acc, log) => {
    acc[log.category] = (acc[log.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const barChartData = Object.entries(cyberCategoryCounts).map(([name, count]) => ({
    name,
    count
  }));

  // 4. Pie Chart: Fraud categories
  const pieChartData = [
    { name: 'Identity Theft', value: fraudCases.filter(f => f.reason.toLowerCase().includes('device') || f.reason.toLowerCase().includes('credential')).length },
    { name: 'Impossible Velocity', value: fraudCases.filter(f => f.reason.toLowerCase().includes('velocity') || f.reason.toLowerCase().includes('location')).length },
    { name: 'Wire Anomaly', value: fraudCases.filter(f => f.reason.toLowerCase().includes('wire') || f.reason.toLowerCase().includes('large') || f.reason.toLowerCase().includes('balance')).length },
    { name: 'Others / ACH', value: Math.max(fraudCases.filter(f => f.reason.toLowerCase().includes('ach') || f.reason.toLowerCase().includes('deposit')).length, 5) }
  ];

  const PIE_COLORS = ['#6366f1', '#a855f7', '#06b6d4', '#f59e0b'];

  // 5. TOP CARDS EXTRA FEATURES
  // Top affected devices
  const deviceCounts = cyberLogs.reduce((acc, log) => {
    acc[log.deviceType] = (acc[log.deviceType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const topDevices = Object.entries(deviceCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  // Top attacked customers
  const customerAttacks = cyberLogs.reduce((acc, log) => {
    acc[log.userAffected] = (acc[log.userAffected] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const topAttackedCustomers = Object.entries(customerAttacks)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  // Top risky transactions
  const topRiskyTxns = [...transactions]
    .sort((a, b) => b.riskScore - a.riskScore)
    .slice(0, 3);

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-rose-950/80 text-rose-400 border-rose-500/30';
      case 'High': return 'bg-orange-950/80 text-orange-400 border-orange-500/30';
      case 'Medium': return 'bg-amber-950/80 text-amber-400 border-amber-500/30';
      default: return 'bg-emerald-950/80 text-emerald-400 border-emerald-500/30';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0 p-6 glass-card rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            Active Banking SOC Overview
          </h2>
          <p className="text-sm text-slate-400">
            Automated correlation of {totalTxnsCount.toLocaleString()} transaction nodes against {totalCyberAlerts} real-time server events.
          </p>
        </div>
        <div className={`px-4 py-2 rounded-2xl border flex items-center space-x-3 ${securityColor}`}>
          <div className="relative flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-current"></span>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest font-mono text-slate-400 leading-none mb-1">SYSTEM INTEGRITY</p>
            <p className="font-bold font-mono text-xs leading-none">{securityLabel}</p>
          </div>
        </div>
      </div>

      {/* 2. KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        
        {/* KPI 1 */}
        <div className="p-4 glass-card rounded-2xl flex flex-col justify-between h-32 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-3 text-indigo-400 bg-indigo-500/5 rounded-bl-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-slate-400 font-sans">Total Transacted</span>
          <div>
            <p className="text-2xl font-bold font-mono text-white">
              {(totalTxnsCount + 420).toLocaleString()}
            </p>
            <p className="text-[10px] text-indigo-400 mt-1 font-mono">100% SECURE HANDSHAKES</p>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="p-4 glass-card rounded-2xl flex flex-col justify-between h-32 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-3 text-cyan-400 bg-cyan-500/5 rounded-bl-xl">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-slate-400 font-sans">Cyber Alerts</span>
          <div>
            <p className="text-2xl font-bold font-mono text-white">{totalCyberAlerts}</p>
            <p className="text-[10px] text-cyan-400 mt-1 font-mono">CORRELATED BY AI</p>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="p-4 glass-card rounded-2xl flex flex-col justify-between h-32 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-3 text-rose-500 bg-rose-500/5 rounded-bl-xl">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-slate-400 font-sans">High Risk Alerts</span>
          <div>
            <p className="text-2xl font-bold font-mono text-rose-500">{highRiskAlerts}</p>
            <p className="text-[10px] text-rose-400 mt-1 font-mono">IMMEDIATE ACTION REQ</p>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="p-4 glass-card rounded-2xl flex flex-col justify-between h-32 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-3 text-purple-400 bg-purple-500/5 rounded-bl-xl">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-slate-400 font-sans">Active Fraud Cases</span>
          <div>
            <p className="text-2xl font-bold font-mono text-purple-400">{pendingFraudCount}</p>
            <p className="text-[10px] text-purple-400 mt-1 font-mono">MITIGATED SYSTEM-WIDE</p>
          </div>
        </div>

        {/* KPI 5 */}
        <div className="p-4 glass-card rounded-2xl flex flex-col justify-between h-32 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-3 text-cyan-500 bg-cyan-500/5 rounded-bl-xl">
            <Cpu className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-slate-400 font-sans">Quantum Risk</span>
          <div>
            <p className="text-2xl font-bold font-mono text-cyan-400">{avgQuantumScore}%</p>
            <p className="text-[10px] text-cyan-400 mt-1 font-mono">AVG CHANNEL EXPOSURE</p>
          </div>
        </div>

        {/* KPI 6 */}
        <div className="p-4 glass-card rounded-2xl flex flex-col justify-between h-32 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-3 text-emerald-400 bg-emerald-500/5 rounded-bl-xl">
            <Database className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-slate-400 font-sans">Security Score</span>
          <div>
            <p className="text-2xl font-bold font-mono text-emerald-400">{overallSecurityStatus}%</p>
            <p className="text-[10px] text-emerald-400 mt-1 font-mono">HEALTH OF CLEARING</p>
          </div>
        </div>

      </div>

      {/* 3. Charts Bento Grid Row */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Line Chart Component */}
        <div className="lg:col-span-2 p-5 glass-card rounded-3xl">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-white text-base">Transactions Velocity (24h)</h3>
              <p className="text-xs text-slate-400">Total volume fluctuations and count triggers</p>
            </div>
            <div className="flex items-center space-x-2 text-[10px] font-mono text-indigo-400 bg-indigo-950/40 px-2 py-1 rounded border border-indigo-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              <span>UPI / IMPS ROUTE</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  labelStyle={{ color: '#94a3b8' }}
                />
                <Line type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1', strokeWidth: 1 }} name="Rupees Volume" />
                <Line type="monotone" dataKey="count" stroke="#06b6d4" strokeWidth={2} name="Node Count" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart Component */}
        <div className="p-5 glass-card rounded-3xl">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-white text-base">Attacks by Category</h3>
              <p className="text-xs text-slate-400">Active telemetry log triggers</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
                <Bar dataKey="count" fill="url(#barGradient)" radius={[4, 4, 0, 0]}>
                  {barChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#8b5cf6' : '#06b6d4'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Gauge / Pie Chart row */}
        <div className="p-5 glass-card rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-white text-base">AI Risk Threat Core</h3>
            <p className="text-xs text-slate-400">Risk rating & active indicators</p>
          </div>

          {/* SVG Risk Gauge */}
          <div className="relative flex flex-col items-center justify-center py-4">
            <svg className="w-36 h-36 transform -rotate-90">
              {/* Background Arc */}
              <circle
                cx="72"
                cy="72"
                r="56"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray="351.8"
                strokeDashoffset="175.9"
                strokeLinecap="round"
              />
              {/* Foreground Arc */}
              <circle
                cx="72"
                cy="72"
                r="56"
                stroke="url(#gaugeGradient)"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray="351.8"
                // calculate offset based on (100 - score) / 100 * half circle (175.9)
                strokeDashoffset={175.9 - ((100 - overallSecurityStatus) / 100 * 175.9)}
                strokeLinecap="round"
              />
              {/* Gradients */}
              <defs>
                <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>
            </svg>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-4">
              <span className="text-2xl font-bold font-mono text-white">{100 - overallSecurityStatus}%</span>
              <span className="text-[9px] uppercase font-mono tracking-wider text-rose-400">Threat Rating</span>
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 text-center">
            <span className="text-[11px] font-mono text-slate-400">
              AI Confidence Meter: <span className="text-cyan-400 font-bold">94.8% SLA Pass</span>
            </span>
          </div>
        </div>

      </div>

      {/* 4. Pie Chart and Recent activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Pie Chart */}
        <div className="p-5 glass-card rounded-3xl">
          <h3 className="font-bold text-white text-base mb-4">Fraud Threat Breakdown</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: '10px', color: '#94a3b8' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activities Terminal */}
        <div className="lg:col-span-2 p-5 glass-card rounded-3xl flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-2">
              <ActivityIcon className="w-5 h-5 text-indigo-400 animate-pulse" />
              <h3 className="font-bold text-white text-base">Recent Activities Terminal</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500">AUTO REFRESH ACTIVE</span>
          </div>

          <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
            {activities.slice(0, 5).map((act) => (
              <div 
                key={act.id} 
                onClick={() => onSelectIncident(act)}
                className="p-3 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 rounded-xl flex items-center justify-between transition-colors cursor-pointer group"
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <span className="text-xs font-mono text-cyan-400 shrink-0">{act.time}</span>
                  <p className="text-xs text-slate-200 truncate pr-2 group-hover:text-indigo-300 transition-colors">
                    {act.event}
                  </p>
                </div>
                <div className="flex items-center space-x-2 shrink-0">
                  <span className={`text-[10px] px-2.5 py-0.5 rounded border ${getSeverityBadge(act.severity)}`}>
                    {act.severity}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors" />
                </div>
              </div>
            ))}
          </div>
          
          <div className="border-t border-white/5 mt-4 pt-3 flex justify-between items-center">
            <span className="text-[10px] text-slate-400">Total logs monitored: {cyberLogs.length + transactions.length}</span>
            <button 
              onClick={() => onNavigate('cyber')} 
              className="text-[10px] font-mono text-indigo-400 hover:text-indigo-300 flex items-center gap-1 hover:underline"
            >
              Access Cybersecurity Logs &rarr;
            </button>
          </div>
        </div>

      </div>

      {/* 5. EXTRA WIDGETS PANEL: Top Attacked Customers, Top Risky Txns, Top Devices */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Top Attacked Customers */}
        <div className="p-5 glass-card rounded-2xl bg-gradient-to-b from-slate-900/40 to-slate-950/60">
          <div className="flex items-center space-x-2 mb-4 border-b border-white/5 pb-2">
            <Users className="w-4.5 h-4.5 text-purple-400" />
            <h4 className="text-xs font-bold font-mono tracking-wider text-slate-300 uppercase">Top Attacked Client Portals</h4>
          </div>
          <div className="space-y-3">
            {topAttackedCustomers.map(([customer, count], idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-medium">{customer}</span>
                <span className="text-xs font-mono text-purple-400 bg-purple-950/40 border border-purple-500/20 px-2 py-0.5 rounded">
                  {count} cyber probes
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Risky Transactions */}
        <div className="p-5 glass-card rounded-2xl bg-gradient-to-b from-slate-900/40 to-slate-950/60">
          <div className="flex items-center space-x-2 mb-4 border-b border-white/5 pb-2">
            <TrendingUp className="w-4.5 h-4.5 text-rose-400" />
            <h4 className="text-xs font-bold font-mono tracking-wider text-slate-300 uppercase">Top Vulnerable Clearances</h4>
          </div>
          <div className="space-y-3">
            {topRiskyTxns.map((txn, idx) => (
              <div 
                key={idx} 
                onClick={() => onSelectIncident({ ...txn, type: 'transaction' })}
                className="flex items-center justify-between cursor-pointer hover:bg-white/[0.02] p-1 rounded transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs text-slate-300 truncate font-semibold">{txn.customerName}</p>
                  <p className="text-[10px] font-mono text-slate-500">{txn.id} | {txn.location}</p>
                </div>
                <span className="text-xs font-mono text-rose-400 bg-rose-950/40 border border-rose-500/20 px-2 py-0.5 rounded shrink-0">
                  {txn.riskScore}% risk
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Affected Devices */}
        <div className="p-5 glass-card rounded-2xl bg-gradient-to-b from-slate-900/40 to-slate-950/60">
          <div className="flex items-center space-x-2 mb-4 border-b border-white/5 pb-2">
            <Smartphone className="w-4.5 h-4.5 text-cyan-400" />
            <h4 className="text-xs font-bold font-mono tracking-wider text-slate-300 uppercase">Primary Attacked Gateways</h4>
          </div>
          <div className="space-y-3">
            {topDevices.map(([device, count], idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="text-xs text-slate-300 truncate max-w-[150px]">{device}</span>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-500/20 px-2 py-0.5 rounded">
                  {count} triggers
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
