import { Transaction, CyberLog, FraudCase, ThreatIntel, QuantumEvent, Alert, Activity } from './types';

// Seeding standard Indian & global customer names
export const CUSTOMERS = [
  "Arun Kumar", "Priyanka Sharma", "Amit Patel", "Sneha Rao", "Rohan Das", 
  "Kunal Sen", "Vikram Reddy", "Deepak Joshi", "Neha Gupta", "Anil Mehta", 
  "Sanjay Singh", "Meera Nair", "Aravind Swamy", "Shweta Tiwari", "Rajesh Iyer",
  "Sunita Deshmukh", "Karan Johar", "Aditi Rao", "Harish Verma", "Kavitha Krishnan",
  "John Miller", "Sarah Jenkins", "Michael Chen", "Emma Watson", "David Becker",
  "Yuki Tanaka", "Elena Rostova", "Liam O'Connor", "Sofia Bianchi", "Amara Diallo",
  "Rajiv Malhotra", "Pooja Hegde", "Ganesh Murthy", "Divya Pillai", "Siddharth Malhotra",
  "Ananya Panday", "Varun Dhawan", "Kriti Sanon", "Ranveer Singh", "Deepika Padukone",
  "Vijay Deverakonda", "Rashmika Mandanna", "NTR Rao", "Ram Charan", "Allu Arjun",
  "Mahesh Babu", "Samantha Ruth", "Nayanthara Kurian", "Dulquer Salmaan", "Fahadh Faasil",
  "Prithviraj Sukumaran", "Anushka Shetty", "Keerthy Suresh", "Tamannaah Bhatia", "Kajal Aggarwal",
  "Shruti Haasan", "Nani Ghanta", "Suriya Sivakumar", "Karthi Sivakumar", "Vijay Chandrasekhar",
  "Ajith Kumar", "Dhanush Venkatesh", "Vikram Kennedy", "Silambarasan Thesingu", "Vijay Sethupathi",
  "Robert Downey", "Chris Evans", "Scarlett Johansson", "Mark Ruffalo", "Chris Hemsworth",
  "Jeremy Renner", "Tom Holland", "Zendaya Coleman", "Benedict Cumberbatch", "Chadwick Boseman",
  "Brie Larson", "Paul Rudd", "Evangeline Lilly", "Elizabeth Olsen", "Paul Bettany",
  "Anthony Mackie", "Sebastian Stan", "Don Cheadle", "Lashana Lynch", "Florence Pugh",
  "David Harbour", "Rachel Weisz", "Ray Winstone", "William Hurt", "O-T Fagbenle",
  "Simu Liu", "Awkwafina Lum", "Tony Leung", "Michelle Yeoh", "Meng'er Zhang",
  "Fala Chen", "Florian Munteanu", "Ronny Chieng", "Yuen Wah", "Jodi Long"
]; // exactly 100 customers

const PAYMENT_TYPES = ['IMPS', 'NEFT', 'RTGS', 'UPI', 'SWIFT', 'ATM Withdrawal', 'POS Terminal'];
const LOCATIONS = [
  'Chennai', 'Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 
  'Kolkata', 'Pune', 'Ahmedabad', 'New York', 'London', 
  'Singapore', 'Dubai', 'Frankfurt', 'Tokyo', 'Sydney'
];
const IPS = [
  '103.241.12.89', '192.168.1.104', '45.112.35.21', '14.139.122.5', '115.240.90.134',
  '203.192.201.2', '182.75.12.234', '117.200.12.44', '122.160.2.19', '59.144.15.221',
  '198.51.100.42', '203.0.113.88', '192.0.2.146', '104.244.42.1', '185.190.140.5'
];
const DEVICES = ['Windows PC (Chrome)', 'MacBook (Safari)', 'Android App', 'iOS App', 'Linux Terminal', 'Unknown Agent'];

// Helper to get random item
const randomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

