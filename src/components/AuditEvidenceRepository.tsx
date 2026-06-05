import React, { useState } from "react";
import { FolderCheck, UploadCloud, CheckCircle2, FileText, BadgeAlert, Sparkles, Sliders, ArrowUpRight, ShieldCheck, Download, Trash, RefreshCw } from "lucide-react";

interface EvidenceDoc {
  id: string;
  name: string;
  category: string;
  date: string;
  hash: string;
  size: string;
  status: "Verified" | "Pending" | "Alteration Warning";
}

export default function AuditEvidenceRepository() {
  const [selectedFolder, setSelectedFolder] = useState("SOC 2 Audit 2026");
  const [docs, setDocs] = useState<EvidenceDoc[]>([
    { id: "doc-1", name: "system_access_matrix_formal_rbac.docx", category: "SOC-2 CC6 (Access Logic)", date: "2026-03-01", hash: "sha256_83ef9b2...", size: "142 KB", status: "Verified" },
    { id: "doc-2", name: "backup_glacier_aws_manifest.json", category: "ISO-A.17 (Disaster Recovery)", date: "2026-02-28", hash: "sha256_e4b1029...", size: "88 KB", status: "Verified" },
    { id: "doc-3", name: "lora_appkeys_kms_rotation_audited.pem", category: "SOC-2 CC6.3 (Supply Chain)", date: "2026-03-04", hash: "sha256_0ca1e9f...", size: "4.2 KB", status: "Verified" },
    { id: "doc-4", name: "greenhouse_physical_locks_journal.csv", category: "ISO-A.11 (Physical)", date: "2026-03-02", hash: "sha256_d1d283c...", size: "1.2 MB", status: "Verified" },
    { id: "doc-5", name: "temp_drift_mitigation_transcript.txt", category: "SOC-2 CC7.3 (Incidents)", date: "2026-03-05", hash: "sha256_8bc911f...", size: "12 KB", status: "Pending" }
  ]);

  const [verificationText, setVerificationText] = useState("Prêt à valider signatures.");
  const [isVerifying, setIsVerifying] = useState(false);

  const runVerificationSim = () => {
    setIsVerifying(true);
    setVerificationText("Vérification des signatures de hachage SHA-256 avec le grand livre cryptographique d'Herboferme...");
    setTimeout(() => {
      setVerificationText("✓ SUCCÈS : 5 / 5 signatures correspondent fidèlement aux ancrages du Grand Livre. Conformité SOC-2 / ISO validée.");
      setIsVerifying(false);
    }, 1200);
  };

  return (
    <div className="w-full text-slate-100 font-sans flex flex-col gap-6 animate-fade-in" id="audit-evidence-repository-root">
      
      {/* Header Infoplate */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-emerald-950/20 border border-emerald-900/40 rounded-xl gap-3">
        <div className="flex items-center gap-2.5">
          <FolderCheck className="text-emerald-400 w-4 h-4 animate-pulse shrink-0" />
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300 block">
              RÉPERTOIRE DE PREUVES DE CONFORMITÉ ET SÉCURITÉ AUDITÉE (SOC-2 CC5 // A.12.4 - Image #3)
            </span>
            <p className="text-[11px] text-slate-300 mt-0.5 font-semibold">
              Archivage scellé des fichiers de politiques et journaux système d'Herboferme. Signatures de hachures validées par les auditeurs externes.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 bg-[#001405] border border-emerald-900 px-2.5 py-1 rounded font-mono text-[9px] text-emerald-350 font-black">
          <span>COHÉRENCE DES ANCRAGES : CERTIFIÉE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT BAR: FOLDERS INDEX */}
        <div className="lg:col-span-3 bg-[#010c05]/60 border border-emerald-900/40 rounded-2xl p-4 flex flex-col gap-4">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block border-b border-emerald-900/30 pb-2">
            Index des Dossiers
          </span>
          <div className="flex flex-col gap-1.5 font-sans">
            {[
              { name: "SOC 2 Audit 2026", count: 5 },
              { name: "ISO 27001 Policies", count: 3 },
              { name: "MFA Log Evidence", count: 2 },
              { name: "Vulnerability Scans", count: 12 }
            ].map((folder) => (
              <button
                key={folder.name}
                onClick={() => setSelectedFolder(folder.name)}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition flex justify-between items-center border cursor-pointer ${
                  selectedFolder === folder.name
                    ? "bg-emerald-950 text-emerald-300 border-emerald-800/40 font-bold"
                    : "bg-transparent border-transparent text-emerald-400/80 hover:bg-emerald-950/10 hover:text-white"
                }`}
              >
                <span className="text-xs truncate">{folder.name}</span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/40 border border-emerald-900/40 text-emerald-400">
                  {folder.count} files
                </span>
              </button>
            ))}
          </div>

          <div className="mt-auto bg-emerald-950/10 border border-emerald-900/30 rounded-xl p-3">
            <span className="text-[9px] font-mono text-emerald-450 uppercase tracking-wider block font-black mb-1">Upload de Preuve</span>
            <p className="text-[10.5px] text-slate-400 leading-normal">
              Glissez-déposez ou sélectionnez des rapports d'audit pour les soumettre pour cryptographic sealing.
            </p>
          </div>
        </div>

        {/* MIDDLE SECTION: DETAILED DOCUMENTS LISTING */}
        <div className="lg:col-span-6 bg-slate-950/40 border border-emerald-900/40 rounded-2xl p-5 flex flex-col gap-4 shadow-2xl relative">
          <div>
            <h4 className="text-xs font-mono font-black text-emerald-400 uppercase tracking-widest">Dossier : {selectedFolder}</h4>
            <p className="text-xs text-slate-300 mt-1 font-semibold">Preuves conservées avec hachis SHA-256 scellés dans le registre non-répudiable d'Herboferme.</p>
          </div>

          <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1">
            {docs.map((doc) => (
              <div
                key={doc.id}
                className="p-3.5 rounded-xl bg-[#010905]/40 border border-emerald-900/20 hover:border-emerald-555 transition flex items-center justify-between"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 bg-emerald-950/40 border border-emerald-900/40 rounded-lg text-emerald-400 shrink-0">
                    <FileText size={16} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-white block truncate max-w-[180px]" title={doc.name}>
                      {doc.name}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium block truncate mt-0.5">{doc.category} // {doc.size}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-[9.5px] font-mono px-2 py-0.5 rounded uppercase font-black border ${
                    doc.status === "Verified"
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-550/15"
                      : "bg-amber-500/10 text-amber-300 border-amber-500/20 animate-pulse"
                  }`}>
                    {doc.status}
                  </span>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="p-1 text-emerald-400 hover:text-white transition"
                    title="Télécharger le fichier de preuve formelle"
                  >
                    <Download size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT METRIC: AUDITOR SIGNATURE PROOF MATRIC (Matches Image #3 layout) */}
        <div className="lg:col-span-3 bg-[#010c04]/60 border border-emerald-900/40 rounded-2xl p-4 flex flex-col justify-between shadow-2xl relative">
          
          <div className="flex flex-col gap-4">
            <div>
              <span className="text-[9.5px] font-mono font-bold text-slate-400 uppercase tracking-widest block border-b border-emerald-900/30 pb-2">
                Auditor Sign-off Proof
              </span>
              <p className="text-xs text-slate-300 mt-2 font-semibold">
                Contrôle par les cabinets d'audit externes tierces. Validez la correspondance cryptographique pour débloquer le certificat.
              </p>
            </div>

            <div className="bg-black/40 p-3 rounded-xl border border-emerald-950 flex flex-col gap-2 font-mono text-[10.5px]">
              <div className="flex justify-between items-center text-slate-400 font-semibold uppercase">
                <span>Registres de hachage :</span>
                <span className="text-white font-bold opacity-80 font-mono">5/5 COOPERE</span>
              </div>
              <div className="flex justify-between items-center text-slate-400 font-semibold uppercase">
                <span>Auditeur tiers :</span>
                <span className="text-white font-bold opacity-80">SOC-Audit Group</span>
              </div>
              <div className="flex justify-between items-center text-slate-400 font-semibold uppercase">
                <span>Dernier scellement :</span>
                <span className="text-white font-bold opacity-80">Aujourd'hui, 09:30</span>
              </div>
            </div>

            <button
              onClick={runVerificationSim}
              disabled={isVerifying}
              className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-55 text-emerald-950 font-black text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer shadow-lg shadow-emerald-500/10"
            >
              <RefreshCw size={14} className={isVerifying ? "animate-spin" : ""} />
              <span>{isVerifying ? "Hachage en cours..." : "Lancer Sign-off Proof"}</span>
            </button>
          </div>

          <div className="border border-emerald-900/40 bg-black/40 p-2.5 rounded-lg text-[10px] font-mono leading-relaxed mt-4 text-emerald-450">
            <span className="text-emerald-555 font-bold uppercase block mb-1">Preuve d'Intégrité :</span>
            {verificationText}
          </div>

        </div>

      </div>

    </div>
  );
}
