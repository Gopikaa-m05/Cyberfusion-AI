import React, { useState } from 'react';
import { FileSpreadsheet, Download, RefreshCw, CheckCircle, FileText, Cpu, AlertOctagon, Shield } from 'lucide-react';
import { Transaction, CyberLog, FraudCase, QuantumEvent } from '../types';

interface ReportsProps {
  transactions: Transaction[];
  cyberLogs: CyberLog[];
  fraudCases: FraudCase[];
  quantumEvents: QuantumEvent[];
}

export default function Reports({
  transactions,
  cyberLogs,
  fraudCases,
  quantumEvents
}: ReportsProps) {
  const [downloadingReport, setDownloadingReport] = useState<string | null>(null);

  const handleDownload = (type: string, format: 'json' | 'csv') => {
    setDownloadingReport(`${type}-${format}`);
    
    setTimeout(() => {
      let dataToExport: any[] = [];
      let filename = `cyberfusion_${type}_report`;

      switch (type) {
        case 'daily':
          dataToExport = transactions.slice(0, 100).map(t => ({
            ID: t.id, Customer: t.customerName, Amount: t.amount, Type: t.paymentType, Location: t.location, Risk: `${t.riskScore}%`, Status: t.status, Time: t.timestamp
          }));
          filename += `_daily`;
          break;
        case 'fraud':
          dataToExport = fraudCases.map(f => ({
            ID: f.id, Customer: f.customerName, Amount: f.amount, Reason: f.reason, Risk: `${f.riskScore}%`, Recommendation: f.recommendation, Status: f.status, Time: f.timestamp
          }));
          filename += `_fraud`;
          break;
        case 'cyber':
          dataToExport = cyberLogs.slice(0, 100).map(c => ({
            ID: c.id, Event: c.event, Category: c.category, Severity: c.severity, TargetIP: c.sourceIp, Device: c.deviceType, Account: c.userAffected, Time: c.timestamp
          }));
          filename += `_cybersecurity`;
          break;
        case 'quantum':
          dataToExport = quantumEvents.map(q => ({
            ID: q.id, Handshake: q.weakEncryptionType, TLS: q.tlsVersion, RSA: `${q.rsaKeySize} bits`, File: q.fileDownloaded, Type: q.fileType, RiskScore: `${q.riskScore}%`, Time: q.timestamp
          }));
          filename += `_quantum_risk`;
          break;
      }

      // Compile Blob
      let content = '';
      let mimeType = '';

      if (format === 'json') {
        content = JSON.stringify(dataToExport, null, 2);
        mimeType = 'application/json';
        filename += '.json';
      } else {
        // Simple CSV generation
        const headers = Object.keys(dataToExport[0] || {});
        const csvRows = [headers.join(',')];
        
        dataToExport.forEach(row => {
          const values = headers.map(header => {
            const val = row[header];
            // escape quotes and commas
            const strVal = typeof val === 'string' ? `"${val.replace(/"/g, '""')}"` : val;
            return strVal;
          });
          csvRows.push(values.join(','));
        });
        
        content = csvRows.join('\n');
        mimeType = 'text/csv';
        filename += '.csv';
      }

      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadingReport(null);
    }, 1500); // realistic download simulation delay
  };

  const reportCards = [
    {
      id: 'daily',
      title: 'Daily Clearing & Operations Report',
      description: 'Audit history of high-volume clearances, general UPI channel transactions, and transaction velocity logs mapped over the past 24 hours.',
      icon: FileSpreadsheet,
      color: 'text-indigo-400 border-indigo-500/20 bg-indigo-950/20',
      stats: `${transactions.length} general transaction logs monitored`
    },
    {
      id: 'fraud',
      title: 'Flagged Fraud Incidents Audit',
      description: 'Behavioral anomalies, impossible velocity violations, and account takeover records verified by biometric and fingerprint systems.',
      icon: AlertOctagon,
      color: 'text-purple-400 border-purple-500/20 bg-purple-950/20',
      stats: `${fraudCases.length} core fraud alerts quarantined`
    },
    {
      id: 'cyber',
      title: 'Cybersecurity Telemetry & Firewall Audit',
      description: 'Raw SSH brute force attempts, SQL Injection payloads, locked accounts, quarantined trojans, and terminal connection parameters.',
      icon: Shield,
      color: 'text-rose-400 border-rose-500/20 bg-rose-950/20',
      stats: `${cyberLogs.length} severe firewall & endpoint threats logged`
    },
    {
      id: 'quantum',
      title: 'Quantum Vulnerability & PQC Assessment',
      description: 'National security levels tracking deprecated handshakes, vulnerable RSA keys, legacy TLS connections, and possible HNDL indications.',
      icon: Cpu,
      color: 'text-cyan-400 border-cyan-500/20 bg-cyan-950/20',
      stats: `${quantumEvents.length} cryptographic compliance red flags mapped`
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Intro Banner */}
      <div className="p-6 glass-card rounded-3xl relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950/10 to-slate-950">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <FileText className="w-5.5 h-5.5 text-indigo-400" />
          SOC Compliance Report Center
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Generate, audit, and compile official export reports. Supports CSV ledger imports and JSON telemetry formats for regulatory filings (NIST / RBI compliance).
        </p>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportCards.map((rc) => {
          const Icon = rc.icon;
          const isDownloadingJson = downloadingReport === `${rc.id}-json`;
          const isDownloadingCsv = downloadingReport === `${rc.id}-csv`;
          
          return (
            <div
              key={rc.id}
              className="p-6 glass-card rounded-2xl flex flex-col justify-between space-y-6 hover:border-slate-800 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className={`p-2.5 rounded-xl border ${rc.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base leading-snug group-hover:text-indigo-300 transition-colors">
                    {rc.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {rc.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[10px] font-mono text-slate-500 uppercase">{rc.stats}</span>
                
                <div className="flex items-center space-x-2">
                  <button
                    disabled={!!downloadingReport}
                    onClick={() => handleDownload(rc.id, 'json')}
                    className="flex items-center space-x-1.5 px-3 py-2 bg-slate-950 hover:bg-slate-900 border border-white/5 rounded-xl text-xs font-mono font-medium text-slate-300 hover:text-white transition-colors disabled:opacity-40"
                  >
                    {isDownloadingJson ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Compiling...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>Export JSON</span>
                      </>
                    )}
                  </button>

                  <button
                    disabled={!!downloadingReport}
                    onClick={() => handleDownload(rc.id, 'csv')}
                    className="flex items-center space-x-1.5 px-3 py-2 bg-indigo-950/40 hover:bg-indigo-900/60 border border-indigo-500/20 hover:border-indigo-500/40 text-indigo-300 hover:text-white rounded-xl text-xs font-mono font-medium transition-colors disabled:opacity-40"
                  >
                    {isDownloadingCsv ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Compiling...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>Export CSV</span>
                      </>
                    )}
                  </button>
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
