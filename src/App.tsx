import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import KPIWidget from "./components/KPIWidget";
import LiveAlertTicker from "./components/LiveAlertTicker";
import DeviceMap from "./components/DeviceMap";
import DeviceTable from "./components/DeviceTable";
import ReportPanel from "./components/ReportPanel";
import SettingsPanel from "./components/SettingsPanel";
import Login from "./components/Login";
import LandingPage from "./components/LandingPage";
import DesignTranslator from "./components/DesignTranslator";
import BrandLogo from "./components/BrandLogo";
import PerformanceMetrics from "./components/PerformanceMetrics";
import VendorRiskMonitor from "./components/VendorRiskMonitor";
import VerificationHub from "./components/VerificationHub";
import TrainingPortal from "./components/TrainingPortal";
import IoTAlertRuleEngine from "./components/IoTAlertRuleEngine";
import ComplianceCalendar from "./components/ComplianceCalendar";
import Sustainability from "./components/Sustainability";
import InventoryVault from "./components/InventoryVault";
import IncidentChat from "./components/IncidentChat";
import HistoricalAnalytics from "./components/HistoricalAnalytics";
import SecurityApiPortal from "./components/SecurityApiPortal";
import GmailPortal from "./components/GmailPortal";
import DisasterRecovery from "./components/DisasterRecovery";
import Vulnerabilities from "./components/Vulnerabilities";
import SiemThreatHunting from "./components/SiemThreatHunting";
import IsoControlFramework from "./components/IsoControlFramework";
import UserAccessManagement from "./components/UserAccessManagement";
import AuditEvidenceRepository from "./components/AuditEvidenceRepository";
import ExecutiveDashboard from "./components/ExecutiveDashboard";
import GlobalOverview from "./components/GlobalOverview";
import AdvancedSensorConfig from "./components/AdvancedSensorConfig";
import BotanyBank from "./components/BotanyBank";
import { Device, AuditLog, ComplianceScore, Policy, Session } from "./types";
import { 
  ShieldAlert, 
  CheckCircle,
  AlertTriangle,
  Siren, 
  Terminal, 
  ShieldCheck, 
  Layers,
  Radio,
  Lock,
  LockKeyhole,
  RefreshCw
} from "lucide-react";

