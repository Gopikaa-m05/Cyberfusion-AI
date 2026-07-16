import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, HelpCircle, CheckCircle, AlertOctagon, RefreshCw, XCircle } from 'lucide-react';
import { Transaction } from '../types';

interface TransactionMonitoringProps {
  transactions: Transaction[];
  onSelectIncident: (txn: any) => void;
}

export default function TransactionMonitoring({ transactions, onSelectIncident }: TransactionMonitoringProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');
  const [amountFilter, setAmountFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [sortField, setSortField] = useState<keyof Transaction>('timestamp');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // Gather unique locations for filter
  const locations = useMemo(() => {
    const locSet = new Set<string>();
    transactions.forEach(t => locSet.add(t.location));
    return Array.from(locSet).sort();
  }, [transactions]);

  // Handle table header sorting
  const requestSort = (field: keyof Transaction) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
    setCurrentPage(1);
  };

  // 1. Filtering logic
  const filteredTxns = useMemo(() => {
    return transactions.filter(t => {
      // Search matches customer, txn ID, location, or IP
      const matchesSearch = 
        t.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.ipAddress.includes(searchTerm);

      // Risk filters
      let matchesRisk = true;
      if (riskFilter === 'Critical') matchesRisk = t.riskScore >= 80;
      else if (riskFilter === 'High') matchesRisk = t.riskScore >= 50 && t.riskScore < 80;
      else if (riskFilter === 'Medium') matchesRisk = t.riskScore >= 30 && t.riskScore < 50;
      else if (riskFilter === 'Low') matchesRisk = t.riskScore < 30;

      // Amount filters
      let matchesAmount = true;
      if (amountFilter === 'High') matchesAmount = t.amount >= 500000;
      else if (amountFilter === 'Medium') matchesAmount = t.amount >= 50000 && t.amount < 500000;
      else if (amountFilter === 'Low') matchesAmount = t.amount < 50000;

      // Location filter
      const matchesLocation = locationFilter === 'All' || t.location === locationFilter;

      return matchesSearch && matchesRisk && matchesAmount && matchesLocation;
    });
  }, [transactions, searchTerm, riskFilter, amountFilter, locationFilter]);

  // 2. Sorting logic
  const sortedTxns = useMemo(() => {
    const sorted = [...filteredTxns];
    sorted.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      // Handle strings and numbers
      if (typeof valA === 'string' && typeof valB === 'string') {
        return sortDirection === 'asc' 
          ? valA.localeCompare(valB) 
          : valB.localeCompare(valA);
      } else {
        const numA = valA as number;
        const numB = valB as number;
        return sortDirection === 'asc' 
          ? numA - numB 
          : numB - numA;
      }
    });
    return sorted;
  }, [filteredTxns, sortField, sortDirection]);

  // 3. Pagination
  const totalPages = Math.ceil(sortedTxns.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTxns = sortedTxns.slice(startIndex, startIndex + itemsPerPage);

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-rose-400 bg-rose-950/40 border border-rose-500/20';
    if (score >= 50) return 'text-orange-400 bg-orange-950/40 border border-orange-500/20';
    if (score >= 30) return 'text-amber-400 bg-amber-950/40 border border-amber-500/20';
    return 'text-emerald-400 bg-emerald-950/40 border border-emerald-500/20';
  };

  const getStatusBadge = (status: Transaction['status']) => {
    switch (status) {
      case 'Approved':
        return (
          <span className="flex items-center space-x-1.5 text-xs text-emerald-400 font-medium">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Approved</span>
          </span>
        );
      case 'Flagged':
        return (
          <span className="flex items-center space-x-1.5 text-xs text-amber-400 font-medium">
            <AlertTriangleIcon className="w-3.5 h-3.5" />
            <span>Flagged</span>
          </span>
        );
      case 'Declined':
        return (
          <span className="flex items-center space-x-1.5 text-xs text-slate-400 font-medium">
            <XCircle className="w-3.5 h-3.5" />
            <span>Declined</span>
          </span>
        );
      case 'Blocked':
        return (
          <span className="flex items-center space-x-1.5 text-xs text-rose-500 font-semibold uppercase">
            <AlertOctagon className="w-3.5 h-3.5 animate-pulse" />
            <span>Blocked</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Filtering Header Panel */}
      <div className="p-5 glass-card rounded-3xl space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Customer name, Txn ID, Locations, Client IPs..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-slate-950/50 border border-white/5 rounded-2xl py-3 pl-11 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors font-mono"
            />
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Risk filter */}
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-mono text-slate-500">RISK:</span>
              <select
                value={riskFilter}
                onChange={(e) => {
                  setRiskFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500/40"
              >
                <option value="All">All Risks</option>
                <option value="Critical">Critical (&ge;80)</option>
                <option value="High">High (50-79)</option>
                <option value="Medium">Medium (30-49)</option>
                <option value="Low">Low (&lt;30)</option>
              </select>
            </div>

            {/* Amount range */}
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-mono text-slate-500">AMOUNT:</span>
              <select
                value={amountFilter}
                onChange={(e) => {
                  setAmountFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500/40"
              >
                <option value="All">All Amounts</option>
                <option value="High">&ge; ₹5,00,000</option>
                <option value="Medium">₹50,000 - ₹5L</option>
                <option value="Low">&lt; ₹50,000</option>
              </select>
            </div>

            {/* Location selector */}
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-mono text-slate-500">CITY:</span>
              <select
                value={locationFilter}
                onChange={(e) => {
                  setLocationFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500/40 max-w-[150px]"
              >
                <option value="All">All Cities</option>
                {locations.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

          </div>

        </div>
      </div>

      {/* Main Grid/Table */}
      <div className="glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.01]">
                <th 
                  onClick={() => requestSort('id')}
                  className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase cursor-pointer hover:text-white transition-colors"
                >
                  <div className="flex items-center space-x-1.5">
                    <span>Transaction ID</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th 
                  onClick={() => requestSort('customerName')}
                  className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase cursor-pointer hover:text-white transition-colors"
                >
                  <div className="flex items-center space-x-1.5">
                    <span>Customer</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th 
                  onClick={() => requestSort('amount')}
                  className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase cursor-pointer hover:text-white transition-colors"
                >
                  <div className="flex items-center space-x-1.5">
                    <span>Amount</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th 
                  onClick={() => requestSort('paymentType')}
                  className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase cursor-pointer hover:text-white transition-colors"
                >
                  <div className="flex items-center space-x-1.5">
                    <span>Type</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th 
                  onClick={() => requestSort('location')}
                  className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase cursor-pointer hover:text-white transition-colors"
                >
                  <div className="flex items-center space-x-1.5">
                    <span>Location</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">Status</th>
                <th 
                  onClick={() => requestSort('riskScore')}
                  className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase cursor-pointer hover:text-white transition-colors"
                >
                  <div className="flex items-center space-x-1.5">
                    <span>Risk Score</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th className="px-6 py-4 text-xs font-bold font-mono tracking-wider text-slate-400 uppercase text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-sans">
              {paginatedTxns.length > 0 ? (
                paginatedTxns.map((txn) => (
                  <tr key={txn.id} className="hover:bg-white/[0.02] group transition-colors">
                    <td className="px-6 py-4 text-xs font-mono font-bold text-indigo-400 group-hover:text-indigo-300">
                      {txn.id}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-200">
                      {txn.customerName}
                    </td>
                    <td className="px-6 py-4 text-sm font-mono font-bold text-white">
                      ₹{txn.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-slate-400">
                      {txn.paymentType}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-300">
                      {txn.location}
                    </td>
                    <td className="px-6 py-4 text-xs">
                      {getStatusBadge(txn.status)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold font-mono ${getRiskColor(txn.riskScore)}`}>
                        {txn.riskScore}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => onSelectIncident({ ...txn, type: 'transaction' })}
                        className="text-xs font-mono font-semibold px-3 py-1.5 bg-indigo-950/50 hover:bg-indigo-900/60 border border-indigo-500/30 text-indigo-300 hover:text-white rounded-xl transition-all shadow-[0_0_10px_rgba(99,102,241,0.1)]"
                      >
                        Explain
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="py-20 text-center text-slate-500">
                    No transactions found matching active criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination control footer */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-2 pt-2">
          <span className="text-xs text-slate-500 font-mono">
            Showing <span className="text-slate-300">{startIndex + 1}</span> - <span className="text-slate-300">{Math.min(startIndex + itemsPerPage, sortedTxns.length)}</span> of <span className="text-slate-300">{sortedTxns.length}</span> clearances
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

// Inline replacement for missing import
function AlertTriangleIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  );
}
