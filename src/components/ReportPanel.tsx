import React, { useState } from "react";
import { Policy, AuditLog, ComplianceScore } from "../types";
import { 
  ShieldCheck, 
  FileCheck2, 
  Download, 
  Database, 
  Terminal, 
  Sparkles, 
  Play, 
  RefreshCw, 
  CheckCircle, 
  AlertOctagon, 
  HelpCircle,
  Bug,
  BookOpen,
  CloudLightning,
  Lock,
  Printer
} from "lucide-react";

interface ReportPanelProps {
  score: ComplianceScore;
  policies: Policy[];
  ledger: AuditLog[];
  restoreState: {
    status: "Success" | "Failed" | "Pending" | "Never";
    timestamp: string | null;
    logs: string[];
    restoredRecords: number;
  };
  onRunRestoreTest: () => void;
  onVerifyLedger: () => Promise<{ verified: boolean; details: string; brokenIndex: number }>;
  onTamperLedger: () => void;
  onResetLedger: () => void;
  isActionLoading: boolean;
}

export default function ReportPanel({
  score,
  policies,
  ledger,
  restoreState,
  onRunRestoreTest,
  onVerifyLedger,
  onTamperLedger,
  onResetLedger,
  isActionLoading
}: ReportPanelProps) {
  const [verificationResult, setVerificationResult] = useState<{
    status: "idle" | "running" | "success" | "danger";
    details: string;
    timestamp: string | null;
  }>({ status: "idle", details: "", timestamp: null });

  const [activeTab, setActiveTab] = useState<"dashboard" | "ledger" | "restoration">("dashboard");
  const [showCertifiedReportModal, setShowCertifiedReportModal] = useState(false);

  // Trigger ledger cryptographic validation
  const handleVerify = async () => {
    setVerificationResult({ status: "running", details: "Lancement de l'opération de hashing SHA-256 complet...", timestamp: null });
    
    // Simulate short network evaluation
    setTimeout(async () => {
      try {
        const res = await onVerifyLedger();
        if (res.verified) {
          setVerificationResult({
            status: "success",
            details: res.details,
            timestamp: new Date().toLocaleTimeString()
          });
        } else {
          setVerificationResult({
            status: "danger",
            details: res.details,
            timestamp: new Date().toLocaleTimeString()
          });
        }
      } catch (err) {
        setVerificationResult({
          status: "danger",
          details: "Échec de connexion avec le service cryptographique.",
          timestamp: new Date().toLocaleTimeString()
        });
      }
    }, 1200);
  };

  // ScoreGauge calculation for radial SVG path
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score.overall / 100) * circumference;

  const scoreColor = (val: number) => {
    if (val >= 90) return "text-emerald-400 stroke-emerald-400";
    if (val >= 70) return "text-amber-400 stroke-amber-400";
    return "text-rose-500 stroke-rose-500";
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in" id="compliance-panel">
      
      {/* Upper sub-navigation specific to compliance audits */}
      <div className="flex items-center justify-between border-b border-emerald-900/30 pb-3 flex-wrap gap-3">
        <div className="flex items-center gap-1.5 bg-[#011406]/60 border border-emerald-900/60 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-black tracking-tight transition cursor-pointer ${
              activeTab === "dashboard" ? "bg-emerald-950 text-emerald-300 border border-emerald-500/20 shadow-lg" : "text-emerald-500/80 hover:text-white"
            }`}
          >
            Vue d'ensemble SOC-2 / ISO
          </button>
          <button
            onClick={() => setActiveTab("ledger")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-black tracking-tight transition cursor-pointer ${
              activeTab === "ledger" ? "bg-emerald-950 text-emerald-300 border border-emerald-500/20 shadow-lg" : "text-emerald-500/80 hover:text-white"
            }`}
          >
            Grand livre (Durable Audit Trail)
          </button>
          <button
            onClick={() => setActiveTab("restoration")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-black tracking-tight transition cursor-pointer ${
              activeTab === "restoration" ? "bg-emerald-950 text-emerald-300 border border-emerald-500/20 shadow-lg" : "text-emerald-500/80 hover:text-white"
            }`}
          >
            Disaster Recovery & Restauration
          </button>
        </div>

        {/* Generate / download button */}
        <button
          onClick={() => setShowCertifiedReportModal(true)}
          className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-xs font-black px-4 py-2.5 rounded-xl flex items-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-500/10"
        >
          <Download className="w-4 h-4" />
          <span>Générer le Rapport Certifié PDF</span>
        </button>
      </div>

      {/* VIEW 1: MAIN COMPLIANCE BOARD */}
      {activeTab === "dashboard" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up">
          
          {/* Detailed Gauge Card */}
          <div className="glass-card rounded-2xl p-6 flex flex-col items-center text-center justify-between min-h-[360px] shadow-2xl">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-emerald-400 font-extrabold uppercase">
                Score Global
              </span>
              <h4 className="text-sm font-bold text-white mt-1 uppercase">Conformité Réglementaire</h4>
              <p className="text-xs text-emerald-300/80 mt-1 font-semibold max-w-[220px]">Compilations pondérées des exigences SOC-2 et annexes ISO-27001.</p>
            </div>

            {/* ScoreGauge Component */}
            <div className="relative my-6 select-none">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  className="stroke-emerald-950/40"
                  strokeWidth="10"
                  fill="transparent"
                />
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  className={`transition-all duration-1000 ease-in-out ${scoreColor(score.overall)}`}
                  strokeWidth="12"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black font-mono text-white leading-none">
                  {score.overall}
                </span>
                <span className="text-[10px] text-emerald-400 font-extrabold font-mono tracking-wider uppercase mt-1">
                  SUR 100
                </span>
              </div>
            </div>

            {/* Diagnostics breakdown */}
            <div className="w-full text-xs flex flex-col gap-2.5 bg-emerald-950/20 p-4 rounded-xl border border-emerald-900/40 text-left font-mono font-bold text-emerald-300">
              <div className="flex justify-between items-center">
                <span className="text-emerald-500/70 text-[10px] uppercase">Intégrité Audit Ledger :</span>
                <span className={`font-bold font-mono ${score.auditTrailScore === 100 ? "text-emerald-400" : "text-rose-400 animate-pulse"}`}>
                  {score.auditTrailScore === 100 ? "INTEGRE" : "ALTERE!"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-emerald-500/70 text-[10px] uppercase">MFA CISO (Accès logique) :</span>
                <span className="text-white font-mono font-bold">{score.mfaCompliance}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-emerald-500/70 text-[10px] uppercase">S3 Recovery Tests :</span>
                <span className="text-white font-mono font-bold">{score.restoreStateScore}%</span>
              </div>
            </div>
          </div>

          {/* Guidelines/Policy checks list */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Clauses de Spécification Certifiées</h4>
                  <p className="text-xs text-emerald-350/70 mt-1 font-semibold font-sans">Suivi continu des contrôles clés audités ISO 27001 : 2022 et SOC-2</p>
                </div>
                <span className="text-[10px] font-mono font-bold bg-purple-500/10 text-purple-300 border border-purple-500/25 px-2.5 py-0.5 rounded">
                  ANALYSEUR CONTINU
                </span>
              </div>

              {/* Policy List Grid */}
              <div className="flex flex-col gap-2.5 mt-5">
                {policies.map(policy => (
                  <div 
                    key={policy.id} 
                    className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-950/10 border border-emerald-900/30 hover:border-emerald-500/30 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8.5 h-8.5 rounded-lg border flex items-center justify-center font-mono font-bold text-[10px] shrink-0 ${
                        policy.status === "Conforme" 
                        ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" 
                        : (policy.status === "Attention" ? "bg-amber-500/10 text-amber-300 border-amber-500/20" : "bg-rose-500/10 text-rose-300 border-rose-500/25")
                      }`}>
                        {policy.id.replace("ISO-", "")}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">{policy.name}</span>
                        <span className="text-[10px] text-emerald-500/70 uppercase font-bold font-mono mt-0.5 block">{policy.category}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold tracking-wide border ${
                        policy.status === "Conforme" 
                        ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" 
                        : (policy.status === "Attention" ? "bg-amber-500/10 text-amber-300 border-amber-500/20" : "bg-rose-500/10 text-rose-300 border-rose-500/20")
                      }`}>
                        {policy.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-[11px] text-emerald-400 font-mono font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Diagnostic totalisé conforme à la norme internationale de sécurité</span>
            </div>
          </div>

        </div>
      )}

      {/* VIEW 2: CRYPTOGRAPHIC LEDGER / AUDIT TRAIL */}
      {activeTab === "ledger" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up">
          
          {/* Controls Panel */}
          <div className="glass-card rounded-2xl p-6 flex flex-col justify-between h-auto shadow-2xl">
            <div className="flex flex-col gap-5">
              <div>
                <span className="text-[10px] font-mono tracking-wider text-emerald-400 font-bold uppercase">
                  Service d'intégrité
                </span>
                <h4 className="text-sm font-bold text-white mt-1 uppercase">Validation de l'Audit Trail</h4>
                <p className="text-xs text-emerald-300/80 mt-1 leading-relaxed font-semibold">Conformément à la clause ISO-A.12.4, les journaux système d'Herboferme forment une chaîne cryptographique (chaînage des hashes prėcédents) rendant le journal d'audit 100% infalsifiable.</p>
              </div>

              {/* Action triggers */}
              <div className="flex flex-col gap-2.5">
                <button
                  onClick={handleVerify}
                  disabled={verificationResult.status === "running"}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-50 cursor-pointer shadow-lg shadow-emerald-500/10"
                >
                  <FileCheck2 className="w-4 h-4" />
                  <span>Vérifier l'intégrité du Ledger</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={onTamperLedger}
                    className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/20 font-bold text-[10px] py-1.5 rounded-xl flex items-center justify-center gap-1.5 transition uppercase cursor-pointer"
                    title="Modifie un log historique pour tester la non-répudiation cryptographique"
                  >
                    <Bug className="w-3.5 h-3.5 text-rose-450" />
                    <span>Hacker/Altérer</span>
                  </button>
                  <button
                    onClick={onResetLedger}
                    className="bg-emerald-950/40 hover:bg-emerald-950 text-emerald-300 border border-emerald-900/60 font-bold text-[10px] py-1.5 rounded-xl flex items-center justify-center gap-1.5 transition uppercase cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Reset Ledger</span>
                  </button>
                </div>
              </div>

              {/* Live Verification Diagnostic Report */}
              <div className="border border-emerald-900/60 rounded-xl p-4 bg-emerald-950/20">
                <p className="text-[10px] font-mono text-emerald-450 uppercase tracking-wider font-extrabold text-center">
                  Certificat d'intégrité live
                </p>
                
                {verificationResult.status === "idle" && (
                  <p className="text-[11px] text-emerald-305/70 mt-2 italic font-medium leading-relaxed text-center">Aucune validation en cours. Cliquez sur "Vérifier l'intégrité du Ledger" pour lancer le test de cohérence de hash SHA-256 complet.</p>
                )}

                {verificationResult.status === "running" && (
                  <div className="mt-3 flex items-center justify-center gap-2.5 text-xs text-blue-400 font-mono animate-pulse">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Calcul du hash d'intégrité SOC-2...</span>
                  </div>
                )}

                {verificationResult.status === "success" && (
                  <div className="mt-3 flex flex-col gap-2 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-lg">
                    <div className="flex items-center gap-2 text-xs text-emerald-300 font-bold font-mono">
                      <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
                      <span>LEDGER INTEGRI RECONNU</span>
                    </div>
                    <p className="text-[11px] text-emerald-250 leading-relaxed font-mono mt-0.5">
                      {verificationResult.details}
                    </p>
                    <span className="text-[9px] text-emerald-550 font-mono font-bold block mt-1 text-right">
                      Horodatage : {verificationResult.timestamp}
                    </span>
                  </div>
                )}

                {verificationResult.status === "danger" && (
                  <div className="mt-3 flex flex-col gap-2 bg-rose-500/10 border border-rose-500/20 p-3 rounded-lg">
                    <div className="flex items-center gap-2 text-xs text-rose-350 font-bold font-mono">
                      <AlertOctagon className="w-4 h-4 shrink-0 animate-bounce text-rose-450" />
                      <span>RUPTURE DE SÉCURITÉ CONCERNÉE</span>
                    </div>
                    <p className="text-[11px] text-rose-250 leading-normal font-mono border-l-2 border-rose-500 pl-2 mt-0.5">
                      {verificationResult.details}
                    </p>
                    <span className="text-[9px] text-rose-500 font-mono font-bold block mt-1 text-right">
                      Horodatage : {verificationResult.timestamp}
                    </span>
                  </div>
                )}

              </div>
            </div>

            <div className="text-[10px] text-emerald-500/80 font-mono max-w-[240px] mt-4 leading-relaxed p-2.5 rounded bg-emerald-950/20 border border-emerald-900/40 font-semibold">
              SHA-256 = H(Id + Date + Acteur + Action + Details + Prev_Hash)
            </div>
          </div>

          {/* Interactive Ledger list visualization with chains */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Registre Blockchain d'Audit (Ledger)</h4>
                  <p className="text-xs text-emerald-350/70 mt-1 font-semibold">Dernières entrées enregistrées de façon permanente et chaînée</p>
                </div>
                <span className="text-[10px] font-bold px-3 py-1 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-900/60 font-mono uppercase font-extrabold">
                  {ledger.length} BLOCS
                </span>
              </div>

              {/* Ledger Blocks with visible Link-Lines */}
              <div className="flex flex-col gap-3.5 mt-5 overflow-y-auto max-h-[380px] pr-1">
                {ledger.slice().reverse().map((log, index) => {
                  const isTampered = log.details.includes("ACCÈS PRIVILÉGIÉ MODIFIÉ");
                  
                  return (
                    <div 
                      key={log.id} 
                      className={`relative p-4 rounded-xl border flex flex-col gap-2.5 transition-all ${
                        isTampered 
                          ? "bg-rose-955/20 border-rose-500/50 text-rose-200 shadow-md" 
                          : "bg-emerald-955/5 border-emerald-900/40 hover:border-emerald-500/20"
                      }`}
                      id={`ledger-block-${log.id}`}
                    >
                      {/* Connection Chain Icon indicator */}
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-black/40 text-emerald-400 border border-emerald-900/60 font-bold">
                            {log.id}
                          </span>
                          <span className="text-xs font-bold text-white">{log.action}</span>
                        </div>
                        <span className="font-mono text-[10px] text-emerald-500/70">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </span>
                      </div>

                      <div className="text-xs text-emerald-100 bg-black/40 p-3 rounded-lg border border-emerald-900/40 leading-relaxed font-mono">
                        <span className="text-emerald-450 font-bold mr-1">Actor:</span> {log.actor} <br />
                        <span className="text-emerald-450 font-bold mr-1">Details:</span> {log.details}
                      </div>

                      {/* Cryptographic Hashes output */}
                      <div className="text-[9px] font-mono text-emerald-400/80 leading-normal flex flex-col gap-1.5 pt-1 border-t border-emerald-900/20 font-semibold">
                        <div className="flex justify-between">
                          <span className="truncate max-w-[200px]" title={log.prevHash}>
                            <span className="font-extrabold text-emerald-400">PREV_HASH:</span> {log.prevHash}
                          </span>
                          <span className="text-emerald-400 font-extrabold bg-emerald-500/10 border border-emerald-500/20 px-1.5 rounded">CHAÎNÉ ✓</span>
                        </div>
                        <div className="flex justify-between">
                          <span className={`truncate max-w-[200px] ${isTampered ? "text-rose-400 font-extrabold" : ""}`} title={log.hash}>
                            <span className="font-extrabold text-emerald-600">NODE_HASH:</span> {log.hash}
                          </span>
                          <span className="text-emerald-600 font-bold">SHA-256</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <p className="text-[10px] text-emerald-500/60 mt-4 leading-relaxed font-mono font-bold uppercase">
              ★ Toute tentative de falsification des données en mémoire casse immédiatement l'ancrage de hashes. Les auditeurs de conformité SOC-2 sont notifiés instantanément.
            </p>
          </div>

        </div>
      )}

      {/* VIEW 3: DISASTER RECOVERY & S3 BACKUP RESTORATIONS TIMER */}
      {activeTab === "restoration" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up">
          
          <div className="glass-card rounded-2xl p-6 flex flex-col justify-between h-auto shadow-2xl">
            <div className="flex flex-col gap-5">
              <div>
                <span className="text-[10px] font-mono tracking-wider text-emerald-400 font-bold uppercase">
                  Service Disaster Recovery
                </span>
                <h4 className="text-sm font-bold text-white mt-1 uppercase">S3 Restore-Test monthly</h4>
                <p className="text-xs text-emerald-300/80 mt-1 leading-relaxed font-semibold">
                  L'exigence <strong>ISO-A.17</strong> impose d'exécuter un test périodique formel de restauration des sauvegardes depuis AWS S3 Bucket vers un bac à sable temporaire pour en prouver la validité opérationnelle.
                </p>
              </div>

              {/* Execute script */}
              <button
                onClick={onRunRestoreTest}
                disabled={isActionLoading}
                className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-55 text-emerald-950 font-black text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-500/10"
                id="btn-trigger-restore"
              >
                {isActionLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                <span>Exécuter le Script 'restore-test.sh'</span>
              </button>

              {/* Status block */}
              <div className="border border-emerald-900/60 rounded-xl p-4 bg-emerald-950/20">
                <span className="text-[10px] font-mono text-emerald-450 uppercase tracking-wider font-extrabold text-center block">
                  Statut du Plan de Reprise
                </span>
                
                <div className="flex items-center gap-2 mt-2 justify-center">
                  <div className={`w-3 h-3 rounded-full ${
                    restoreState.status === "Success" ? "bg-emerald-400 animate-pulse" : (restoreState.status === "Never" ? "bg-slate-500" : "bg-rose-500")
                  }`} />
                  <span className="text-xs font-bold text-white font-mono uppercase">
                    RESTORE STATE: {restoreState.status}
                  </span>
                </div>

                {restoreState.timestamp && (
                  <div className="mt-3 flex flex-col gap-1.5 text-xs text-emerald-300/80 font-mono font-semibold">
                    <div className="border-t border-emerald-900/30 pt-2.5">
                      <span className="text-emerald-555 font-bold mr-1">Dernier test :</span> {new Date(restoreState.timestamp).toLocaleString()}
                    </div>
                    <div>
                      <span className="text-emerald-555 font-bold mr-1">Données restaurées :</span> {restoreState.restoredRecords} entrées
                    </div>
                    <div className="text-[10px] text-emerald-400 font-black mt-1 text-center">
                      ✓ INTÉGRITÉ LOG VERIFIED
                    </div>
                  </div>
                )}
              </div>
            </div>

            <p className="text-[10.5px] text-emerald-30060 italic font-medium leading-relaxed bg-[#021306]/40 p-3 rounded-lg border border-emerald-900/6 w-full mt-4">
              "Ce script simule une installation Docker-compose volatile, télécharge depuis le Bucket Glacier, valide de force l'indépendance des conteneurs, et dresse un procès-verbal d'intégrité."
            </p>
          </div>

          {/* Virtual Terminal Runner Log */}
          <div className="lg:col-span-2 bg-[#001004] text-slate-100 border border-emerald-900/40 rounded-2xl p-4 flex flex-col justify-between min-h-[400px] shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-900/30 pb-2.5 font-mono">
              <div className="flex items-center gap-2.5">
                <Terminal className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span className="text-xs font-bold text-emerald-400">restore-test.sh - Bash Terminal Console</span>
              </div>
              <span className="text-[10px] text-rose-400 bg-rose-500/10 border border-rose-500/10 px-2 py-0.5 rounded font-black tracking-wide uppercase">
                ROOT@HERBOFERME-VM
              </span>
            </div>

            {/* Simulated Shell Stream */}
            <div className="flex-1 my-4 overflow-y-auto max-h-[300px] font-mono text-[11px] text-emerald-400 bg-black/40 p-4 rounded-xl border border-emerald-900/40 leading-normal flex flex-col gap-1.5 select-text">
              {restoreState.logs.length === 0 ? (
                <div className="text-emerald-700 italic">
                  $ [Prêt] en attente du déclenchement du script de restauration disaster recovery... <br />
                  $ Entrez 'npm run restore-test' ou pressez le bouton principal pour simuler l'import de sauvegarde S3 Glacier.
                </div>
              ) : (
                restoreState.logs.map((log, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-emerald-500 shrink-0 select-none">$</span>
                    <span className={log.includes("ALERTE") || log.includes("Success") ? "text-white font-bold" : ""}>
                      {log}
                    </span>
                  </div>
                ))
              )}
            </div>

            {/* Command stats */}
            <div className="flex justify-between items-center text-[10px] text-emerald-505/50 font-mono border-t border-emerald-900/30 pt-3">
              <span>CPU: VM_MICRO_CLUSTER v1.0.4</span>
              <span>RESTORE_DUMP: herboferme_latest.tar.gz</span>
            </div>
          </div>

        </div>
      )}

      {/* RENDER PREVIEW FORMAL CERTIFIED REPORT MODAL (PDF-MOCK) */}
      {showCertifiedReportModal && (
        <div className="fixed inset-0 bg-black/95 flex items-center justify-center p-4 z-50 overflow-y-auto select-none">
          <div className="bg-[#021306] text-slate-100 w-full max-w-3xl rounded-2xl p-8 shadow-2xl relative flex flex-col justify-between my-8 min-h-[600px] border border-emerald-500/20">
            
            {/* Header info / print format */}
            <div>
              <div className="flex justify-between items-start border-b border-emerald-900/50 pb-5">
                <div>
                  <h1 className="text-2xl font-black uppercase tracking-tight text-white font-sans">
                    HERBOFERME S.A.
                  </h1>
                  <p className="text-[10px] uppercase font-mono text-emerald-400 tracking-widest mt-1 font-extrabold">
                    Bureau de la Sécurité Extérieure • Rapports de Conformité SOC-2 / ISO-27001
                  </p>
                </div>
                <div className="text-right">
                  <span className="bg-emerald-500 text-emerald-950 font-mono text-[9px] font-black px-3 py-1 rounded tracking-wider uppercase inline-block">
                    CONFORME • AUDIT PRÉ-CERTIFIÉ
                  </span>
                  <p className="text-[9px] font-mono text-emerald-500 mt-2 font-bold">Dossier: SOC2-HF-2026-6</p>
                </div>
              </div>

              {/* Certificate badge visual */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6 border border-emerald-900/40 bg-emerald-950/20 p-4 rounded-xl">
                <div className="flex flex-col items-center text-center justify-center border-b md:border-b-0 md:border-r border-emerald-900/30 py-3 md:py-0">
                  <ShieldCheck className="w-10 h-10 text-emerald-400 animate-pulse-slow" />
                  <span className="text-xs font-black uppercase text-white mt-1.5">INTÉGRITÉ PRODUIT</span>
                  <span className="font-mono text-[10px] text-emerald-400/70 mt-0.5">LEDGER SÉCURISÉ ISO-12</span>
                </div>
                
                <div className="flex flex-col items-center text-center justify-center border-b md:border-b-0 md:border-r border-emerald-900/30 py-3 md:py-0">
                  <h2 className="text-3xl font-black font-mono text-emerald-400">{score.overall}</h2>
                  <span className="text-xs font-black uppercase text-white mt-1">SCORE TOTAL</span>
                  <span className="font-mono text-[10px] text-emerald-400/70 mt-0.5">Global audit compliance</span>
                </div>

                <div className="flex flex-col items-center text-center justify-center py-3 md:py-0">
                  <Database className="w-10 h-10 text-blue-450" />
                  <span className="text-xs font-black uppercase text-white mt-1.5">DR RESTORATION TEST</span>
                  <span className="font-mono text-[10px] text-emerald-400/70 mt-0.5 uppercase font-bold">
                    {restoreState.status === "Success" ? "PASSED (SUCCÈS)" : "NO TEST RECORD"}
                  </span>
                </div>
              </div>

              {/* Report breakdown section */}
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Statut détaillé des exigences de conformité des herboristeries</h3>
                
                <div className="flex flex-col gap-2 font-mono text-[11px] leading-relaxed">
                  <div className="flex justify-between py-1.5 border-b border-emerald-900/30">
                    <span className="text-emerald-400/80">Clause ISO A.5 - Politiques de Sécurité :</span>
                    <span className="text-white font-bold">CONFORME (95/100)</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-emerald-900/30">
                    <span className="text-emerald-400/80">Clause ISO A.9 - Contrôle d'accès logique MFA :</span>
                    <span className="text-white font-bold">
                      {score.mfaCompliance === 100 ? "CONFORME (MFA VÉRIFIÉ)" : "INCOMPLET (MFA NON VALIDÉ)"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-emerald-900/30">
                    <span className="text-emerald-400/80">Clause ISO A.12.4 - Log d'audit immuable :</span>
                    <span className={`font-bold ${score.auditTrailScore === 100 ? "text-emerald-400" : "text-rose-450 font-black animate-pulse"}`}>
                      {score.auditTrailScore === 100 ? "SÉCURISÉ (Hachage chaîné valide)" : "CONSTAT DE COMPROMISSION (Log brisé)"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-emerald-900/30">
                    <span className="text-emerald-400/80">Clause ISO A.17 - Plans de continuité d'activité S3 :</span>
                    <span className="text-white font-bold">
                      {restoreState.status === "Success" ? "VALIDE (Test Disaster Recovery passé)" : "ALERTE (Exécuter test DR)"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-emerald-400/80">Totalité des capteurs IoT appairés :</span>
                    <span className="text-white font-bold">
                      {policies.length} Clauses validées • {ledger.length} Historique de logs cryptographiques
                    </span>
                  </div>
                </div>
              </div>

              {/* Signatures */}
              <div className="grid grid-cols-2 gap-6 mt-10 border-t border-emerald-900/30 pt-6">
                <div>
                  <span className="text-[10px] text-emerald-500 font-mono uppercase">Signature de l'Officier CISO :</span>
                  <div className="h-10 mt-1 border-b border-emerald-900/50 flex items-center">
                    <span className="font-mono text-xs italic text-emerald-400 tracking-wider">
                      CISO-Certified_HF-Audit_2026
                    </span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] text-emerald-500 font-mono uppercase">Empreinte Cryptographique d'attestation :</span>
                  <div className="h-10 mt-1 flex items-end">
                    <span className="font-mono text-[9px] text-emerald-600 truncate" title="SHA-256 certificate proof code">
                      SHA256: 3a9ff827ed603ba087a911e8ffde8c8af344e78dbfe88ee86131c9
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions for print mock */}
            <div className="flex gap-4 border-t border-emerald-900/30 pt-6 mt-8">
              <button
                onClick={() => window.print()}
                className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black text-xs py-3.5 rounded-xl transition cursor-pointer shadow-lg flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimer l'Attestation Officielle</span>
              </button>
              <button
                onClick={() => setShowCertifiedReportModal(false)}
                className="flex-1 bg-emerald-950/80 hover:bg-emerald-900/60 text-emerald-305 font-bold text-xs py-3.5 rounded-xl transition cursor-pointer border border-emerald-900/50"
              >
                Fermer l'Aperçu [X]
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
