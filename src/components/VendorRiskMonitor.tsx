import React from "react";
import { Server, Database, Github, ShieldAlert, CheckCircle, AlertTriangle, ExternalLink, HelpCircle } from "lucide-react";

export default function VendorRiskMonitor() {
  return (
    <div className="w-full text-slate-100 font-sans flex flex-col relative" id="vendor-risk-monitor-workspace">
      
      {/* Upper informational alert strip for SOC-2 requirements */}
      <div className="bg-emerald-950/20 border border-emerald-900/40 p-4 rounded-xl mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-start gap-2.5">
          <ShieldAlert className="text-emerald-450 w-4 h-4 shrink-0 mt-0.5 animate-pulse" />
          <div className="text-xs font-semibold text-emerald-300">
            <p className="font-extrabold uppercase tracking-wider text-[10px] text-emerald-400">SOC-2 Annexe CC6.3 // Contrôle de la Chaîne Logistique Thème Tiers</p>
            <p className="text-slate-300 mt-0.5 leading-relaxed">
              Surveillance continue de la tolérance aux pannes, de l’intégrité opérationnelle et de la certification de nos sous-traitants d’infrastructure.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 bg-emerald-900/40 border border-emerald-800/40 px-2.5 py-1 rounded font-mono text-[9px] text-emerald-350">
          <span>COHERENCE DU REGISTRE: COMPATIBLE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* AWS CARD */}
        <div className="glass-card p-5 rounded-2xl relative group overflow-hidden border border-emerald-500/15 transition-all hover:border-emerald-500/30">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-350"></div>
          
          <div className="flex items-center justify-between mb-5 relative z-10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-slate-950/50 border border-emerald-900/50 rounded-xl">
                <Server className="text-[#FF9900]" size={20} />
              </div>
              <div>
                <h2 className="text-sm font-black text-white uppercase tracking-wider">AWS Cloud Services</h2>
                <span className="text-[9px] font-mono font-bold text-slate-450 uppercase tracking-widest block mt-0.5">Fournisseur IaaS</span>
              </div>
            </div>
            
            <a href="https://aws.amazon.com/compliance/" target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-white transition">
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="flex items-center justify-between gap-4 mb-6 relative z-10">
            {/* Risk semi-arc Gauge SVG representation */}
            <div className="relative w-28 h-16 overflow-hidden flex flex-col items-center">
              <svg viewBox="0 0 100 50" className="w-full h-full drop-shadow-[0_0_8px_rgba(56,189,248,0.3)]">
                <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="rgba(16,185,129,0.08)" strokeWidth="8" strokeLinecap="round" />
                <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" strokeDasharray="125" strokeDashoffset="25" />
              </svg>
              <div className="absolute bottom-0 text-center">
                <p className="text-lg font-black text-[#38bdf8] font-mono leading-none">85<span className="text-[10px] text-slate-450 font-normal">/100</span></p>
                <p className="text-[9px] text-[#38bdf8] font-mono uppercase font-bold tracking-wider mt-0.5">Faible Risque</p>
              </div>
            </div>

            {/* Real-time Status */}
            <div className="flex flex-col items-center shrink-0">
              <span className="text-[9px] font-mono text-emerald-400/70 uppercase">État de santé</span>
              <div className="relative w-8 h-8 flex items-center justify-center mt-1">
                <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping"></div>
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]"></div>
              </div>
              <span className="text-[10px] text-emerald-350 font-mono font-bold mt-0.5">FONCTIONNEL</span>
            </div>
          </div>

          <div className="space-y-2 text-[11px] font-semibold border-t border-emerald-900/20 pt-4 relative z-10 leading-relaxed font-mono text-slate-350">
            <div className="flex justify-between border-b border-dashed border-emerald-900/10 pb-1.5">
              <span>Dernière vérification :</span>
              <span className="text-white font-bold">Aujourd’hui, 10h30</span>
            </div>
            <div className="flex justify-between border-b border-dashed border-emerald-900/10 pb-1.5">
              <span>Certifications SOC/A.9 :</span>
              <span className="text-emerald-400 font-bold">SOC-2 Type II, ISO 27001</span>
            </div>
            <div className="flex justify-between">
              <span>Alertes d’intégration :</span>
              <span className="text-emerald-400 font-bold">Aucune</span>
            </div>
          </div>
        </div>

        {/* MONGO DB ATLAS CARD */}
        <div className="glass-card p-5 rounded-2xl relative group overflow-hidden border border-emerald-500/15 transition-all hover:border-emerald-500/30">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-350"></div>
          
          <div className="flex items-center justify-between mb-5 relative z-10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-slate-950/50 border border-emerald-900/50 rounded-xl">
                <Database className="text-[#47A248]" size={20} />
              </div>
              <div>
                <h2 className="text-sm font-black text-white uppercase tracking-wider">MongoDB Atlas Database</h2>
                <span className="text-[9px] font-mono font-bold text-slate-450 uppercase tracking-widest block mt-0.5">Stockage NoSQL Multi-Cloud</span>
              </div>
            </div>
            
            <a href="https://www.mongodb.com/cloud/atlas/security" target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-white transition">
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="flex items-center justify-between gap-4 mb-6 relative z-10">
            {/* Risk semi-arc Gauge SVG representation */}
            <div className="relative w-28 h-16 overflow-hidden flex flex-col items-center">
              <svg viewBox="0 0 100 50" className="w-full h-full drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]">
                <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="rgba(16,185,129,0.08)" strokeWidth="8" strokeLinecap="round" />
                <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" strokeDasharray="125" strokeDashoffset="40" />
              </svg>
              <div className="absolute bottom-0 text-center">
                <p className="text-lg font-black text-[#fbbf24] font-mono leading-none">78<span className="text-[10px] text-slate-450 font-normal">/100</span></p>
                <p className="text-[9px] text-[#fbbf24] font-mono uppercase font-bold tracking-wider mt-0.5">Modéré</p>
              </div>
            </div>

            {/* Real-time Status */}
            <div className="flex flex-col items-center shrink-0">
              <span className="text-[9px] font-mono text-emerald-400/70 uppercase">État de santé</span>
              <div className="relative w-8 h-8 flex items-center justify-center mt-1">
                <div className="absolute inset-0 bg-amber-500/20 rounded-full animate-ping"></div>
                <div className="w-2.5 h-2.5 bg-amber-500 rounded-full shadow-[0_0_10px_#fbbf24]"></div>
              </div>
              <span className="text-[10px] text-amber-350 font-mono font-bold mt-0.5">CONFORME RECENT</span>
            </div>
          </div>

          <div className="space-y-2 text-[11px] font-semibold border-t border-emerald-900/20 pt-4 relative z-10 leading-relaxed font-mono text-slate-350">
            <div className="flex justify-between border-b border-dashed border-emerald-900/10 pb-1.5">
              <span>Dernière vérification :</span>
              <span className="text-white font-bold">Hier, 16h15</span>
            </div>
            <div className="flex justify-between border-b border-dashed border-emerald-900/10 pb-1.5">
              <span>Certifications SOC/A.9 :</span>
              <span className="text-slate-300 font-bold">ISO 27001, PCI DSS v4</span>
            </div>
            <div className="flex justify-between">
              <span>Alertes d’intégration :</span>
              <span className="text-amber-400 font-bold">1 Anomalie Initiale</span>
            </div>
          </div>
        </div>

        {/* GITHUB CARD */}
        <div className="glass-card p-5 rounded-2xl relative group overflow-hidden border border-emerald-500/15 transition-all hover:border-emerald-500/30">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-350"></div>
          
          <div className="flex items-center justify-between mb-5 relative z-10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-slate-950/50 border border-emerald-900/50 rounded-xl">
                <Github className="text-white" size={20} />
              </div>
              <div>
                <h2 className="text-sm font-black text-white uppercase tracking-wider">GitHub Enterprise</h2>
                <span className="text-[9px] font-mono font-bold text-slate-450 uppercase tracking-widest block mt-0.5">Gestion de Version & CI/CD</span>
              </div>
            </div>
            
            <a href="https://github.com/security" target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-white transition">
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="flex items-center justify-between gap-4 mb-6 relative z-10">
            {/* Risk semi-arc Gauge SVG representation */}
            <div className="relative w-28 h-16 overflow-hidden flex flex-col items-center">
              <svg viewBox="0 0 100 50" className="w-full h-full drop-shadow-[0_0_8px_rgba(74,222,128,0.3)]">
                <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="rgba(16,185,129,0.08)" strokeWidth="8" strokeLinecap="round" />
                <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#4ade80" strokeWidth="8" strokeLinecap="round" strokeDasharray="125" strokeDashoffset="10" />
              </svg>
              <div className="absolute bottom-0 text-center">
                <p className="text-lg font-black text-emerald-400 font-mono leading-none">92<span className="text-[10px] text-slate-450 font-normal">/100</span></p>
                <p className="text-[9px] text-[#4ade80] font-mono uppercase font-bold tracking-wider mt-0.5">Sécurité Maximale</p>
              </div>
            </div>

            {/* Real-time Status */}
            <div className="flex flex-col items-center shrink-0">
              <span className="text-[9px] font-mono text-emerald-400/70 uppercase">État de santé</span>
              <div className="relative w-8 h-8 flex items-center justify-center mt-1">
                <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping"></div>
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]"></div>
              </div>
              <span className="text-[10px] text-emerald-350 font-mono font-bold mt-0.5">SANS EMBARRAS</span>
            </div>
          </div>

          <div className="space-y-2 text-[11px] font-semibold border-t border-emerald-900/20 pt-4 relative z-10 leading-relaxed font-mono text-slate-350">
            <div className="flex justify-between border-b border-dashed border-emerald-900/10 pb-1.5">
              <span>Dernière vérification :</span>
              <span className="text-white font-bold">Aujourd’hui, 09h00</span>
            </div>
            <div className="flex justify-between border-b border-dashed border-emerald-900/10 pb-1.5">
              <span>Certifications SOC/A.9 :</span>
              <span className="text-emerald-400 font-bold">SOC-2 Type II, FEDRAMP High</span>
            </div>
            <div className="flex justify-between">
              <span>Alertes d’intégration :</span>
              <span className="text-emerald-400 font-bold">Aucune</span>
            </div>
          </div>
        </div>

      </div>

      {/* RECENT ALERTS & TRANSACTION TABLE */}
      <div className="flex flex-col gap-3">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">Maintenant Actif : Registre d'Audits et de Trafic des Fournisseurs</h3>
        
        <div className="glass-card rounded-xl overflow-hidden border border-emerald-900/40">
          
          <div className="w-full flex items-center border-b border-emerald-900/30 bg-emerald-950/20 text-[10px] font-mono font-bold text-emerald-450 uppercase tracking-widest p-3 select-none">
            <div className="w-40">FOURNISSEUR</div>
            <div className="w-36">CATÉGORIE / ÉTAPE</div>
            <div className="flex-1 px-4">ÉVÉNEMENT ANALYTIQUE RECONSTITUÉ</div>
            <div className="w-24 text-right">STATUT SÉCURITÉ</div>
          </div>

          <div className="divide-y divide-emerald-910/12 text-xs">
            
            {/* ROW 1 */}
            <div className="w-full flex items-center p-3.5 hover:bg-emerald-950/20 transition duration-150">
              <div className="w-40 flex items-center gap-2">
                <Server className="w-4 h-4 text-[#FF9900]" />
                <span className="font-bold text-white">AWS Infrastructure</span>
              </div>
              <div className="w-36">
                <span className="text-[9px] font-mono bg-emerald-950/50 border border-emerald-900/50 text-emerald-400 px-2 py-0.5 rounded uppercase font-bold">
                  GESTION IAM
                </span>
              </div>
              <div className="flex-1 px-4 text-slate-300 font-semibold font-mono text-[11px] truncate">
                Mise à jour de la politique de sécurité des vannes d'irrigation IoT effectuée.
              </div>
              <div className="w-24 text-right flex items-center justify-end gap-1.5 font-bold text-emerald-455">
                <CheckCircle className="w-3.5 h-3.5" />
                <span className="text-[10px] font-semibold text-emerald-400 font-mono">Contrôlé</span>
              </div>
            </div>

            {/* ROW 2 */}
            <div className="w-full flex items-center p-3.5 hover:bg-emerald-950/20 transition duration-150">
              <div className="w-40 flex items-center gap-2">
                <Database className="text-[#47A248] w-4 h-4" />
                <span className="font-bold text-white">MongoDB Atlas</span>
              </div>
              <div className="w-36">
                <span className="text-[9px] font-mono bg-amber-500/10 border border-amber-505/20 text-amber-300 px-2 py-0.5 rounded uppercase font-bold">
                  DATABASE LOG
                </span>
              </div>
              <div className="flex-1 px-4 text-amber-300 font-semibold font-mono text-[11px] truncate">
                Log de requêtes d'accès : Activité anonyme inhabituelle identifiée (Recherche de patterns IP).
              </div>
              <div className="w-24 text-right flex items-center justify-end gap-1.5 font-bold text-amber-455">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[10px] font-semibold text-amber-400 font-mono">Enquête</span>
              </div>
            </div>

            {/* ROW 3 */}
            <div className="w-full flex items-center p-3.5 hover:bg-emerald-950/20 transition duration-150 font-semibold">
              <div className="w-40 flex items-center gap-2">
                <Github className="text-white w-4 h-4" />
                <span className="font-bold text-white">GitHub Cloud</span>
              </div>
              <div className="w-36">
                <span className="text-[9px] font-mono bg-emerald-950/50 border border-emerald-900/50 text-emerald-400 px-2 py-0.5 rounded uppercase font-bold">
                  CI/CD ACCÈS
                </span>
              </div>
              <div className="flex-1 px-4 text-slate-350 font-semibold font-mono text-[11px] truncate">
                Un nouveau collaborateur accrédité externe a été ajouté et audité.
              </div>
              <div className="w-24 text-right flex items-center justify-end gap-1.5 font-bold text-emerald-455">
                <CheckCircle className="w-3.5 h-3.5" />
                <span className="text-[10px] font-semibold text-emerald-400 font-mono">Examen OK</span>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
