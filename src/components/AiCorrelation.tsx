import React, { useState } from 'react';
import { 
  ShieldAlert, 
  HelpCircle, 
  ChevronRight, 
  Check, 
  Cpu, 
  Workflow, 
  Play, 
  Smartphone, 
  Fingerprint, 
  Lock, 
  ArrowRight, 
  Sparkles,
  Info
} from 'lucide-react';
import { calculateAiRiskScore } from '../data';

export default function AiCorrelation() {
  // Playground Toggle States
  const [unknownDevice, setUnknownDevice] = useState(true);
  const [newLocation, setNewLocation] = useState(true);
  const [largeAmount, setLargeAmount] = useState(true);
  const [failedAttempts, setFailedAttempts] = useState(3);
  const [firewallAlert, setFirewallAlert] = useState(true);
  const [poorReputation, setPoorReputation] = useState(false);
  const [highFrequency, setHighFrequency] = useState(false);

  // Dynamic risk calculation using our library function
  const analysis = calculateAiRiskScore({
    hasUnknownDevice: unknownDevice,
    hasNewLocation: newLocation,
    amount: largeAmount ? 800000 : 40000,
    failedLoginAttempts: failedAttempts,
    hasFirewallAlert: firewallAlert,
    hasPoorDeviceReputation: poorReputation,
    isHighFrequency: highFrequency
  });

  const getRiskColorClass = (riskLevel: string) => {
    switch (riskLevel) {
      case 'Critical': return 'text-rose-400 border-rose-500/20 bg-rose-950/20';
      case 'High': return 'text-orange-400 border-orange-500/20 bg-orange-950/20';
      case 'Medium': return 'text-amber-400 border-amber-500/20 bg-amber-950/20';
      default: return 'text-emerald-400 border-emerald-500/20 bg-emerald-950/20';
    }
  };

  const getDotColorClass = (isActive: boolean, type: string) => {
    if (!isActive) return 'bg-slate-800 border-slate-700 text-slate-500';
    if (type === 'critical') return 'bg-rose-500/10 border-rose-500 text-rose-400 shadow-[0_0_15px_rgba(239,68,68,0.4)]';
    if (type === 'warning') return 'bg-amber-500/10 border-amber-500 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.4)]';
    return 'bg-indigo-500/10 border-indigo-500 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.4)]';
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="p-6 glass-card rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Workflow className="w-5.5 h-5.5 text-indigo-400" />
          AI SOC Correlation Engine
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Bypassing isolated log monitoring. Our neural net correlates raw firewall activity, failed logins, and machine state with high-value core transactional ledger databases.
        </p>
      </div>

      {/* SECTION 4 FLOW VISUALIZATION */}
      <div className="p-6 glass-card rounded-3xl">
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider font-mono mb-6">Threat Linkage Graph</h3>
        
        {/* Horizontal Flow Diagram for desktop, stack on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-11 items-center gap-2 relative">
          
          {/* Node 1: Login */}
          <div className="col-span-1 md:col-span-1 flex flex-col items-center">
            <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all ${getDotColorClass(true, 'normal')}`}>
              <Fingerprint className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold font-mono text-slate-300 mt-2">Login</span>
            <span className="text-[10px] text-slate-500 font-mono mt-1">Chennai Subnet</span>
          </div>

          <div className="col-span-1 md:col-span-1 flex justify-center text-slate-600">
            <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
          </div>

          {/* Node 2: Unknown Device */}
          <div className="col-span-1 md:col-span-1 flex flex-col items-center">
            <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all ${getDotColorClass(unknownDevice, 'warning')}`}>
              <Smartphone className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold font-mono text-slate-300 mt-2">Unknown Device</span>
            <span className="text-[10px] text-slate-500 font-mono mt-1">{unknownDevice ? 'Device Flagged' : 'Normal OS'}</span>
          </div>

          <div className="col-span-1 md:col-span-1 flex justify-center text-slate-600">
            <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
          </div>

          {/* Node 3: Firewall Alert */}
          <div className="col-span-1 md:col-span-1 flex flex-col items-center">
            <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all ${getDotColorClass(firewallAlert, 'warning')}`}>
              <ShieldAlert className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold font-mono text-slate-300 mt-2">Firewall Alert</span>
            <span className="text-[10px] text-slate-500 font-mono mt-1">{firewallAlert ? 'SQL injection block' : '0 probes'}</span>
          </div>

          <div className="col-span-1 md:col-span-1 flex justify-center text-slate-600">
            <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
          </div>

          {/* Node 4: Large Transaction */}
          <div className="col-span-1 md:col-span-1 flex flex-col items-center">
            <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all ${getDotColorClass(largeAmount, 'critical')}`}>
              <Lock className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold font-mono text-slate-300 mt-2">Large Transfer</span>
            <span className="text-[10px] text-slate-500 font-mono mt-1">{largeAmount ? '₹8,00,000 Out' : 'None'}</span>
          </div>

          <div className="col-span-1 md:col-span-1 flex justify-center text-slate-600">
            <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
          </div>

          {/* Node 5: AI Correlation Engine */}
          <div className="col-span-1 md:col-span-1 flex flex-col items-center">
            <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all bg-indigo-500/20 border-indigo-400 text-indigo-300 shadow-[0_0_20px_rgba(99,102,241,0.5)] animate-pulse`}>
              <Cpu className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold font-mono text-indigo-300 mt-2">AI Correlation</span>
            <span className="text-[10px] text-indigo-400 font-mono mt-1">Weights Calculated</span>
          </div>

          <div className="col-span-1 md:col-span-1 flex justify-center text-slate-600">
            <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
          </div>

          {/* Node 6: High Risk Output */}
          <div className="col-span-1 md:col-span-1 flex flex-col items-center">
            <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all ${
              analysis.score >= 80 
                ? 'bg-rose-500/20 border-rose-500 text-rose-400 shadow-[0_0_25px_rgba(239,68,68,0.6)]' 
                : 'bg-amber-500/20 border-amber-500 text-amber-400'
            }`}>
              <span className="text-sm font-bold font-mono">{analysis.score}%</span>
            </div>
            <span className="text-xs font-semibold font-mono text-slate-300 mt-2">{analysis.riskLevel} Risk</span>
            <span className="text-[10px] text-rose-400 font-mono mt-1 font-bold">{analysis.suggestedAction}</span>
          </div>

        </div>

        {/* Explain why this timeline matters */}
        <div className="mt-8 p-4 bg-indigo-950/20 border border-indigo-500/10 rounded-2xl flex items-start space-x-3 text-xs text-slate-300 leading-relaxed">
          <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-white mb-1">How AI Correlation Stops Theft</p>
            An isolated login from Chennai is normal. An isolated firewall block of an IP scan is normal. A transaction of ₹8,00,000 is high, but authorized. However, when the <span className="font-bold text-indigo-400">AI Neural Engine</span> registers that the login originated from a device with an unknown fingerprint, which used an IP address scanned by firewalls 2 minutes prior, and immediately scheduled an ₹8,00,000 wire transaction—the AI correlates these metrics to flag a <span className="text-rose-400 font-bold">SIM-Swap or Session Takeover campaign</span>, blocking the ledger clearance instantly.
          </div>
        </div>
      </div>

      {/* DYNAMIC PLAYGROUND */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Playground Toggles */}
        <div className="lg:col-span-7 p-6 glass-card rounded-3xl space-y-6">
          <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
            <Play className="w-4.5 h-4.5 text-cyan-400" />
            <h3 className="font-bold text-white text-base">Correlation Simulator Controls</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Control 1 */}
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-200">Unknown Device</p>
                <p className="text-[10px] text-slate-500">Unregistered browser finger</p>
              </div>
              <input 
                type="checkbox" 
                checked={unknownDevice} 
                onChange={(e) => setUnknownDevice(e.target.checked)}
                className="w-4 h-4 text-indigo-600 bg-slate-950 border-white/10 rounded focus:ring-indigo-500"
              />
            </div>

            {/* Control 2 */}
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-200">Location Deviation</p>
                <p className="text-[10px] text-slate-500">Logins from foreign subnets</p>
              </div>
              <input 
                type="checkbox" 
                checked={newLocation} 
                onChange={(e) => setNewLocation(e.target.checked)}
                className="w-4 h-4 text-indigo-600 bg-slate-950 border-white/10 rounded focus:ring-indigo-500"
              />
            </div>

            {/* Control 3 */}
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-200">Large Transaction</p>
                <p className="text-[10px] text-slate-500">Withdrawal exceeding ₹5,00,000</p>
              </div>
              <input 
                type="checkbox" 
                checked={largeAmount} 
                onChange={(e) => setLargeAmount(e.target.checked)}
                className="w-4 h-4 text-indigo-600 bg-slate-950 border-white/10 rounded focus:ring-indigo-500"
              />
            </div>

            {/* Control 4 */}
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-200">Active Firewall Block</p>
                <p className="text-[10px] text-slate-500">SQL-i scan on retail gateway</p>
              </div>
              <input 
                type="checkbox" 
                checked={firewallAlert} 
                onChange={(e) => setFirewallAlert(e.target.checked)}
                className="w-4 h-4 text-indigo-600 bg-slate-950 border-white/10 rounded focus:ring-indigo-500"
              />
            </div>

            {/* Control 5 */}
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-200">Proxy/TOR Node Used</p>
                <p className="text-[10px] text-slate-500">Unreputable anonymized proxy</p>
              </div>
              <input 
                type="checkbox" 
                checked={poorReputation} 
                onChange={(e) => setPoorReputation(e.target.checked)}
                className="w-4 h-4 text-indigo-600 bg-slate-950 border-white/10 rounded focus:ring-indigo-500"
              />
            </div>

            {/* Control 6 */}
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-200">Velocity Spike</p>
                <p className="text-[10px] text-slate-500">High transactional count</p>
              </div>
              <input 
                type="checkbox" 
                checked={highFrequency} 
                onChange={(e) => setHighFrequency(e.target.checked)}
                className="w-4 h-4 text-indigo-600 bg-slate-950 border-white/10 rounded focus:ring-indigo-500"
              />
            </div>

            {/* Slider control */}
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl flex flex-col justify-between col-span-full space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-200">Failed Login Attempts</span>
                <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded">{failedAttempts} failures</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="5" 
                value={failedAttempts} 
                onChange={(e) => setFailedAttempts(Number(e.target.value))}
                className="w-full h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

          </div>
        </div>

        {/* Simulator Outputs */}
        <div className="lg:col-span-5 p-6 glass-card rounded-3xl flex flex-col justify-between space-y-6 bg-gradient-to-br from-indigo-950/20 via-slate-900/60 to-slate-950/90 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">AI REAL-TIME AUDIT</span>
              <span className="flex items-center gap-1.5 text-xs text-indigo-400 font-mono">
                <Sparkles className="w-3.5 h-3.5" /> Core Neural
              </span>
            </div>

            {/* Score box */}
            <div className="text-center p-6 bg-white/[0.01] border border-white/5 rounded-3xl space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 leading-none">Correlated Risk Index</span>
              <h1 className="text-5xl font-extrabold font-mono text-white tracking-tight leading-none mt-1">
                {analysis.score}%
              </h1>
              <div className="pt-2">
                <span className={`text-[10px] font-mono px-3 py-1 rounded border uppercase font-bold tracking-widest ${getRiskColorClass(analysis.riskLevel)}`}>
                  {analysis.riskLevel} RISK THREAT
                </span>
              </div>
            </div>

            {/* Dynamic reason bullet points */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Linking Indicators</span>
              <div className="space-y-1.5">
                {analysis.reasons.length > 0 ? (
                  analysis.reasons.map((r, i) => (
                    <div key={i} className="flex items-center space-x-2 text-xs text-slate-300 font-sans">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                      <span>{r}</span>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center space-x-2 text-xs text-emerald-400 font-mono">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Behavior is consistent with baseline profile</span>
                  </div>
                )}
              </div>
            </div>

          </div>

          <div className="border-t border-white/5 pt-4 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">AI Recommendation:</span>
              <span className="font-bold text-rose-400 bg-rose-950/40 border border-rose-500/20 px-2.5 py-1 rounded-lg">
                {analysis.suggestedAction}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Calculated Confidence:</span>
              <span className="font-mono text-cyan-400">{analysis.confidence}% accuracy</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
