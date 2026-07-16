import React, { useState } from 'react';
import { Search, Filter, ShieldAlert, Monitor, Globe, ChevronLeft, ChevronRight, CornerDownRight } from 'lucide-react';
import { CyberLog } from '../types';

interface CyberMonitoringProps {
  cyberLogs: CyberLog[];
  onSelectIncident: (incident: any) => void;
}

export default function CyberMonitoring({ cyberLogs, onSelectIncident }: CyberMonitoringProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // 1. Process filters
  const filteredLogs = cyberLogs.filter(log => {
    const matchesSearch = 
      log.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.userAffected.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.sourceIp.includes(searchTerm) ||
      log.deviceId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSeverity = severityFilter === 'All' || log.severity === severityFilter;
    const matchesCategory = categoryFilter === 'All' || log.category === categoryFilter;

    return matchesSearch && matchesSeverity && matchesCategory;
  });

  // 2. Pagination
  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedLogs = filteredLogs.slice(startIndex, startIndex + itemsPerPage);

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-rose-400 bg-rose-950/50 border border-rose-500/30';
      case 'High': return 'text-orange-400 bg-orange-950/50 border border-orange-500/30';
      case 'Medium': return 'text-amber-400 bg-amber-950/50 border border-amber-500/30';
      default: return 'text-emerald-400 bg-emerald-950/50 border border-emerald-500/30';
    }
  };

  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'Firewall': return 'text-indigo-400 bg-indigo-950/30 border-indigo-500/20';
      case 'Login Attempt': return 'text-cyan-400 bg-cyan-950/30 border-cyan-500/20';
      case 'Endpoint': return 'text-purple-400 bg-purple-950/30 border-purple-500/20';
      case 'Malware': return 'text-rose-400 bg-rose-950/30 border-rose-500/20';
      default: return 'text-slate-400 bg-slate-900/30 border-slate-500/20';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Search & Filter Panel */}
      <div className="p-5 glass-card rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search firewall logs, user IPs, device tags, threats..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full bg-slate-950/50 border border-white/5 rounded-2xl py-3 pl-11 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors font-mono"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Category Filter */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono text-slate-400">CATEGORY:</span>
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500/40"
            >
              <option value="All">All Categories</option>
              <option value="Firewall">Firewall Logs</option>
              <option value="Login Attempt">Login Attempts</option>
              <option value="Endpoint">Endpoint Alerts</option>
              <option value="Malware">Malware Detection</option>
              <option value="System">System System</option>
            </select>
          </div>

          {/* Severity Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-400">SEVERITY:</span>
            <select
              value={severityFilter}
              onChange={(e) => {
                setSeverityFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500/40"
            >
              <option value="All">All Severities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

        </div>

      </div>

      {/* Main Logs Table / Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {paginatedLogs.length > 0 ? (
          paginatedLogs.map((log) => (
            <div
              key={log.id}
              onClick={() => onSelectIncident({ ...log, type: 'cyber' })}
              className="p-5 glass-card rounded-2xl flex flex-col justify-between space-y-4 hover:border-indigo-500/30 transition-all cursor-pointer group hover:shadow-[0_0_15px_-3px_rgba(99,102,241,0.15)] relative overflow-hidden"
            >
              {/* Card top bar */}
              <div className="flex items-start justify-between">
                <span className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border ${getCategoryStyles(log.category)}`}>
                  {log.category}
                </span>
                <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold ${getSeverityStyles(log.severity)}`}>
                  {log.severity}
                </span>
              </div>

              {/* Event detail */}
              <div className="space-y-1.5 flex-1">
                <h4 className="text-sm font-bold text-slate-100 group-hover:text-indigo-400 transition-colors leading-snug">
                  {log.event}
                </h4>
                <p className="text-xs text-slate-400 font-mono line-clamp-2">
                  {log.details}
                </p>
              </div>

              {/* Server Metadata */}
              <div className="pt-3 border-t border-white/5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5" /> Target IP
                  </span>
                  <span className="text-slate-300 font-semibold">{log.sourceIp}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Monitor className="w-3.5 h-3.5" /> Device
                  </span>
                  <span className="text-slate-300 truncate max-w-[140px]" title={log.deviceType}>{log.deviceType}</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-indigo-400/80">Affected Account</span>
                  <span className="text-slate-400 font-medium">{log.userAffected}</span>
                </div>
              </div>

              {/* Timestamp footer */}
              <div className="flex justify-between items-center pt-1 text-[10px] text-slate-500 font-mono">
                <span>{log.id}</span>
                <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-16 text-center glass-card rounded-3xl">
            <ShieldAlert className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h4 className="text-base font-semibold text-slate-400">No telemetry logs matches filter</h4>
            <p className="text-xs text-slate-500 mt-1">Try resetting the searches or selecting other severity categories.</p>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-2 pt-2">
          <span className="text-xs text-slate-500 font-mono">
            Showing <span className="text-slate-300">{startIndex + 1}</span> - <span className="text-slate-300">{Math.min(startIndex + itemsPerPage, filteredLogs.length)}</span> of <span className="text-slate-300">{filteredLogs.length}</span> threats
          </span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 bg-slate-900 border border-white/5 rounded-xl text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-slate-300">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 bg-slate-900 border border-white/5 rounded-xl text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
