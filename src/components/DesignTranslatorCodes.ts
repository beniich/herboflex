export interface CodeBlueprint {
  id: string;
  name: string;
  category: string;
  description: string;
  colorPalette: { accent: string; secondary: string; background: string; text: string };
  svgCode: string;
  jsxCode: string;
}

export const BLUEPRINTS: CodeBlueprint[] = [
  {
    id: "incident-chat",
    name: "Incident Chatroom & SecuLogs",
    category: "Communication de Sûreté (A.16)",
    description: "Canal hautement sécurisé pour les équipes cyber d'Herboferme avec intégration des alertes IoT en temps réel.",
    colorPalette: {
      accent: "#10b981 (Emerald)",
      secondary: "#6366f1 (Indigo)",
      background: "#022c22 (Dark Emerald)",
      text: "#f8fafc (Slate White)"
    },
    svgCode: `<svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Outer Slate Shell -->
  <rect width="800" height="500" rx="16" fill="#010703" stroke="#064e3b" stroke-width="2"/>
  <rect x="1" y="1" width="798" height="40" fill="#021c11" rx="15" />
  <circle cx="20" cy="20" r="5" fill="#ef4444"/>
  <circle cx="35" cy="20" r="5" fill="#f59e0b"/>
  <circle cx="50" cy="20" r="5" fill="#10b981"/>
  <text x="80" y="24" fill="#6ee7b7" font-family="monospace" font-size="12" font-weight="bold">HERBOFERME SECURITY OPERATIONS // CHANNEL_ALERTS</text>

  <!-- Left Siderail -->
  <rect x="15" y="55" width="200" height="430" rx="12" fill="#021c11" stroke="#047857" stroke-width="1"/>
  <text x="30" y="85" fill="#34d399" font-family="sans-serif" font-size="11" font-weight="bold" letter-spacing="1">CHANNELS</text>
  <rect x="25" y="100" width="180" height="28" rx="6" fill="#064e3b" />
  <text x="38" y="118" fill="#fff" font-family="sans-serif" font-size="11"># Compliance-Audit</text>
  <rect x="25" y="132" width="180" height="28" rx="6" fill="#047857" />
  <text x="38" y="150" fill="#fff" font-family="sans-serif" font-size="11" font-weight="bold"># Sensor-Alerts</text>
  <text x="38" y="182" fill="#34d399" font-family="sans-serif" font-size="11"># Threat-Hunting</text>

  <!-- Main Chat Pane -->
  <rect x="230" y="55" width="370" height="430" rx="12" fill="#021a10" stroke="#047857" stroke-width="1"/>
  <!-- Bubble Top -->
  <rect x="245" y="80" width="340" height="65" rx="12" fill="#064e3b" fill-opacity="0.4" stroke="#10b981" stroke-width="1"/>
  <circle cx="270" cy="112" r="16" fill="#047857" />
  <text x="264" y="116" fill="#fff" font-family="sans-serif" font-size="11">JD</text>
  <text x="295" y="102" fill="#34d399" font-family="sans-serif" font-size="11" font-weight="bold">Security Lead (J. Doe)</text>
  <text x="295" y="120" fill="#cbd5e1" font-family="sans-serif" font-size="10">Corrected temperature fluctuation at Greenhouse B.</text>

  <!-- Bubble Bottom -->
  <rect x="245" y="160" width="340" height="65" rx="12" fill="#1e1b4b" fill-opacity="0.3" stroke="#6366f1" stroke-width="1"/>
  <circle cx="560" cy="192" r="16" fill="#4f46e5" />
  <text x="553" y="196" fill="#fff" font-family="sans-serif" font-size="11">SM</text>
  <text x="260" y="182" fill="#818cf8" font-family="sans-serif" font-size="11" font-weight="bold">Analyst (A. Smith)</text>
  <text x="260" y="200" fill="#cbd5e1" font-family="sans-serif" font-size="10">Acknowledged. Compensator set to correct offset.</text>

  <!-- Input Area -->
  <rect x="245" y="435" width="340" height="35" rx="8" fill="#010c06" stroke="#064e3b" />
  <text x="260" y="456" fill="#059669" font-family="sans-serif" font-size="11">Write a secure message...</text>

  <!-- Right Sidebar - Context -->
  <rect x="615" y="55" width="170" height="430" rx="12" fill="#021c11" stroke="#047857" stroke-width="1"/>
  <text x="630" y="80" fill="#34d399" font-family="monospace" font-size="10" font-weight="bold">INCIDENT CONTEXT</text>
  <text x="630" y="105" fill="#94a3b8" font-family="monospace" font-size="9">RELATED LOGS:</text>
  <rect x="625" y="115" width="150" height="120" rx="6" fill="#010703"/>
  <text x="632" y="130" fill="#ef4444" font-family="monospace" font-size="8">2026-06-05: Sensor Spike</text>
  <text x="632" y="145" fill="#10b981" font-family="monospace" font-size="8">2026-06-05: Hash integrity</text>
  <text x="632" y="160" fill="#a7f3d0" font-family="monospace" font-size="8">2026-06-05: ISO-5 check OK</text>

  <!-- Sparkline Graph -->
  <text x="630" y="260" fill="#94a3b8" font-family="monospace" font-size="9">LIVE DEVIATION CHART:</text>
  <path d="M 630,340 L 650,320 L 670,350 L 690,290 L 710,310 L 730,280 L 750,330 L 770,300" stroke="#10b981" stroke-width="2" fill="none"/>
  <path d="M 630,340 L 650,320 L 670,350 L 690,290 L 710,310 L 730,280 L 750,330 L 770,300 L 770,360 L 630,360 Z" fill="url(#gradient-green)" fill-opacity="0.1"/>

  <defs>
    <linearGradient id="gradient-green" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#022c22"/>
    </linearGradient>
  </defs>
</svg>`,
    jsxCode: `import React from "react";
import { MessageSquare, Shield, Activity, Terminal } from "lucide-react";

export default function SecureIncidentChat() {
  return (
    <div className="bg-[#021408] border border-emerald-900/60 rounded-2xl p-6 min-h-[500px] flex flex-col md:flex-row gap-6 font-sans">
      {/* Channels List Panel */}
      <div className="w-full md:w-64 bg-black/40 border border-emerald-950 rounded-xl p-4 flex flex-col gap-4">
        <span className="text-xs font-mono font-bold text-emerald-400 tracking-wider">CANAUX DE SÛRETÉ</span>
        <div className="flex flex-col gap-1.5 text-xs text-emerald-300">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-emerald-950/40 text-left">
            <span>#</span> compliance-audit
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-950 border border-emerald-500/20 font-bold text-white text-left">
            <span>#</span> sensor-alerts
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-emerald-950/40 text-left">
            <span>#</span> threat-hunting
          </button>
        </div>
      </div>
      
      {/* Live Chat Pane */}
      <div className="flex-1 bg-black/20 border border-emerald-955 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-col gap-4 mb-4">
          <div className="flex gap-3 bg-emerald-950/30 border border-emerald-500/10 p-3.5 rounded-xl">
            <div className="w-8 h-8 rounded-full bg-emerald-800 text-white font-bold flex items-center justify-center text-xs shrink-0">JD</div>
            <div>
              <p className="text-xs font-bold text-emerald-400">Security Lead (J. Doe) <span className="text-[10px] text-slate-400 font-mono ml-2">10:34 AM</span></p>
              <p className="text-xs text-slate-100 mt-1">Reviewing logs now. It appears linked to a temperature spike at calibration node HF-884B.</p>
            </div>
          </div>
          
          <div className="flex gap-3 bg-indigo-950/30 border border-indigo-500/10 p-3.5 rounded-xl self-end max-w-lg">
            <div className="w-8 h-8 rounded-full bg-indigo-800 text-white font-bold flex items-center justify-center text-xs shrink-0 order-last">AS</div>
            <div className="text-right">
              <p className="text-xs font-bold text-indigo-400"><span className="text-[10px] text-slate-400 font-mono mr-2">10:36 AM</span> Analyst (A. Smith)</p>
              <p className="text-xs text-slate-100 mt-1">Acknowledged. Applying -10.5 offset calibration to zero sensor drift drift.</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <input 
            type="text" 
            placeholder="Écrire un message crypté AES-256..."
            className="w-full bg-emerald-950/40 border border-emerald-900/60 rounded-xl px-4 py-3 text-xs focus:outline-none text-white focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Télémétrie Context Pane */}
      <div className="w-full md:w-60 bg-black/40 border border-emerald-955 rounded-xl p-4 flex flex-col gap-4">
        <span className="text-xs font-mono font-bold text-emerald-400 tracking-wider">CADRE D'INCIDENT</span>
        <div className="bg-black/80 rounded-lg p-2.5 font-mono text-[10px] text-emerald-300">
          <p className="text-rose-400">🚨 10:29: ALERTE TEMPERATURE</p>
          <p className="text-slate-400">✓ 10:31: SCRIPT RESTORE RUN</p>
          <p className="text-emerald-400">✓ 10:36: COMPENSATOR APPLIED</p>
        </div>
      </div>
    </div>
  );
}`
  },
  {
    id: "analytics-explorer",
    name: "Multi-Sensor Metrics & Anomalies",
    category: "Audit de Disponibilité (A.12)",
    description: "Graphiques d'analyse d'antériorité avec zoom temporel, courbes interactives de température / hygrométrie.",
    colorPalette: {
      accent: "#38bdf8 (Sky Blue)",
      secondary: "#a855f7 (Purple)",
      background: "#0b1511 (Dark Teal)",
      text: "#f1f5f9 (Slate Light)"
    },
    svgCode: `<svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="500" rx="16" fill="#010704" stroke="#0082c4" stroke-width="2"/>
  <rect x="1" y="1" width="798" height="40" fill="#021d12" rx="15" />
  <text x="30" y="24" fill="#38bdf8" font-family="monospace" font-size="12" font-weight="bold">HISTORICAL METRICS ANALYTICS EXPLORER</text>

  <!-- Left Inputs Panel -->
  <rect x="20" y="60" width="180" height="420" rx="12" fill="#021c12" stroke="#064e3b" stroke-width="1"/>
  <text x="35" y="90" fill="#38bdf8" font-family="sans-serif" font-size="10" font-weight="bold">SENSOR TYPES</text>
  <rect x="35" y="105" width="12" height="12" rx="3" fill="#38bdf8" />
  <text x="55" y="115" fill="#fff" font-family="sans-serif" font-size="10">Temperature (°C)</text>
  <rect x="35" y="130" width="12" height="12" rx="3" fill="#a855f7" />
  <text x="55" y="140" fill="#fff" font-family="sans-serif" font-size="10">Humidity (%)</text>
  <rect x="35" y="155" width="12" height="12" rx="3" fill="#e11d48" />
  <text x="55" y="165" fill="#fff" font-family="sans-serif" font-size="10">Soil pH</text>

  <!-- Big Graph Canvas -->
  <rect x="220" y="60" width="560" height="280" rx="12" fill="#03180e" stroke="#0284c7" stroke-width="1"/>
  <text x="240" y="85" fill="#fff" font-family="sans-serif" font-size="12" font-weight="bold">Multi-Sensor Time-Series Data</text>
  <text x="680" y="85" fill="#38bdf8" font-family="sans-serif" font-size="10">Zoom: 7 Days</text>

  <!-- Grid Lines -->
  <line x1="240" y1="120" x2="750" y2="120" stroke="#064e3b" stroke-opacity="0.5"/>
  <line x1="240" y1="170" x2="750" y2="170" stroke="#064e3b" stroke-opacity="0.5"/>
  <line x1="240" y1="220" x2="750" y2="220" stroke="#064e3b" stroke-opacity="0.5"/>
  <line x1="240" y1="270" x2="750" y2="270" stroke="#064e3b" stroke-opacity="0.5"/>

  <!-- Complex wave visual -->
  <path d="M 240,240 Q 300,100 360,250 T 480,180 T 600,150 T 720,220" stroke="#38bdf8" stroke-width="3" fill="none"/>
  <path d="M 240,180 Q 284,300 340,120 T 450,220 T 580,210 T 700,110" stroke="#a855f7" stroke-width="2.5" fill="none"/>

  <!-- Zoom Box -->
  <rect x="420" y="90" width="150" height="220" fill="#38bdf8" fill-opacity="0.1" stroke="#38bdf8" stroke-dasharray="4" stroke-width="1.5"/>
  <text x="445" y="110" fill="#38bdf8" font-family="sans-serif" font-size="9" font-weight="bold">Zoom: Selected Node Area</text>

  <!-- Anomalies Log (Bento bottom) -->
  <rect x="220" y="360" width="560" height="120" rx="12" fill="#021c12" stroke="#059669" stroke-width="1"/>
  <text x="245" y="385" fill="#34d399" font-family="sans-serif" font-size="11" font-weight="bold">Anomalies Detected On Sensor Node Flow</text>
  <!-- Row 1 -->
  <rect x="240" y="400" width="520" height="30" rx="6" fill="#180c0d" stroke="#ef4444" stroke-width="0.5"/>
  <text x="255" y="418" fill="#f87171" font-family="monospace" font-size="9">10:45 AM - Temperature Spike (Greenhouse Node 3) - Potential HVAC Failure</text>
  <text x="710" y="418" fill="#ef4444" font-family="monospace" font-size="9">Severity: Critical</text>

  <!-- Row 2 -->
  <rect x="240" y="435" width="520" height="30" rx="6" fill="#1c0f04" stroke="#f59e0b" stroke-width="0.5"/>
  <text x="255" y="453" fill="#fbbf24" font-family="monospace" font-size="9">02:30 PM - Humidity Drop (West Incubator 1) - Drought Risk Warning</text>
  <text x="710" y="453" fill="#f59e0b" font-family="monospace" font-size="9">Severity: Moderate</text>
</svg>`,
    jsxCode: `import React, { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { ArrowUpRight, AlertTriangle, Calendar } from "lucide-react";

const chartMockData = [
  { time: "00:00 AM", temp: 22, hum: 55 },
  { time: "03:00 AM", temp: 21, hum: 56 },
  { time: "06:00 AM", temp: 25, hum: 50 },
  { time: "09:00 AM", temp: 32, hum: 40 },
  { time: "12:00 PM", temp: 29, hum: 45 },
  { time: "03:00 PM", temp: 24, hum: 52 },
  { time: "06:00 PM", temp: 23, hum: 54 },
];

export default function HistoricalAnalytics() {
  return (
    <div className="bg-[#0b130e] text-slate-100 border border-[#0284c7]/40 p-6 rounded-2xl flex flex-col gap-6 font-sans">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-base font-black text-white uppercase tracking-tight">TÉLÉMÉTRIES MULTI-CAPTEURS</h3>
          <p className="text-xs text-sky-400 font-semibold mt-1">Analyse historique granulée des dérives climatiques physiques.</p>
        </div>
        <div className="flex items-center gap-2 bg-[#001005] border border-emerald-900 px-3 py-1.5 rounded-lg text-xs font-mono font-bold">
          <Calendar className="w-3.5 h-3.5 text-emerald-400" />
          <span>Mars 2026 - Temps Réel</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Controls Column */}
        <div className="bg-black/40 border border-emerald-950 p-4 rounded-xl flex flex-col gap-4 text-xs font-bold text-slate-300">
          <span>SÉLECTION DES NŒUDS</span>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-emerald-500 text-emerald-600 focus:ring-0" />
              <span>Température (°C)</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-purple-500 text-purple-600 focus:ring-0" />
              <span>Humidité (%)</span>
            </label>
          </div>
        </div>

        {/* Charts visual rendering */}
        <div className="lg:col-span-3 h-64 bg-[#010906] rounded-xl border border-emerald-950 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartMockData}>
              <XAxis dataKey="time" stroke="#059669" fontSize={9} />
              <YAxis stroke="#059669" fontSize={9} />
              <Tooltip contentStyle={{ backgroundColor: "#021408", borderColor: "#059669" }} />
              <Area type="monotone" dataKey="temp" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.06} />
              <Area type="monotone" dataKey="hum" stroke="#a855f7" fill="#a855f7" fillOpacity={0.06} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}`
  },
  {
    id: "api-portal",
    name: "Secure Developer Portal Panel",
    category: "Ingénierie Logicielle (A.14)",
    description: "Sandbox interactive pour tester les requêtes d'ingestion de l'herboristerie cryptée en TLS-v1.3.",
    colorPalette: {
      accent: "#ec4899 (Pink)",
      secondary: "#06b6d4 (Cyan)",
      background: "#050b14 (Dark Charcoal)",
      text: "#f8fafc (Slate White)"
    },
    svgCode: `<svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="500" rx="16" fill="#01060c" stroke="#ec4899" stroke-width="2"/>
  <rect x="1" y="1" width="798" height="40" fill="#031121" rx="15" />
  <text x="30" y="24" fill="#fc6cb0" font-family="sans-serif" font-size="12" font-weight="bold">SECURE HErBOFERME API GATEWAY</text>

  <!-- Left Sidebar (Gating endpoints) -->
  <rect x="20" y="60" width="220" height="420" rx="12" fill="#031424" stroke="#1e293b" />
  <text x="35" y="85" fill="#ec4899" font-family="sans-serif" font-size="10" font-weight="bold">AUTHENTICATION</text>
  <rect x="30" y="95" width="200" height="26" rx="6" fill="#0f172a" />
  <text x="40" y="112" fill="#34d399" font-family="monospace" font-size="9" font-weight="bold">POST</text>
  <text x="75" y="112" fill="#fff" font-family="monospace" font-size="9">/auth/mfa-handshake</text>

  <text x="35" y="160" fill="#ec4899" font-family="sans-serif" font-size="10" font-weight="bold">IOT INGESTION</text>
  <rect x="30" y="170" width="200" height="26" rx="6" fill="#1e1124" />
  <text x="40" y="187" fill="#ec4899" font-family="monospace" font-size="9" font-weight="bold">POST</text>
  <text x="75" y="187" fill="#fff" font-family="monospace" font-size="9">/api/iot/record</text>

  <!-- Sandbox testing workspace -->
  <rect x="260" y="60" width="520" height="420" rx="12" fill="#020f1a" stroke="#0e7490" />
  <text x="280" y="90" fill="#fff" font-family="sans-serif" font-size="12" font-weight="bold">Interactive Endpoint Sandbox Sandbox</text>

  <rect x="280" y="110" width="480" height="150" rx="8" fill="#01070d" stroke="#334155" />
  <text x="295" y="130" fill="#06b6d4" font-family="monospace" font-size="9">HEADERS:</text>
  <text x="295" y="145" fill="#f8fafc" font-family="monospace" font-size="9">Authorization: Bearer sha256_admin_token_proof</text>
  <text x="295" y="165" fill="#06b6d4" font-family="monospace" font-size="9">RAW JSON PAYLOAD:</text>
  <text x="295" y="185" fill="#34d399" font-family="monospace" font-size="9">{</text>
  <text x="310" y="200" fill="#fff" font-family="monospace" font-size="9">"sensor_id": "HF-IOT-884B",</text>
  <text x="310" y="215" fill="#fff" font-family="monospace" font-size="9">"temperature_celsius": 24.5,</text>
  <text x="310" y="230" fill="#fff" font-family="monospace" font-size="9">"hmac_sha256": "8fce9b8032e55a40a..."</text>
  <text x="295" y="245" fill="#34d399" font-family="monospace" font-size="9">}</text>

  <!-- Simulated API Output Response -->
  <rect x="280" y="280" width="480" height="140" rx="8" fill="#1e1120" stroke="#ec4899" stroke-width="0.7" />
  <text x="295" y="300" fill="#f43f5e" font-family="monospace" font-size="9" font-weight="bold">RESPONSE [200 OK]</text>
  <text x="295" y="325" fill="#cbd5e1" font-family="monospace" font-size="9">{</text>
  <text x="310" y="340" fill="#a7f3d0" font-family="monospace" font-size="9">"status": "sealed",</text>
  <text x="310" y="355" fill="#a7f3d0" font-family="monospace" font-size="9">"blockchain_block": 1042,</text>
  <text x="310" y="370" fill="#a7f3d0" font-family="monospace" font-size="9">"details": "Telemetry encrypted and stacked on audit ledger."</text>
  <text x="295" y="385" fill="#cbd5e1" font-family="monospace" font-size="9">}</text>

  <!-- Button test -->
  <rect x="283" y="435" width="474" height="32" rx="8" fill="#ec4899" />
  <text x="495" y="455" fill="#01060c" font-family="sans-serif" font-weight="bold" font-size="11">TRIGGER /RUN API COMPILER</text>
</svg>`,
    jsxCode: `import React, { useState } from "react";
import { Terminal, Send, CheckCircle } from "lucide-react";

export default function SecurityApiPortal() {
  const [responseCode, setResponseCode] = useState("Click on Send Request");

  const runRequestSim = () => {
    setResponseCode("Sending cryptographic handshake...");
    setTimeout(() => {
      setResponseCode(JSON.stringify({
        status: "authenticated",
        mfa_required: true,
        audit_trail: "ledger_block_893A2"
      }, null, 2));
    }, 850);
  };

  return (
    <div className="bg-[#0b1320] border border-pink-500/30 p-6 rounded-2xl flex flex-col gap-6 font-sans">
      <div className="flex justify-between items-center">
        <div>
          <h4 className="text-sm font-black text-pink-400 tracking-wider">SECURE DEVELOPER SANDBOX</h4>
          <p className="text-xs text-indigo-300">Test client requests with inline JSON payload parsing.</p>
        </div>
        <span className="text-[10px] font-mono font-bold bg-pink-500/10 text-pink-400 border border-pink-500/20 px-2 py-0.5 rounded">
          TLS_1.3 ONLY
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-black/60 border border-indigo-950 p-4 rounded-xl flex flex-col gap-3">
          <span className="text-xs font-mono text-indigo-300 font-bold">RESPONSE OUTPUT</span>
          <pre className="w-full h-44 bg-black/80 text-teal-400 font-mono text-xs p-3 rounded-lg border border-[#06b6d4]/20 overflow-auto">
            {responseCode}
          </pre>
        </div>
      </div>
    </div>
  );
}`
  },
  {
    id: "enterprise-os",
    name: "Herboferme Enterprise OS (SPA)",
    category: "Architecture & Gouvernance (A.5)",
    description: "Système d'exploitation d'entreprise unifié regroupant l'ingestion de télémétries, le moteur logique IoT et le suivi de conformité réglementaire.",
    colorPalette: {
      accent: "#10b981 (Cyber Emerald)",
      secondary: "#3b82f6 (Quantum Blue)",
      background: "#020617 (Obsidian Deep)",
      text: "#e2e8f0 (Slate Light)"
    },
    svgCode: `<svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Outer Obsidian Shell -->
  <rect width="800" height="500" rx="20" fill="#020617" stroke="#10b981" stroke-width="2"/>
  <rect x="2" y="2" width="796" height="42" fill="#090d1f" rx="18" />
  <circle cx="24" cy="23" r="5" fill="#ef4444"/>
  <circle cx="39" cy="23" r="5" fill="#f59e0b"/>
  <circle cx="54" cy="23" r="5" fill="#10b981"/>
  <text x="85" y="28" fill="#38bdf8" font-family="monospace" font-size="12" font-weight="bold">HERBOFERME ENTERPRISE OS v4.1 // SECURE_KMS_ONLINE</text>

  <!-- Left Sidebar Mock -->
  <rect x="15" y="60" width="160" height="420" rx="12" fill="#090d1f" stroke="#1e293b" stroke-width="1"/>
  <text x="30" y="90" fill="#10b981" font-family="sans-serif" font-weight="extrabold" font-size="12">MODULES</text>
  <rect x="23" y="110" width="144" height="30" rx="6" fill="#10b981" fill-opacity="0.1" stroke="#10b981" stroke-width="0.5"/>
  <text x="35" y="129" fill="#10b981" font-family="sans-serif" font-size="11" font-weight="bold">1. Analytics</text>
  <text x="35" y="165" fill="#64748b" font-family="sans-serif" font-size="11">2. IoT Logic</text>
  <text x="35" y="201" fill="#64748b" font-family="sans-serif" font-size="11">3. Calendar</text>
  <text x="35" y="237" fill="#64748b" font-family="sans-serif" font-size="11">4. Sustainability</text>
  <text x="35" y="273" fill="#64748b" font-family="sans-serif" font-size="11">5. Compliance</text>

  <!-- Main View Area -->
  <rect x="190" y="60" width="595" height="420" rx="12" fill="#0b0f19" stroke="#1e293b" stroke-width="1"/>
  
  <!-- Interactive Doughnut & Soil health -->
  <g transform="translate(210, 80)">
    <!-- Header -->
    <text x="0" y="20" fill="#fff" font-family="sans-serif" font-weight="bold" font-size="16">Tableau de Bord Holistique</text>
    <text x="0" y="38" fill="#64748b" font-family="monospace" font-size="10">CO2 OFFSET: 120 TONS // RENEWABLE: 90%</text>

    <!-- Round Gauge Mock -->
    <circle cx="120" cy="150" r="60" fill="none" stroke="#1e293b" stroke-width="12"/>
    <circle cx="120" cy="150" r="60" fill="none" stroke="#10b981" stroke-width="12" stroke-dasharray="280 100"/>
    <text x="120" y="148" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="black" font-size="20">92%</text>
    <text x="120" y="165" text-anchor="middle" fill="#10b981" font-family="sans-serif" font-weight="bold" font-size="9">IRRIGATION</text>

    <!-- Side Soil Card -->
    <rect x="240" y="70" width="310" height="150" rx="10" fill="#090d1f" stroke="#1e293b" stroke-width="1"/>
    <text x="260" y="100" fill="#fff" font-family="sans-serif" font-weight="bold" font-size="12">Soil Diagnostics</text>
    <text x="260" y="125" fill="#38bdf8" font-family="monospace" font-size="10">> Moisture Level: Optimal</text>
    <text x="260" y="145" fill="#10b981" font-family="monospace" font-size="10">> Nutrient Content: Stable</text>
    <text x="260" y="165" fill="#a7f3d0" font-family="monospace" font-size="10">> Microbial Activity: High</text>
  </g>

  <!-- Vector Grid Graph lines -->
  <path d="M 210 390 L 760 390" stroke="#1e293b" stroke-width="1"/>
  <path d="M 210 300 Q 300 370 420 310 T 600 350 T 760 320" stroke="#38bdf8" stroke-width="3" fill="none" stroke-opacity="0.8"/>
  <path d="M 210 320 Q 330 280 450 360 T 580 300 T 760 340" stroke="#10b981" stroke-width="1.5" fill="none" stroke-dasharray="4"/>
</svg>`,
    jsxCode: `import React, { useState } from "react";
import { 
  BarChart3, 
  Cpu, 
  Calendar, 
  Leaf, 
  FileCheck, 
  Thermometer, 
  Droplets, 
  Wind, 
  Save, 
  Check, 
  AlertTriangle, 
  Sparkles,
  FolderLock
} from "lucide-react";

export default function HerbofermeEnterpriseOS() {
  const [activeTab, setActiveTab] = useState("analytics");
  
  // Analytics State
  const [selectedSensor, setSelectedSensor] = useState({ temp: true, hum: true });
  
  // Logic Engine Rules State
  const [tempThreshold, setTempThreshold] = useState(28.5);
  const [humThreshold, setHumThreshold] = useState(45.0);
  const [selectedMqttSource, setSelectedMqttSource] = useState("greenhouse1");
  const [ruleSaveMessage, setRuleSaveMessage] = useState("");

  // Compliance Calendar Events State
  const [events, setEvents] = useState([
    { day: 10, title: "SOC 2 Type II Auditeur", type: "audit", detail: "Visite annuelle d'audit du registre logique" },
    { day: 15, title: "Stress Test Restauration", type: "backup", detail: "Restauration d'archives à chaud" },
    { day: 22, title: "Vérification Clefs KMS", type: "compliance", detail: "Rotation des secrétariats de chiffrement" }
  ]);
  const [hoveredEvent, setHoveredEvent] = useState(null);

  // Sustainability Metrics State
  const [soilHealth, setSoilHealth] = useState({
    moisture: "Optimal (64.2%)",
    nutrients: "N-P-K Stable",
    activity: "Excellente (94/100)"
  });

  // Compliance Reports List State
  const [reports, setReports] = useState([
    { id: "AR-2450", type: "ISO 27001 Concept Part 1", date: "2026-05-12", status: "Vérifié", author: "CISO Office" },
    { id: "AR-2451", type: "Rapport SOC 2 Type II", date: "2026-06-01", status: "Vérifié", author: "Audit Bureau" },
    { id: "AR-2452", type: "Analyse d'Intégrité d'Irrigation", date: "2026-06-03", status: "En Cours", author: "System automatise" }
  ]);
  const [showModal, setShowModal] = useState(false);
  const [newReportType, setNewReportType] = useState("ISO 27001");
  const [newReportRange, setNewReportRange] = useState("Dernier mois");

  const saveRuleSim = () => {
    setRuleSaveMessage("Sauvegarde en cours...");
    setTimeout(() => {
      setRuleSaveMessage("Moteur d'alerte mis à jour avec succès sur le broker MQTT !");
      setTimeout(() => setRuleSaveMessage(""), 4000);
    }, 800);
  };

  const createReportSim = () => {
    const id = "AR-" + Math.floor(1000 + Math.random() * 9000);
    const date = new Date().toISOString().split("T")[0];
    const newRep = {
      id,
      type: newReportType + " - " + newReportRange,
      date,
      status: "Vérif-IA",
      author: "CISO Office"
    };
    setReports([newRep, ...reports]);
    setShowModal(false);
  };

  return (
    <div className="bg-[#020617] text-[#e2e8f0] font-sans p-6 rounded-3xl border border-emerald-950/40 relative overflow-hidden flex flex-col gap-6 shadow-2xl" id="enterprise-os-embedded">
      
      {/* Decorative neon blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-805/30 z-10">
        <div>
          <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-lg font-black uppercase tracking-wider">
            Système d'Exploitation Unifié d'Herboferme-OS
          </span>
          <h1 className="text-xl font-black text-white mt-2 flex items-center gap-2">
            <span>Enterprise OS</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400 font-serif">
              Cyber-Agri Dashboard
            </span>
          </h1>
        </div>

        {/* Horizontal Navigation Pins */}
        <div className="flex bg-slate-900/60 border border-slate-800/50 p-1.5 rounded-2xl gap-1.5 select-none text-xs w-full md:w-auto overflow-x-auto">
          {[
            { id: "analytics", label: "Analytics", icon: BarChart3 },
            { id: "logic", label: "IoT Logic", icon: Cpu },
            { id: "calendar", label: "Calendar", icon: Calendar },
            { id: "sustainability", label: "Sustainability", icon: Leaf },
            { id: "compliance", label: "Compliance Center", icon: FileCheck }
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={\`flex items-center gap-2 px-4 py-2 rounded-xl transition cursor-pointer shrink-0 font-bold \${
                  isActive 
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-md" 
                    : "text-slate-400 hover:text-white"
                }\`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* PAGE CONTENT SWITCH */}
      <div className="z-10 flex-1 min-h-[350px]">

        {/* 1. ANALYTICS Tab */}
        {activeTab === "analytics" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-fade-in">
            {/* Sidebar Filters */}
            <div className="md:col-span-3 bg-slate-900/35 border border-slate-808/30 rounded-2xl p-4 flex flex-col gap-4">
              <span className="text-[10px] font-mono text-emerald-500 font-bold uppercase tracking-wider block border-b border-slate-800 pb-1.5">
                Capteurs Physiques
              </span>
              <div className="flex flex-col gap-3">
                <label className="flex items-center gap-2.5 text-xs text-slate-350 cursor-pointer font-semibold">
                  <input 
                    type="checkbox" 
                    checked={selectedSensor.temp} 
                    onChange={e => setSelectedSensor({ ...selectedSensor, temp: e.target.checked })}
                    className="accent-emerald-500 w-3.5 h-3.5 rounded border-slate-700 bg-slate-900"
                  />
                  <Thermometer className="w-3.5 h-3.5 text-rose-400" />
                  <span>Température de l'Air</span>
                </label>
                <label className="flex items-center gap-2.5 text-xs text-slate-350 cursor-pointer font-semibold">
                  <input 
                    type="checkbox" 
                    checked={selectedSensor.hum} 
                    onChange={e => setSelectedSensor({ ...selectedSensor, hum: e.target.checked })}
                    className="accent-emerald-500 w-3.5 h-3.5 rounded border-slate-700 bg-slate-900"
                  />
                  <Droplets className="w-3.5 h-3.5 text-blue-400" />
                  <span>Hygrométrie Ambiante</span>
                </label>
              </div>
            </div>

            {/* Visualizer Area */}
            <div className="md:col-span-9 flex flex-col gap-4">
              <div className="bg-slate-900/35 border border-slate-808/30 rounded-3xl p-5 h-60 relative flex flex-col justify-between">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span className="font-semibold text-white">Analyseur de dérive temporelle</span>
                  <span className="font-mono text-[10px] text-emerald-450">[24 heures actives]</span>
                </div>
                
                {/* Visual rendering of custom line graph */}
                <div className="flex-1 w-full relative flex items-end">
                  <svg className="w-full h-full min-h-[120px]" viewBox="0 0 500 120" preserveAspectRatio="none">
                    <line x1="0" y1="30" x2="500" y2="30" stroke="#1e293b" strokeDasharray="3" />
                    <line x1="0" y1="60" x2="500" y2="60" stroke="#1e293b" strokeDasharray="3" />
                    <line x1="0" y1="90" x2="500" y2="90" stroke="#1e293b" strokeDasharray="3" />
                    
                    {selectedSensor.temp && (
                      <path 
                        d="M 10 90 Q 80 40 150 70 T 300 25 T 450 65 T 490 85" 
                        stroke="#f87171" 
                        strokeWidth="2.5" 
                        fill="none" 
                      />
                    )}

                    {selectedSensor.hum && (
                      <path 
                        d="M 10 50 Q 120 75 220 30 T 380 90 T 490 40" 
                        stroke="#60a5fa" 
                        strokeWidth="1.5" 
                        fill="none" 
                        strokeDasharray="4 2"
                      />
                    )}
                  </svg>
                </div>

                <div className="flex justify-between text-[9px] font-mono text-slate-500 pt-2 border-t border-slate-800/40">
                  <span>SÉQUENCE 08:00</span>
                  <span>12:00</span>
                  <span>16:00</span>
                  <span>20:00</span>
                  <span>ACTUEL DE MINUIT</span>
                </div>
              </div>

              {/* Warnings/Alerts Log */}
              <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl flex items-center justify-between gap-4 text-xs font-semibold text-amber-300">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <h5 className="font-bold text-white uppercase tracking-wider text-[11px] mb-0.5">Écart de Température Identifié</h5>
                    <p className="text-amber-300/80 font-medium">Débordement thermique anormal (31.4 °C) détecté à 10:45 AM dans la serre Zone-B.</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold bg-amber-500/25 px-2.5 py-1 rounded uppercase">CRITIQUE</span>
              </div>
            </div>
          </div>
        )}

        {/* 2. THE IOT LOGIC ENGINE Tab */}
        {activeTab === "logic" && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* Visual network routing flowchart nodes */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-950/40 border border-slate-800/50 p-6 rounded-3xl relative">
              
              {/* Node 1: Origin broker */}
              <div className="bg-slate-900 border border-emerald-900/60 p-4 rounded-2xl w-full md:w-64 flex flex-col gap-3 shrink-0">
                <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest flex items-center gap-1.5 border-b border-emerald-900/40 pb-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Flux d'Entrée MQTT</span>
                </span>
                
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setSelectedMqttSource("greenhouse1")}
                    className={\`text-left p-2.5 rounded-xl border transition text-xs font-bold flex flex-col gap-0.5 \${
                      selectedMqttSource === "greenhouse1" 
                        ? "bg-emerald-950/50 border-emerald-500/30 text-emerald-350" 
                        : "bg-transparent border-transparent text-slate-400 hover:bg-slate-800/40"
                    }\`}
                  >
                    <span>Serre Intelligente #1</span>
                    <span className="text-[9px] text-slate-500 font-mono">Télémétrie d'Humidité</span>
                  </button>
                  <button
                    onClick={() => setSelectedMqttSource("dryingroom")}
                    className={\`text-left p-2.5 rounded-xl border transition text-xs font-bold flex flex-col gap-0.5 \${
                      selectedMqttSource === "dryingroom" 
                        ? "bg-emerald-950/50 border-emerald-500/30 text-emerald-350" 
                        : "bg-transparent border-transparent text-slate-400 hover:bg-slate-800/40"
                    }\`}
                  >
                    <span>Hangar de Séchage</span>
                    <span className="text-[9px] text-slate-500 font-mono">Qualité de l'Air volatile</span>
                  </button>
                </div>
              </div>

              {/* Visual Connector Path */}
              <div className="hidden md:flex flex-1 items-center justify-center font-bold text-xs" style={{ color: "#10b981" }}>
                <span className="border-t border-dashed border-emerald-700/60 flex-1 px-4 text-center text-[10px] font-mono uppercase tracking-widest text-emerald-500/40">CONNEXION LoRa</span>
                <span className="text-emerald-500 select-none">➤</span>
              </div>

              {/* Node 2: Conditions and Slider modifiers */}
              <div className="bg-slate-900 border border-blue-900/60 p-4 rounded-2xl w-full md:w-80 flex flex-col gap-4">
                <span className="text-[10px] font-mono text-blue-400 font-extrabold uppercase tracking-widest border-b border-blue-900/40 pb-2">
                  Paramètres de Filtre Logique
                </span>

                {/* Temp range */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-bold">Alerte de Température:</span>
                    <span className="text-blue-400 font-mono font-bold select-all">{tempThreshold} °C</span>
                  </div>
                  <input 
                    type="range" 
                    min="18" 
                    max="45" 
                    step="0.5" 
                    value={tempThreshold}
                    onChange={e => {
                      setTempThreshold(parseFloat(e.target.value));
                      setRuleSaveMessage("");
                    }}
                    className="accent-blue-505 h-1.5 w-full bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="flex justify-center -my-2.5">
                  <span className="bg-slate-800 border border-slate-705 px-3 py-0.5 text-[9px] rounded-full font-black text-slate-350 select-none">ET / LOGIQUE</span>
                </div>

                {/* Hum range */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-bold">Hygrométrie Minimale:</span>
                    <span className="text-blue-400 font-mono font-bold select-all">{humThreshold} %</span>
                  </div>
                  <input 
                    type="range" 
                    min="25" 
                    max="80" 
                    step="1" 
                    value={humThreshold}
                    onChange={e => {
                      setHumThreshold(parseInt(e.target.value, 10));
                      setRuleSaveMessage("");
                    }}
                    className="accent-blue-505 h-1.5 w-full bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              {/* Visual Connector Path */}
              <div className="hidden md:flex flex-1 items-center justify-center font-bold text-xs" style={{ color: "#38bdf8" }}>
                <span className="border-t border-dashed border-blue-700/60 flex-1" />
                <span className="text-blue-400 select-none">➤</span>
              </div>

              {/* Node 3: Actions target */}
              <div className="bg-slate-900 border border-indigo-900/60 p-4 rounded-2xl w-full md:w-68 flex flex-col gap-3">
                <span className="text-[10px] font-mono text-indigo-400 font-extrabold uppercase tracking-widest border-b border-indigo-900/40 pb-2">
                  Actionneur & Dispatcher
                </span>
                <div className="text-[10px] font-semibold flex flex-col gap-2">
                  <div className="p-2 border border-slate-800 bg-slate-820/10 text-slate-300 rounded-lg flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full shrink-0" />
                    <span>Envoyer Gmail à l'Admin</span>
                  </div>
                  <div className="p-2 border border-slate-800 bg-slate-820/10 text-slate-300 rounded-lg flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full shrink-0" />
                    <span>Notification Mobile Push</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Rule execution trigger button area */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-805/30 pt-4">
              <div className="text-xs text-slate-400 font-semibold text-center sm:text-left">
                Configuration d'automates configurée selon l'annexe SOC-2 Type II "Moteurs de Gestion d'Alertes LoRa".
              </div>
              
              <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto justify-end">
                {ruleSaveMessage && (
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>{ruleSaveMessage}</span>
                  </span>
                )}
                <button
                  onClick={saveRuleSim}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-400 hover:from-emerald-500 hover:to-emerald-300 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-500/10"
                >
                  <Save className="w-4 h-4" />
                  <span>Sauvegarder la Règle</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 3. COMPLIANCE CALENDAR Tab */}
        {activeTab === "calendar" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-fade-in">
            {/* Left big scheduler calendar */}
            <div className="md:col-span-8 bg-slate-900/35 border border-slate-808/30 rounded-3xl p-5 flex flex-col gap-4">
              <div className="flex justify-between items-center text-xs text-slate-350">
                <button className="p-1 rounded bg-slate-800 text-slate-300 hover:text-white">&lt;</button>
                <h4 className="font-extrabold text-sm uppercase text-slate-200">Juin 2026</h4>
                <button className="p-1 rounded bg-slate-800 text-slate-300 hover:text-white">&gt;</button>
              </div>

              {/* Grid week titles */}
              <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-mono font-black text-slate-500 border-b border-slate-800 pb-2 select-none">
                <span>DIM</span><span>LUN</span><span>MAR</span><span>MER</span><span>JEU</span><span>VEN</span><span>SAM</span>
              </div>

              {/* Calendar list of days */}
              <div className="grid grid-cols-7 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30].map(day => {
                  const ev = events.find(e => e.day === day);
                  return (
                    <div 
                      key={day}
                      className={\`h-18 p-1.5 border border-slate-800/30 rounded-xl flex flex-col justify-between text-left relative transition duration-200 cursor-pointer hover:border-emerald-505/30 \${
                        ev ? "bg-slate-900 border-emerald-900/40" : "bg-slate-950/10"
                      }\`}
                      onMouseEnter={() => ev && setHoveredEvent(ev)}
                      onMouseLeave={() => setHoveredEvent(null)}
                    >
                      <span className="text-[10px] font-mono font-bold text-slate-500">{day}</span>
                      {ev && (
                        <div className={\`p-1 rounded text-[8px] font-black uppercase truncate tracking-wide \${
                          ev.type === "audit" 
                            ? "bg-rose-500/10 text-rose-300 border border-rose-500/20" 
                            : ev.type === "backup" 
                              ? "bg-blue-500/10 text-blue-300 border border-blue-500/20"
                              : "bg-emerald-500/10 text-emerald-350 border border-emerald-500/20"
                        }\`}>
                          {ev.title.split(" ")[0]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right sidebar compliance events descriptions */}
            <div className="md:col-span-4 bg-slate-900/35 border border-slate-808/30 rounded-3xl p-5 flex flex-col gap-4">
              <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest border-b border-slate-800 pb-2">
                Jalons & Échéances SOC-2
              </span>
              
              <div className="flex flex-col gap-3">
                {events.map((ev, i) => (
                  <div key={i} className="p-3 bg-[#010804] border border-slate-800/30 rounded-xl leading-relaxed flex flex-col gap-1 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-black text-white">{ev.title}</span>
                      <span className="text-[9px] font-mono text-emerald-400 font-black bg-emerald-950 px-1.5 py-0.2 rounded border border-emerald-900">
                        Jour {ev.day}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-semibold">{ev.detail}</p>
                  </div>
                ))}
              </div>

              {hoveredEvent && (
                <div className="mt-auto animate-fade-in p-3 rounded-xl bg-slate-950 text-[11px] leading-relaxed border border-emerald-505/30">
                  <span className="text-emerald-400 font-black block uppercase tracking-wider mb-1">Focus Jalon</span>
                  {hoveredEvent.title}: {hoveredEvent.detail}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. SUSTAINABILITY Tab */}
        {activeTab === "sustainability" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-fade-in text-xs">
            {/* Soil health details (left column, 5 cols space) */}
            <div className="md:col-span-5 bg-slate-900/35 border border-slate-808/30 rounded-3xl p-5 flex flex-col gap-4">
              <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest border-b border-emerald-900/40 pb-2 block">
                Santé Organique du Sol
              </span>
              
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center p-3.5 bg-slate-950/40 border border-slate-850 rounded-xl">
                  <div className="flex items-center gap-2.5 font-bold text-slate-200">
                    <span>Taux d'Humidité Moyen</span>
                  </div>
                  <span className="text-emerald-400 font-extrabold select-all">{soilHealth.moisture}</span>
                </div>
                
                <div className="flex justify-between items-center p-3.5 bg-slate-950/40 border border-slate-850 rounded-xl">
                  <div className="flex items-center gap-2.5 font-bold text-slate-200">
                    <span>Contenu Nutritif Carboné</span>
                  </div>
                  <span className="text-emerald-400 font-extrabold select-all">{soilHealth.nutrients}</span>
                </div>
                
                <div className="flex justify-between items-center p-3.5 bg-slate-950/40 border border-slate-850 rounded-xl">
                  <div className="flex items-center gap-2.5 font-bold text-slate-205">
                    <span>Activité Microbienne</span>
                  </div>
                  <span className="text-emerald-400 font-extrabold select-all">{soilHealth.activity}</span>
                </div>
              </div>
            </div>

            {/* Water types donut mock & ESG counters (right column, 7 cols space) */}
            <div className="md:col-span-7 flex flex-col gap-5 bg-slate-900/35 border border-slate-808/30 rounded-3xl p-5 relative justify-between">
              
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="38" stroke="#312e81" strokeWidth="8" fill="none" />
                    <circle cx="50" cy="50" r="38" stroke="#10b981" strokeWidth="8" fill="none" strokeDasharray="238.76" strokeDashoffset="40" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-lg font-black text-white">92%</span>
                    <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest font-bold">OPTIMAL ESG</span>
                  </div>
                </div>

                <div className="flex-1 flex flex-col gap-2 leading-relaxed text-xs">
                  <h4 className="font-black text-white text-sm uppercase tracking-wide">Recyclage d'Irrigation</h4>
                  <p className="text-slate-400 mt-1">L'agriculture sous-serre fermée réutilise les condensations de moiteurs, abaissant la consommation d'eaux d'irrigation de 92%.</p>
                </div>
              </div>

              {/* Solid 3-grid stats rows */}
              <div className="grid grid-cols-3 gap-3 border-t border-slate-800/60 pt-4 text-center">
                <div className="p-2.5 bg-[#010804] border border-slate-850 rounded-2xl flex flex-col gap-1">
                  <Leaf className="w-4 h-4 text-emerald-400 mx-auto" />
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Offsets CO2</span>
                  <span className="text-lg font-black text-white">120 T</span>
                </div>
                <div className="p-2.5 bg-[#010804] border border-slate-850 rounded-xl flex flex-col gap-1">
                  <Sparkles className="w-4 h-4 text-emerald-400 mx-auto" />
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Arbres</span>
                  <span className="text-lg font-black text-white">1,500</span>
                </div>
                <div className="p-2.5 bg-[#010804] border border-slate-850 rounded-xl flex flex-col gap-1">
                  <Wind className="w-4 h-4 text-sky-400 mx-auto" />
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Énergie</span>
                  <span className="text-lg font-black text-white">90%</span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 5. COMPLIANCE Tab */}
        {activeTab === "compliance" && (
          <div className="flex flex-col gap-5 animate-fade-in text-xs">
            {/* Verification gauge row */}
            <div className="bg-slate-900/35 border border-slate-808/30 rounded-3xl p-5 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-white">Directives d'Audits SOC-2</span>
                  <span className="text-emerald-400 font-bold">85% Validé</span>
                </div>
                <div className="w-full bg-slate-850 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: "85%" }} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-white">Traçabilité du Registre Logique</span>
                  <span className="text-blue-400 font-bold">78% Actif</span>
                </div>
                <div className="w-full bg-slate-850 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: "78%" }} />
                </div>
              </div>
            </div>

            {/* Active generated report list */}
            <div className="bg-slate-900/35 border border-slate-808/30 rounded-3xl p-5 flex flex-col gap-4">
              <div className="flex justify-between items-center border-b border-slate-850 pb-3 gap-2">
                <div>
                  <h4 className="font-black text-white text-sm uppercase">Registre de Rapports d'Audits Compilés</h4>
                </div>
                <button
                  onClick={() => setShowModal(true)}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider transition cursor-pointer shrink-0"
                >
                  Générer Nouveau
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[500px]">
                  <thead>
                    <tr className="text-slate-500 border-b border-slate-800/60 pb-3 font-bold select-none">
                      <th className="pb-3 text-[10px] tracking-wide font-mono uppercase">ID Identifiant</th>
                      <th className="pb-3 text-[10px] tracking-wide font-mono uppercase">Type Normatif</th>
                      <th className="pb-3 text-[10px] tracking-wide font-mono uppercase">Date</th>
                      <th className="pb-3 text-[10px] tracking-wide font-mono uppercase">Signature Statut</th>
                      <th className="pb-3 text-[10px] tracking-wide font-mono uppercase">Inspecteur</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.map((rep) => (
                      <tr 
                        key={rep.id}
                        className="border-b border-slate-850 hover:bg-slate-900/40 transition font-medium"
                      >
                        <td className="py-3 font-mono font-bold text-slate-300">{rep.id}</td>
                        <td className="py-3 text-slate-200">{rep.type}</td>
                        <td className="py-3 text-slate-400">{rep.date}</td>
                        <td className="py-3">
                          <span className="bg-emerald-500/15 text-emerald-350 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                            {rep.status}
                          </span>
                        </td>
                        <td className="py-3 text-slate-400">{rep.author}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* FOOTER METRIC NOTE */}
      <div className="border-t border-slate-805/30 pt-4 flex items-center justify-between text-[11px] text-slate-500 font-mono z-10">
        <span className="flex items-center gap-1">
          <FolderLock className="w-3.5 h-3.5 text-emerald-600" />
          <span>Certifié conforme aux exigences SOC-2 Type II (Norme A.12) &amp; ISO 27001 Annexes</span>
        </span>
        <span>SHA-256 SCELLÉ</span>
      </div>

      {/* POPUP MODAL COMPILE GENERATION REPORT */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#020a04] border border-emerald-500/30 rounded-3xl p-6 max-w-sm w-full shadow-2xl text-left flex flex-col gap-4">
            <h4 className="text-base font-black text-white uppercase tracking-wider text-center flex items-center gap-2 justify-center">
              <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
              <span>Compiler Rapport</span>
            </h4>
            
            <p className="text-xs text-slate-400 leading-normal font-semibold text-center mt-1">
              Assemble en temps réel un fichier de preuves intègres prêt à être transmis au cabinet de certification d'audits.
            </p>

            {/* Select Audit Type */}
            <div className="flex flex-col gap-1.5 mt-2">
              <label className="text-[9px] font-mono text-emerald-400/80 font-bold uppercase tracking-wider">Norme de Référence</label>
              <select 
                value={newReportType}
                onChange={e => setNewReportType(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-semibold cursor-pointer"
              >
                <option value="ISO 27001">ISO 27001 Annexes</option>
                <option value="SOC-2 Type II">SOC-2 Type II</option>
                <option value="Dossier ESG">Dossier ESG &amp; Sustainability</option>
              </select>
            </div>

            {/* Select Date Area */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-mono text-emerald-400/80 font-bold uppercase tracking-wider">Période Temporelle</label>
              <select 
                value={newReportRange}
                onChange={e => setNewReportRange(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-semibold cursor-pointer"
              >
                <option value="Semaine active">Semaine en cours (Audit à chaud)</option>
                <option value="Dernier mois">Dernier mois d'activité</option>
                <option value="Trimestriel">Dossier Trimestriel Complet</option>
              </select>
            </div>

            <div className="flex gap-3 justify-end mt-4">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-800 text-slate-400 text-xs font-bold transition cursor-pointer hover:bg-slate-900"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={createReportSim}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-400 hover:from-emerald-500 hover:to-emerald-300 text-slate-950 text-xs font-black uppercase tracking-wider transition cursor-pointer shadow-lg shadow-emerald-500/10"
              >
                Générer
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}`
  }
];
