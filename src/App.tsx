import React, { useState, useEffect, useMemo } from 'react';
import { 
  Wifi, 
  Clock, 
  Sparkles, 
  X, 
  BrainCircuit, 
  ShieldAlert, 
  CheckCircle, 
  ExternalLink,
  ChevronRight,
  Database,
  BellRing
} from 'lucide-react';

// Sidebar & Main Components
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import CyberMonitoring from './components/CyberMonitoring';
import TransactionMonitoring from './components/TransactionMonitoring';
import AiCorrelation from './components/AiCorrelation';
import FraudDetection from './components/FraudDetection';
import ThreatIntelligence from './components/ThreatIntelligence';
import QuantumRisk from './components/QuantumRisk';
import ExplainableAi from './components/ExplainableAi';
import Reports from './components/Reports';
import Settings from './components/Settings';

// Mock Data
import { 
  generateDemoData, 
  generateLiveEvent 
} from './data';
import { Transaction, CyberLog, FraudCase, QuantumEvent } from './types';

// Generate static initial data block
const seedData = generateDemoData();

export default function App() {
  // Global Dataset States
  const [transactions, setTransactions] = useState<Transaction[]>(seedData.transactions);
  const [cyberLogs, setCyberLogs] = useState<CyberLog[]>(seedData.cyberLogs);
  const [fraudCases, setFraudCases] = useState<FraudCase[]>(seedData.fraudCases);
  const [quantumEvents, setQuantumEvents] = useState<QuantumEvent[]>(seedData.quantumEvents);

  // Active Routing state
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Explainable AI drawer selection
  const [selectedIncident, setSelectedIncident] = useState<any>(null);

  // Calibration thresholds
  const [alertThreshold, setAlertThreshold] = useState<number>(60);
  const [riskThreshold, setRiskThreshold] = useState<number>(75);

  // Real-time toast notifications
  const [notifications, setNotifications] = useState<any[]>([]);

  // Clock
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 1. LIVE EVENT BROADCASTER STREAMING (5-second intervals)
  useEffect(() => {
    const interval = setInterval(() => {
      // Run the simulation to find new events
      const result = generateLiveEvent(transactions, cyberLogs, fraudCases, quantumEvents);
      if (result) {
        const { type, data } = result;

        // Feed data states dynamically
        if (type === 'transaction') {
          setTransactions(prev => [data as Transaction, ...prev]);
        } else if (type === 'cyber') {
          setCyberLogs(prev => [data as CyberLog, ...prev]);
        } else if (type === 'fraud') {
          setFraudCases(prev => [data as FraudCase, ...prev]);
        } else if (type === 'quantum') {
          setQuantumEvents(prev => [data as QuantumEvent, ...prev]);
        }

        // Trigger dynamic Toast notification
        const newNotif = {
          id: Math.random().toString(),
          type,
          title: data.event || (data as any).weakEncryptionType || (data as any).customerName || 'Telemetry Feed',
          message: data.details || (data as any).reason || 'Live threat correlated on network channel',
          severity: (data as any).severity || ((data as any).riskScore >= 80 ? 'Critical' : 'High'),
          timestamp: new Date()
        };

        setNotifications(prev => [newNotif, ...prev].slice(0, 5));

        // Auto remove toast after 4 seconds
        setTimeout(() => {
          setNotifications(prev => prev.filter(n => n.id !== newNotif.id));
        }, 4500);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [transactions, cyberLogs, fraudCases, quantumEvents]);

  // Compute dynamic general activity list
  const activities = useMemo(() => {
    const list: any[] = [];
    
    // Add firewall/cyber logs
    cyberLogs.forEach(c => {
      list.push({
        id: c.id,
        event: `${c.category}: ${c.event}`,
        severity: c.severity,
        time: new Date(c.timestamp).toLocaleTimeString(),
        timestamp: c.timestamp,
        raw: { ...c, type: 'cyber' }
      });
    });

    // Add high risk transactions
    transactions.filter(t => t.riskScore >= 40).forEach(t => {
      list.push({
        id: t.id,
        event: `Txn Alert: ${t.customerName} initiated ₹${t.amount.toLocaleString('en-IN')}`,
        severity: t.riskScore >= 80 ? 'Critical' : t.riskScore >= 60 ? 'High' : 'Medium',
        time: new Date(t.timestamp).toLocaleTimeString(),
        timestamp: t.timestamp,
        raw: { ...t, type: 'transaction' }
      });
    });

    return list.sort((a,b) => b.timestamp - a.timestamp).slice(0, 40);
  }, [cyberLogs, transactions]);

  // Handler methods for Fraud tab
  const handleApproveCase = (id: string) => {
    setFraudCases(prev => prev.map(c => c.id === id ? { ...c, status: 'Approved' } : c));
  };

  const handleBlockCase = (id: string) => {
    setFraudCases(prev => prev.map(c => c.id === id ? { ...c, status: 'Blocked' } : c));
  };

  // Reset core diagnostics back to initial seeds
  const handleResetData = () => {
    const freshData = generateDemoData();
    setTransactions(freshData.transactions);
    setCyberLogs(freshData.cyberLogs);
    setFraudCases(freshData.fraudCases);
    setQuantumEvents(freshData.quantumEvents);
    setSelectedIncident(null);
  };

  // Render correct route components
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            transactions={transactions} 
            cyberLogs={cyberLogs} 
            fraudCases={fraudCases} 
            quantumEvents={quantumEvents}
            activities={activities}
            onSelectIncident={setSelectedIncident}
            onNavigate={setActiveTab}
          />
        );
      case 'cyber':
        return (
          <CyberMonitoring 
            cyberLogs={cyberLogs} 
            onSelectIncident={setSelectedIncident} 
          />
        );
      case 'transactions':
        return (
          <TransactionMonitoring 
            transactions={transactions} 
            onSelectIncident={setSelectedIncident} 
          />
        );
      case 'correlation':
        return <AiCorrelation />;
      case 'fraud':
        return (
          <FraudDetection 
            fraudCases={fraudCases} 
            onSelectIncident={setSelectedIncident}
            onApproveCase={handleApproveCase}
            onBlockCase={handleBlockCase}
          />
        );
      case 'intelligence':
        return <ThreatIntelligence onSelectIncident={setSelectedIncident} />;
      case 'quantum':
        return (
          <QuantumRisk 
            quantumEvents={quantumEvents} 
            onSelectIncident={setSelectedIncident} 
          />
        );
      case 'explainable':
        return (
          <ExplainableAi 
            selectedIncident={selectedIncident} 
            onClearIncident={() => setSelectedIncident(null)} 
          />
        );
      case 'reports':
        return (
          <Reports 
            transactions={transactions}
            cyberLogs={cyberLogs}
            fraudCases={fraudCases}
            quantumEvents={quantumEvents}
          />
        );
      case 'settings':
        return (
          <Settings 
            alertThreshold={alertThreshold}
            setAlertThreshold={setAlertThreshold}
            riskThreshold={riskThreshold}
            setRiskThreshold={setRiskThreshold}
            onResetData={handleResetData}
          />
        );
      default:
        return <div className="text-slate-400 py-20 text-center">Page under construction</div>;
    }
  };

  // Side drawer risk colors
  const getRiskStyles = (score: number) => {
    if (score >= 80) return 'text-rose-400 border-rose-500/30 bg-rose-950/40';
    if (score >= 55) return 'text-orange-400 border-orange-500/30 bg-orange-950/40';
    return 'text-amber-400 border-amber-500/30 bg-amber-950/40';
  };

  return (
    <div className="flex bg-slate-950 min-h-screen font-sans text-slate-100 overflow-hidden">
      
      {/* 1. SIDEBAR NAVIGATION */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        quantumRiskCount={quantumEvents.length}
        criticalAlertsCount={cyberLogs.filter(c => c.severity === 'Critical').length}
        liveActive={true}
      />

      {/* 2. MAIN COMPONENT PORT */}
      <div className="flex-1 pl-64 min-h-screen flex flex-col overflow-y-auto">
        
        {/* TOP STATUS HEADER */}
        <header className="p-5 border-b border-white/5 bg-slate-950/80 sticky top-0 z-10 backdrop-blur-md flex justify-between items-center">
          
          {/* Status Indicator */}
          <div className="flex items-center space-x-3 text-xs font-mono">
            <div className="flex items-center space-x-2 bg-emerald-950/50 border border-emerald-500/30 text-emerald-400 px-3 py-1.5 rounded-xl">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-cyber-pulse shrink-0" />
              <span className="font-semibold">ENGINE STATUS: ONLINE</span>
            </div>
            
            <div className="hidden sm:flex items-center space-x-1.5 text-slate-500">
              <Wifi className="w-3.5 h-3.5" />
              <span>SLA DEPLOYMENT PASS</span>
            </div>
          </div>

          {/* Running Clock & API Feed */}
          <div className="flex items-center space-x-4">
            
            <div className="hidden md:flex items-center space-x-2 bg-indigo-950/40 border border-indigo-500/20 px-3 py-1.5 rounded-xl text-xs text-indigo-400 font-mono">
              <Sparkles className="w-3.5 h-3.5 animate-bounce" />
              <span>GEMINI SHIELD ENABLED</span>
            </div>

            <div className="flex items-center space-x-2 bg-slate-900 border border-white/5 px-3 py-1.5 rounded-xl text-xs text-slate-300 font-mono">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>UTC: {time.toLocaleTimeString()}</span>
            </div>

          </div>

        </header>

        {/* PAGE SCREEN COMPONENT */}
        <main className="p-6 md:p-8 flex-1 space-y-6 pb-20">
          {renderContent()}
        </main>

      </div>

      {/* 3. FLOATING STREAMING TOAST NOTIFICATIONS */}
      <div className="fixed bottom-6 left-6 flex flex-col space-y-2.5 z-40 max-w-sm pointer-events-none">
        {notifications.map((notif) => (
          <div 
            key={notif.id}
            className="p-4 bg-slate-900/90 border border-indigo-500/25 rounded-2xl shadow-2xl flex items-start gap-3 backdrop-blur pointer-events-auto transform animate-slide-in relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-indigo-500 to-cyan-400" />
            <BellRing className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5 animate-bounce" />
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase">Live Correlation</span>
                <span className="text-[8px] font-mono text-slate-500">{new Date(notif.timestamp).toLocaleTimeString()}</span>
              </div>
              <h4 className="text-xs font-bold text-slate-100 truncate max-w-[200px]">{notif.title}</h4>
              <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">{notif.message}</p>
            </div>
            <button 
              onClick={() => setNotifications(prev => prev.filter(n => n.id !== notif.id))}
              className="text-slate-500 hover:text-white transition-colors ml-auto self-start"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* 4. EXPLAINABLE AI SIDE DRAWER */}
      {selectedIncident && (
        <>
          {/* Backdrop layer */}
          <div 
            onClick={() => setSelectedIncident(null)}
            className="fixed inset-0 bg-slate-950/70 z-30 backdrop-blur-xs transition-opacity duration-300"
          />

          {/* Slide out drawer panel */}
          <div className="fixed top-0 right-0 h-screen w-full sm:w-[460px] bg-slate-900 border-l border-white/5 z-40 shadow-[-10px_0_40px_rgba(0,0,0,0.8)] flex flex-col justify-between transition-transform duration-300 transform translate-x-0">
            
            {/* Drawer top bar */}
            <div className="p-5 border-b border-white/5 bg-slate-950 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <BrainCircuit className="w-5.5 h-5.5 text-indigo-400 animate-pulse" />
                <div>
                  <h3 className="font-bold text-white text-sm uppercase tracking-wider font-mono">Explainable AI Audit</h3>
                  <p className="text-[9px] text-slate-500 font-mono mt-0.5">SENSITIVE TRANSACTION CORRELATION</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedIncident(null)}
                className="p-1 text-slate-400 hover:text-white bg-white/5 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Drawer Body details */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Target Incident summary card */}
              <div className="p-4.5 bg-white/[0.01] border border-white/5 rounded-2xl space-y-2">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">TARGET ALGORITHM SIGNAL</span>
                <p className="text-sm font-bold text-slate-100">
                  {selectedIncident.event || selectedIncident.weakEncryptionType || selectedIncident.threatName || 'Anomalous Connection Flag'}
                </p>
                <p className="text-[10px] font-mono text-slate-500">{selectedIncident.id}</p>
              </div>

              {/* Dynamic properties grid */}
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                {selectedIncident.customerName && (
                  <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                    <span className="text-slate-500 text-[10px] block mb-0.5">CUSTOMER</span>
                    <span className="text-slate-300 font-semibold truncate block">{selectedIncident.customerName}</span>
                  </div>
                )}
                {selectedIncident.amount && (
                  <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                    <span className="text-slate-500 text-[10px] block mb-0.5">AMOUNT</span>
                    <span className="text-slate-200 font-bold">₹{selectedIncident.amount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                {(selectedIncident.sourceIp || selectedIncident.ipAddress) && (
                  <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                    <span className="text-slate-500 text-[10px] block mb-0.5">IP ADDRESS</span>
                    <span className="text-slate-300 truncate block">{selectedIncident.sourceIp || selectedIncident.ipAddress}</span>
                  </div>
                )}
                {selectedIncident.location && (
                  <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                    <span className="text-slate-500 text-[10px] block mb-0.5">LOCATION</span>
                    <span className="text-slate-300 truncate block">{selectedIncident.location}</span>
                  </div>
                )}
              </div>

              {/* Dynamic Heuristic explanation */}
              <div className="p-4.5 bg-indigo-950/15 border border-indigo-500/10 rounded-2xl space-y-2 text-xs leading-relaxed">
                <div className="flex items-center space-x-2 text-indigo-400 font-semibold font-mono">
                  <Database className="w-4 h-4 shrink-0" />
                  <span>AI CORRELATION ANALYSIS</span>
                </div>
                <p className="text-slate-300 font-sans">
                  The correlation module linked this signature to legacy access hashes. Neural networks suggest high probability of session hijacking or harvest operations.
                </p>
              </div>

              {/* Risk scores */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl text-center space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase">RISK INDEX</span>
                  <span className="text-2xl font-bold font-mono text-white">
                    {selectedIncident.riskScore || 85}%
                  </span>
                </div>
                <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl text-center space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase">RELIABILITY SLA</span>
                  <span className="text-2xl font-bold font-mono text-cyan-400">
                    {selectedIncident.confidence || 94}%
                  </span>
                </div>
              </div>

            </div>

            {/* Drawer footer actions */}
            <div className="p-5 border-t border-white/5 bg-slate-950 flex flex-col space-y-3">
              <button
                onClick={() => {
                  setActiveTab('explainable');
                  // Close the side drawer view and let the explainable page take over
                }}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-mono font-bold flex items-center justify-center space-x-2 transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]"
              >
                <span>Generate Deeper Gemini Report</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setSelectedIncident(null)}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white border border-white/5 rounded-xl text-xs font-mono transition-colors"
              >
                Close Drawer
              </button>
            </div>

          </div>
        </>
      )}

    </div>
  );
}
