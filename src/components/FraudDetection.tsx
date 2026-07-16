import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, XCircle, Search, SlidersHorizontal, ArrowUpRight, HelpCircle } from 'lucide-react';
import { FraudCase } from '../types';

interface FraudDetectionProps {
  fraudCases: FraudCase[];
  onSelectIncident: (incident: any) => void;
  onApproveCase: (id: string) => void;
  onBlockCase: (id: string) => void;
}

export default function FraudDetection({ 
  fraudCases, 
  onSelectIncident,
  onApproveCase,
  onBlockCase
}: FraudDetectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Filter logic
  const filteredCases = fraudCases.filter(c => {
    const matchesSearch = 
      c.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getRiskStyles = (score: number) => {
    if (score >= 85) return 'text-rose-400 bg-rose-950/40 border border-rose-500/30';
    if (score >= 70) return 'text-orange-400 bg-orange-950/40 border border-orange-500/30';
    return 'text-amber-400 bg-amber-950/40 border border-amber-500/30';
  };

  const getRecommendationStyles = (rec: string) => {
    switch (rec) {
      case 'Block Transaction': return 'text-rose-400 border border-rose-500/30 bg-rose-950/30';
      case 'Freeze Account': return 'text-purple-400 border border-purple-500/30 bg-purple-950/30 font-bold';
      case 'Verify Identity': return 'text-cyan-400 border border-cyan-500/30 bg-cyan-950/30';
      default: return 'text-slate-400 border border-white/5 bg-white/[0.02]';
    }
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'Approved': return 'text-emerald-400 font-semibold';
      case 'Blocked': return 'text-rose-500 font-bold uppercase';
      case 'Investigating': return 'text-cyan-400';
      default: return 'text-amber-400';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header filter controls */}
      <div className="p-5 glass-card rounded-3xl flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search flagged customers, breach reasons, ids..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950/50 border border-white/5 rounded-2xl py-3 pl-11 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors font-mono"
          />
        </div>

        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-mono text-slate-500">RESOLUTION:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500/40"
          >
            <option value="All">All Incidents</option>
            <option value="Pending">Pending Heuristics</option>
            <option value="Blocked">Cleared Blocked</option>
            <option value="Approved">Cleared Approved</option>
            <option value="Investigating">Under Investigation</option>
          </select>
        </div>
      </div>

      {/* Main Flagged Transactions List */}
      <div className="glass-card rounded-3xl overflow-hidden border border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.01]">
                <th className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">Case ID</th>
                <th className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">Customer</th>
                <th className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">Amount</th>
                <th className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">Anomalous Indicators</th>
                <th className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">Risk Index</th>
                <th className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">AI Recommendation</th>
                <th className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase text-center">Interventions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-sans">
              {filteredCases.length > 0 ? (
                filteredCases.map((c) => (
                  <tr key={c.id} className="hover:bg-white/[0.02] group transition-all">
                    <td className="px-6 py-4 text-xs font-mono font-bold text-purple-400">
                      {c.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-semibold text-slate-100">{c.customerName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-mono font-bold text-white">
                      ₹{c.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400 max-w-[280px] leading-relaxed">
                      {c.reason}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2.5 py-0.5 rounded font-mono font-bold ${getRiskStyles(c.riskScore)}`}>
                        {c.riskScore}%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] px-2.5 py-1 rounded-lg uppercase tracking-wider font-mono font-semibold ${getRecommendationStyles(c.recommendation)}`}>
                        {c.recommendation}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-mono">
                      <span className={getStatusStyles(c.status)}>{c.status}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center space-x-2">
                        
                        {c.status === 'Pending' ? (
                          <>
                            <button
                              onClick={() => onBlockCase(c.id)}
                              className="px-2.5 py-1 bg-rose-950/60 hover:bg-rose-900 border border-rose-500/30 hover:border-rose-400 text-rose-300 hover:text-white rounded-lg text-xs font-mono font-semibold transition-all"
                            >
                              Block
                            </button>
                            <button
                              onClick={() => onApproveCase(c.id)}
                              className="px-2.5 py-1 bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-500/30 hover:border-emerald-400 text-emerald-300 hover:text-white rounded-lg text-xs font-mono font-semibold transition-all"
                            >
                              Approve
                            </button>
                          </>
                        ) : (
                          <span className="text-[10px] text-slate-500 font-mono italic">Handled</span>
                        )}

                        <button
                          onClick={() => onSelectIncident({ ...c, type: 'fraud' })}
                          className="p-1 text-slate-400 hover:text-indigo-400 transition-colors"
                          title="Generate AI Audit Narrative"
                        >
                          <ArrowUpRight className="w-4.5 h-4.5" />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="py-16 text-center text-slate-500">
                    No fraud events found matching the selected parameters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
