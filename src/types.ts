export interface Transaction {
  id: string;
  customerName: string;
  amount: number;
  paymentType: string;
  location: string;
  status: 'Approved' | 'Flagged' | 'Declined' | 'Blocked';
  riskScore: number;
  timestamp: string;
  deviceUsed: string;
  ipAddress: string;
  reasons: string[];
}

export interface CyberLog {
  id: string;
  timestamp: string;
  event: string;
  category: 'Firewall' | 'Login Attempt' | 'Endpoint' | 'Malware' | 'System';
  sourceIp: string;
  deviceId: string;
  deviceType: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  userAffected: string;
  details: string;
}

export interface FraudCase {
  id: string;
  customerName: string;
  amount: number;
  reason: string;
  riskScore: number;
  recommendation: 'Block Transaction' | 'Verify Identity' | 'Freeze Account' | 'Monitor Alert';
  status: 'Pending' | 'Blocked' | 'Approved' | 'Investigating';
  timestamp: string;
  details: string;
}

export interface ThreatIntel {
  id: string;
  threatName: string;
  category: 'Brute Force' | 'Credential Stuffing' | 'Malware' | 'Phishing' | 'Data Exfiltration' | 'Insider Threat';
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  affectedUser: string;
  confidence: number;
  recommendedAction: string;
  description: string;
}

export interface QuantumEvent {
  id: string;
  timestamp: string;
  weakEncryptionType: string;
  tlsVersion: string;
  rsaKeySize: number;
  fileDownloaded: string;
  fileType: string;
  sensitiveArchiveAccess: boolean;
  possibleHndlIndicator: boolean; // Harvest Now, Decrypt Later
  riskScore: number;
  explanation: string;
}

export interface Alert {
  id: string;
  timestamp: string;
  type: 'cyber' | 'transaction' | 'quantum' | 'fraud';
  title: string;
  riskScore: number;
  reasons: string[];
  confidence: number;
  suggestedAction: string;
  status: 'Active' | 'Investigating' | 'Resolved' | 'False Positive';
  details: any;
}

export interface Activity {
  id: string;
  time: string;
  event: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  type: string;
}
