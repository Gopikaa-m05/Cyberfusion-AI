import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: AI Explainer
  app.post("/api/explain", async (req, res) => {
    const { event, category, amount, location, ipAddress, deviceUsed, weakEncryptionType, tlsVersion, rsaKeySize, reasons, type } = req.body;

    console.log("Received AI audit request for type:", type);

    // Initialize Google GenAI if key is present
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const ai = new GoogleGenAI({
          apiKey: apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });

        const prompt = `
          You are the CyberFusion AI Security Operations Center (SOC) expert analyst for a premier global bank.
          Analyze this critical threat event and provide an explainable AI audit.

          [EVENT SUMMARY]
          - Threat Type: ${type}
          - Category / Title: ${category || 'Security Incident'}
          - Primary Indicator: ${event || 'Anomalous Activity'}
          ${amount ? `- Affected Amount: ₹${amount.toLocaleString('en-IN')}` : ''}
          ${location ? `- Logged Location: ${location}` : ''}
          ${ipAddress ? `- IP Address: ${ipAddress}` : ''}
          ${deviceUsed ? `- User Device: ${deviceUsed}` : ''}
          ${weakEncryptionType ? `- Cipher Issue: ${weakEncryptionType} (${tlsVersion || 'Unknown TLS'}, RSA Key: ${rsaKeySize || 'Unknown'} bits)` : ''}
          ${reasons && reasons.length ? `- Secondary Risk Indicators: ${reasons.join(', ')}` : ''}

          Return a JSON object containing the exact following properties:
          1. "riskScore": an integer between 0 and 100
          2. "riskLevel": one of "Low", "Medium", "High", "Critical"
          3. "confidence": an integer between 60 and 99 representing your AI confidence percentage
          4. "reasons": an array of strings detailing the specific security & behavioral correlations (exactly 3 or 4 points)
          5. "recommenedAction": one of "Freeze Account", "Block Transaction", "Verify Identity", "Monitor Alert"
          6. "narrative": a string (3-4 sentences) summarizing the attack scenario, the threat actor's intent, and the quantum / cyber-physical consequences if ignored.
        `;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          }
        });

        const text = response.text || "{}";
        const result = JSON.parse(text);
        return res.json({ success: true, aiGenerated: true, data: result });
      } catch (err) {
        console.error("Gemini API Error, falling back to local simulation:", err);
      }
    }

    // Local procedural fallback if no API key or error
    let riskScore = 40;
    let riskLevel: 'Low' | 'Medium' | 'High' | 'Critical' = 'Medium';
    let reasonsList: string[] = [];
    let action: 'Freeze Account' | 'Block Transaction' | 'Verify Identity' | 'Monitor Alert' = 'Verify Identity';
    let narrative = '';

    if (type === 'quantum') {
      riskScore = rsaKeySize && rsaKeySize <= 1024 ? 90 : 65;
      riskLevel = riskScore >= 85 ? 'Critical' : 'High';
      reasonsList = [
        `Quantum Vulnerable Cryptography: Use of legacy RSA-${rsaKeySize || 1024} is highly susceptible to Shor's algorithm.`,
        `Harvest Now Decrypt Later (HNDL) Threat: Eavesdroppers recording files like '${weakEncryptionType || 'ledger archive'}' for future decryptions.`,
        `Outdated TLS Session Negotiation: Session handshake negotiated on ${tlsVersion || 'SSL/TLS legacy channels'} allowing downgrade replay injections.`
      ];
      action = 'Verify Identity';
      narrative = `A packet capture warning was flagged for legacy cryptographic handshakes on sensitive archives (${weakEncryptionType || 'system file'}). Cyber threat intelligence confirms adversarial states are actively saving bank traffic records to crack when cryptographically relevant quantum hardware matures. Prompt migration to Post-Quantum Cryptography (PQC) like ML-KEM is strongly advised.`;
    } else if (type === 'fraud' || amount > 500000) {
      riskScore = amount > 1000000 ? 94 : 82;
      riskLevel = riskScore >= 85 ? 'Critical' : 'High';
      reasonsList = [
        `Extreme High-Value Withdrawal: Sudden transfer command of ₹${(amount || 800000).toLocaleString('en-IN')} exceeding customer historical limits.`,
        `Anomalous Access Subnet: Session initiated from device fingerprint ${deviceUsed || 'Android device'} in ${location || 'Chennai'}.`,
        `Security Anomaly Precedents: Unverified hardware signature matched with concurrent login failures elsewhere.`
      ];
      action = riskScore >= 90 ? 'Freeze Account' : 'Block Transaction';
      narrative = `Severe banking behavioral alert triggered. The financial transaction deviates by +5.2 standard deviations from normal patterns. The pairing of a high-value transfer with a newly registered browser footprint suggests direct credential theft or phishing validation override. Interdiction of clearing processing has been initiated.`;
    } else {
      riskScore = 75;
      riskLevel = 'High';
      reasonsList = [
        `Anomalous sequence of network telemetry events from known malicious hosting IPs.`,
        `Physical endpoint system alerts suggesting unauthorized privilege escalation attempts.`,
        `Firewall rule interceptions mapping retail ledger databases.`
      ];
      action = 'Block Transaction';
      narrative = `Correlation algorithms aligned firewall blocking activities with physical back-office endpoints logs. Multiple probing packets indicate network scanning, which could precede lateral movement or active folder traversal. System credentials have been automatically suspended pending secondary out-of-band verification.`;
    }

    res.json({
      success: true,
      aiGenerated: false,
      data: {
        riskScore,
        riskLevel,
        confidence: randomRange(82, 97),
        reasons: reasonsList,
        recommenedAction: action,
        narrative
      }
    });
  });

  function randomRange(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
