import React, { useState } from 'react';
import { Settings as SettingsIcon, Sliders, Bell, RefreshCw, Palette, ShieldAlert, Check } from 'lucide-react';

interface SettingsProps {
  alertThreshold: number;
  setAlertThreshold: (val: number) => void;
  riskThreshold: number;
  setRiskThreshold: (val: number) => void;
  onResetData: () => void;
}

export default function Settings({
  alertThreshold,
  setAlertThreshold,
  riskThreshold,
  setRiskThreshold,
  onResetData
}: SettingsProps) {
  const [notifySystemAlerts, setNotifySystemAlerts] = useState(true);
  const [notifyLargeTransfers, setNotifyLargeTransfers] = useState(true);
  const [notifyWeakCiphers, setNotifyWeakCiphers] = useState(true);
  const [selectedPalette, setSelectedPalette] = useState('cyan-purple');
  const [showResetToast, setShowResetToast] = useState(false);

  const handleReset = () => {
    onResetData();
    setShowResetToast(true);
    setTimeout(() => {
      setShowResetToast(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Settings Intro Title */}
      <div className="p-6 glass-card rounded-3xl relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950/10 to-slate-950">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <SettingsIcon className="w-5.5 h-5.5 text-indigo-400" />
          SOC Control Settings
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Adjust threat notification targets, set dynamic score trigger thresholds, change styling accents, or trigger full diagnostic data refreshes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column: Threshold configuration */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Sliders Card */}
          <div className="p-6 glass-card rounded-3xl space-y-6">
            <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
              <Sliders className="w-4.5 h-4.5 text-indigo-400" />
              <h3 className="font-bold text-white text-sm uppercase tracking-wider font-mono">Calibrate Threat Thresholds</h3>
            </div>

            <div className="space-y-5">
              
              {/* Slider 1: Alert Threshold */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-semibold">Firewall Severity Trigger Limit</span>
                  <span className="text-xs font-mono text-indigo-400 font-bold bg-indigo-950 px-2 py-0.5 rounded">
                    &ge; {alertThreshold}% severity
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="90"
                  value={alertThreshold}
                  onChange={(e) => setAlertThreshold(Number(e.target.value))}
                  className="w-full h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <p className="text-[10px] text-slate-500 font-mono">Defines the minimum severity required to issue active system-wide audit logs.</p>
              </div>

              {/* Slider 2: Risk Score Threshold */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-semibold">Heuristic Fraud Interdiction Limit</span>
                  <span className="text-xs font-mono text-cyan-400 font-bold bg-cyan-950 px-2 py-0.5 rounded">
                    &ge; {riskThreshold}% RiskScore
                  </span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="95"
                  value={riskThreshold}
                  onChange={(e) => setRiskThreshold(Number(e.target.value))}
                  className="w-full h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <p className="text-[10px] text-slate-500 font-mono">Defines the maximum permissible transactional risk index before triggering ledger blocks.</p>
              </div>

            </div>
          </div>

          {/* Theme Palette Card */}
          <div className="p-6 glass-card rounded-3xl space-y-4">
            <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
              <Palette className="w-4.5 h-4.5 text-purple-400" />
              <h3 className="font-bold text-white text-sm uppercase tracking-wider font-mono">SOC UI Palette Preset</h3>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              
              <button
                onClick={() => setSelectedPalette('cyan-purple')}
                className={`p-3 rounded-2xl border text-left flex items-center justify-between ${
                  selectedPalette === 'cyan-purple'
                    ? 'bg-gradient-to-r from-indigo-950/40 to-purple-950/40 border-indigo-500/40 text-white'
                    : 'bg-white/[0.01] border-white/5 text-slate-400 hover:text-white'
                }`}
              >
                <div>
                  <p className="font-bold font-sans">Cyber Fusion</p>
                  <p className="text-[9px] font-mono mt-0.5 text-slate-500">Cyan, Indigo, Purple</p>
                </div>
                {selectedPalette === 'cyan-purple' && <Check className="w-4 h-4 text-cyan-400" />}
              </button>

              <button
                disabled
                onClick={() => setSelectedPalette('deep-emerald')}
                className="p-3 rounded-2xl border text-left flex items-center justify-between opacity-50 cursor-not-allowed bg-white/[0.01] border-white/5 text-slate-400"
              >
                <div>
                  <p className="font-bold font-sans">Defense Matrix</p>
                  <p className="text-[9px] font-mono mt-0.5 text-slate-500">Emerald, Slate, Gray</p>
                </div>
                <span className="text-[8px] font-mono border border-white/10 px-1 py-0.5 rounded">Pro</span>
              </button>

            </div>
          </div>

        </div>

        {/* Right column: Notification toggles and reset */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Notifications config */}
          <div className="p-6 glass-card rounded-3xl space-y-4">
            <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
              <Bell className="w-4.5 h-4.5 text-cyan-400 animate-pulse" />
              <h3 className="font-bold text-white text-sm uppercase tracking-wider font-mono">Stream Event Broadcast Filters</h3>
            </div>

            <div className="space-y-4 font-sans text-xs">
              
              {/* Option 1 */}
              <div className="flex items-center justify-between p-3 bg-white/[0.01] border border-white/5 rounded-2xl">
                <div>
                  <p className="font-semibold text-slate-200">Security Intrusion Toasts</p>
                  <p className="text-[10px] text-slate-500">Display firewall and login warnings in console</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifySystemAlerts}
                  onChange={(e) => setNotifySystemAlerts(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 bg-slate-950 border-white/10 rounded focus:ring-indigo-500"
                />
              </div>

              {/* Option 2 */}
              <div className="flex items-center justify-between p-3 bg-white/[0.01] border border-white/5 rounded-2xl">
                <div>
                  <p className="font-semibold text-slate-200">High-Value Clearance Prompts</p>
                  <p className="text-[10px] text-slate-500">Alert operators when wire transfers exceed limit</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifyLargeTransfers}
                  onChange={(e) => setNotifyLargeTransfers(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 bg-slate-950 border-white/10 rounded focus:ring-indigo-500"
                />
              </div>

              {/* Option 3 */}
              <div className="flex items-center justify-between p-3 bg-white/[0.01] border border-white/5 rounded-2xl">
                <div>
                  <p className="font-semibold text-slate-200">Cryptographic Compliance Warnings</p>
                  <p className="text-[10px] text-slate-500">Flag legacy RSA block handshake events</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifyWeakCiphers}
                  onChange={(e) => setNotifyWeakCiphers(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 bg-slate-950 border-white/10 rounded focus:ring-indigo-500"
                />
              </div>

            </div>
          </div>

          {/* Reset Core diagnostics */}
          <div className="p-6 glass-card rounded-3xl space-y-4 bg-gradient-to-br from-rose-950/10 via-slate-900/40 to-slate-950/90 border border-rose-500/10">
            <div className="flex items-center space-x-2 border-b border-rose-500/10 pb-3">
              <ShieldAlert className="w-4.5 h-4.5 text-rose-500" />
              <h3 className="font-bold text-rose-400 text-sm uppercase tracking-wider font-mono">SOC Data Reconstruction</h3>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Performing a full data reset will erase any pending live events, restore historical transaction logs back to exactly 1,000 nodes, clear cybersecurity server logs to 300 logs, and reset quantum records back to 20 incidents.
            </p>

            <button
              onClick={handleReset}
              className="w-full py-3 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/30 text-rose-300 hover:text-white rounded-2xl text-xs font-mono font-bold flex items-center justify-center space-x-2 transition-all shadow-[0_0_15px_rgba(239,68,68,0.1)]"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Full Diagnostic Reset</span>
            </button>

            {showResetToast && (
              <div className="p-2 bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 rounded-xl text-center text-xs font-mono animate-pulse">
                &radic; Heuristics Core restored to seed database!
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