// Helper to get random number in range
const randomRange = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export function generateDemoData() {
  const transactions: Transaction[] = [];
  const cyberLogs: CyberLog[] = [];
  const fraudCases: FraudCase[] = [];
  const quantumEvents: QuantumEvent[] = [];

  // 1. Generate 1000 Transactions
  const now = new Date();
  for (let i = 1000; i >= 1; i--) {
    const customerName = CUSTOMERS[i % CUSTOMERS.length];
    const amount = i % 55 === 0 
      ? randomRange(500000, 2500000) // Occasional high-value
      : randomRange(2000, 150000);
    const paymentType = randomItem(PAYMENT_TYPES);
    const location = i % 12 === 0 ? 'Unknown/Proxy' : randomItem(LOCATIONS);
    const date = new Date(now.getTime() - i * 6 * 60000); // spread over several days
    
    // Calculate simulated risk score
    let riskScore = randomRange(5, 30);
    const reasons: string[] = [];
    
    if (amount > 700000) {
      riskScore += 25;
      reasons.push("High-Value Transfer");
    }
    if (location === 'Unknown/Proxy') {
      riskScore += 30;
      reasons.push("Anonymized Proxy / VPN Location");
    }
    if (i % 31 === 0) {
      riskScore += 20;
      reasons.push("Unknown Device Fingerprint");
    }
    if (i % 73 === 0) {
      riskScore += 15;
      reasons.push("High transaction frequency anomaly");
    }

    let status: Transaction['status'] = 'Approved';
    if (riskScore >= 75) {
      status = 'Blocked';
    } else if (riskScore >= 50) {
      status = 'Flagged';
    } else if (i % 99 === 0) {
      status = 'Declined';
    }

    transactions.push({
      id: `TXN-${100000 + i}`,
      customerName,
      amount,
      paymentType,
      location,
      status,
      riskScore: Math.min(riskScore, 100),
      timestamp: date.toISOString(),
      deviceUsed: randomItem(DEVICES),
      ipAddress: randomItem(IPS),
      reasons: reasons.length > 0 ? reasons : ["Normal behavioral profile matching"]
    });
  }

  // 2. Generate 300 Cybersecurity Logs
  const logCategories: CyberLog['category'][] = ['Firewall', 'Login Attempt', 'Endpoint', 'Malware', 'System'];
  for (let i = 300; i >= 1; i--) {
    const category = randomItem(logCategories);
    const date = new Date(now.getTime() - i * 20 * 60000);
    const userAffected = CUSTOMERS[i % CUSTOMERS.length];
    
    let event = '';
    let severity: CyberLog['severity'] = 'Low';
    let details = '';

    if (category === 'Firewall') {
      const ports = [22, 3389, 443, 80, 8080];
      const port = randomItem(ports);
      if (i % 7 === 0) {
        event = `Blocked SSH Brute Force attempt on Port ${port}`;
        severity = 'High';
        details = 'Firewall identified multiple SSH connections from a known malicious IP pool';
      } else if (i % 13 === 0) {
        event = `SQL Injection attempt blocked`;
        severity = 'Critical';
        details = `Attempt to inject malicious SELECT statement into public-facing '/api/transaction' endpoint`;
      } else {
        event = `Inbound Port Scan detected on Port ${port}`;
        severity = 'Medium';
        details = 'Inbound packet sweep identified targeting standard banking communication protocols';
      }
    } else if (category === 'Login Attempt') {
      if (i % 5 === 0) {
        event = `Failed password authentication - Account locked`;
        severity = 'High';
        details = `5 consecutive invalid password inputs recorded for customer profile ${userAffected}`;
      } else if (i % 11 === 0) {
        event = `Successful login from new device/location`;
        severity = 'Medium';
        details = `Login verified from non-standard IP subnet after multi-factor authentication pass`;
      } else {
        event = `Successful OAuth authentication session`;
        severity = 'Low';
        details = 'Customer session verified via retail mobile banking portal token exchange';
      }
    } else if (category === 'Endpoint') {
      if (i % 15 === 0) {
        event = `Unauthorized registry access blocked`;
        severity = 'High';
        details = `Endpoint security halted host registry override attempt on back-office teller terminal`;
      } else {
        event = `Removable USB storage drive detected`;
        severity = 'Low';
        details = 'Physical host endpoint agent recorded an encrypted corporate-approved flash media mount';
      }
    } else if (category === 'Malware') {
      if (i % 19 === 0) {
        event = `Trojan horse payload quarantined`;
        severity = 'Critical';
        details = 'Emotet malware variant matching signature #92401 captured in employee email attachment sandbox';
      } else {
        event = `Adware extension execution blocked`;
        severity = 'Medium';
        details = 'Browser protection agent neutralized a potentially unwanted program (PUP) in memory sandbox';
      }
    } else {
      event = `System resource depletion warning`;
      severity = 'Low';
      details = 'Mainframe virtual core partition 3 spiked to 88% capacity during batch clearance cycle';
    }

    cyberLogs.push({
      id: `SEC-${200000 + i}`,
      timestamp: date.toISOString(),
      event,
      category,
      sourceIp: randomItem(IPS),
      deviceId: `DEV-${500 + i}`,
      deviceType: randomItem(DEVICES),
      severity,
      userAffected,
      details
    });
  }

  // 3. Generate 50 Fraud Cases
  const fraudReasons = [
    "New Device Registration accompanied by instant large transfer request",
    "Rapid multiple transactions spanning Chennai and Tokyo in under 4 minutes (Impossible Velocity)",
    "Dormant bank account suddenly reactivated to transfer full balance via wire SWIFT",
    "Credential stuffing attack followed directly by UPI password change and high amount payout",
    "Physical ATM cash-out combined with simultaneous active online banking session access",
    "Unusually large ACH debit initiated from an unknown European clearinghouse provider",
    "Micro-deposit velocity pattern indicative of automated testing and phishing verification"
  ];

  const recommendations: FraudCase['recommendation'][] = [
    'Block Transaction', 'Freeze Account', 'Verify Identity', 'Monitor Alert'
  ];

  for (let i = 50; i >= 1; i--) {
    const customerName = CUSTOMERS[(i * 3) % CUSTOMERS.length];
    const amount = i % 3 === 0 
      ? randomRange(600000, 1500000) 
      : randomRange(80000, 450000);
    const reason = fraudReasons[i % fraudReasons.length];
    const riskScore = randomRange(65, 98);
    const recommendation = riskScore > 85 ? 'Block Transaction' : (riskScore > 75 ? 'Freeze Account' : 'Verify Identity');
    const date = new Date(now.getTime() - i * 3 * 3600000); // past 7 days
    
    fraudCases.push({
      id: `FRD-${300000 + i}`,
      customerName,
      amount,
      reason,
      riskScore,
      recommendation,
      status: i % 4 === 0 ? 'Pending' : (i % 4 === 1 ? 'Blocked' : (i % 4 === 2 ? 'Approved' : 'Investigating')),
      timestamp: date.toISOString(),
      details: `Advanced Behavioral Analysis Engine flagged this profile. Historical standard deviations: +6.4. Deviances: unusual geo-location subnet, speed of terminal connection, and sudden payload requests.`
    });
  }

  // 4. Generate 20 Quantum Risk Events
  const quantumIncidents = [
    { type: "RSA-1024 Legacy Encryption detected", rsa: 1024, tls: "TLS 1.0", file: "cust_stmt_backup.zip", typeFile: "Sensitive PDF Statement Archive" },
    { type: "RSA-1024 legacy payload handshake active", rsa: 1024, tls: "TLS 1.1", file: "credit_approvals_2026.rar", typeFile: "Encrypted credit reports archive" },
    { type: "Weak key exchange algorithm DH-1024 triggered", rsa: 1024, tls: "TLS 1.1", file: "core_database_dump.7z", typeFile: "Raw SQL ledger database dump" },
    { type: "Legacy SSL Connection established", rsa: 512, tls: "SSLv3", file: "executive_emails_export.pst", typeFile: "Executive communication logs" },
    { type: "Symmetric cipher downgrade attempt captured", rsa: 2048, tls: "TLS 1.0", file: "root_auth_keys.tar.gz", typeFile: "System private certificate keys" }
  ];

  for (let i = 20; i >= 1; i--) {
    const inc = quantumIncidents[i % quantumIncidents.length];
    const date = new Date(now.getTime() - i * 8 * 3600000);
    
    // Calculate risk score based on key size and sensitive files
    const sensitiveArchiveAccess = i % 2 === 0;
    const possibleHndlIndicator = i % 3 !== 0; // Harvest Now, Decrypt Later is highly likely if they download big archives
    let riskScore = 40;
    if (inc.rsa <= 1024) riskScore += 30;
    if (sensitiveArchiveAccess) riskScore += 15;
    if (possibleHndlIndicator) riskScore += 15;

    quantumEvents.push({
      id: `QTM-${400000 + i}`,
      timestamp: date.toISOString(),
      weakEncryptionType: inc.type,
      tlsVersion: inc.tls,
      rsaKeySize: inc.rsa,
      fileDownloaded: inc.file,
      fileType: inc.typeFile,
      sensitiveArchiveAccess,
      possibleHndlIndicator,
      riskScore,
      explanation: `Harvest Now, Decrypt Later (HNDL) alert. Adversaries are actively monitoring quantum-vulnerable TLS channels to record encrypted packets containing sensitive files (${inc.file}). These ciphertexts can be cracked in the future when cryptographically relevant quantum computers (CRQCs) become commercially viable. The use of legacy ${inc.tls} and small ${inc.rsa}-bit RSA keys presents an immediate compliance and national-level cybersecurity risk.`
    });
  }

  return {
    transactions,
    cyberLogs,
    fraudCases,
    quantumEvents
  };
}

