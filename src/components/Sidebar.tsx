import React from "react";
import { 
  BarChart3, 
  Cpu, 
  FileCheck, 
  Settings as SettingsIcon, 
  ShieldCheck, 
  Home, 
  LogOut, 
  Lock, 
  UserCheck,
  AlertTriangle,
  Sparkles,
  Activity,
  ShieldAlert,
  BookOpen,
  Calendar,
  Leaf,
  Sliders,
  Fingerprint,
  Package,
  MessageSquare,
  LineChart,
  Code,
  Terminal,
  FolderGit,
  Users,
  FolderCheck,
  Mail,
  Globe,
  Sprout
} from "lucide-react";
import { Session } from "../types";
import BrandLogo from "./BrandLogo";

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  session: Session | null;
  onLogout: () => void;
  alertCount: number;
}

export default function Sidebar({ 
  currentTab, 
  setCurrentTab, 
  session, 
  onLogout,
  alertCount 
}: SidebarProps) {
  const tabs = [
    { id: "landing", label: "Accueil Public", icon: Home, roles: ["Guest", "Operator", "CISO", null] },
    { id: "overview", label: "Vue d'ensemble", icon: BarChart3, roles: ["Operator", "CISO"] },
    { id: "global", label: "Carte de Vue Globale", icon: Globe, roles: ["Operator", "CISO"] },
    { id: "inventory", label: "Inventaire Coffre-Fort", icon: Package, roles: ["Guest", "Operator", "CISO", null] },
    { id: "botany_bank", label: "Banque Botanique", icon: Sprout, roles: ["Guest", "Operator", "CISO", null] },
    { id: "devices", label: "Gestion IoT", icon: Cpu, roles: ["Operator", "CISO"], badge: alertCount > 0 ? alertCount : undefined },
    { id: "sensor_config", label: "Configurateur Avancé", icon: Sliders, roles: ["Operator", "CISO"] },
    { id: "performance", label: "Performances Système", icon: Activity, roles: ["Operator", "CISO"] },
    { id: "analytics", label: "Explorateur Télémétrie", icon: LineChart, roles: ["Operator", "CISO"] },
    { id: "sustainability", label: "Durabilité & RSE", icon: Leaf, roles: ["Operator", "CISO"] },
    { id: "vendors", label: "Risques Fournisseurs", icon: ShieldAlert, roles: ["Operator", "CISO"] },
    { id: "vulnerabilities", label: "Failles & Correctifs", icon: ShieldAlert, roles: ["Operator", "CISO"] },
    { id: "rules", label: "Filtres d'Alertes", icon: Sliders, roles: ["Operator", "CISO"] },
    { id: "calendar", label: "Calendrier SOC-2", icon: Calendar, roles: ["Operator", "CISO"] },
    { id: "training", label: "Formation Sécurité", icon: BookOpen, roles: ["Operator", "CISO"] },
    { id: "chat", label: "Incident Chat (A.16)", icon: MessageSquare, roles: ["Operator", "CISO"] },
    { id: "siem", label: "SIEM & Menaces", icon: Terminal, roles: ["Operator", "CISO"] },
    { id: "verification", label: "Portail Télémétrie MFA", icon: Fingerprint, roles: ["Operator", "CISO"] },
    { id: "compliance", label: "Rapports SOC-2", icon: FileCheck, roles: ["CISO"], restricted: true },
    { id: "iso27001", label: "Régulateur ISO 27001", icon: FolderGit, roles: ["Operator", "CISO"] },
    { id: "rbac", label: "Habilitations RBAC", icon: Users, roles: ["Operator", "CISO"] },
    { id: "documents", label: "Registre Preuves", icon: FolderCheck, roles: ["Operator", "CISO"] },
    { id: "backup_restore", label: "Sauvegardes & Restauration", icon: ShieldCheck, roles: ["Operator", "CISO"] },
    { id: "gmail", label: "Gmail Messagerie", icon: Mail, roles: ["Operator", "CISO"] },
    { id: "api_portal", label: "Portail API Sécurisé", icon: Code, roles: ["Guest", "Operator", "CISO", null] },
    { id: "translator", label: "Traducteur Design", icon: Sparkles, roles: ["Guest", "Operator", "CISO", null] },
    { id: "settings", label: "Paramètres & MFA", icon: SettingsIcon, roles: ["Operator", "CISO"] }
  ];
  return (
    <aside className="w-68 min-h-screen bg-[#010a03]/85 backdrop-blur-xl text-white border-r border-emerald-900/30 flex flex-col justify-between p-5 shrink-0 select-none">
      {/* Upper header */}
      <div className="flex flex-col gap-8">
        {/* Herboferme Title Branding */}
        <BrandLogo size="md" />

        {/* User Info Badge */}
        {session?.email ? (
          <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-900/40 flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-900/40 border border-emerald-800/40 flex items-center justify-center">
                <UserCheck className="w-4 h-4 text-emerald-300" />
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-white truncate">
                  {session.email.split("@")[0].toUpperCase()}
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono font-black uppercase tracking-wider ${
                    session.role === "CISO" 
                      ? "bg-purple-500/10 text-purple-300 border border-purple-500/20" 
                      : "bg-blue-500/10 text-blue-300 border border-blue-500/20"
                  }`}>
                    {session.role}
                  </span>
                  {session.role === "CISO" && (
                    <span className={`text-[9px] px-1 rounded-sm font-mono font-extrabold ${
                      session.mfaVerified 
                        ? "bg-emerald-500/10 text-emerald-350 border border-emerald-500/20" 
                        : "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                    }`}>
                      {session.mfaVerified ? "MFA" : "NO-MFA"}
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            {session.role === "CISO" && !session.mfaVerified && (
              <div className="mt-1 flex items-start gap-1.5 bg-amber-500/10 text-amber-300 p-1.5 rounded-lg text-[10px] leading-tight border border-amber-500/20">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>Double-auth requise pour la conformité.</span>
              </div>
            )}
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-emerald-950/20 border border-dashed border-emerald-900/40 text-center">
            <p className="text-xs text-emerald-300 font-semibold">Mode Consultation</p>
            <span className="text-[10px] font-extrabold text-amber-400 font-mono tracking-wide uppercase block mt-0.5">
              Lecture Seule
            </span>
          </div>
        )}

        {/* Tab/Navigation Switch */}
        <nav className="flex flex-col gap-1.5">
          <p className="text-[10px] font-bold text-emerald-500/80 tracking-wider uppercase px-2 mb-1.5">
            Navigation
          </p>
          {tabs.map(tab => {
            const isAccessible = !tab.roles || (session && tab.roles.includes(session.role));
            const isActive = currentTab === tab.id;
            
            if (!isAccessible) return null;

            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs transition duration-200 group cursor-pointer ${
                  isActive 
                    ? "bg-emerald-950/80 text-white font-semibold border border-emerald-800/40" 
                    : "text-emerald-300 hover:bg-emerald-950/20 hover:text-white"
                }`}
                id={`sidebar-tab-${tab.id}`}
              >
                <div className="flex items-center gap-3">
                  <tab.icon className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-emerald-400" : "text-emerald-300/80 group-hover:text-white"
                  }`} />
                  <span className="truncate">{tab.label}</span>
                </div>
                
                {tab.restricted && !session?.mfaVerified && (
                  <Lock className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-emerald-400" : "text-emerald-300/80"}`} />
                )}

                {tab.badge !== undefined && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20" : "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Lower Actions (Logout / Certs) */}
      <div className="flex flex-col gap-4">
        {session && (
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs text-rose-300 hover:bg-rose-950/20 transition duration-200 cursor-pointer"
            id="btn-logout"
          >
            <LogOut className="w-4 h-4 shrink-0 text-rose-450" />
            <span>Déconnexion</span>
          </button>
        )}

        <div className="border-t border-emerald-900 pt-4 text-center">
          <p className="text-[10px] text-emerald-400 font-mono uppercase">
            ID Applet
          </p>
          <p className="text-[9px] text-emerald-300/80 font-mono truncate leading-normal" title="808dbb3c-105b-4982-a4f0-4d06df97fd72">
            808dbb3c-105b-4982...
          </p>
          <div className="mt-2.5 flex items-center justify-center gap-2">
            <span className="text-[9px] bg-emerald-900/50 text-emerald-300 px-1.5 py-0.5 rounded font-mono uppercase border border-emerald-500/10 font-bold">
              SOC-2
            </span>
            <span className="text-[9px] bg-emerald-900/50 text-emerald-300 px-1.5 py-0.5 rounded font-mono uppercase border border-emerald-500/10 font-bold">
              ISO-27001
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
