import React, { useState } from "react";
import { Terminal, Shield, RefreshCw, AlertTriangle, Play, HelpCircle, Eye, Sliders, Globe, Cpu, UserCheck } from "lucide-react";

interface ThreatLog {
  id: string;
  ip: string;
  country: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  target: string;
  event: string;
  timestamp: string;
}

export default function SiemThreatHunting() {
  const [logs, setLogs] = useState<ThreatLog[]>([
    { id: "SIEM-091", ip: "185.220.101.5", country: "DE (Tor Exit)", severity: "Critical", target: "Antennes LoRa Receveur Est", event: "Force brute d'AppKey LoRa", timestamp: "11:03 UTC" },
    { id: "SIEM-090", ip: "45.143.203.111", country: "RU (Hosting-Proxy)", severity: "High", target: "API Gateway (/auth/mfa)", event: "Tentative d'injection SQL brute", timestamp: "10:52 UTC" },
    { id: "SIEM-089", ip: "109.25.14.88", country: "FR (Residential)", severity: "Medium", target: "Portail Télémétrie CISO", event: "Brute face MFA détection", timestamp: "10:29 UTC" },
    { id: "SIEM-088", ip: "192.168.1.45", country: "Local Network", severity: "Low", target: "Compensateur Climat PLC", event: "Calibrage manuel de capteur", timestamp: "10:15 UTC" }
  ]);
  const [selectedIp, setSelectedIp] = useState("185.220.101.5");
  const [analyzerActive, setAnalyzerActive] = useState(false);
  const [analyzerText, setAnalyzerText] = useState("// EN ATTENTE D'ÉVALUATION DE NOEUD\n// Cliquez sur 'Visualiser Graph' pour tracker l'affluence du payload.");

  const handleRunAnalysis = (ip: string) => {
    setAnalyzerActive(true);
    setAnalyzerText(`// SCANNING THREAT RELATION OF IP: ${ip}...\n// Resolving geo-coordinates... OK\n// Trace path mapping: Tor Relay node -> Proxy hop -> Herboferme DMZ -> Target PLC.\n// WARNING: Threat matched with SOC-2 Annex CC7.1 suspicious pattern database.`);
    setTimeout(() => {
      setAnalyzerActive(false);
    }, 1200);
  };

  return (
    <div className="w-full text-slate-100 font-sans flex flex-col gap-6 animate-fade-in" id="siem-threat-hunting-root">
      
      {/* Header Infoplate */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-emerald-950/20 border border-emerald-900/40 rounded-xl gap-3">
        <div className="flex items-center gap-2.5">
          <Terminal className="text-emerald-400 w-4 h-4 animate-pulse shrink-0" />
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300 block">
              SYSTÈME SIEM & TRAQUE DES MENACES LOCO-RÉGIONALES (SOC-2 CC7.2 // A.13)
            </span>
            <p className="text-[11px] text-slate-300 mt-0.5 font-semibold">
              Analyse de corrélation de paquets, détection d'intrusions sur les hôtes radio LoRaWAN et ports industriels d'irrigation.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 rounded font-mono text-[9px] text-rose-350 font-bold">
          <Shield className="w-3.5 h-3.5" />
          <span>PARE-FEU DE BLOCAGE ACTIF (IPS)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT COMPILER: SIEM RELATIONAL NODE GRAPH (Matches Image #10) */}
        <div className="lg:col-span-5 glass-card rounded-2xl p-5 border border-emerald-500/15 flex flex-col gap-5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[40px] rounded-full pointer-events-none"></div>
          
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Graphe Relationnel des Menaces Réseau</h4>
            <p className="text-xs text-emerald-350/70 mt-1 font-semibold leading-relaxed">Topographie visuelle de la transmission du paquet suspect bloqué par la DMZ d'Herboferme.</p>
          </div>

          <div className="relative border border-emerald-900/30 rounded-xl bg-black/50 overflow-hidden h-72 flex items-center justify-center">
            
            {/* Custom Interactive SVG Node Network layout representing Image 10 threat nodes */}
            <svg className="w-full h-full relative z-10" viewBox="0 0 400 240">
              <defs>
                <linearGradient id="glowR" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              
              {/* Connection Lines with interactive flow glow animations */}
              <line x1="50" y1="120" x2="150" y2="70" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5" className="animate-[dash_10s_linear_infinite]" />
              <line x1="150" y1="70" x2="250" y2="120" stroke="#f59e0b" strokeWidth="1.5" />
              <line x1="250" y1="120" x2="350" y2="170" stroke="#10b981" strokeWidth="1.5" />
              <line x1="250" y1="120" x2="350" y2="70" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3" />

              {/* Node 1: Threat Agent (IP) */}
              <g className="cursor-pointer group" onClick={() => handleRunAnalysis("185.220.101.5")}>
                <circle cx="50" cy="120" r="16" fill="#1c0a0c" stroke="#ef4444" strokeWidth="2" className="animate-pulse" />
                <Globe x="40" y="110" className="w-5 h-5 text-rose-500" />
                <text x="50" y="152" fill="#ef4444" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Attack IP</text>
              </g>

              {/* Node 2: Proxy Relays */}
              <g className="cursor-pointer" onClick={() => handleRunAnalysis("45.143.203.111")}>
                <circle cx="150" cy="70" r="14" fill="#1c1103" stroke="#f59e0b" strokeWidth="1.5" />
                <Sliders x="141" y="61" className="w-4 h-4 text-amber-500" />
                <text x="150" y="98" fill="#f59e0b" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Tor Proxy</text>
              </g>

              {/* Node 3: Herboferme Gateway */}
              <g className="cursor-pointer" onClick={() => handleRunAnalysis("109.25.14.88")}>
                <circle cx="250" cy="120" r="16" fill="#01180b" stroke="#10b981" strokeWidth="2" />
                <UserCheck x="240" y="110" className="w-5 h-5 text-emerald-400" />
                <text x="250" y="152" fill="#10b981" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">DMZ Firewall</text>
              </g>

              {/* Node 4: Target PLC Sensor Area */}
              <g className="cursor-pointer" onClick={() => handleRunAnalysis("192.168.1.45")}>
                <circle cx="350" cy="170" r="14" fill="#01180b" stroke="#10b981" strokeWidth="1.5" />
                <Cpu x="341" y="161" className="w-4 h-4 text-emerald-400" />
                <text x="350" y="198" fill="#10b981" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Greenhouse PLC</text>
              </g>

              {/* Node 5: Blocked Vector */}
              <g>
                <circle cx="350" cy="70" r="14" fill="#1c0a0c" stroke="#ef4444" strokeWidth="1.5" />
                <AlertTriangle x="341" y="61" className="w-4 h-4 text-rose-500 animate-bounce" />
                <text x="350" y="98" fill="#ef4444" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Blocked Action</text>
              </g>
            </svg>

            <div className="absolute bottom-2 left-2 text-[9px] font-mono text-emerald-500 border border-emerald-900 bg-[#000a04] px-1.5 py-0.5 rounded uppercase select-none font-bold">
              ✓ LEDGER SYNCED
            </div>
          </div>
        </div>

        {/* RIGHT METRIC: INTERACTIVE ATTACK LOG STREAM */}
        <div className="lg:col-span-7 bg-[#021307]/40 border border-emerald-900/40 rounded-2xl p-5 flex flex-col justify-between shadow-2xl relative">
          
          <div className="flex flex-col gap-4">
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Table d'Analyse des Événements Intrusion (SIEM)</h4>
              <p className="text-xs text-emerald-350/70 mt-1 font-semibold">Trafic radio et requêtes interceptées au pare-feu d'exposition du réseau herboricole.</p>
            </div>

            <div className="space-y-2.5 max-h-[170px] overflow-y-auto">
              {logs.map((log) => (
                <div
                  key={log.id}
                  onClick={() => {
                    setSelectedIp(log.ip);
                    handleRunAnalysis(log.ip);
                  }}
                  className={`p-3.5 rounded-xl border transition flex items-center justify-between cursor-pointer ${
                    selectedIp === log.ip
                      ? "bg-rose-955/20 border-rose-550/30 text-white shadow-xl shadow-rose-950/10"
                      : "bg-[#010905]/40 border-emerald-900/20 text-slate-300 hover:border-emerald-555"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-emerald-400 border border-emerald-900/60 font-bold">
                      {log.ip}
                    </span>
                    <div>
                      <span className="text-xs font-bold text-white block">{log.event}</span>
                      <span className="text-[10px] text-slate-400 font-medium font-mono block mt-0.5">{log.target} ({log.country})</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className={`text-[9.5px] font-mono px-2 py-0.5 rounded uppercase font-bold border ${
                      log.severity === "Critical"
                        ? "bg-rose-500/15 text-rose-400 border-rose-500/25 animate-pulse"
                        : (log.severity === "High" ? "bg-orange-500/10 text-orange-400 border-orange-500/15" : "bg-emerald-500/10 text-emerald-300 border-emerald-900/40")
                    }`}>
                      {log.severity}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">{log.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-emerald-900/40 rounded-xl p-3 bg-black/40 text-[10.5px] font-mono mt-4 leading-relaxed text-emerald-400">
            <span className="text-emerald-555 font-bold mr-1">RÉSULTAT D'ANALYSE DU NOEUD SECOPS ({selectedIp}) :</span> <br />
            {analyzerText}
          </div>

        </div>

      </div>

    </div>
  );
}