// Fixed threat intelligence database as requested in Section 6
export const THREAT_INTELLIGENCE: ThreatIntel[] = [
  {
    id: "THR-001",
    threatName: "Distributed SSH Brute Force Network",
    category: "Brute Force",
    severity: "High",
    affectedUser: "Anil Mehta (Internal Admin Account)",
    confidence: 96,
    recommendedAction: "IP blacklisting and active directory lock",
    description: "Multi-layered external botnet trying to guess corporate active directory credentials. Halted automatically by endpoint block rules."
  },
  {
    id: "THR-002",
    threatName: "Automated Banking Token Stuffing",
    category: "Credential Stuffing",
    severity: "Critical",
    affectedUser: "Multiple Retail Client Portals (340 target accounts)",
    confidence: 98,
    recommendedAction: "Mandate immediate OTP / Multi-Factor recheck",
    description: "Known database breaches on public forums are being fed into banking log APIs to hijack valid sessions. IP subnets mapped to Russian proxy pools."
  },
  {
    id: "THR-003",
    threatName: "Pegasus-derivative Mobile Trojan Spyware",
    category: "Malware",
    severity: "Critical",
    affectedUser: "Executive Vice President (Board of Directors)",
    confidence: 89,
    recommendedAction: "Quarantine device, reset HSM certificates, revoke mobile access",
    description: "Heuristic virus signatures indicated a Zero-Click telemetry gatherer monitoring board communications from an VIP endpoint."
  },
  {
    id: "THR-004",
    threatName: "Spear-Phishing Campaign Targeting Clearing Personnel",
    category: "Phishing",
    severity: "Medium",
    affectedUser: "Sneha Rao (Clearing Officer)",
    confidence: 92,
    recommendedAction: "Enforce email sandbox quarantine, deploy employee testing run",
    description: "Email spoofing SWIFT wire confirmation with a hidden macro-embedded Excel sheet sent directly to payment team personnel."
  },
  {
    id: "THR-005",
    threatName: "Bulk Database Backup Extraction Detected",
    category: "Data Exfiltration",
    severity: "Critical",
    affectedUser: "Vikram Reddy (Lead DevOps Engineer)",
    confidence: 95,
    recommendedAction: "Instantly revoke credentials, freeze S3 database endpoints",
    description: "Encrypted multi-part TAR file holding client account balances was queried and pushed towards a non-allowlisted SFTP storage container."
  },
  {
    id: "THR-006",
    threatName: "Privileged Ledger Tampering Attempt",
    category: "Insider Threat",
    severity: "Critical",
    affectedUser: "Anil Mehta (Branch Operations Manager)",
    confidence: 97,
    recommendedAction: "Physical suspension, activate ledger hash audit checks",
    description: "Database modification trigger caught direct administrative edits on transactional history rows outside normal business reconciliation hours."
  }
];

