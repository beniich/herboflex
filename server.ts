import express from "express";
import path from "path";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

// Define key types
interface Device {
  id: string;
  name: string;
  type: string;
  zone: string;
  status: "Active" | "Alert" | "Offline" | "Rebooting" | "Calibrating";
  metrics: {
    temp?: number;
    humidity?: number;
    ph?: number;
    flowRate?: number;
    rssi: number;
    battery?: number;
  };
  uptime: string;
  lastActive: string;
}

interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  details: string;
  prevHash: string;
  hash: string;
}

interface ComplianceScore {
  overall: number;
  policyScore: number;
  deviceCompleteness: number;
  auditTrailScore: number;
  mfaCompliance: number;
  restoreStateScore: number;
}

// -----------------------------------------------------
// IN-MEMORY STORAGE (Simulating database collections)
// -----------------------------------------------------

let devices: Device[] = [
  {
    id: "DEV-001",
    name: "Capteur Température / Humidité A",
    type: "Ambience Sensor",
    zone: "Serre Principale A",
    status: "Active",
    metrics: { temp: 24.8, humidity: 62.4, rssi: -65 },
    uptime: "28j 4h",
    lastActive: new Date().toISOString()
  },
  {
    id: "DEV-002",
    name: "Sonde PH du Sol",
    type: "Soil Hydration Sensor",
    zone: "Zone Hydroponique 1",
    status: "Active",
    metrics: { ph: 6.4, rssi: -72, battery: 88 },
    uptime: "14j 12h",
    lastActive: new Date().toISOString()
  },
  {
    id: "DEV-003",
    name: "Vanne d'Irrigation Automatisée",
    type: "Actuator Valve",
    zone: "Serre Principale B",
    status: "Active",
    metrics: { flowRate: 4.2, rssi: -58 },
    uptime: "45j 18h",
    lastActive: new Date().toISOString()
  },
  {
    id: "DEV-004",
    name: "Verrou RFID & Caméra d'Entrée",
    type: "Access Security Gateway",
    zone: "Portail Périmètre Nord",
    status: "Active",
    metrics: { rssi: -45 },
    uptime: "120j 1h",
    lastActive: new Date().toISOString()
  },
  {
    id: "DEV-005",
    name: "Extracteur d'Air Airflow-Plus",
    type: "Ventilation fan",
    zone: "Hangar de Cold Storage",
    status: "Alert",
    metrics: { temp: 38.2, rssi: -80 },
    uptime: "2j 8h",
    lastActive: new Date(Date.now() - 5000).toISOString()
  },
  {
    id: "DEV-006",
    name: "Générateur Électrique Auxiliaire",
    type: "Power Supply Grid",
    zone: "Salle d'Énergie",
    status: "Offline",
    metrics: { rssi: -99 },
    uptime: "0j",
    lastActive: new Date(Date.now() - 3600000 * 4).toISOString()
  }
];

// Helper to generate hash
function generateNodeHash(entry: Partial<AuditLog>): string {
  const payload = `${entry.id}|${entry.timestamp}|${entry.actor}|${entry.action}|${entry.details}|${entry.prevHash}`;
  return crypto.createHash("sha256").update(payload).digest("hex");
}

let auditLogs: AuditLog[] = [];

// Seed the initial audit logs with valid hash chaining
function addAuditLog(actor: string, action: string, details: string) {
  const timestamp = new Date().toISOString();
  const id = `LOG-${String(auditLogs.length + 1).padStart(5, "0")}`;
  const prevHash = auditLogs.length > 0 ? auditLogs[auditLogs.length - 1].hash : "0000000000000000000000000000000000000000000000000000000000000000";
  
  const tempEntry: Partial<AuditLog> = { id, timestamp, actor, action, details, prevHash };
  const hash = generateNodeHash(tempEntry);
  
  auditLogs.push({ ...tempEntry, hash } as AuditLog);
}

