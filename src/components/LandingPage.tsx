import React from "react";
import { 
  ShieldCheck, 
  Cpu, 
  FileCheck2, 
  ArrowRight, 
  Lock, 
  GitMerge, 
  CloudLightning,
  ChevronRight,
  Database
} from "lucide-react";
import { Session } from "../types";

interface LandingPageProps {
  session: Session | null;
  onNavigateToDashboard: () => void;
  onNavigateToLogin: () => void;
}

export default function LandingPage({ session, onNavigateToDashboard, onNavigateToLogin }: LandingPageProps) {
  return (
    <div className="max-w-6xl mx-auto py-4 px-4 font-sans text-slate-200" id="landing-page-component">
      
      {/* Hero Posture Title */}
      <div className="text-center flex flex-col items-center justify-center min-h-[350px] relative rounded-3xl glass-card p-10 overflow-hidden shadow-2xl shadow-emerald-950/20">
        {/* Glow backdrop decorative circles */}
        <div className="absolute w-96 h-96 rounded-full bg-emerald-500/10 blur-[120px] -top-20 -left-20 pointer-events-none" />
        <div className="absolute w-96 h-96 rounded-full bg-teal-500/10 blur-[120px] -bottom-20 -right-20 pointer-events-none" />

        {/* Badges row */}
        <div className="flex gap-2.5 mb-6 shrink-0 z-10">
          <span className="text-[10px] font-mono font-extrabold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
            🛡️ SOC 2 TYPE II AUDIT READY
          </span>
          <span className="text-[10px] font-mono font-extrabold bg-teal-500/10 text-teal-300 border border-teal-500/20 px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
            🌿 ISO 27001 COMPLIANT
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white max-w-4xl leading-[1.12] z-10">
          THE FUTURE OF SECURE <br />
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-300 bg-clip-text text-transparent">
            HERBAL FARMING OF PRECISION
          </span>
        </h1>
        
        <p className="text-sm md:text-base text-emerald-300/80 mt-4 max-w-3xl leading-relaxed font-semibold z-10">
          A high-security IoT and compliance platform (SOC 2/ISO 27001) for herbal farms. Pilotez vos cultures médicinales médicatours via de la télémétrie LoRaWAN scellée par des grands livres cryptographiques immuables.
        </p>

        {/* CTA buttons */}
        <div className="mt-8 flex gap-4 shrink-0 flex-wrap justify-center z-10">
          {session?.email ? (
            <button
              onClick={onNavigateToDashboard}
              className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full flex items-center gap-2 transition duration-300 cursor-pointer shadow-lg shadow-emerald-500/20 hover:scale-105"
            >
              <span>Accéder au Tableau de Bord</span>
              <ArrowRight className="w-4 h-4 text-emerald-950" />
            </button>
          ) : (
            <>
              <button
                onClick={onNavigateToLogin}
                className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black text-xs uppercase tracking-wider px-8 py-3.5 rounded-full flex items-center gap-2 transition duration-300 cursor-pointer shadow-lg shadow-emerald-500/20 hover:scale-105"
              >
                <span>Accréditer (CISO / Opérateur)</span>
                <Lock className="w-4 h-4 text-emerald-950" />
              </button>
              <button
                onClick={onNavigateToDashboard}
                className="bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-950/90 font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full transition duration-300 cursor-pointer backdrop-blur-sm"
              >
                Consulter en lecture seule
              </button>
            </>
          )}
        </div>
      </div>

      {/* Bento highlights of technological layers */}
      <div className="mt-12">
        <h2 className="text-xs font-bold text-emerald-400/80 tracking-widest uppercase text-center mb-8">
          LES COUCHES DE PROTECTION DU SYSTÈME ("BLINDAGE")
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Bento Guard 1: Ledger */}
          <div className="p-6 rounded-2xl glass-card flex flex-col justify-between hover:border-emerald-500/30 transition duration-300 min-h-[220px] shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-300">
              <GitMerge className="w-5 h-5" />
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-bold text-white">Intégrité Chaînée (AuditLog)</h3>
              <p className="text-xs text-emerald-300/70 font-semibold leading-relaxed mt-1.5">
                Chaque changement, calibration ou commande d'irrigation est scellé par un hachage SHA-256 pointant vers son prédécesseur. Aucune altération en base de données n'est tolérée par le protocole d'audit.
              </p>
            </div>
          </div>

          {/* Bento Guard 2: disaster recovery */}
          <div className="p-6 rounded-2xl glass-card flex flex-col justify-between hover:border-emerald-500/30 transition duration-300 min-h-[220px] shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-300">
              <Database className="w-5 h-5" />
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-bold text-white">Résilience & Reprise S3</h3>
              <p className="text-xs text-emerald-300/70 font-semibold leading-relaxed mt-1.5">
                Les snapshots Herboferme chiffrent les archives via clés KMS AES-256 et les déportent vers AWS S3 Standard-IA & Glacier. Le script de restauration automatisé apporte de formidables garanties de reprise.
              </p>
            </div>
          </div>

          {/* Bento Guard 3: IOT mapping */}
          <div className="p-6 rounded-2xl glass-card flex flex-col justify-between hover:border-emerald-500/30 transition duration-300 min-h-[220px] shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-300">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-bold text-white">Sûreté LoRa Perimeter</h3>
              <p className="text-xs text-emerald-300/70 font-semibold leading-relaxed mt-1.5">
                Nos sondes de sol hydroponiques, vannes motorisées et portails ne s'ouvrent que sur transmission validée. L'inspecteur synoptique de carte surveille les dérives de télémétrie en temps réel.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Certification Details Footer info */}
      <div className="mt-16 border-t border-emerald-900/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-[11px] text-emerald-500/50 font-semibold uppercase">
        <div>
          HERBOFERME TECHNOLOGIES • DOCUMENTATION DE SÛRETÉ SOC-2 TYPE II
        </div>
        <div className="flex gap-4">
          <span className="text-emerald-400 font-bold">✓ APPROUVÉ AUDIT CHIEF CISO</span>
          <span>REVISION: JUN-2026</span>
        </div>
      </div>

    </div>
  );
}