// Seed activities
export const INITIAL_ACTIVITIES: Activity[] = [
  { id: 'ACT-1', time: '10:07', event: 'High Risk Alert: Impending Fraud blocked', severity: 'Critical', type: 'cyber' },
  { id: 'ACT-2', time: '10:06', event: '₹8,00,000 SWIFT Transfer Initiated', severity: 'High', type: 'transaction' },
  { id: 'ACT-3', time: '10:05', event: 'Login attempt from Unknown Agent (Device Red Flag)', severity: 'Medium', type: 'cyber' },
  { id: 'ACT-4', time: '10:02', event: 'Failed authentication login from new IP subnet', severity: 'Medium', type: 'cyber' },
  { id: 'ACT-5', time: '10:00', event: 'Login from Chennai Main Branch verified', severity: 'Low', type: 'cyber' }
];

// Helper to calculate AI Risk Score
export function calculateAiRiskScore(data: {
  hasUnknownDevice: boolean;
  hasNewLocation: boolean;
  amount: number;
  failedLoginAttempts: number;
  hasFirewallAlert: boolean;
  hasPoorDeviceReputation: boolean;
  isHighFrequency: boolean;
}) {
  let score = 10; // base score
  const reasons: string[] = [];

  if (data.hasUnknownDevice) {
    score += 20;
    reasons.push("Unknown Device Detected");
  }
  if (data.hasNewLocation) {
    score += 15;
    reasons.push("Login from Different Country / Location Deviation");
  }
  if (data.amount > 500000) {
    score += 25;
    reasons.push("Large Outbound Transaction Amount (> ₹5L)");
  }
  if (data.failedLoginAttempts > 2) {
    score += 20;
    reasons.push(`Multiple (${data.failedLoginAttempts}) Failed Login Attempts`);
  }
  if (data.hasFirewallAlert) {
    score += 15;
    reasons.push("Associated Port Scan / Firewall Anomaly Captured");
  }
  if (data.hasPoorDeviceReputation) {
    score += 10;
    reasons.push("Substandard Device Reputation / Proxy Node");
  }
  if (data.isHighFrequency) {
    score += 15;
    reasons.push("Impossible Transaction Frequency (Velocity Spike)");
  }

  score = Math.min(score, 100);

  let riskLevel: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
  if (score >= 85) riskLevel = 'Critical';
  else if (score >= 65) riskLevel = 'High';
  else if (score >= 40) riskLevel = 'Medium';

  return {
    score,
    riskLevel,
    reasons,
    confidence: score > 50 ? randomRange(85, 98) : randomRange(60, 84),
    suggestedAction: score >= 85 
      ? 'Freeze Account' 
      : score >= 65 
        ? 'Block Transaction' 
        : score >= 40 
          ? 'Verify Identity' 
          : 'Monitor Alert'
  };
}

