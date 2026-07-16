import React from 'react';
import { Cpu, AlertTriangle, ShieldCheck, Download, HardDrive, Key, HelpCircle, ArrowUpRight } from 'lucide-react';
import { QuantumEvent } from '../types';

interface QuantumRiskProps {
  quantumEvents: QuantumEvent[];
  onSelectIncident: (event: any) => void;
}

export default function QuantumRisk({ quantumEvents, onSelectIncident }: QuantumRiskProps) {
  
  // Calculate general quantum risk score
  const avgRiskScore = quantumEvents.length > 0 
    ? Math.round(quantumEvents.reduce((acc, q) => acc + q.riskScore, 0) / quantumEvents.length)
    : 72;

  let riskTier = 'HIGH EXPOSURE';
  let riskColor = 'text-rose-400 border-rose-500/20 bg-rose-950/20';
  if (avgRiskScore < 40) {
    riskTier = 'LOW EXPOSURE';
    riskColor = 'text-emerald-400 border-emerald-500/20 bg-emerald-950/20';
  } else if (avgRiskScore < 70) {
    riskTier = 'MITIGATED THREAT';
    riskColor = 'text-amber-400 border-amber-500/20 bg-amber-950/20';
  }

  return (
    <div className="space-y-6">
      
      {/* 1. Header & Score Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Banner explanation */}
        <div className="lg:col-span-8 p-6 glass-card rounded-3xl flex flex-col justify-between relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950/10 to-slate-950">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Cpu className="w-5.5 h-5.5 text-cyan-400 animate-pulse" />
              Quantum Cryptography Compliance Core
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Monitoring internal & API network packet streams for vulnerable encryption handshakes. Legacy algorithms like <span className="text-rose-400 font-semibold font-mono">RSA-1024, Triple-DES, and SHA-1</span> are highly susceptible to Shor's algorithm on commercial quantum computers, allowing attackers to crack archived records retrospectively.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/5 mt-4">
            <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
              <p className="text-[10px] font-mono text-slate-500 uppercase">WEAK KEY SIGNATURES</p>
              <p className="text-base font-bold font-mono text-rose-400 mt-1">
                {quantumEvents.filter(q => q.rsaKeySize <= 1024).length} handshakes
              </p>
            </div>
            <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
              <p className="text-[10px] font-mono text-slate-500 uppercase">HNDL ATTEMPT ALERTS</p>
              <p className="text-base font-bold font-mono text-rose-400 mt-1">
                {quantumEvents.filter(q => q.possibleHndlIndicator).length} files
              </p>
            </div>
            <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
              <p className="text-[10px] font-mono text-slate-500 uppercase">MIGRATION MATRIX</p>
              <p className="text-base font-bold font-mono text-cyan-400 mt-1">NIST ML-KEM-87</p>
            </div>
          </div>
        </div>

        {/* Big Score Widget */}
        <div className="lg:col-span-4 p-6 glass-card rounded-3xl flex flex-col justify-between items-center bg-gradient-to-br from-cyan-950/10 via-slate-900/60 to-slate-950/80 relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-gradient from-cyan-500/5 to-transparent blur-xl pointer-events-none" />
          <p className="text-xs font-mono uppercase tracking-widest text-slate-500">QUANTUM CORE THREAT INDEX</p>
          
          <div className="py-6 flex flex-col items-center">
            <h1 className="text-6xl font-extrabold font-mono text-cyan-400 tracking-tighter leading-none glow-cyan">{avgRiskScore}%</h1>
            <span className={`text-[10px] font-mono font-bold uppercase border px-3 py-1 rounded-full mt-4 tracking-widest ${riskColor}`}>
              {riskTier}
            </span>
          </div>

          <p className="text-[10px] text-slate-500 font-mono text-center">
            Weighted metrics mapping RSA block sizes and payload download velocity.
          </p>
        </div>

      </div>

      {/* 2. Threats Explanation Banner Panel */}
      <div className="p-5 glass-card rounded-3xl border-l-4 border-l-cyan-500 bg-cyan-950/10 flex items-start space-x-4">
        <AlertTriangle className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5 animate-bounce" />
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-slate-200">What is "Harvest Now, Decrypt Later" (HNDL)?</h4>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Foreign intelligence agencies and hacking consortiums are currently performing passive packet sniffing operations to record bulk encrypted banking communications, client statement archives, and SWIFT files. While these files are presently undecipherable, adversaries are storing them in secure warehouses. As cryptographically relevant quantum machines (CRQCs) come online over the coming years, these saved ledger archives will be decrypted retrospectively, revealing all private credentials, balances, and system secret keys.
          </p>
        </div>
      </div>

      {/* 3. Event List Table */}
      <div className="glass-card rounded-3xl overflow-hidden border border-white/5">
        <div className="p-5 border-b border-white/5 flex justify-between items-center bg-white/[0.01]">
          <h3 className="font-bold text-white text-sm uppercase tracking-wider font-mono">Live Quantum Cipher Warnings</h3>
          <span className="text-xs font-mono text-slate-500">MAPPED TARGET ARCHIVES: {quantumEvents.length}</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-xs text-slate-400 font-mono uppercase">
                <th className="px-6 py-4">Threat ID</th>
                <th className="px-6 py-4">Downgraded Handshake Details</th>
                <th className="px-6 py-4">TLS Version</th>
                <th className="px-6 py-4">RSA Key Size</th>
                <th className="px-6 py-4">Sniffed File</th>
                <th className="px-6 py-4">HNDL Risk Index</th>
                <th className="px-6 py-4 text-center">Remedy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-sans">
              {quantumEvents.map((q) => (
                <tr key={q.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-4 text-xs font-mono font-bold text-cyan-400">
                    {q.id}
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition-colors">{q.weakEncryptionType}</p>
                      <p className="text-[10px] text-slate-500 font-mono mt-0.5">{q.fileType}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-mono text-rose-400 font-bold">
                    {q.tlsVersion}
                  </td>
                  <td className="px-6 py-4 text-xs font-mono text-slate-300">
                    <span className={`px-2 py-0.5 rounded ${q.rsaKeySize <= 1024 ? 'bg-rose-950/40 text-rose-400 font-bold' : 'bg-slate-900 text-slate-400'}`}>
                      {q.rsaKeySize} bits
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs font-mono text-slate-400 flex items-center space-x-1.5 pt-5">
                    <Download className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="truncate max-w-[150px]" title={q.fileDownloaded}>{q.fileDownloaded}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-0.5 rounded font-mono font-bold ${
                      q.riskScore >= 80 
                        ? 'text-rose-400 bg-rose-950/40' 
                        : 'text-amber-400 bg-amber-950/40'
                    }`}>
                      {q.riskScore}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => onSelectIncident({ ...q, type: 'quantum', event: q.weakEncryptionType })}
                      className="text-xs font-mono font-semibold px-3 py-1.5 bg-cyan-950/50 hover:bg-cyan-900 border border-cyan-500/30 text-cyan-300 hover:text-white rounded-xl transition-all"
                    >
                      Audit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