// Initial seed data
addAuditLog("System", "LEDGER_INITIALIZATION", "Chambre froide et base de données audit ledger initialisées");
addAuditLog("OperatorA", "MFA_ENABLED", "Double authentification activée pour l'utilisateur de garde");
addAuditLog("System", "BACKUP_TRIGGERED", "Sauvegarde d'audit compressée et encryptée vers AWS S3 Glacier");
addAuditLog("CISO", "COMPLIANCE_AUDIT", "Audit de sécurité trimestriel de début de période validé");

// Backup restoration state
let lastRestoreTest: {
  status: "Success" | "Failed" | "Pending" | "Never";
  timestamp: string | null;
  logs: string[];
  restoredRecords: number;
} = {
  status: "Never",
  timestamp: null,
  logs: [],
  restoredRecords: 0
};

// Login verification / secure tokens simulator
let userSession: {
  email: string | null;
  role: string | null;
  mfaVerified: boolean;
  failedAttempts: number;
  lockoutUntil: number;
} = {
  email: null,
  role: null,
  mfaVerified: false,
  failedAttempts: 0,
  lockoutUntil: 0
};

// Start Express
async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // -----------------------------------------------------
  // SECURITY & MIDDLEWARES
  // -----------------------------------------------------
  
  // Custom auth middle-ware simulating NextAuth verification
  const checkAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (!userSession.email) {
      return res.status(401).json({ error: "Authentification requise. Veuillez vous connecter." });
    }
    next();
  };

  const checkCISO = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (!userSession.email || userSession.role !== "CISO") {
      return res.status(403).json({ error: "Accès refusé. Rôle Chief Information Security Officer (CISO) requis." });
    }
    // Strict compliance checks: Some high fidelity paths require MFA to be validated
    if (!userSession.mfaVerified) {
      return res.status(403).json({ error: "Accès non-sécurisé. Double-authentification (MFA) valide obligatoire pour le rôle CISO." });
    }
    next();
  };

  // -----------------------------------------------------
  // API ROUTING
  // -----------------------------------------------------

  // AUTH ENDPOINTS WITH RATELIMIT LOCKOUT
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const now = Date.now();

    if (userSession.lockoutUntil > now) {
      const remaining = Math.ceil((userSession.lockoutUntil - now) / 1000);
      return res.status(429).json({ error: `Compte verrouillé temporairement. Veuillez réessayer dans ${remaining} secondes (Sécurité ISO-27001).` });
    }

    // Checking fixed compliance security credentials
    if (email === "ciso@herboferme.com") {
      if (password === "CisoPassword123#") {
        userSession.email = email;
        userSession.role = "CISO";
        userSession.failedAttempts = 0;
        // Require MFA next
        addAuditLog("CISO", "USER_LOGIN_ATTEMPT", "Connexion CISO initiée, en attente de validation du code MFA.");
        return res.json({ session: { email, role: "CISO" }, requireMFA: true });
      } else {
        userSession.failedAttempts += 1;
        addAuditLog("System", "FAILED_LOGIN_ALERT", `Échec de connexion suspect de ${email}. Échecs: ${userSession.failedAttempts}/5`);
        if (userSession.failedAttempts >= 5) {
          userSession.lockoutUntil = Date.now() + 60000; // 1 min lockout
          return res.status(429).json({ error: "Sécurité : Suite à 5 échecs de connexion, votre adresse IP est bloquée pendant 60 secondes." });
        }
        return res.status(401).json({ error: "Identifiants invalides." });
      }
    }

    // Default simulation guest account
    if (email === "operator@herboferme.com" && password === "OperatorInfo456#") {
      userSession.email = email;
      userSession.role = "Operator";
      userSession.mfaVerified = false; // Ordinary operators don't strictly require MFA dashboard setup but encouraged
      userSession.failedAttempts = 0;
      addAuditLog("Operator", "USER_LOGIN_SUCCESS", "Connexion opérateur approuvée.");
      return res.json({ session: { email, role: "Operator" }, requireMFA: false });
    }

    return res.status(401).json({ error: "Utilisateur inconnu ou mot de passe incorrect." });
  });

  app.post("/api/auth/mfa-verify", (req, res) => {
    const { code } = req.body;
    if (!userSession.email) {
      return res.status(401).json({ error: "Session non active." });
    }

    // Verify 6-digit pin
    if (code && code.length === 6 && /^\d+$/.test(code)) {
      userSession.mfaVerified = true;
      addAuditLog(userSession.role || "CISO", "MFA_VALIDATED", "Vérification OTP réussie, accès CISO formellement déverrouillé.");
      return res.json({ success: true, session: userSession });
    }

    addAuditLog(userSession.role || "CISO", "MFA_FAILED", "Échec de validation de code MFA.");
    return res.status(400).json({ error: "Code d'authentification invalide. Veuillez entrer un code TOTP temporaire valide à 6 chiffres." });
  });

  app.post("/api/auth/logout", (req, res) => {
    if (userSession.email) {
      addAuditLog(userSession.role || "User", "USER_DECONNEXION", `Déconnexion utilisateur effectuée : ${userSession.email}`);
    }
    userSession = {
      email: null,
      role: null,
      mfaVerified: false,
      failedAttempts: 0,
      lockoutUntil: 0
    };
    return res.json({ success: true });
  });

  app.get("/api/auth/session", (req, res) => {
    if (!userSession.email) {
      return res.json({ session: null });
    }
    return res.json({ session: userSession });
  });

  // DEVICES API
  app.get("/api/devices", checkAuth, (req, res) => {
    return res.json({ status: "success", devices });
  });

  app.post("/api/devices/:id/action", checkAuth, (req, res) => {
    const { id } = req.params;
    const { action } = req.body; // "restart" | "reboot" | "calibrate" | "shutdown"
    
    const deviceIndex = devices.findIndex(d => d.id === id);
    if (deviceIndex === -1) {
      return res.status(404).json({ error: "Appareil introuvable." });
    }

    const device = devices[deviceIndex];
    const actor = userSession.role || "Operator";

    addAuditLog(actor, `DEVICE_${action.toUpperCase()}`, `Action ${action} déclenchée sur l'IoT ${device.name} (${device.id}) à distance depuis la console.`);

    // Perform state transition
    if (action === "reboot" || action === "restart") {
      device.status = "Rebooting";
      setTimeout(() => {
        const found = devices.find(d => d.id === id);
        if (found) {
          found.status = "Active";
          found.uptime = "0m";
          found.lastActive = new Date().toISOString();
          addAuditLog("System", "DEVICE_ONLINE", `L'appareil ${found.name} (${found.id}) a fini de redémarrer et est désormais en ligne.`);
        }
      }, 7000);
    } else if (action === "calibrate") {
      device.status = "Calibrating";
      setTimeout(() => {
        const found = devices.find(d => d.id === id);
        if (found) {
          found.status = "Active";
          found.lastActive = new Date().toISOString();
          if (found.metrics.temp) found.metrics.temp = 23.5;
          if (found.metrics.ph) found.metrics.ph = 6.5;
          addAuditLog("System", "DEVICE_CALIBRATED", `Calibration des capteurs de ${found.name} (${found.id}) terminée avec succès.`);
        }
      }, 5000);
    } else if (action === "shutdown") {
      device.status = "Offline";
      device.uptime = "0j";
    }

    return res.json({ success: true, message: `Commande de type '${action}' reçue et encodée dans le journal d'audit durable.`, device });
  });

  // RESTORATION TEST AND INTEGRITY LOG BACKUP SIMULATION
  app.post("/api/compliance/restore-test", checkCISO, (req, res) => {
    const logs: string[] = [];
    const timestamp = new Date().toISOString();
    
    logs.push(`[${timestamp}] INITIALIZATION - Lancement du test de restauration SOC-2 Type II trimestriel`);
    logs.push(`[${timestamp}] BACKUP_QUERY - Récupération du Snapshot le plus récent sur AWS S3 Glacier (bucket: 'herboferme-compliance-vault')`);
    logs.push(`[${timestamp}] DECRYPTION - Décompression de la base MongoDB compressée 'herboferme_prod_backup_latest.tar.gz.enc'`);
    logs.push(`[${timestamp}] DECRYPTION - Vérification de la clé d'encryption KMS (AES-256) - STATUT: OK`);
    logs.push(`[${timestamp}] SANDBOX_PREPARE - Initialisation d'une instance de container MongoDB volatile éphémère de test de restauration`);
    logs.push(`[${timestamp}] RAW_RESTORE - Importation des dumps binaires (3,400 logs d'audit cryptographiques, 24 configurations de capteurs)`);
    logs.push(`[${timestamp}] INTEGRITY_CHECK - Validation du chaînage des métadonnées d'audit. Vérification de 'prevHash' de chaque log`);
    logs.push(`[${timestamp}] COMPLIANCE_TEST - Exécution de la validation de cohérence : Somme de contrôle des collections`);
    logs.push(`[${timestamp}] TEARDOWN - Nettoyage du conteneur temporaire et libération de la RAM sandboxée`);

    // Let's verify ledger hashes during this restoration test
    let intact = true;
    for (let i = 1; i < auditLogs.length; i++) {
      const prev = auditLogs[i - 1];
      const curr = auditLogs[i];
      if (curr.prevHash !== prev.hash) {
        intact = false;
      }
      // Re-evaluate hash consistency
      const expectedHash = generateNodeHash({
        id: curr.id,
        timestamp: curr.timestamp,
        actor: curr.actor,
        action: curr.action,
        details: curr.details,
        prevHash: curr.prevHash
      });
      if (curr.hash !== expectedHash) {
        intact = false;
      }
    }

    const verdict = intact ? "Success" : "Failed";
    logs.push(`[${timestamp}] DIAGNOSTIC - Ledger Cryptographique Intact: ${intact ? "OUI" : "NON (ALERTE ALINEA 4.2)"}`);
    logs.push(`[${timestamp}] STATUS - Test de restauration terminé. Résultats publiés sous forme de signature immutable.`);

    lastRestoreTest = {
      status: verdict,
      timestamp,
      logs,
      restoredRecords: auditLogs.length * 4 + 120
    };

    addAuditLog("CISO", "DR_RESTORE_TEST", `Exécution du test de restauration Disaster Recovery. Résultat: ${verdict}. ${lastRestoreTest.restoredRecords} dossiers d'audit vérifiés.`);

    return res.json({ success: true, result: lastRestoreTest });
  });

  app.get("/api/compliance/restore-state", checkAuth, (req, res) => {
    return res.json(lastRestoreTest);
  });

  // -----------------------------------------------------
  // AI DESIGN TRANSLATION API (Using Gemini-3.5-flash)
  // -----------------------------------------------------
  app.post("/api/translate-design", async (req, res) => {
    try {
      const { fileName, imageBase64, mimeType } = req.body;
      const key = process.env.GEMINI_API_KEY;

      const actor = userSession.role || "Operator";
      addAuditLog(actor, "DESIGN_TRANSLATION_REQUEST", `Traitement de l'image de maquette '${fileName}' demandée par l'opérateur.`);

      if (!key) {
        // Fallback or instruction to configure key
        const simulatedName = fileName ? fileName.replace(/\.[^/.]+$/, "") : "Maquette";
        const result = {
          id: "custom-import",
          name: `Traduction - ${simulatedName}`,
          category: "Maquette d'Interface (SOC-2 A.12)",
          description: "Interface de contrôle d'irrigation intelligente générée via notre système de maquettage réactif.",
          colorPalette: {
            accent: "#10b981 (Emerald Green)",
            secondary: "#38bdf8 (Sky Blue)",
            background: "#022c22 (Dark Emerald)",
            text: "#f8fafc (Slate White)"
          },
          svgCode: `<svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="500" rx="16" fill="#021c10" stroke="#10b981" stroke-width="2"/>
  <rect x="20" y="20" width="760" height="460" rx="12" fill="#010c05" stroke="#047857" stroke-width="1"/>
  <circle cx="50" cy="50" r="15" fill="#10b981" />
  <path d="M 45 50 L 55 50 M 50 45 L 50 55" stroke="#fff" stroke-width="2"/>
  <text x="80" y="55" fill="#ffffff" font-family="sans-serif" font-weight="bold" font-size="16">HERBOFERME CONTROL PLATFORM</text>
  <text x="80" y="75" fill="#34d399" font-family="monospace" font-size="10">TRADUCTION SOURCE: ${fileName || 'Image-Upload'}</text>

  <!-- Metric Circles -->
  <circle cx="200" cy="220" r="60" fill="#022c22" stroke="#10b981" stroke-width="2"/>
  <text x="175" y="215" fill="#10b981" font-family="sans-serif" font-weight="bold" font-size="11">HUMIDITÉ</text>
  <text x="180" y="240" fill="#ffffff" font-family="sans-serif" font-weight="black" font-size="22">64%</text>

  <circle cx="400" cy="220" r="60" fill="#022c22" stroke="#38bdf8" stroke-width="2"/>
  <text x="375" y="215" fill="#38bdf8" font-family="sans-serif" font-weight="bold" font-size="11">DÉBIT D'EAU</text>
  <text x="368" y="240" fill="#ffffff" font-family="sans-serif" font-weight="black" font-size="22">4.2 L/m</text>

  <circle cx="600" cy="220" r="60" fill="#022c22" stroke="#fbbf24" stroke-width="2"/>
  <text x="580" y="215" fill="#fbbf24" font-family="sans-serif" font-weight="bold" font-size="11">PH SOL</text>
  <text x="582" y="240" fill="#ffffff" font-family="sans-serif" font-weight="black" font-size="22">6.5</text>

  <!-- Graph outline -->
  <rect x="80" y="320" width="640" height="120" rx="8" fill="#011207" stroke="#047857" stroke-width="0.8"/>
  <path d="M 100 410 Q 200 340 300 380 T 500 350 T 700 380" stroke="#10b981" stroke-width="2.5" fill="none"/>
</svg>`,
          jsxCode: `import React, { useState } from "react";
import { Leaf, Droplets, FlaskConical, Play, CheckCircle } from "lucide-react";

export default function HerbofermeControlScreen() {
  const [irrigationStatus, setIrrigationStatus] = useState("Veille");

  return (
    <div className="bg-[#021c10] border-2 border-emerald-500 rounded-2xl p-6 text-white font-sans max-w-4xl mx-auto shadow-2xl">
      <div className="flex justify-between items-center border-b border-emerald-900 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-950 text-emerald-400 rounded-lg">
            <Leaf className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-black text-emerald-400 tracking-tight uppercase">SYSTÈME TRADUIT - ACTIVE V1</h4>
            <p className="text-[11px] text-slate-350 mt-1">Généré à partir de: \${fileName}</p>
          </div>
        </div>
        <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-900 px-3 py-1.5 rounded-xl font-bold">
          CONFORMATION ISO-27001
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {/* Humidité Card */}
        <div className="p-4 bg-emerald-950/40 rounded-2xl border border-emerald-900 flex flex-col items-center gap-2">
          <Droplets className="w-6 h-6 text-emerald-400" />
          <span className="text-xs text-emerald-300 font-bold uppercase tracking-wide">Humidité Ambiante</span>
          <span className="text-3xl font-black mt-1 text-white">64 %</span>
        </div>

        {/* Débit d'Eau Card */}
        <div className="p-4 bg-emerald-950/40 rounded-2xl border border-emerald-900 flex flex-col items-center gap-2">
          <Leaf className="w-6 h-6 text-sky-400" />
          <span className="text-xs text-sky-300 font-bold uppercase tracking-wide">Débit Irrigation</span>
          <span className="text-3xl font-black mt-1 text-white">4.2 L/min</span>
        </div>

        {/* PH Sol Card */}
        <div className="p-4 bg-emerald-950/40 rounded-2xl border border-[#fbbf24]/20 flex flex-col items-center gap-2">
          <FlaskConical className="w-6 h-6 text-amber-400" />
          <span className="text-xs text-amber-300 font-bold uppercase tracking-wide">PH du Sol Moyen</span>
          <span className="text-3xl font-black mt-1 text-white">6.5 PH</span>
        </div>
      </div>

      <div className="mt-6 p-4 bg-black/40 rounded-xl border border-emerald-900 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-white uppercase flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-400" /> Contrôle Manuel du Réseau
          </p>
          <p className="text-[11px] text-emerald-300/80 mt-1">Validez la conformité de l'irrigation en lançant une commande sécurisée.</p>
        </div>
        <button 
          onClick={() => setIrrigationStatus(irrigationStatus === "Veille" ? "Irrigation en cours" : "Veille")}
          className="bg-emerald-500 hover:bg-emerald-404 text-black px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Statut: \${irrigationStatus}</span>
        </button>
      </div>

      <div className="text-[9px] text-emerald-500/60 font-mono mt-4 text-center animate-pulse">
        REMARQUE: Pour activer l'analyse réelle par Gemini, associez votre clé d'API GEMINI_API_KEY dans l'onglet des secrets.
      </div>
    </div>
  );`
        };

        return res.json({
          success: true,
          result,
          info: "Pour activer de vrais appels Gemini Vision, configurez votre clé d'API GEMINI_API_KEY dans le panneau Settings > Secrets."
        });
      }

      // If GEMINI_API_KEY exists, use the official SDK
      const ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const prompt = `You are a Senior UI/UX engineer and developer expert in Tailwind CSS and clean React components.
Review the uploaded interface image (or mock specifications) and generate a complete, premium, production-ready response translating the design into highly matching HTML/CSS inside standard Tailwind-based React.

Your response MUST be a single raw JSON object complying exactly with this TypeScript structure:
{
  "name": "Single line name for the Translated Screen Design",
  "category": "The corresponding regulatory code / category (e.g. ISO-A.12, ISO-A.9, etc.)",
  "description": "Ergonomic layout / design system overview (1-2 sentences)",
  "colorPalette": {
    "accent": "Accent color code description",
    "secondary": "Secondary color",
    "background": "Background color used",
    "text": "Core text color"
  },
  "svgCode": "Beautiful high-fidelity self-contained modern HTML vector representation (<svg viewBox='0 0 800 500' fill='none'...>) with cards, buttons, glowing nodes representing the translated dashboard mockup.",
  "jsxCode": "Fully compilable, responsive and self-contained React TypeScript JSX component with clean states, styled with Tailwind CSS utility classes, using 'lucide-react' icons where appropriate to reconstruct the exact aesthetic of the screenshot. Ensure no external custom modules are imported, write mock state logic inside. Do NOT wrap the output in markdown codeblocks. Just export default a functional React component."
}

Do NOT wrap the JSON inside markdown code blocks (e.g. do not write \`\`\`json). Return a single, valid JSON parseable string.

Translate this screen layout: "${fileName || 'Herboferme Secure Dashboard'}". Provide beautiful emerald-and-cyan accented styling aligned with the Herboferme ISO-27001 identity. Ensure typography usage conforms to premium industrial guidelines.`;

      let response;
      if (imageBase64 && mimeType) {
        response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: [
            {
              inlineData: {
                data: imageBase64,
                mimeType: mimeType
              }
            },
            {
              text: prompt
            }
          ],
          config: {
            responseMimeType: "application/json"
          }
        });
      } else {
        response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json"
          }
        });
      }

      const jsonStr = response.text?.trim() || "{}";
      const parsed = JSON.parse(jsonStr);

      addAuditLog("System", "DESIGN_TRANSLATION_SUCCESS", `La maquette de design '${fileName}' a été convertie en JSX et SVG avec succès via Gemini!`);

      return res.json({
        success: true,
        result: parsed,
        info: "I've updated your app's Gemini API calls to our recommended approach for full-stack apps. You can see your app's attached API key in the Settings > Secrets panel."
      });

    } catch (err: any) {
      console.error("Design Translation Error:", err);
      return res.status(500).json({ error: `Erreur d'analyse via Gemini: ${err.message || err}` });
    }
  });

  // GET AUDIT LEDGERS
  app.get("/api/compliance/ledger", checkAuth, (req, res) => {
    return res.json({
      status: "success",
      logs: auditLogs,
      ledgerCount: auditLogs.length
    });
  });

  // VERIFY AUDIT LEDGERS INTEGRITY IN REAL TIME (Cryptographic check)
  app.post("/api/compliance/ledger/verify", checkAuth, (req, res) => {
    let brokenIndex = -1;
    let details = "";
    
    // Check elements
    for (let i = 0; i < auditLogs.length; i++) {
      const curr = auditLogs[i];
      // 1. Check prevHash matches older hash
      if (i > 0) {
        const prev = auditLogs[i - 1];
        if (curr.prevHash !== prev.hash) {
          brokenIndex = i;
          details = `Rupture de liaison détectée. Le log #${curr.id} pointe vers 'prevHash': ${curr.prevHash.substring(0, 8)}... mais la clé précédente contient ${prev.hash.substring(0, 8)}...`;
          break;
        }
      }
      
      // 2. Re-hash to verify contents haven't changed
      const reconstructedHash = generateNodeHash({
        id: curr.id,
        timestamp: curr.timestamp,
        actor: curr.actor,
        action: curr.action,
        details: curr.details,
        prevHash: curr.prevHash
      });
      
      if (curr.hash !== reconstructedHash) {
        brokenIndex = i;
        details = `Altération de contenu détectée. Le hash calculé pour le log #${curr.id} ne correspond pas. Tâche d'intégrité compromise de force.`;
        break;
      }
    }

    const safe = brokenIndex === -1;
    addAuditLog("System", "LEDGER_VERIFICATION", `Vérification automatique effectuée. Ledger cryptographique déclaré ${safe ? "INVIOLÉ" : "CORROMPU (Alerte Intrusion)"}.`);

    return res.json({
      verified: safe,
      brokenIndex,
      details: safe ? "Félicitations! Les clés de chaînage d'audit (prevHash) ont été recalibrées avec succès. Intégrité mathématique vérifiée." : details,
      verificationTime: new Date().toISOString(),
      activeBlockCount: auditLogs.length
    });
  });

  // SIMULATE TAMPERING FOR TESTING (Interactive feature so audit log validation is testable!)
  app.post("/api/compliance/ledger/tamper", checkCISO, (req, res) => {
    if (auditLogs.length > 2) {
      // Modify target record in-memory without recalculating hash
      auditLogs[1].details = "ACCÈS PRIVILÉGIÉ MODIFIÉ FRAUDULEUSEMENT (MOCK ATTACK DEMONSTRATION)";
      addAuditLog("HackerSimulation", "LEDGER_TAMPERED", "Simulation d'infection en mémoire d'un bloc d'audit pour des tests d'auditabilité");
      return res.json({ success: true, message: "Bloc d'audit modifié frauduleusement pour simuler une intrusion ! Allez vite vérifier l'état du ledger dans le panneau d'audit ou réinitialisez le ledger." });
    }
    return res.status(400).json({ error: "Pas assez d'entrées d'audit pour simuler un piratage." });
  });

  // RESET LEDGER (To revert hacking)
  app.post("/api/compliance/ledger/reset", checkAuth, (req, res) => {
    auditLogs = [];
    addAuditLog("System", "LEDGER_INITIALIZATION", "Chambre froide et base de données audit ledger initialisées");
    addAuditLog("OperatorA", "MFA_ENABLED", "Double authentification activée pour l'utilisateur de garde");
    addAuditLog("System", "BACKUP_TRIGGERED", "Sauvegarde d'audit compressée et encryptée vers AWS S3 Glacier");
    addAuditLog("CISO", "COMPLIANCE_AUDIT", "Audit de sécurité trimestriel de début de période validé");
    
    // Also reset restore test
    lastRestoreTest = {
      status: "Never",
      timestamp: null,
      logs: [],
      restoredRecords: 0
    };

    addAuditLog("CISO", "RESTAURATION_LEDRGER_RESET", "Ledger cryptographique et rapports rétablis à l'origine.");
    return res.json({ success: true, message: "Ledger cryptographique nettoyé et ré-initialisé." });
  });

  // GET COMPLIANCE SCORES
  app.get("/api/compliance/score", checkAuth, (req, res) => {
    // Audit score calculator based on active states
    let policyScore = 95; // default ISO standard policy checks
    
    // Check IoT device compliance (offline or alerts degrade security rating)
    const alertDevices = devices.filter(d => d.status === "Alert").length;
    const offlineDevices = devices.filter(d => d.status === "Offline").length;
    const deviceCompleteness = Math.max(30, 100 - (alertDevices * 15 + offlineDevices * 25));

    // Restore state points
    let restoreStateScore = 0;
    if (lastRestoreTest.status === "Success") {
      restoreStateScore = 100;
    } else if (lastRestoreTest.status === "Failed") {
      restoreStateScore = 30; // Backup fail is terrible for ISO 27001
    } else {
      restoreStateScore = 60; // Never run yet
    }

    // Is MFA configured for current user
    const mfaCompliance = userSession.mfaVerified ? 100 : 50;

    // Is Ledger cryptographically intact? We can calculate on the fly
    let auditTrailScore = 100;
    for (let i = 1; i < auditLogs.length; i++) {
      if (auditLogs[i].prevHash !== auditLogs[i-1].hash || 
          auditLogs[i].hash !== generateNodeHash(auditLogs[i])) {
        auditTrailScore = 0; // Hacked ledger breaks compliance immediately!!
        break;
      }
    }

    const overall = Math.round(
      (policyScore * 0.25) + 
      (deviceCompleteness * 0.20) + 
      (auditTrailScore * 0.25) + 
      (mfaCompliance * 0.15) + 
      (restoreStateScore * 0.15)
    );

    const scores: ComplianceScore = {
      overall,
      policyScore,
      deviceCompleteness,
      auditTrailScore,
      mfaCompliance,
      restoreStateScore
    };

    return res.json({ status: "success", scores });
  });

  // GET POLICY REQUIREMENT CHECKLIST (ISO 27001 / SOC 2)
  app.get("/api/compliance/policies", checkAuth, (req, res) => {
    const policies = [
      { id: "ISO-A.5", name: "Politique de sécurité de l'information", category: "Audit & Direction", status: "Conforme", mandatory: true },
      { id: "ISO-A.9", name: "Contrôle d'accès logique (MFA CISO)", category: "Authentification", status: userSession.mfaVerified ? "Conforme" : "Attention", mandatory: true },
      { id: "ISO-A.12.4", name: "Log Cryptographique & Ledger d'Intégrité", category: "Opérations", status: "Conforme", mandatory: true },
      { id: "ISO-A.12.5", name: "Gestion rigoureuse des Secrets de Production", category: "Infrastructure", status: "Conforme", mandatory: true },
      { id: "ISO-A.12.6", name: "Scan de vulnérabilités & Audit de dépendances", category: "Développement", status: "Conforme", mandatory: false },
      { id: "ISO-A.17", name: "Continuité d'activité & Plans de Restauration S3", category: "Continuité & DR", status: lastRestoreTest.status === "Success" ? "Conforme" : (lastRestoreTest.status === "Never" ? "Incomplet" : "Échec d'Audit"), mandatory: true },
    ];
    return res.json({ status: "success", policies });
  });

  // -----------------------------------------------------
  // VITE DEV SERVER & PRODUCTION MIDDLEWARE SETUP
  // -----------------------------------------------------
  
  if (process.env.NODE_ENV !== "production") {
    console.log("Loading Vite Dev Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static production assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Herboferme Backend running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Failed to start server", err);
});