// List of random triggers to inject for Live Monitoring simulation
const EVENT_TEMPLATES = [
  {
    type: 'cyber',
    event: 'New login session registered',
    category: 'Login Attempt',
    severity: 'Low',
    details: 'Customer profile loaded from authenticated mobile application token'
  },
  {
    type: 'cyber',
    event: 'Firewall Intrusion Blocked',
    category: 'Firewall',
    severity: 'High',
    details: 'SQL Injection signature #9201 intercepted on public retail gateway'
  },
  {
    type: 'transaction',
    event: 'New POS transaction',
    category: 'System',
    severity: 'Low',
    details: 'Client initialized grocery merchant debit swipe'
  },
  {
    type: 'cyber',
    event: 'Password Reset Request',
    category: 'Login Attempt',
    severity: 'Medium',
    details: 'OTP generated and verified via safe primary cellular network carrier'
  },
  {
    type: 'cyber',
    event: 'Device Registration',
    category: 'Endpoint',
    severity: 'Medium',
    details: 'New device hardware biometric signature added to active roster'
  },
  {
    type: 'transaction',
    event: 'Outbound SWIFT Wire Transfer',
    category: 'System',
    severity: 'High',
    details: 'Substantial high-risk commercial transaction routed through SWIFT gateway'
  }
];

