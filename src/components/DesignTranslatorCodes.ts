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
        <div className="bg-black/40 border border-indigo-950 p-4 rounded-xl flex flex-col gap-3">
          <span className="text-xs font-mono text-indigo-300 font-bold">REQUEST BODY (RAW JSON)</span>
          <textarea 
            className="w-full h-32 bg-black text-emerald-400 font-mono text-xs p-3 rounded-lg border border-indigo-900 focus:outline-none"
            defaultValue={JSON.stringify({ username: "alex_ciso", key_proof_token: "sha256_..." }, null, 2)}
          />
          <button 
            onClick={runRequestSim}
            className="bg-pink-500 hover:bg-pink-400 text-black py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" /> Enfiler la Requête
          </button>
        </div>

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
  }
];
