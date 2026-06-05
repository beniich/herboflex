import React, { useState } from "react";
import { FolderCheck, UploadCloud, CheckCircle, HelpCircle, ShieldAlert, Cpu, Lock, HelpCircle as HelpIcon, Sliders, ArrowUpRight, FolderGit, Check } from "lucide-react";

interface ISOControl {
  id: string;
  name: string;
  status: "Evidence Attached" | "Action Required" | "Evaluating";
  evidence: string | null;
  owner: string;
  class: string;
}

export default function IsoControlFramework() {
  const [controls, setControls] = useState<ISOControl[]>([
    { id: "A.5.1", name: "Politiques de sécurité de l'information", status: "Evidence Attached", evidence: "info_policy_rev_2026.pdf", owner: "CISO", class: "Gouvernance" },
    { id: "A.9.2", name: "Gestion de l'accès des utilisateurs (RBAC)", status: "Evidence Attached", evidence: "mfa_matrix_signed.json", owner: "CISO", class: "Accès Logique" },
    { id: "A.10.1", name: "Contrôles cryptographiques (Ledger)", status: "Evidence Attached", evidence: "sha256_audit_chains.crt", owner: "Sec-Ops Tech", class: "Sécurité Données" },
    { id: "A.11.1", name: "Sécurité physique des serres herboricoles", status: "Evidence Attached", evidence: "greenhouse_lock_logs.csv", owner: "Opérateur Chef", class: "Physique" },
    { id: "A.12.5", name: "Protection contre les logiciels malveillants", status: "Action Required", evidence: null, owner: "Sec-Ops Analyst", class: "Sûreté Réseau" },
    { id: "A.13.1", name: "Sécurité des réseaux LoRaWAN", status: "Evidence Attached", evidence: "loras_appkeys_kms_signed.pem", owner: "Sec-Ops Tech", class: "Transmissions" },
    { id: "A.14.1", name: "Achat, développement et maintenance", status: "Evaluating", evidence: "runc_cve_mitigation.docx", owner: "Dev Lead", class: "Ingénierie" },
    { id: "A.15.1", name: "Sécurité dans les relations avec les tiers", status: "Evidence Attached", evidence: "aws_soc2_type_ii_cert.pdf", owner: "CISO", class: "Sous-traitance" },
    { id: "A.16.1", name: "Gestion des incidents et améliorations", status: "Evidence Attached", evidence: "incident_chatroom_hashes.vcf", owner: "Sec-Ops Analyst", class: "Incident_Ops" },
    { id: "A.17.1", name: "Continuité de l'activité (Backup Tests)", status: "Evidence Attached", evidence: "restore-test_sh_runlogs.log", owner: "System Admin", class: "Disaster Recovery" }
  ]);

  const [dragControlId, setDragControlId] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedControl, setSelectedControl] = useState<ISOControl | null>(controls[1]); // Default A.9.2 Access logic

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    setDragControlId(id);
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
    setDragControlId(null);
  };

  const handleDrop = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    setDragActive(false);
    setDragControlId(null);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const fileName = e.dataTransfer.files[0].name;
      setControls(prev => prev.map(control => {
        if (control.id === id) {
          return {
            ...control,
            status: "Evidence Attached",
            evidence: fileName
          };
        }
        return control;
      }));
    }
  };

  return (
    <div className="w-full text-slate-100 font-sans flex flex-col gap-6 animate-fade-in" id="iso-control-framework-root">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-purple-950/15 border border-purple-900/30 rounded-xl gap-3">
        <div className="flex items-center gap-2.5">
          <FolderGit className="text-purple-400 w-4 h-4 animate-pulse shrink-0" />
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-300 block">
              CADRE EN ANNEAU DE CONTRÔLES COMPATIBLES ISO 27001 : 2022 (BENTO GRID VISUAL - Image #11)
            </span>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Associez vos fichiers d'audits, rapports de vulnérabilités et registres machine pour certifier le respect des standards ISO / SOC-2.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 bg-purple-900/25 border border-purple-750 px-2.5 py-1 rounded font-mono text-[9px] text-purple-350 font-black">
          <span>COMPATIBILITÉ DE PREUVE S CELLÉES</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT BAR: BENTO GRID CONTROLS (Matches Image #11 layout exactly!) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block pb-1">
              Tableau Bento des Clauses Réglementaires (ISO 27001 Annexes)
            </span>
            <span className="text-[9.5px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded leading-none">
              9 CLAUTES CONFORMES
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {controls.map((item) => {
              const isSelected = selectedControl?.id === item.id;
              const isBeingDraggedOn = dragControlId === item.id;
              
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedControl(item)}
                  onDragOver={(e) => handleDragOver(e, item.id)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, item.id)}
                  className={`p-4 rounded-xl border flex flex-col justify-between h-40 transition-all cursor-pointer relative ${
                    isBeingDraggedOn 
                      ? "border-purple-400 bg-purple-500/10 scale-95 shadow-lg shadow-purple-500/10 animate-pulse" 
                      : (isSelected 
                          ? "bg-purple-950/25 border-purple-500/30 text-white shadow-xl shadow-purple-950/20 scale-[1.01]" 
                          : "bg-[#010a04]/40 border-emerald-900/30 text-slate-350 hover:bg-[#010c05]/60 hover:border-emerald-555")
                  }`}
                >
                  <div className="absolute top-2.5 right-2.5">
                    <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded font-black uppercase tracking-wider ${
                      item.status === "Evidence Attached"
                        ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"
                        : (item.status === "Action Required" ? "bg-rose-500/15 text-rose-400 border border-rose-500/20 animate-pulse" : "bg-slate-801 text-slate-400 border border-slate-700")
                    }`}>
                      {item.status === "Evidence Attached" ? "Preuve" : (item.status === "Action Required" ? "À Faire" : "En cours")}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 pr-16">
                    <span className="text-xs font-mono font-black text-purple-400 tracking-wide">{item.id}</span>
                    <span className="text-xs font-bold text-white leading-normal line-clamp-2">{item.name}</span>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-emerald-900/15 flex justify-between items-center text-[10.5px]">
                    <span className="text-slate-500 font-semibold">{item.class}</span>
                    {item.evidence ? (
                      <span className="text-[10px] text-emerald-400 font-mono tracking-tight underline truncate max-w-[120px] font-bold">
                        {item.evidence}
                      </span>
                    ) : (
                      <span className="text-[10px] text-rose-450 font-bold font-mono">Déposer Preuve</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT METRIC: INTERACTIVE EVIDENCE DETAIL FILE UPLOADER */}
        <div className="lg:col-span-4 bg-[#010c04]/60 border border-emerald-900/40 rounded-2xl p-5 flex flex-col justify-between shadow-2xl relative">
          
          {selectedControl ? (
            <div className="flex flex-col gap-4 flex-1">
              <div>
                <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-wider block font-extrabold mb-0.5">Focus Clause : {selectedControl.id}</span>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">{selectedControl.name}</h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Cette exigence encadre l'implémentation operative herboferme pour garantir la traçabilité des cultures médicinales et capteurs.
                </p>
              </div>

              <div className="bg-black/40 p-3.5 rounded-xl border border-emerald-950 flex flex-col gap-2 text-xs leading-relaxed font-mono font-semibold text-slate-350">
                <div className="flex justify-between">
                  <span>Owner de la Clause :</span>
                  <span className="text-white font-bold">{selectedControl.owner}</span>
                </div>
                <div className="flex justify-between">
                  <span>Thème de conformité :</span>
                  <span className="text-white font-bold">{selectedControl.class}</span>
                </div>
                {selectedControl.evidence && (
                  <div className="mt-2 p-2 rounded bg-emerald-950/20 border border-emerald-900/40 text-emerald-400 text-[10px] truncate">
                    📄 Fichier ancré : <strong>{selectedControl.evidence}</strong>
                  </div>
                )}
              </div>

              {/* Secure upload area specifically for the selected clause */}
              <div className="mt-auto border-t border-emerald-900/20 pt-4 flex flex-col gap-2.5">
                <span className="text-[10px] font-mono text-slate-450 uppercase block font-bold">Injectez un dossier de preuve</span>
                
                <div className="border-2 border-dashed border-emerald-900/40 hover:border-purple-500/40 bg-[#001205]/30 rounded-xl p-6 text-center transition">
                  <input
                    type="file"
                    id="iso-evidence-uploader-file"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        const file = e.target.files[0];
                        setControls(prev => prev.map(c => {
                          if (c.id === selectedControl.id) {
                            return { ...c, status: "Evidence Attached", evidence: file.name };
                          }
                          return c;
                        }));
                      }
                    }}
                  />
                  <label htmlFor="iso-evidence-uploader-file" className="cursor-pointer flex flex-col items-center gap-1.5 justify-center">
                    <UploadCloud className="text-purple-450 shrink-0" size={24} />
                    <span className="text-[10.5px] text-slate-350 font-bold">Déposez rapport d'audit .pdf</span>
                    <span className="text-[9px] text-slate-500 font-medium leading-none">ou cliquez pour localiser</span>
                  </label>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center p-6 text-slate-400 italic">
              Sélectionnez une exigence Bento ISO 27001 pour y attacher vos preuves d'exploitation.
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