export function generateLiveEvent(existingData: {
  transactions: Transaction[],
  cyberLogs: CyberLog[],
  fraudCases: FraudCase[],
  quantumEvents: QuantumEvent[],
  activities: Activity[]
}) {
  const template = randomItem(EVENT_TEMPLATES);
  const now = new Date();
  const customerName = randomItem(CUSTOMERS);
  const location = randomItem(LOCATIONS);
  const ipAddress = randomItem(IPS);
  const device = randomItem(DEVICES);
  const idSuffix = randomRange(1000, 9999);

  let newActivity: Activity = {
    id: `ACT-${idSuffix}`,
    time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    event: template.event,
    severity: template.severity as Activity['severity'],
    type: template.type
  };

  const updatedTransactions = [...existingData.transactions];
  const updatedCyberLogs = [...existingData.cyberLogs];
  const updatedFraudCases = [...existingData.fraudCases];
  const updatedQuantumEvents = [...existingData.quantumEvents];

  if (template.type === 'transaction') {
    const isLarge = template.event.includes('SWIFT') || Math.random() > 0.7;
    const amount = isLarge ? randomRange(600000, 1800000) : randomRange(1000, 100000);
    const txnId = `TXN-${idSuffix + 100000}`;
    
    let riskScore = isLarge ? randomRange(40, 85) : randomRange(5, 35);
    const reasons = ["Dynamic alert monitoring active"];
    if (isLarge) reasons.push("Transaction volume threshold exceeded (> ₹5,00,000)");
    
    const isFraud = isLarge && Math.random() > 0.5;
    if (isFraud) {
      riskScore = randomRange(80, 99);
      reasons.push("Unregistered hardware endpoint fingerprint");
      reasons.push("Impossible geographic velocity deviation");
    }

    const status = riskScore >= 80 ? 'Blocked' : (riskScore >= 50 ? 'Flagged' : 'Approved');

    const newTxn: Transaction = {
      id: txnId,
      customerName,
      amount,
      paymentType: isLarge ? 'SWIFT' : randomItem(PAYMENT_TYPES),
      location,
      status,
      riskScore,
      timestamp: now.toISOString(),
      deviceUsed: device,
      ipAddress,
      reasons
    };

    updatedTransactions.unshift(newTxn);
    newActivity.event = `${customerName}: ${status === 'Blocked' ? 'Blocked Blockbuster' : 'Completed'} transaction of ₹${amount.toLocaleString('en-IN')}`;
    newActivity.severity = status === 'Blocked' ? 'Critical' : (isLarge ? 'High' : 'Low');

    if (isFraud) {
      const newFraud: FraudCase = {
        id: `FRD-${idSuffix + 300000}`,
        customerName,
        amount,
        reason: "Simultaneous access velocity error with sudden device registration",
        riskScore,
        recommendation: riskScore > 90 ? 'Freeze Account' : 'Block Transaction',
        status: 'Pending',
        timestamp: now.toISOString(),
        details: `Live monitoring engine triggered anomalous score. The device fingerprint ${device} is not associated with ${customerName}'s profile. Threat database status: ACTIVE.`
      };
      updatedFraudCases.unshift(newFraud);
    }
  } else {
    // Cyber Log
    const cyberId = `SEC-${idSuffix + 200000}`;
    const newCyber: CyberLog = {
      id: cyberId,
      timestamp: now.toISOString(),
      event: `${template.event} targeting ${customerName}`,
      category: template.category as CyberLog['category'],
      sourceIp: ipAddress,
      deviceId: `DEV-${idSuffix}`,
      deviceType: device,
      severity: template.severity as CyberLog['severity'],
      userAffected: customerName,
      details: template.details
    };

    updatedCyberLogs.unshift(newCyber);
    newActivity.event = `${template.event}: User affected is ${customerName}`;

    // 15% chance of triggering quantum warning on system category downloads
    if (template.category === 'Endpoint' && Math.random() > 0.6) {
      const qtmId = `QTM-${idSuffix + 400000}`;
      const rsaSize = randomItem([512, 1024, 2048]);
      const isWeak = rsaSize <= 1024;
      const file = randomItem(["confidential_payouts.zip", "key_store_backup.tar.gz", "customer_kyc.7z"]);
      
      const newQuantum: QuantumEvent = {
        id: qtmId,
        timestamp: now.toISOString(),
        weakEncryptionType: isWeak ? `Weak RSA-${rsaSize} cipher handshake detected` : "Post-quantum migration compliance scan alert",
        tlsVersion: isWeak ? "TLS 1.0/1.1 (Insecure)" : "TLS 1.2 (Suboptimal)",
        rsaKeySize: rsaSize,
        fileDownloaded: file,
        fileType: "Highly confidential archive download",
        sensitiveArchiveAccess: true,
        possibleHndlIndicator: isWeak,
        riskScore: isWeak ? randomRange(70, 95) : randomRange(20, 45),
        explanation: `Automated live packet monitoring flagged a massive archives transfer (${file}) secured by a depreciated algorithm (RSA-${rsaSize}). This is a prime target for HNDL (Harvest Now Decrypt Later) operations.`
      };
      updatedQuantumEvents.unshift(newQuantum);
      
      newActivity.event = `QUANTUM COMPLIANCE RED FLAG: Weak RSA-${rsaSize} TLS cipher used by ${customerName}`;
      newActivity.severity = isWeak ? 'Critical' : 'Medium';
    }
  }

  const updatedActivities = [newActivity, ...existingData.activities].slice(0, 50);

  return {
    transactions: updatedTransactions,
    cyberLogs: updatedCyberLogs,
    fraudCases: updatedFraudCases,
    quantumEvents: updatedQuantumEvents,
    activities: updatedActivities
  };
}