export default function App() {
  // Navigation & States
  const [currentTab, setCurrentTab] = useState<string>("landing");
  const [session, setSession] = useState<Session | null>(null);
  const [isSessionLoaded, setIsSessionLoaded] = useState(false);
  const [showLoginScreen, setShowLoginScreen] = useState(false);

  // Core compliance & devices data states
  const [devices, setDevices] = useState<Device[]>([]);
  const [ledger, setLedger] = useState<AuditLog[]>([]);
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [score, setScore] = useState<ComplianceScore>({
    overall: 80,
    policyScore: 90,
    deviceCompleteness: 85,
    auditTrailScore: 100,
    mfaCompliance: 50,
    restoreStateScore: 60
  });
  
  const [restoreState, setRestoreState] = useState<{
    status: "Success" | "Failed" | "Pending" | "Never";
    timestamp: string | null;
    logs: string[];
    restoredRecords: number;
  }>({
    status: "Never",
    timestamp: null,
    logs: [],
    restoredRecords: 0
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isActionLoading, setIsActionLoading] = useState<boolean>(false);
  const [notification, setNotification] = useState<{ message: string; type: "success" | "warning" | "danger" } | null>(null);

  // Fetch all endpoints from Express backend
  const refreshAllData = async () => {
    try {
      // Direct call endpoints
      const [resDevices, resLedger, resPolicies, resScore, resRestore] = await Promise.all([
        fetch("/api/devices"),
        fetch("/api/compliance/ledger"),
        fetch("/api/compliance/policies"),
        fetch("/api/compliance/score"),
        fetch("/api/compliance/restore-state")
      ]);

      if (resDevices.ok) {
        const data = await resDevices.json();
        setDevices(data.devices || []);
      }
      if (resLedger.ok) {
        const data = await resLedger.json();
        setLedger(data.logs || []);
      }
      if (resPolicies.ok) {
        const data = await resPolicies.json();
        setPolicies(data.policies || []);
      }
      if (resScore.ok) {
        const data = await resScore.json();
        setScore(data.scores);
      }
      if (resRestore.ok) {
        const data = await resRestore.json();
        setRestoreState(data);
      }
    } catch (err) {
      console.error("Failed to load compliance database streams:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Check auth session on startup
  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch("/api/auth/session");
        if (res.ok) {
          const data = await res.json();
          if (data.session) {
            setSession(data.session);
            // If they are logged in, default them to the appropriate workspace dashboard
            setCurrentTab("overview");
          }
        }
      } catch (err) {
        console.error("Auth check offline:", err);
      } finally {
        setIsSessionLoaded(true);
      }
    };
    checkSession();
  }, []);

  // Sync data query updates. Trigger whenever session state changes.
  useEffect(() => {
    if (isSessionLoaded) {
      if (session) {
        refreshAllData();
        // Setup continuous polling for device states (e.g. simulation responses)
        const interval = setInterval(refreshAllData, 3000);
        return () => clearInterval(interval);
      } else {
        // If they are logged out, we clear datasets and default to landing page
        setDevices([]);
        setLedger([]);
        setPolicies([]);
        setIsLoading(false);
      }
    }
  }, [session, isSessionLoaded]);

  // Toast notifier helper
  const triggerNotification = (message: string, type: "success" | "warning" | "danger") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  // TRIGGER IOT ACTION
  const handleDeviceAction = async (id: string, action: string) => {
    try {
      setIsActionLoading(true);
      const res = await fetch(`/api/devices/${id}/action`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action })
      });
      const data = await res.json();

      if (!res.ok) {
        triggerNotification(data.error || "Échec de commande.", "danger");
        return;
      }

      triggerNotification(data.message || `Commande '${action}' scellée avec succès.`, "success");
      
      // Update local state momentarily to guide reactivity, then sync fully
      setDevices(prev => prev.map(d => {
        if (d.id === id) {
          const updatedStatus = action === "reboot" || action === "restart" 
            ? "Rebooting" 
            : (action === "calibrate" ? "Calibrating" : "Offline");
          return { ...d, status: updatedStatus };
        }
        return d;
      }));

      // Full sync shortly with scheduler
      setTimeout(refreshAllData, 1500);

    } catch (err) {
      triggerNotification("Commandes indisponibles, vérifier le serveur d'ingestion.", "danger");
    } finally {
      setIsActionLoading(false);
    }
  };

  // TRIGGER MONTHLY S3 RESTORE TEST
  const handleRunRestoreTest = async () => {
    try {
      setIsActionLoading(true);
      triggerNotification("Récupération de la clé KMS d'encryption & sandbox initialisation...", "warning");
      
      const res = await fetch("/api/compliance/restore-test", { method: "POST" });
      const data = await res.json();

      if (!res.ok) {
        triggerNotification(data.error || "Échec de restauration test.", "danger");
        return;
      }

      // Successful DR simulation report
      setRestoreState(data.result);
      triggerNotification("Résultat: RECONSTRUCTION OK. Intégrité de la chaîne d'audit confirmée à 100%.", "success");
      
      // Full database score update
      refreshAllData();

    } catch (err) {
      triggerNotification("Échec réseau pour joindre le micro-service de restauration.", "danger");
    } finally {
      setIsActionLoading(false);
    }
  };

  // VERIFY LEDGER CRYPTO INTEGRITY
  const handleVerifyLedger = async () => {
    try {
      const res = await fetch("/api/compliance/ledger/verify", { method: "POST" });
      const data = await res.json();
      
      // Refresh datasets because verification appends logs too
      refreshAllData();
      
      return {
        verified: data.verified,
        details: data.details,
        brokenIndex: data.brokenIndex
      };
    } catch (err) {
      throw new Error("Défaut de réponse réseau.");
    }
  };

  // DISRUPT/TAMPER LEDGER FOR AUDIT INTRUSION PRESENTATION
  const handleTamperLedger = async () => {
    try {
      const res = await fetch("/api/compliance/ledger/tamper", { method: "POST" });
      const data = await res.json();
      
      if (res.ok) {
        triggerNotification("Simulation d'altération en base inoculée avec succès ! Lancez la vérification d'intégrité.", "danger");
        refreshAllData();
      } else {
        triggerNotification(data.error || "Impossible d'altérer.", "danger");
      }
    } catch (err) {
      triggerNotification("Erreur de communication.", "danger");
    }
  };

  // RESET LEDGER TO CLEAN STATE
  const handleResetLedger = async () => {
    try {
      const res = await fetch("/api/compliance/ledger/reset", { method: "POST" });
      const data = await res.json();
      
      if (res.ok) {
        triggerNotification("Grand livre purgé et ré-initialisé à son état d'origine conforme.", "success");
        refreshAllData();
      }
    } catch (err) {
      triggerNotification("Échec du rétablissement.", "danger");
    }
  };

  // LOGIN SUCCESS ACTION HANDLER
  const handleLoginSuccess = (userSession: any, requireMFA: boolean) => {
    setSession(userSession);
    setShowLoginScreen(false);
    
    if (requireMFA) {
      triggerNotification("Rôle CISO identifié. Double-authentification (MFA) requise !", "warning");
      setCurrentTab("settings"); // Route to MFA settings subtab automatically
    } else {
      triggerNotification("Connexion opérateur autorisée.", "success");
      setCurrentTab("overview");
    }
  };

  // VERIFY MFA OTP TOKEN IN PARAMETERS
  const handleVerifyMFA = async (code: string) => {
    try {
      setIsActionLoading(true);
      const res = await fetch("/api/auth/mfa-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });

      if (!res.ok) {
        return false;
      }

      const data = await res.json();
      setSession(data.session);
      triggerNotification("Double-Authentification établie. Accréditation SOC-2 validée !", "success");
      
      // Move to compliance dashboard immediately
      setCurrentTab("compliance");
      return true;
    } catch (err) {
      return false;
    } finally {
      setIsActionLoading(false);
    }
  };

  // LOGOUT ACTION
  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setSession(null);
      setCurrentTab("landing");
      triggerNotification("Session close avec succès. Retour à la consultation anonyme.", "success");
    } catch (err) {
      setSession(null);
    }
  };

  // Helper calculating warnings for ticker
  const activeAlarms = devices.filter(d => d.status === "Alert" || d.status === "Offline").map(d => ({
    id: d.id,
    message: `${d.name} (${d.zone}) : Déclaré ${d.status === "Alert" ? "en alerte dérive de télémétrie" : "totalement injoignable"} (LoRa WAN RSSI : ${d.metrics.rssi} dBm)`,
    severity: (d.status === "Offline" ? "danger" : "warning") as "warning" | "danger" | "success" | "info",
    timestamp: new Date(d.lastActive).toLocaleTimeString()
  }));

  // If there are no alerts, show a successful diagnostic notification
  const systemTickerAlerts = activeAlarms.length > 0 ? activeAlarms : [
    {
      id: "CONFORMITÉ-OK",
      message: "Ledger cryptographique valide. Tous les sous-ensembles d'herboristerie sont scrupuleusement encodés.",
      severity: "success" as const,
      timestamp: new Date().toLocaleTimeString()
    }
  ];

  if (!isSessionLoaded) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center font-mono text-slate-500 text-xs gap-3">
        <RefreshCw className="w-6 h-6 animate-spin text-emerald-700" />
        <span className="font-bold uppercase tracking-wider">VÉRIFICATION DU PLAN DE CONFORMITE SECURISE...</span>
      </div>
    );
  }

  // Render protective auth wall if they clicked to view gated page but aren't logged in
  if (showLoginScreen) {
    return (
      <Login 
        onLoginSuccess={handleLoginSuccess}
        isLoading={isLoading}
      />
    );
  }

  return (
    <div className="min-h-screen bg-transparent text-slate-100 flex flex-col md:flex-row font-sans gap-0 grid-bg">
      
      {/* Toast Notification Box */}
      {notification && (
        <div className="fixed top-5 right-5 z-50 animate-bounce select-none">
          <div className={`p-4 rounded-xl border shadow-xl flex items-center gap-3 font-mono text-xs max-w-sm ${
            notification.type === "success" 
              ? "bg-slate-900 border-emerald-500/40 text-emerald-350" 
              : (notification.type === "warning" ? "bg-slate-900 border-amber-500/40 text-amber-300" : "bg-slate-900 border-rose-500/40 text-rose-350")
          }`}>
            {notification.type === "success" ? (
              <CheckCircle className="w-5 h-5 shrink-0 text-emerald-400" />
            ) : (
              <ShieldAlert className="w-5 h-5 shrink-0 text-rose-400" />
            )}
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-200">Note de Sécurité</p>
              <p className="mt-0.5 leading-normal font-semibold text-[11px]">{notification.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Responsive Left Navigation rail */}
      <Sidebar 
        currentTab={currentTab} 
        setCurrentTab={(tab) => {
          // Gated pages route prevention: CISO restricted content checks
          if ((tab === "overview" || tab === "devices" || tab === "settings" || tab === "compliance" || tab === "performance" || tab === "vendors" || tab === "verification" || tab === "training" || tab === "rules" || tab === "calendar" || tab === "sustainability") && !session) {
            setShowLoginScreen(true);
            return;
          }
          if (tab === "compliance" && session?.role !== "CISO") {
            triggerNotification("Le rôle Chief Information Security Officer (CISO) est obligatoire pour inspecter les attestation de conformité.", "danger");
            return;
          }
          if (tab === "compliance" && !session?.mfaVerified) {
            triggerNotification("Double-Authentification (MFA) valide obligatoire pour le décryptage des rapports de direction.", "danger");
            setCurrentTab("settings");
            return;
          }
          setCurrentTab(tab);
        }}
        session={session}
        onLogout={handleLogout}
        alertCount={devices.filter(d => d.status === "Alert" || d.status === "Offline").length}
      />

      {/* Primary Workspace Space */}
      <main className="flex-1 p-6 overflow-x-hidden flex flex-col gap-6 justify-between max-w-7xl mx-auto w-full">
        
        {/* UPPER HEAD PANEL BAR */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-900/30 pb-5">
          <div className="flex items-start gap-3.5">
            {/* Elegant glowing brand logo avatar as header accent */}
            <BrandLogo size="lg" withText={false} className="mt-1" />
            
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-900/60 px-2 py-0.5 rounded tracking-widest uppercase">
                  {currentTab} console
                </span>
                {session?.email && (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono font-bold">
                    <span className="animate-pulse">●</span>
                    <span>Session Active: {session.role}</span>
                  </div>
                )}
              </div>
              
              <h2 className="text-xl md:text-2xl font-black text-white tracking-tight mt-1 capitalize">
                {currentTab === "landing" && "Bureau de Sûreté Extérieur"}
                {currentTab === "overview" && "Contrôle Synoptique Spatial"}
                {currentTab === "inventory" && "Coffre-Fort d'Inventaire Spécialisé"}
                {currentTab === "devices" && "Maintenance des Réseaux IoTa"}
                {currentTab === "performance" && "Performances Métriques & Santé"}
                {currentTab === "analytics" && "Explorateur de Télémétries Climatiques"}
                {currentTab === "sustainability" && "Durabilité, Irrigation & RSE"}
                {currentTab === "vendors" && "Gestion des Risques Tiers"}
                {currentTab === "vulnerabilities" && "Auditeur de Failles & Correctifs"}
                {currentTab === "rules" && "Filtres d'Alertes Réseau LoRa"}
                {currentTab === "calendar" && "Calendrier & Jalons SOC-2 / ISO"}
                {currentTab === "training" && "Formation Sécurité de l'Équipe"}
                {currentTab === "chat" && "Canal Sécurisé de Résolution d'Incident"}
                {currentTab === "siem" && "Console SIEM & Traque de Menaces Threat Hunting"}
                {currentTab === "verification" && "Centre d'Identification & Verification MFA"}
                {currentTab === "compliance" && "Certifications Réglementaires SOC-2"}
                {currentTab === "iso27001" && "Régulateur Contrôles ISO 27001"}
                {currentTab === "rbac" && "Matrice de Droits Logiques RBAC"}
                {currentTab === "documents" && "Registre de Preuves d'Audits Scellés"}
                {currentTab === "settings" && "Gestion d'Accès Logique"}
                {currentTab === "translator" && "Traducteur Image, SVG & JSX"}
                {currentTab === "api_portal" && "Portail API Développeur Sécurisé"}
                {currentTab === "gmail" && "Messagerie & Communications Gmail API"}
                {currentTab === "backup_restore" && "Simulation Center - Disaster Recovery"}
              </h2>
              <p className="text-xs text-emerald-350/75 mt-0.5 font-semibold leading-relaxed">
                {currentTab === "landing" && "Dispositifs de culture automatisés certifiés ISO-27001 / SOC-2 Type II."}
                {currentTab === "overview" && "Visualisation globalisée des télémétries clés et états d'alarme actifs."}
                {currentTab === "inventory" && "Suivi des volumes d'herbes de haute-valeur stockées sous atmosphère contrôlée cryptographique."}
                {currentTab === "devices" && "Pilotez, calibrez et interceptez le trafic des vannes motorisées de precision."}
                {currentTab === "performance" && "Analyse en temps réel de la latence, du débit transactionnel et de l'état système."}
                {currentTab === "analytics" && "Exploration historique et zoom granulé des dérives physiques de température et d'hygrométrie."}
                {currentTab === "sustainability" && "Suivi ESG de la consommation hydrique, économie de CO2 et auto-génération énergétique."}
                {currentTab === "vendors" && "Surveillance continue d'intégrité, de conformité et des alertes de nos sous-traitants d'infrastructure."}
                {currentTab === "vulnerabilities" && "Analyse de dependances et CVE sur les modules d'ingestion radio et serveurs."}
                {currentTab === "rules" && "Modifiez et configurez dynamiquement les seuils de tolérance et filtres de dérives d'antennes."}
                {currentTab === "calendar" && "Suivez jalons, revues IAM trimestrielles, rotation d'API et simulations de restauration."}
                {currentTab === "training" && "Formez vos collaborateurs sur la détection du phishing, la sécurité des serres et des secrets LoRa."}
                {currentTab === "chat" && "Espace secret d'échange chiffré AES-256 et diagnostic d'incidents pour les ingénieurs d'astreinte."}
                {currentTab === "siem" && "Journalisation des IP suspectes et graphe relationnel de blocage d'activités malveillantes."}
                {currentTab === "verification" && "Authentifiez vos signatures cryptographiques via le hub d'identification double-facteur OTP."}
                {currentTab === "compliance" && "Dressez de façon formelle le registre intègre conforme aux cabinets d'audit."}
                {currentTab === "iso27001" && "Bento interactif reliant les clauses opérationnelles à leurs dossiers de preuves certifiés."}
                {currentTab === "rbac" && "Habilitations d'utilisateurs et contrôle de conformité OTP double-auth."}
                {currentTab === "documents" && "Dossiers d'audits et archivage scellé des signatures de hachages SHA-256."}
                {currentTab === "settings" && "Configurez le protocole MFA à 6 chiffres pour valider la clé d'association."}
                {currentTab === "translator" && "Traduisez vos captures et maquettes d'interface en composants vectoriels et React (Tailwind v4.0)."}
                {currentTab === "api_portal" && "Interface de test sandbox interactive pour les connexions machine-to-machine d'Herboferme."}
                {currentTab === "gmail" && "Visualisation de l'inbox administrative et envoi de notifications d'incident de sécurité à chaud."}
                {currentTab === "backup_restore" && "Simulateur interactif SOC-2 de restauration de sauvegarde d'archives à chaud."}
              </p>
            </div>
          </div>

          {/* Quick Session trigger */}
          {!session?.email && currentTab !== "landing" && (
            <button
              onClick={() => setShowLoginScreen(true)}
              className="bg-emerald-500 hover:bg-emerald-405 text-emerald-950 font-bold text-xs px-4 py-2.5 rounded-xl transition cursor-pointer shadow-md shadow-emerald-500/10 animate-pulse-slow"
            >
              Mode Consultatif • Authentifier
            </button>
          )}
        </header>

        {/* COMPONENT ROUTER WORKSPACE */}
        <div className="flex-1 py-2 flex flex-col gap-6">
          
          {/* LANDING TAB */}
          {currentTab === "landing" && (
            <LandingPage
              session={session}
              onNavigateToDashboard={() => {
                if (session) setCurrentTab("overview");
                else setShowLoginScreen(true);
              }}
              onNavigateToLogin={() => setShowLoginScreen(true)}
            />
          )}

          {/* OVERVIEW MODULE */}
          {currentTab === "overview" && (
            <ExecutiveDashboard />
          )}

          {/* GLOBAL OVERVIEW MODULE */}
          {currentTab === "global" && (
            <GlobalOverview />
          )}

          {/* VAULT INVENTORY MODULE */}
          {currentTab === "inventory" && (
            <InventoryVault />
          )}

          {/* BOTANY BANK MODULE */}
          {currentTab === "botany_bank" && (
            <BotanyBank />
          )}

          {/* DEVICE MANAGEMENT WORKSPACE */}
          {currentTab === "devices" && (
            <div className="flex flex-col gap-6">
              {/* Alert Warning cycling ticker */}
              <LiveAlertTicker alerts={systemTickerAlerts} />

              {/* Main paginated device control table */}
              <DeviceTable 
                devices={devices}
                onDeviceAction={handleDeviceAction}
                isLoading={isLoading}
              />
            </div>
          )}

          {/* SENSOR CONFIGURATION MODULE */}
          {currentTab === "sensor_config" && (
            <AdvancedSensorConfig />
          )}

          {/* COMPLIANCE RETRIEVAL PANELS */}
          {currentTab === "compliance" && (
            <ReportPanel 
              score={score}
              policies={policies}
              ledger={ledger}
              restoreState={restoreState}
              onRunRestoreTest={handleRunRestoreTest}
              onVerifyLedger={handleVerifyLedger}
              onTamperLedger={handleTamperLedger}
              onResetLedger={handleResetLedger}
              isActionLoading={isActionLoading}
            />
          )}

          {/* PARAMETERS CONFIGS */}
          {currentTab === "settings" && (
            <SettingsPanel 
              session={session}
              onVerifyMFA={handleVerifyMFA}
              isActionLoading={isActionLoading}
            />
          )}

          {/* SYSTEM PERFORMANCE DIAGNOSTICS */}
          {currentTab === "performance" && (
            <PerformanceMetrics />
          )}

          {/* HISTORICAL METRICS EXPLORER */}
          {currentTab === "analytics" && (
            <HistoricalAnalytics />
          )}

          {/* SUSTAINABILITY METRICS */}
          {currentTab === "sustainability" && (
            <Sustainability />
          )}

          {/* VENDOR SUPPLY CHAIN MONITOR */}
          {currentTab === "vendors" && (
            <VendorRiskMonitor />
          )}

          {/* VULNERABILITIES & PATCH ENGINE */}
          {currentTab === "vulnerabilities" && (
            <Vulnerabilities />
          )}

          {/* RULES ALERT ENGINE */}
          {currentTab === "rules" && (
            <IoTAlertRuleEngine />
          )}

          {/* COMPLIANCE CALENDAR */}
          {currentTab === "calendar" && (
            <ComplianceCalendar />
          )}

          {/* TRAINING SECURITY PORTAL */}
          {currentTab === "training" && (
            <TrainingPortal />
          )}

          {/* SECURE INCIDENT CHATROOM */}
          {currentTab === "chat" && (
            <IncidentChat />
          )}

          {/* SIEM THREAT HUNTING CONSOLE */}
          {currentTab === "siem" && (
            <SiemThreatHunting />
          )}

          {/* VERIFICATION HUB */}
          {currentTab === "verification" && (
            <VerificationHub 
              session={session}
              onVerifyMFA={handleVerifyMFA}
              isActionLoading={isActionLoading}
            />
          )}

          {/* ISO 27001 BENTO FRAMEWORK */}
          {currentTab === "iso27001" && (
            <IsoControlFramework />
          )}

          {/* RBAC USER ACCESS MATRIX */}
          {currentTab === "rbac" && (
            <UserAccessManagement />
          )}

          {/* EVIDENCE DOCUMENTS REPOSITORY */}
          {currentTab === "documents" && (
            <AuditEvidenceRepository />
          )}

          {/* DESIGN TRANSLATOR MODULIST */}
          {currentTab === "translator" && (
            <DesignTranslator />
          )}

          {/* SECURE API DEVELOPER PORTAL */}
          {currentTab === "api_portal" && (
            <SecurityApiPortal />
          )}

          {/* GMAIL API MESSAGING BOX */}
          {currentTab === "gmail" && (
            <GmailPortal 
              session={session} 
              setSession={setSession} 
              triggerNotification={triggerNotification} 
            />
          )}

          {/* DISASTER RECOVERY SIMULATION CENTER */}
          {currentTab === "backup_restore" && (
            <DisasterRecovery />
          )}

        </div>

        {/* SYSTEM COUTUMIER FOOTER */}
        <footer className="border-t border-emerald-900/30 pt-4 mt-6 flex justify-between items-center text-[10px] text-emerald-500/70 font-mono tracking-wider uppercase select-none font-bold">
          <span>Herboferme © {new Date().getFullYear()}</span>
          <span className="hidden sm:inline">CYBER-GOUVERNANCE SOC-2 TYPE II / ISO-27001 DIRECTIVES</span>
        </footer>

      </main>
    </div>
  );
}
