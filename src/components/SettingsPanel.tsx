import React, { useState } from "react";
import { Session } from "../types";
import { 
  User, 
  ShieldCheck, 
  Lock, 
  Bell, 
  Mail, 
  QrCode, 
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Eye,
  EyeOff
} from "lucide-react";

interface SettingsPanelProps {
  session: Session | null;
  onVerifyMFA: (code: string) => Promise<boolean>;
  isActionLoading: boolean;
}

export default function SettingsPanel({ session, onVerifyMFA, isActionLoading }: SettingsPanelProps) {
  // Tabs for settings sub-categories
  const [subTab, setSubTab] = useState<"profile" | "mfa" | "notifications">("profile");

  // Profile Form states
  const [profile, setProfile] = useState({
    name: "Alexandre Moreau",
    email: session?.email || "ciso@herboferme.com",
    role: session?.role || "CISO",
    phone: "+33 6 45 92 11 08",
    dept: "Gouvernance de la Culture Connectée & Cyber-Sécurité"
  });
  const [profileSuccess, setProfileSuccess] = useState(false);

  // MFA simulation states
  const [mfaCode, setMfaCode] = useState("");
  const [mfaError, setMfaError] = useState<string | null>(null);
  const [mfaSuccess, setMfaSuccess] = useState(false);

  // Security passwords states
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  // Notifications toggles states
  const [notifications, setNotifications] = useState({
    smsAlerts: true,
    emailLogReports: true,
    webhookTrigger: false,
    glacierAuditSync: true
  });
  const [notificationSuccess, setNotificationSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 12) {
      alert("Le mot de passe doit comporter au moins 12 caractères pour satisfaire les directives de sécurité ISO.");
      return;
    }
    setPasswordSuccess(true);
    setCurrentPassword("");
    setNewPassword("");
    setTimeout(() => setPasswordSuccess(false), 3000);
  };

  const handleMFASubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMfaError(null);
    
    if (mfaCode.length !== 6 || !/^\d+$/.test(mfaCode)) {
      setMfaError("Veuillez saisir un code à 6 chiffres.");
      return;
    }

    try {
      const verified = await onVerifyMFA(mfaCode);
      if (verified) {
        setMfaSuccess(true);
        setMfaCode("");
      } else {
        setMfaError("Code de validation MFA erroné.");
      }
    } catch (err) {
      setMfaError("Erreur lors de la validation avec le serveur.");
    }
  };

  const handleSaveNotifications = (e: React.FormEvent) => {
    e.preventDefault();
    setNotificationSuccess(true);
    setTimeout(() => setNotificationSuccess(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 font-sans text-white animate-fade-in" id="settings-panel-wrapper">
      
      {/* Sub tabs list side bar */}
      <div className="lg:col-span-1 flex flex-col gap-1.5 glass-card p-4 rounded-2xl select-none shadow-2xl h-fit">
        <p className="text-[10px] font-black text-emerald-500 tracking-wider uppercase px-2 mb-2">
          Paramètres Secu
        </p>
        <button
          onClick={() => setSubTab("profile")}
          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-black flex items-center gap-3 transition cursor-pointer ${
            subTab === "profile" ? "bg-emerald-950 text-emerald-300 border border-emerald-500/20 shadow-md" : "text-emerald-400 hover:bg-emerald-950/20 hover:text-white"
          }`}
          id="tab-settings-profile"
        >
          <User className="w-4 h-4 shrink-0 text-emerald-450" />
          <span>Profil & Rôle CISO</span>
        </button>
        <button
          onClick={() => setSubTab("mfa")}
          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-black flex items-center justify-between transition cursor-pointer ${
            subTab === "mfa" ? "bg-emerald-950 text-emerald-300 border border-emerald-500/20 shadow-md" : "text-emerald-400 hover:bg-emerald-950/20 hover:text-white"
          }`}
          id="tab-settings-mfa"
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-450" />
            <span>Double-Auth (MFA)</span>
          </div>
          {session?.mfaVerified ? (
            <span className={`text-[9px] px-1.5 py-0.5 rounded font-black tracking-wide ${subTab === "mfa" ? "bg-emerald-500 text-emerald-950" : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/20"}`}>
              ACTIF
            </span>
          ) : (
            <span className="text-[9px] px-1.5 py-0.5 rounded font-black tracking-wide bg-amber-500/20 text-amber-300 border border-amber-500/20">
              REQUIS
            </span>
          )}
        </button>
        <button
          onClick={() => setSubTab("notifications")}
          className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-black flex items-center gap-3 transition cursor-pointer ${
            subTab === "notifications" ? "bg-emerald-950 text-emerald-300 border border-emerald-500/20 shadow-md" : "text-emerald-400 hover:bg-emerald-950/20 hover:text-white"
          }`}
          id="tab-settings-notifications"
        >
          <Bell className="w-4 h-4 shrink-0 text-emerald-450" />
          <span>Alertes de Conformité</span>
        </button>
      </div>

      {/* Main Form workspace */}
      <div className="lg:col-span-3 glass-card rounded-2xl p-6 shadow-2xl">
        
        {/* SUBTAB 1: PROFILE MANAGEMENT */}
        {subTab === "profile" && (
          <div className="flex flex-col gap-6" id="settings-profile-form">
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Gestion du Profil & Accréditation</h4>
              <p className="text-xs text-emerald-350/70 mt-1 font-semibold leading-relaxed">Mettez à jour les métadonnées nominatives de l'officier de cyber-sécurité référent (CISO) et configurez les clés robustes.</p>
            </div>

            <form onSubmit={handleSaveProfile} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-emerald-400 font-bold uppercase">Nom de l'Officier</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="bg-emerald-950/40 border border-emerald-900/60 hover:border-emerald-500 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none font-semibold"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-emerald-400 font-bold uppercase">Adresse E-mail d'Audit</label>
                  <input
                    type="email"
                    value={profile.email}
                    disabled
                    className="bg-emerald-950/10 border border-emerald-900/50 rounded-xl px-3 py-2.5 text-xs text-emerald-550/60 cursor-not-allowed font-semibold font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-emerald-400 font-bold uppercase">Téléphone Sécurisé (OTP)</label>
                  <input
                    type="text"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="bg-emerald-950/40 border border-emerald-900/60 hover:border-emerald-500 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none font-semibold"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-emerald-400 font-bold uppercase">Rôle Réglementaire</label>
                  <input
                    type="text"
                    value={profile.role}
                    disabled
                    className="bg-emerald-950/10 border border-emerald-900/50 rounded-xl px-3 py-2.5 text-xs text-emerald-555/60 cursor-not-allowed uppercase font-mono font-bold"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono text-emerald-400 font-bold uppercase">Département Attribué</label>
                <input
                  type="text"
                  value={profile.dept}
                  className="bg-emerald-950/10 border border-emerald-900/50 rounded-xl px-3 py-2.5 text-xs text-emerald-555/60 cursor-not-allowed font-semibold w-full"
                  disabled
                />
              </div>

              <div className="flex items-center gap-3 mt-4">
                <button
                  type="submit"
                  className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black text-xs px-5 py-2.5 rounded-xl transition cursor-pointer shadow-lg shadow-emerald-500/10"
                >
                  Sauvegarder les informations
                </button>
                {profileSuccess && (
                  <span className="text-xs text-emerald-400 font-extrabold font-mono flex items-center gap-1.5 animate-zoom-in">
                    <CheckCircle className="w-4 h-4" /> Modifications enregistrées !
                  </span>
                )}
              </div>
            </form>

            <div className="border-t border-emerald-900/40 pt-6">
              <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-black">Changement de mot de passe (Politique ISO ≥ 12 caract.)</h5>
              
              <form onSubmit={handleSavePassword} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-emerald-400 font-bold uppercase">Mot de passe actuel</label>
                    <input
                      type="password"
                      placeholder="••••••••••••"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="bg-emerald-950/40 border border-emerald-900/60 hover:border-emerald-500 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 relative">
                    <label className="text-[10px] font-mono text-emerald-400 font-bold uppercase">Nouveau mot de passe fort</label>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Min. 12 char, MAJ, min, chiffre"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="bg-emerald-950/40 border border-emerald-900/60 hover:border-emerald-500 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-9 text-emerald-500/60 hover:text-white cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-1">
                  <button
                    type="submit"
                    className="bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-900/60 font-black text-xs px-5 py-2.5 rounded-xl transition cursor-pointer"
                  >
                    Mettre à jour mot de passe
                  </button>
                  {passwordSuccess && (
                    <span className="text-xs text-emerald-400 font-extrabold font-mono flex items-center gap-1.5 animate-zoom-in">
                      <CheckCircle className="w-4 h-4" /> Mot de passe mis à jour !
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        )}

        {/* SUBTAB 2: MFA DOUBLE AUTH SECURITY */}
        {subTab === "mfa" && (
          <div className="flex flex-col gap-5" id="settings-mfa-setup">
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Double-Authentification Réglementaire (MFASetup)</h4>
              <p className="text-xs text-emerald-300/80 mt-1 font-semibold leading-relaxed">En application du contrôle <strong>ISO A.9</strong>, le rôle CISO doit consolider l'accès au tableau de bord par un code à usage unique (TOTP).</p>
            </div>

            {session?.mfaVerified ? (
              <div className="p-5 border border-emerald-500/30 bg-emerald-950/20 rounded-2xl flex items-center gap-4">
                <CheckCircle className="w-10 h-10 text-emerald-400 shrink-0" />
                <div>
                  <h5 className="text-xs font-black uppercase text-emerald-400 tracking-wider">DOUBLE AUTHENTIFICATION ACTIVE</h5>
                  <p className="text-xs text-emerald-300/80 font-semibold mt-1 max-w-lg leading-relaxed font-sans">
                    Félicitations Alexandre, votre application d'audit est sécurisée de bout en bout. Le score global compliance a été valorisé de +15 points grâce à la validation de ce contrôle d'accès logique clé.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start mt-2">
                {/* QR code visual simulator */}
                <div className="md:col-span-1 bg-emerald-950/30 p-4 rounded-xl flex flex-col items-center border border-emerald-900/50 text-center select-none shadow-md">
                  <div className="w-36 h-36 bg-white rounded-lg p-2 flex items-center justify-center relative shadow-inner">
                    {/* Visual simulated QR */}
                    <QrCode className="w-32 h-32 text-slate-900" />
                  </div>
                  <span className="text-[10px] font-mono text-emerald-450 uppercase font-black tracking-widest mt-3 block">
                    SCAN_CODE : ISO_A.9
                  </span>
                </div>

                {/* OTP Validation panel instructions */}
                <div className="md:col-span-2 flex flex-col gap-4">
                  <div className="bg-amber-500/10 border border-amber-500/20 text-amber-300 p-4 rounded-xl text-xs leading-relaxed font-semibold">
                    <p className="font-extrabold flex items-center gap-1.5 text-amber-400">
                      <AlertTriangle className="w-4 h-4 shrink-0" /> CONSEIL D'AUDIT :
                    </p>
                    <p className="mt-1 leading-relaxed">
                      Scannez le QR Code avec votre authenticateur mobile (Google Authenticator, Duo ou Bitwarden) ou saisissez le code fictif <strong className="text-white bg-amber-500/20 border border-amber-500/30 px-1.5 py-0.2 rounded">123456</strong> pour forcer instantanément la validation du protocole d'authentification double facteur côté backend.
                    </p>
                  </div>

                  <form onSubmit={handleMFASubmit} className="flex flex-col gap-3">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-mono text-emerald-400 font-black uppercase">Saisir le Code TOTP Temporaire (6 chiffres)</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          maxLength={6}
                          placeholder="Ex: 123456"
                          value={mfaCode}
                          onChange={(e) => setMfaCode(e.target.value)}
                          className="bg-[#021105] border border-emerald-900/60 rounded-xl px-3 py-2 text-sm text-emerald-300 tracking-widest font-mono font-black focus:outline-none focus:border-emerald-500 w-36 text-center placeholder-emerald-800"
                          required
                          id="mfa-token-input"
                        />
                        <button
                          type="submit"
                          disabled={isActionLoading}
                          className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 px-5 rounded-xl disabled:opacity-50 text-xs font-black transition flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-500/10"
                        >
                          {isActionLoading && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                          Confirmer l'association
                        </button>
                      </div>
                      
                      {mfaError && (
                        <p className="text-xs text-rose-450 font-mono mt-1 font-bold">❌ {mfaError}</p>
                      )}
                      {mfaSuccess && (
                        <p className="text-xs text-emerald-400 font-mono mt-1 font-bold">✓ Double authentification activée avec succès !</p>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* SUBTAB 3: ALERTS & WEBHOOK PREF */}
        {subTab === "notifications" && (
          <div className="flex flex-col gap-5" id="settings-notifications-prefs">
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Canaux de notification Réglementaires</h4>
              <p className="text-xs text-emerald-300/80 mt-1 font-semibold leading-relaxed">Configurez les playbooks d'incident de sécurité et les webhooks cryptés en temps réel en cas d'intrusion.</p>
            </div>

            <form onSubmit={handleSaveNotifications} className="flex flex-col gap-4">
              
              <div className="flex flex-col gap-3">
                {/* Preference Switch 1 */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-950/10 border border-emerald-900/30 hover:border-emerald-500/20 transition">
                  <div className="max-w-[80%]">
                    <span className="text-xs font-bold text-white block">Alertes d'Incident SMS d'Urgence</span>
                    <span className="text-[11px] text-emerald-300/70 block leading-relaxed mt-0.5 font-semibold">Alerte directe l'officier de garde sur mobile si un IoT clé (température/PH) entre en statut d'erreur prolongé.</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={notifications.smsAlerts}
                      onChange={() => setNotifications({ ...notifications, smsAlerts: !notifications.smsAlerts })}
                    />
                    <div className="w-10 h-5 bg-emerald-950/80 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-emerald-400 after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500/30 border border-emerald-900/60 shadow-inner" />
                  </label>
                </div>

                {/* Preference Switch 2 */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-950/10 border border-emerald-900/30 hover:border-emerald-500/20 transition">
                  <div className="max-w-[80%]">
                    <span className="text-xs font-bold text-white block">Compte-rendu Quotidien d'Audit E-mail</span>
                    <span className="text-[11px] text-emerald-300/70 block leading-relaxed mt-0.5 font-semibold">Envoie un récapitulatif crypté par e-mail récapitulant les résultats du test de restauration AWS S3.</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={notifications.emailLogReports}
                      onChange={() => setNotifications({ ...notifications, emailLogReports: !notifications.emailLogReports })}
                    />
                    <div className="w-10 h-5 bg-emerald-950/80 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-emerald-400 after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500/30 border border-emerald-900/60 shadow-inner" />
                  </label>
                </div>

                {/* Preference Switch 3 */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-950/10 border border-emerald-900/30 hover:border-emerald-500/20 transition">
                  <div className="max-w-[80%]">
                    <span className="text-xs font-bold text-white block">Interconnexion SIEM Externe (Webhook JSON)</span>
                    <span className="text-[11px] text-emerald-300/70 block leading-relaxed mt-0.5 font-semibold">Diffuse chaque entrée du grand livre d'audit (AuditLog) instantanément vers un terminal Splunk ou Datadog externe.</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={notifications.webhookTrigger}
                      onChange={() => setNotifications({ ...notifications, webhookTrigger: !notifications.webhookTrigger })}
                    />
                    <div className="w-10 h-5 bg-emerald-950/80 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-emerald-400 after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500/30 border border-emerald-900/60 shadow-inner" />
                  </label>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <button
                  type="submit"
                  className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black text-xs px-5 py-2.5 rounded-xl transition cursor-pointer shadow-lg shadow-emerald-500/10"
                >
                  Sauvegarder les canaux
                </button>
                {notificationSuccess && (
                  <span className="text-xs text-emerald-400 font-extrabold font-mono flex items-center gap-1.5 animate-zoom-in">
                    <CheckCircle className="w-4 h-4" /> Préférences enregistrées !
                  </span>
                )}
              </div>

            </form>
          </div>
        )}

      </div>

    </div>
  );
}
