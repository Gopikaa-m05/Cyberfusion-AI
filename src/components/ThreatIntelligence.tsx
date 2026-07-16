import React from 'react';
import { Skull, AlertTriangle, ShieldCheck, Zap, UserX, Cpu, ArrowUpRight } from 'lucide-react';
import { THREAT_INTELLIGENCE } from '../data';

interface ThreatIntelligenceProps {
  onSelectIncident: (threat: any) => void;
}

export default function ThreatIntelligence({ onSelectIncident }: ThreatIntelligenceProps) {
  
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Brute Force': return <Zap className="w-5 h-5 text-indigo-400" />;
      case 'Credential Stuffing': return <Cpu className="w-5 h-5 text-purple-400" />;
      case 'Malware': return <Skull className="w-5 h-5 text-rose-400 animate-bounce" />;
      case 'Phishing': return <AlertTriangle className="w-5 h-5 text-amber-400" />;
      case 'Data Exfiltration': return <UserX className="w-5 h-5 text-orange-400" />;
      default: return <ShieldCheck className="w-5 h-5 text-cyan-400" />; // Insider Threat
    }
  };

  const getSeverityBadgeClass = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-rose-400 bg-rose-950/50 border border-rose-500/30';
      case 'High': return 'text-orange-400 bg-orange-950/50 border border-orange-500/30';
      case 'Medium': return 'text-amber-400 bg-amber-950/50 border border-amber-500/30';
      default: return 'text-emerald-400 bg-emerald-950/50 border border-emerald-500/30';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Overview Intro card */}
      <div className="p-6 glass-card rounded-3xl relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950/20 to-slate-950">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Skull className="w-5.5 h-5.5 text-rose-500" />
          Banking Threat Intelligence Repository
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-4xl leading-relaxed">
          Active roster of sophisticated hacking campaigns, advanced persistent threats (APTs), malware strains, and inside actors currently mapped by our honeypots and heuristic monitors.
        </p>
      </div>

      {/* Cyber attack categories grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {THREAT_INTELLIGENCE.map((threat) => (
          <div
            key={threat.id}
            onClick={() => onSelectIncident({ ...threat, type: 'cyber', event: threat.threatName, details: threat.description })}
            className="p-5 glass-card rounded-2xl flex flex-col justify-between space-y-4 hover:border-indigo-500/30 hover:shadow-[0_0_20px_rgba(139,92,246,0.1)] transition-all duration-300 group cursor-pointer relative"
          >
            {/* Category header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-white/[0.03] border border-white/5 rounded-xl">
                  {getCategoryIcon(threat.category)}
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase leading-none">{threat.category}</p>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">{threat.id}</p>
                </div>
              </div>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold font-mono uppercase ${getSeverityBadgeClass(threat.severity)}`}>
                {threat.severity}
              </span>
            </div>

            {/* Threat Detail */}
            <div className="space-y-1.5 flex-1 pt-1">
              <h4 className="text-sm font-bold text-slate-100 group-hover:text-indigo-300 transition-colors">
                {threat.threatName}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed font-sans line-clamp-3">
                {threat.description}
              </p>
            </div>

            {/* Metrics block */}
            <div className="pt-4 border-t border-white/5 space-y-2.5">
              
              {/* Affected User */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Affected Node:</span>
                <span className="text-slate-300 font-semibold truncate max-w-[170px]" title={threat.affectedUser}>
                  {threat.affectedUser}
                </span>
              </div>

              {/* AI Confidence Meter */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[11px] font-mono">
                  <span className="text-slate-500">AI CONFIDENCE:</span>
                  <span className="text-cyan-400 font-bold">{threat.confidence}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"
                    style={{ width: `${threat.confidence}%` }}
                  />
                </div>
              </div>

              {/* Suggested Action */}
              <div className="bg-white/[0.01] border border-white/5 p-2 rounded-xl text-[11px] flex flex-col">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Recommended Action Plan</span>
                <span className="text-indigo-300 font-medium font-sans mt-0.5 truncate">{threat.recommendedAction}</span>
              </div>

            </div>

            <div className="flex justify-end pt-1">
              <span className="text-[10px] font-mono text-indigo-400 group-hover:text-white flex items-center gap-1 hover:underline">
                Generate Full AI Report <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
