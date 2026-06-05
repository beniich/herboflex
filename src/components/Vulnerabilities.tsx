import React, { useState } from "react";
import { ShieldAlert, CheckCircle2, AlertOctagon, AlertTriangle, RefreshCw, Terminal, ArrowUpRight, ShieldCheck, Heart } from "lucide-react";

interface CveItem {
  id: string;
  pkg: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  date: string;
  status: "Patched" | "Vulnerable" | "Evaluating";
}

export default function Vulnerabilities() {
  const [cves, setCves] = useState<CveItem[]>([
    { id: "CVE-2024-21626", pkg: "runc containerization engine", severity: "Critical", date: "2026-03-01", status: "Vulnerable" },
    { id: "CVE-2023-45857", pkg: "zlib library dependency", severity: "Critical", date: "2026-02-15", status: "Patched" },
    { id: "CVE-2024-1082", pkg: "postgres database connection node", severity: "High", date: "2026-02-28", status: "Patched" },
    { id: "CVE-2024-3847", pkg: "openssl transit cipher package", severity: "Medium", date: "2026-03-05", status: "Evaluating" },
    { id: "CVE-2024-5592", pkg: "axios client-side wrapper", severity: "Low", date: "2026-03-06", status: "Patched" }
  ]);
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditLogs, setAuditLogs] = useState<string[]>([]);

  const runAuditSim = () => {
    setIsAuditing(true);
    setAuditLogs(["[SYSTEM LOG] Lancement de l'audit complet du code package.json...", "[SYSTEM LOG] Vérification de l'arbre de dépendance node_modules...", "[SYSTEM LOG] Comparaison avec la base de données US National Vulnerability Database (NVD)..."]);
    
    setTimeout(() => {
      setAuditLogs(prev => [
        ...prev,
        "[AUDIT OK] 126 modules examinés.",
        "[ALERT] CVE-2024-21626 nécessite une mise à jour d'urgence de la version runc (A.12 // Isolation conteneurs)."
      ]);
      setIsAuditing(false);
    }, 1500);
  };

  const patchCve = (id: string) => {
    setCves(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: "Patched" };
      }
      return item;
    }));
  };

  return (
    <div className="w-full text-slate-100 font-sans flex flex-col gap-6 animate-fade-in" id="vulnerability-patch-root">
      
      {/* Header Infoplate */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-rose-950/10 border border-rose-900/30 rounded-xl gap-3">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="text-rose-450 w-4 h-4 animate-pulse shrink-0" />
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-300 block">
              GESTION DES VULNÉRABILITÉS & CORRECTIFS (SOC-2 CC7.1 // A.12.6)
            </span>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Surveillance continue des failles CVE associées aux micro-logiciels IoT et paquets de serveurs herboricoles.
            </p>
          </div>
        </div>
        <button
          onClick={runAuditSim}
          disabled={isAuditing}
          className="bg-rose-500 hover:bg-rose-400 disabled:opacity-50 text-slate-950 text-xs font-black px-4.5 py-2.5 rounded-xl transition cursor-pointer font-bold flex items-center gap-1.5 shadow-lg shadow-rose-500/10"
        >
          <RefreshCw size={13} className={isAuditing ? "animate-spin" : ""} />
          <span>{isAuditing ? "Vérification..." : "Vérifier Dépendances CVE"}</span>
        </button>
      </div>

      {/* KPI WIDGET ROW: Quick totals (Matches image #7) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-5 rounded-2xl border border-rose-500/15 relative">
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-rose-500/10 text-rose-350 text-[8px] font-mono px-1.5 py-0.2 rounded border border-rose-500/20 font-black tracking-widest leading-none">
            ALERTE
          </div>
          <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-400">CVEs Vulnérables Actives</p>
          <p className="text-2xl font-black font-mono text-white mt-1">
            {cves.filter(item => item.status === "Vulnerable").length}
          </p>
          <span className="text-[10.5px] text-slate-400">Nécessite patch immédiat</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-emerald-500/15">
          <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 font-extrabold pb-0.5">Correctifs Validés</p>
          <p className="text-2xl font-black font-mono text-white mt-1">
            {cves.filter(item => item.status === "Patched").length}
          </p>
          <span className="text-[10.5px] text-slate-400 block mt-0.5">Conforme au registre SOC-2</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-emerald-500/15">
          <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-350 font-extrabold pb-0.5">Audit de Paquets</p>
          <p className="text-2xl font-black font-mono text-white mt-1">100%</p>
          <span className="text-[10.5px] text-slate-400 block mt-0.5">Couverture sécurité continue</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT COMPILER: CVE DETAILS LISTING */}
        <div className="lg:col-span-8 glass-card rounded-2xl p-5 border border-rose-500/15 flex flex-col gap-4 shadow-2xl relative">
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Catalogue des Vulnérabilités CVE Détectées</h4>
            <p className="text-xs text-rose-350/70 mt-1 font-semibold leading-relaxed">Suivi d'intégrité de la chaîne de paquets système (SOC-2 CC7 // A.12).</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 font-medium">
              <thead>
                <tr className="border-b border-rose-500/10 text-rose-400 font-mono text-[10px] uppercase font-bold">
                  <th className="py-2.5">CVE REF</th>
                  <th className="py-2.5">Paquet / Dépendance</th>
                  <th className="py-2.5">Gravité</th>
                  <th className="py-2.5">Détecté</th>
                  <th className="py-2.5 text-center">Statut</th>
                  <th className="py-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rose-500/5 font-semibold">
                {cves.map((item) => (
                  <tr key={item.id} className="hover:bg-rose-950/5 transition">
                    <td className="py-3 font-mono text-white font-bold">{item.id}</td>
                    <td className="py-3 text-[11px] text-slate-200">{item.pkg}</td>
                    <td className="py-3">
                      <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded font-black uppercase tracking-wider ${
                        item.severity === "Critical" 
                          ? "bg-rose-500/15 text-rose-400 border border-rose-500/20" 
                          : "bg-orange-500/10 text-orange-400 border border-orange-550/15"
                      }`}>
                        {item.severity}
                      </span>
                    </td>
                    <td className="py-3 font-mono text-[10.5px] text-slate-400">{item.date}</td>
                    <td className="py-3 text-center">
                      <span className={`text-[9.5px] font-mono px-2 py-0.5 rounded uppercase font-black tracking-wide border ${
                        item.status === "Patched"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-550/15"
                          : (item.status === "Vulnerable" ? "bg-rose-500/10 text-rose-300 border-rose-500/20 animate-pulse" : "bg-slate-805/40 text-slate-400 border-slate-900")
                      }`}>
                        {item.status === "Patched" ? "Corrigé" : (item.status === "Vulnerable" ? "Faillible" : "Évaluation")}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      {item.status === "Vulnerable" ? (
                        <button
                          onClick={() => patchCve(item.id)}
                          className="bg-rose-500/20 hover:bg-rose-500/35 text-rose-300 border border-rose-500/30 text-[9.5px] font-bold px-2.5 py-1 rounded cursor-pointer uppercase font-mono tracking-wider transition"
                        >
                          Appliquer Patch
                        </button>
                      ) : (
                        <span className="text-[10px] font-mono text-emerald-555 font-bold">Patched ✓</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT PARSER: AUDITING SHELL TERMINAL */}
        <div className="lg:col-span-4 bg-[#0a0002] border border-rose-500/15 rounded-2xl p-4 flex flex-col justify-between min-h-[300px] shadow-2xl overflow-hidden relative font-mono">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 blur-[40px] rounded-full pointer-events-none"></div>
          
          <div className="flex items-center justify-between border-b border-rose-950 pb-2 text-[10px] text-rose-350 uppercase font-black">
            <div className="flex items-center gap-2">
              <Terminal size={14} className="text-rose-450 animate-pulse" />
              <span>npm-audit // audit security logs</span>
            </div>
            <span>ROOT_ENV</span>
          </div>

          <div className="flex-1 my-3 bg-black/40 p-3 rounded-lg border border-rose-950 text-[10.5px] leading-relaxed text-rose-400 overflow-y-auto max-h-[180px] space-y-1">
            {auditLogs.length === 0 ? (
              <span className="text-slate-500 italic">$ En attente de commande de diagnostic d'audit... Cliquez sur "Vérifier Dépendances CVE" pour lancer l'analyseur NPM.</span>
            ) : (
              auditLogs.map((log, i) => <div key={i} className="leading-normal"><span className="text-rose-600 select-none mr-1">$</span> {log}</div>)
            )}
          </div>

          <div className="border-t border-rose-950 pt-3 text-[9.5px] text-rose-500/60 leading-normal font-bold">
            ★ SÉCURISÉ : Conformité ISO CC6.3 validée trimestriellement. Les dépendances vulnérables génèrent une alerte SIEM immédiate.
          </div>
        </div>

      </div>

    </div>
  );
}
