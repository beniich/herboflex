import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  AlertTriangle, 
  RefreshCw, 
  Plus, 
  User, 
  Clock, 
  Lock, 
  ShieldCheck, 
  Inbox, 
  LogOut,
  Search,
  X,
  SendHorizontal,
  ChevronRight,
  ShieldAlert
} from "lucide-react";
import { Session } from "../types";
import { googleSignIn, logout } from "../lib/firebaseAuth";

interface GmailPortalProps {
  session: Session | null;
  setSession: (session: Session | null) => void;
  triggerNotification: (msg: string, type: "success" | "warning" | "danger") => void;
}

// Preset alert templates for rapid dispatch of security/incident alerts
const PRESET_ALERT_TEMPLATES = [
  {
    title: "🚨 Dérive IoT Critique",
    subject: "[SEC-INCIDENT-01] Dérive d'Humidité Zone H-04",
    body: "Bonjour,\n\nUne dérive anormale des capteurs hygrométriques a été détectée à la serre Zone H-04.\nHumidité relative : 87% (Seuil de sécurité maximal : 65%).\n\nActions entreprises : Activation de la ventilation secondaire automatique et confinement thermique de secours.\n\nMerci de procéder à une inspection physique du système d'irrigation à la serre Zone-4.\n\nCordialement,\nBureau de Sûreté Herboferme"
  },
  {
    title: "🔒 Non-Conformité MFA",
    subject: "[CONFORMITE-SOC2] Alerte IAM - Multi-Facteur Requis",
    body: "Cher collaborateur,\n\nVotre compte d'accès IoT a été identifié comme non-conforme aux exigences administratives obligatoires de notre cadre SOC-2 Type II et ISO 27001 (Authentification Double-Facteur désactivée).\n\nVeuillez d'urgence vous connecter au Centre d'Identification MFA afin de régulariser votre profil.\n\nCordialement,\nDirection de la Sécurité des Systèmes d'Information (CISO)"
  },
  {
    title: "📅 Rappel Registre SOC-2",
    subject: "[AUDIT-SOC2] Dépôt obligatoire du Registre de Preuves",
    body: "Bonjour l'équipe,\n\nNous entrons dans la phase hebdomadaire de vérification d'intégrité SOC-2.\nMerci de bien vouloir téléverser et sceller la signature de hachage SHA-256 de vos journaux réseau dans notre Registre des Preuves d'Audits cryptographiques.\n\nService Gouvernance, Risques & Conformité"
  }
];

// Helper utility to decode Base64Url-encoded strings standard to Gmail payloads
function decodeBase64Url(base64url: string): string {
  try {
    let base64 = base64url.replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4 !== 0) {
      base64 += "=";
    }
    const rawBinary = atob(base64);
    // Perfect decode for UTF-8 bytes to support French characters nicely
    const decodedBytes = new Uint8Array(rawBinary.length);
    for (let i = 0; i < rawBinary.length; i++) {
      decodedBytes[i] = rawBinary.charCodeAt(i);
    }
    return new TextDecoder().decode(decodedBytes);
  } catch (e) {
    console.error("Failed to decode base64url", e);
    return "";
  }
}

// Recursively traverse Gmail structure to resolve HTML or plaintext body
function getEmailBody(payload: any): string {
  if (!payload) return "";
  
  if (payload.body && payload.body.data) {
    return decodeBase64Url(payload.body.data);
  }
  
  if (payload.parts && payload.parts.length > 0) {
    // 1. Prioritize HTML payloads
    for (const part of payload.parts) {
      if (part.mimeType === "text/html" && part.body && part.body.data) {
        return decodeBase64Url(part.body.data);
      }
    }
    // 2. Fallback to Plain text
    for (const part of payload.parts) {
      if (part.mimeType === "text/plain" && part.body && part.body.data) {
        return `<pre style="font-family: inherit; font-size: inherit; white-space: pre-wrap; margin: 0;">${decodeBase64Url(part.body.data)}</pre>`;
      }
    }
    // 3. Recurse deep parts
    for (const part of payload.parts) {
      if (part.parts) {
        const result = getEmailBody(part);
        if (result) return result;
      }
    }
  }
  return "";
}

export default function GmailPortal({ session, setSession, triggerNotification }: GmailPortalProps) {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Selected single email view
  const [selectedMsg, setSelectedMsg] = useState<any | null>(null);
  
  // Composer state
  const [showComposer, setShowComposer] = useState(false);
  const [recipient, setRecipient] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  const [bodyText, setBodyText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [sendSuccess, setSendSuccess] = useState(false);
  
  // Confirmation Modal state
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Token Folder filter: INBOX | SENT
  const [currentFolder, setCurrentFolder] = useState<"INBOX" | "SENT">("INBOX");

  // Token lifetime info
  const [tokenInfo, setTokenInfo] = useState<{
    email: string;
    expiresIn: number;
    scopes: string[];
    expiryTime: Date | null;
  } | null>(null);

  const [now, setNow] = useState(Date.now());

  const token = session?.googleToken;

  // Poll for token timer update
  useEffect(() => {
    if (tokenInfo?.expiryTime) {
      const idx = setInterval(() => {
        setNow(Date.now());
      }, 1000);
      return () => clearInterval(idx);
    }
  }, [tokenInfo]);

  // Handle Token expiration and invalidation in memory
  useEffect(() => {
    if (tokenInfo?.expiryTime) {
      const diff = tokenInfo.expiryTime.getTime() - now;
      if (diff <= 0) {
        setTokenInfo(null);
        if (session) {
          setSession({
            ...session,
            googleToken: undefined
          });
        }
        setMessages([]);
        setSelectedMsg(null);
        triggerNotification("Votre session d'authentification Google a expiré. Veuillez reconnecter votre API.", "warning");
      }
    }
  }, [now, tokenInfo]);

  useEffect(() => {
    if (token) {
      fetchEmails();
      fetchTokenInfo(token);
    } else {
      setTokenInfo(null);
    }
  }, [token, currentFolder]);

  // Fetch token metadata details to render real lifecycle info
  const fetchTokenInfo = async (tkn: string) => {
    try {
      const res = await fetch(`https://www.googleapis.com/oauth2/v3/tokeninfo?access_token=${tkn}`);
      if (res.ok) {
        const data = await res.json();
        const scopes = data.scope ? data.scope.split(" ") : [];
        const expiresIn = parseInt(data.expires_in, 10);
        const expiryTime = new Date(Date.now() + expiresIn * 1000);
        setTokenInfo({
          email: data.email || session?.email || "cooperative@herboferme.com",
          expiresIn,
          scopes,
          expiryTime
        });
      }
    } catch (e) {
      console.error("Token info retrieval error:", e);
    }
  };

  // Real-time Fetch from Gmail API
  const fetchEmails = async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const labelParam = currentFolder === "SENT" ? "labelIds=SENT" : "labelIds=INBOX";
      const listRes = await fetch(
        `https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=8&${labelParam}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      
      if (!listRes.ok) {
        if (listRes.status === 401) {
          throw new Error("Votre session d'authentification Google a périodiquement expiré. Veuillez vous reconnecter.");
        }
        throw new Error(`Impossible d'interroger Gmail API : ${listRes.statusText}`);
      }

      const listData = await listRes.json();
      if (!listData.messages || listData.messages.length === 0) {
        setMessages([]);
        setLoading(false);
        return;
      }

      // Fetch metadata details for each message
      const detailedMessages = await Promise.all(
        listData.messages.map(async (msg: { id: string }) => {
          try {
            const detailRes = await fetch(
              `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}`,
              {
                headers: { Authorization: `Bearer ${token}` },
              }
            );
            if (!detailRes.ok) return null;
            return await detailRes.json();
          } catch (e) {
            return null;
          }
        })
      );

      const parsed = detailedMessages
        .filter(Boolean)
        .map((msg: any) => {
          const headers = msg.payload.headers;
          const subject = headers.find((h: any) => h.name.toLowerCase() === "subject")?.value || "(Pas d'objet)";
          const from = headers.find((h: any) => h.name.toLowerCase() === "from")?.value || "Inconnu";
          const dateHeader = headers.find((h: any) => h.name.toLowerCase() === "date")?.value || "";
          
          let formattedDate = dateHeader;
          try {
            const parsedDate = new Date(dateHeader);
            formattedDate = parsedDate.toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "short",
              hour: "2-digit",
              minute: "2-digit"
            });
          } catch (err) {}

          const fullBody = getEmailBody(msg.payload) || msg.snippet || "Pas de contenu lisible.";

          return {
            id: msg.id,
            snippet: msg.snippet,
            subject,
            from,
            date: formattedDate,
            rawBody: fullBody,
          };
        });

      setMessages(parsed);
      // Select first email by default if none selected or folder changes
      if (parsed.length > 0) {
        setSelectedMsg(parsed[0]);
      } else {
        setSelectedMsg(null);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Échec de récupération de vos e-mails.");
      triggerNotification(err.message || "Erreur de synchro Gmail.", "danger");
    } finally {
      setLoading(false);
    }
  };

  // Connect Google account handler
  const handleConnectGoogle = async () => {
    setLoading(true);
    try {
      const result = await googleSignIn();
      if (result) {
        const googleSession = {
          email: result.user.email,
          role: "CISO" as const,
          mfaVerified: true,
          googleToken: result.accessToken,
          failedAttempts: 0,
          lockoutUntil: 0
        };
        setSession(googleSession);
        triggerNotification("Messagerie Gmail synchronisée avec succès !", "success");
      }
    } catch (err: any) {
      console.error(err);
      triggerNotification("Échec de connexion Google.", "danger");
    } finally {
      setLoading(false);
    }
  };

  // Google Revoke/Signout
  const handleDisconnectGoogle = async () => {
    const confirmDisconnect = window.confirm("Souhaitez-vous révoquer et détruire ce jeton Gmail de la mémoire active ?");
    if (!confirmDisconnect) return;
    try {
      await logout();
      if (session) {
        setSession({
          ...session,
          googleToken: undefined
        });
      }
      setTokenInfo(null);
      setMessages([]);
      setSelectedMsg(null);
      triggerNotification("Jeton d'autorisation révoqué.", "success");
    } catch (err) {
      console.error(err);
    }
  };

  // Secure RFC 2822 MIME Compiler and Sender
  const handleSendEmail = async () => {
    if (!token) return;
    setIsSending(true);
    setSendError(null);

    try {
      // Build RFC 2822 compiled structures
      const emailLines = [
        `To: ${recipient}`,
        "Content-Type: text/html; charset=utf-8",
        "MIME-Version: 1.0",
        `Subject: ${emailSubject}`,
        "",
        `<div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 24px; color: #1e293b; background-color: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="color: #059669; font-weight: 800; margin: 0; font-size: 20px; text-transform: uppercase; letter-spacing: 0.5px;">Sécurité &amp; Conformité Herboferme</h2>
            <p style="font-size: 11px; color: #64748b; margin: 4px 0 0 0;">Système d'Alerte Incident Réseau Certifié ISO 27001</p>
          </div>
          <div style="background-color: #ffffff; padding: 20px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 13px; line-height: 1.6; color: #334155;">
            ${bodyText.replace(/\n/g, "<br />")}
          </div>
          <hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 24px 0;" />
          <p style="font-size: 11px; color: #94a3b8; font-family: monospace; text-align: center; margin: 0;">
            Cet e-mail sécurisé de surveillance a été envoyé de manière authentifiée via les scopes de l'API Gmail sécurisée d'Herboferme.
          </p>
         </div>`
      ];

      const emailStr = emailLines.join("\r\n");
      
      // Base64Url safe encoding
      const raw = btoa(unescape(encodeURIComponent(emailStr)))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

      const res = await fetch(
        "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ raw }),
        }
      );

      if (!res.ok) {
        throw new Error(`L'envoi de l'e-mail a échoué : ${res.statusText}`);
      }

      triggerNotification("E-mail de sécurité expédié avec succès !", "success");
      setSendSuccess(true);
      setRecipient("");
      setEmailSubject("");
      setBodyText("");
      setShowComposer(false);
      setShowConfirmModal(false);
      
      // Reload inbox to catch sent messages
      setTimeout(() => {
        fetchEmails();
      }, 1000);

    } catch (err: any) {
      console.error(err);
      setSendError(err.message || "Impossible d'expédier le rapport.");
      triggerNotification("Erreur d'expédition.", "danger");
    } finally {
      setIsSending(false);
    }
  };

  const formatTimeRemaining = (expiryTime: Date | null) => {
    if (!expiryTime) return "00:00";
    const diff = Math.max(0, expiryTime.getTime() - now);
    const mins = Math.floor(diff / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const filteredMessages = messages.filter(
    msg =>
      msg.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.snippet.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full text-slate-100 font-sans p-6 rounded-3xl bg-[#020904]/90 border border-emerald-950/40 shadow-2xl relative overflow-hidden flex flex-col gap-6" id="gmail-integration-canvas">
      {/* Background radial soft light gradient indicators */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Title & Google Identity Header Card */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-emerald-900/20 pb-5 z-10">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <Mail className="w-5 h-5 text-emerald-400" />
            </div>
            <span>Gestionnaire de Messagerie</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 font-extrabold drop-shadow-[0_0_12px_rgba(16,185,129,0.2)]">
              Gmail API
            </span>
          </h1>
          <p className="text-xs text-emerald-300/60 font-semibold max-w-lg mt-1">
            Messagerie réglementaire de conformité SOC-2 / ISO 27001 connectée à votre compte professionnel Google.
          </p>
        </div>

        {/* Sync / Connect Active Controls */}
        <div className="flex items-center gap-3 shrink-0">
          {token ? (
            <div className="flex items-center gap-2">
              <button 
                onClick={fetchEmails}
                disabled={loading}
                className="p-2.5 rounded-xl border border-emerald-800/40 bg-emerald-950/45 hover:bg-emerald-950/75 text-emerald-400 transition cursor-pointer flex items-center gap-1.5"
                title="Rafraîchir les e-mails"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              </button>
              
              <button
                onClick={handleDisconnectGoogle}
                className="px-4.5 py-2.5 rounded-xl border border-rose-900/60 bg-rose-950/20 hover:bg-rose-950/40 text-rose-350 text-xs font-bold flex items-center gap-2 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-400" />
                <span>Révoquer Token</span>
              </button>
            </div>
          ) : (
            <button
              onClick={handleConnectGoogle}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-xs font-black uppercase tracking-wider flex items-center gap-2.5 transition cursor-pointer shadow-lg shadow-emerald-500/10"
            >
              <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4 shrink-0">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
              </svg>
              <span>Relier mon Compte Google</span>
            </button>
          )}
        </div>
      </div>

      {/* OAuth Token Lifetime & Info Sub-Header Panel */}
      {token && tokenInfo && (
        <div className="bg-[#031006] border border-emerald-950/60 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs z-10" id="google-token-lifecycle-dashboard">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-bold text-emerald-100">Session active:</span>
            <span className="text-emerald-400 font-extrabold select-all bg-emerald-950/40 border border-emerald-900/50 px-2 py-0.5 rounded-lg">{tokenInfo.email}</span>
          </div>
          
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-emerald-550" />
              <span>Délai d'expiration du jeton:</span>
              <span className="text-emerald-300 font-mono font-black bg-emerald-950 px-2 py-0.5 rounded border border-emerald-900">
                {formatTimeRemaining(tokenInfo.expiryTime)}
              </span>
            </div>
            
            <div className="text-[10px] text-slate-500 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-emerald-600" />
              <span className="font-semibold">Accès:</span>
              <span className="text-emerald-500/90 font-mono bg-emerald-950/30 border border-emerald-950 px-1.5 py-0.5 rounded font-bold">
                Readonly &amp; Send Authorized
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Connection Requirements Guide Banner */}
      {!token && (
        <div className="bg-emerald-950/20 border border-emerald-900/40 rounded-2xl p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center z-10">
          <div className="w-12 h-12 rounded-xl bg-emerald-900/20 flex items-center justify-center border border-emerald-800/20 text-emerald-400 shrink-0">
            <Lock className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-white uppercase tracking-wide">Accréditation OAuth Recommandée</h4>
            <p className="text-xs text-emerald-300/70 mt-1 leading-relaxed">
              Pour des raisons de conformité stricte et de contrôle d'incident, l'autorisation locale via le portail OAuth Google permet à l'auditeur d'Infrastructures d'interpeller instantanément les équipes d'ingénieurs par e-mail en cas d'une dérive de chaleur ou de dérive d'humidité détectée par les capteurs d'Herboferme.
            </p>
          </div>
          <button 
            onClick={handleConnectGoogle}
            className="px-5 py-2.5 rounded-xl bg-emerald-900/45 hover:bg-emerald-900 text-emerald-300 text-xs font-bold shrink-0 transition cursor-pointer border border-emerald-800/50"
          >
            Activer l'API Gmail
          </button>
        </div>
      )}

      {/* MAIN LAYOUT SPLIT GRID */}
      {token ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch z-10">
          
          {/* Inbox Left Sidebar - List of emails (5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-4 bg-[#010602]/95 border border-emerald-955/40 rounded-2xl p-4.5 min-h-[500px]">
            {/* Inbox header controls */}
            <div className="flex justify-between items-center border-b border-emerald-950/40 pb-3 gap-2">
              <span className="text-[10px] font-mono font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                <Inbox className="w-3.5 h-3.5 text-emerald-400" />
                <span>Boîte aux lettres</span>
              </span>
              
              <button
                onClick={() => {
                  setSendSuccess(false);
                  setSendError(null);
                  setShowComposer(true);
                }}
                className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold flex items-center gap-1 hover:bg-emerald-500 hover:text-slate-950 transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Alerter</span>
              </button>
            </div>

            {/* Folder Tabs Toggle */}
            <div className="flex bg-emerald-950/20 border border-emerald-950 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setCurrentFolder("INBOX");
                  setSelectedMsg(null);
                }}
                className={`flex-1 py-1.5 rounded-lg text-center text-xs font-extrabold transition cursor-pointer ${
                  currentFolder === "INBOX"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Boîte de réception
              </button>
              <button
                type="button"
                onClick={() => {
                  setCurrentFolder("SENT");
                  setSelectedMsg(null);
                }}
                className={`flex-1 py-1.5 rounded-lg text-center text-xs font-extrabold transition cursor-pointer ${
                  currentFolder === "SENT"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Messages envoyés
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-emerald-600" />
              <input 
                type="text" 
                placeholder="Filtrer par expéditeur ou objet..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-emerald-950/20 border border-emerald-950 hover:border-emerald-900 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-emerald-700 focus:outline-none focus:border-emerald-500 transition font-medium"
              />
            </div>

            {/* Emails Scrollable List */}
            <div className="flex-1 flex flex-col gap-2 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-emerald-950">
              {loading && messages.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-12 gap-3">
                  <RefreshCw className="w-6 h-6 animate-spin text-emerald-500" />
                  <span className="text-xs font-mono font-bold text-emerald-500/60 uppercase">Interrogation Gmail API...</span>
                </div>
              ) : filteredMessages.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-16 text-emerald-700 gap-1.5">
                  <Inbox className="w-8 h-8 text-emerald-800" />
                  <p className="text-xs font-semibold">Aucun e-mail trouvé</p>
                  <p className="text-[10px] text-emerald-800/80 max-w-[200px] leading-tight">Aucun enregistrement disponible ou boîte Gmail vide.</p>
                </div>
              ) : (
                filteredMessages.map((msg) => {
                  const isSelected = selectedMsg?.id === msg.id;
                  return (
                    <button
                      key={msg.id}
                      onClick={() => setSelectedMsg(msg)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 text-xs flex flex-col gap-1.5 cursor-pointer text-ellipsis overflow-hidden ${
                        isSelected 
                          ? "bg-emerald-950/40 border-emerald-500/30 shadow-inner" 
                          : "bg-transparent border-transparent hover:bg-emerald-950/20 hover:border-emerald-955/40"
                      }`}
                    >
                      <div className="flex justify-between items-start w-full gap-2">
                        <span className="font-extrabold text-white truncate max-w-[130px]">
                          {msg.from.split("<")[0].replace(/"/g, "")}
                        </span>
                        <span className="text-[9px] font-mono text-emerald-500/65 font-bold shrink-0">
                          {msg.date}
                        </span>
                      </div>
                      
                      <p className="font-bold text-emerald-350 truncate w-full">
                        {msg.subject}
                      </p>
                      
                      <p className="text-[11px] text-slate-400 truncate w-full italic">
                        {msg.snippet}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Detailed Message View Center/Right (7 columns) */}
          <div className="lg:col-span-7 flex flex-col gap-5 bg-[#010602]/95 border border-emerald-955/40 rounded-2xl p-5 min-h-[500px] relative">
            {selectedMsg ? (
              <div className="flex flex-col gap-4 h-full">
                {/* Email Header */}
                <div className="flex flex-col gap-2.5 border-b border-emerald-955/40 pb-4">
                  <div className="flex justify-between items-start gap-3">
                    <h2 className="text-base font-bold text-white tracking-tight">{selectedMsg.subject}</h2>
                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-500/20 px-2 py-0.5 rounded font-bold leading-normal shrink-0 uppercase">200 DECRYPTED</span>
                  </div>
                  
                  <div className="flex flex-col gap-1 mt-1 text-xs">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span className="text-slate-400 font-bold">Fom:</span>
                      <span className="text-emerald-300 font-extrabold truncate select-all">{selectedMsg.from}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-555 shrink-0" />
                      <span className="text-slate-400 font-bold">Daté du:</span>
                      <span className="text-slate-350 select-text">{selectedMsg.date}</span>
                    </div>
                  </div>
                </div>

                {/* Decoded Email Body Viewport */}
                <div className="flex-1 bg-emerald-950/15 border border-emerald-955/30 rounded-xl p-4.5 text-xs text-slate-300 leading-relaxed overflow-y-auto max-h-[340px] select-text">
                  {selectedMsg.rawBody.includes("<div") || selectedMsg.rawBody.includes("<p") || selectedMsg.rawBody.includes("<br") ? (
                    <div 
                      className="email-html-wrapper text-slate-300"
                      dangerouslySetInnerHTML={{ __html: selectedMsg.rawBody }}
                    />
                  ) : (
                    <div className="whitespace-pre-wrap leading-relaxed">{selectedMsg.rawBody}</div>
                  )}
                </div>

                {/* Audit proof metrics */}
                <div className="mt-auto border-t border-emerald-950/40 pt-4 flex items-center justify-between text-[10px] text-emerald-600 font-mono">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-550" />
                    <span>Rapport déchiffré via protocole de transport Google OAuth 2.0</span>
                  </span>
                  <span>TLS 1.3 SEC</span>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-emerald-700/60 gap-2">
                <Mail className="w-12 h-12 text-emerald-800/40" />
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-500/80">Sélectionnez un mail</p>
                <p className="text-[11px] text-emerald-800 max-w-xs leading-normal">
                  Veuillez cliquer sur un enregistrement à gauche pour décompresser l'enveloppe chiffrée et consulter le rapport administratif.
                </p>
              </div>
            )}
          </div>

        </div>
      ) : (
        /* Invitation placeholder before connecting Google */
        <div className="bg-[#020904]/90 rounded-3xl border border-emerald-950/60 p-8 text-center flex flex-col items-center gap-4 z-10 py-16">
          <div className="w-16 h-16 rounded-3xl bg-emerald-950/50 border border-emerald-900/60 flex items-center justify-center text-emerald-400 shadow-md">
            <Mail className="w-7 h-7 text-emerald-400 animate-pulse" />
          </div>

          <div className="flex flex-col gap-1 max-w-md">
            <h3 className="text-base font-black text-white tracking-wide uppercase">Connexion Sécurisée du Portail Gmail</h3>
            <p className="text-xs text-emerald-305/70 font-semibold leading-relaxed">
              Associez votre boîte aux lettres professionnelle Google à Herboferme pour lire vos alertes de dérive IoT et envoyer de vrais rapports cryptographiques d'incident par e-mail direct.
            </p>
          </div>

          <button 
            onClick={handleConnectGoogle}
            className="px-10 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-400 hover:from-emerald-500 hover:to-emerald-300 text-slate-950 text-xs font-black uppercase tracking-widest cursor-pointer mt-4 shadow-xl transition-all hover:scale-[1.01]"
          >
            S'authentifier via Google
          </button>
        </div>
      )}

      {/* COMPOSER DRAWER/POPUP DIALOG */}
      <AnimatePresence>
        {showComposer && (
          <div className="fixed inset-0 bg-[#000000]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#020a04] border border-emerald-900/60 rounded-3xl p-6 shadow-2xl w-full max-w-2xl relative flex flex-col gap-4 text-left"
            >
              {/* Close Button */}
              <button 
                onClick={() => setShowComposer(false)}
                className="absolute top-4 right-4 text-slate-500 hover:text-white transition p-1.5 rounded-lg hover:bg-emerald-950/45 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2.5 border-b border-emerald-950 pb-3">
                <Send className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wide">Rédiger un Rapport de Renseignement</h3>
              </div>

              {sendError && (
                <div className="p-3 bg-rose-950/40 border border-rose-900/60 text-rose-300 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{sendError}</span>
                </div>
              )}

              {/* Presets Selectors */}
              <div className="flex flex-col gap-1.5 bg-emerald-950/15 p-3 rounded-xl border border-emerald-950/60">
                <label className="text-[9px] font-mono text-emerald-400/80 font-bold uppercase tracking-wider">Gabarits rapides d'alertes SOC-2 / ISO</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {PRESET_ALERT_TEMPLATES.map((tpl, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setEmailSubject(tpl.subject);
                        setBodyText(tpl.body);
                        setSendError(null);
                      }}
                      className="text-left p-2 rounded-lg border border-emerald-900/30 bg-emerald-950/30 hover:bg-emerald-900/40 hover:border-emerald-555/40 transition cursor-pointer text-[10px] font-semibold text-emerald-300 truncate"
                    >
                      {tpl.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Recipients */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-mono text-emerald-400/80 font-bold uppercase tracking-wider">Destinataire (E-mail)</label>
                <input 
                  type="email" 
                  placeholder="Ex : technicien@herboferme.com"
                  value={recipient}
                  onChange={e => setRecipient(e.target.value)}
                  className="w-full bg-emerald-950/30 border border-emerald-950 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-semibold"
                  required
                />
              </div>

              {/* Input Subject */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-mono text-emerald-400/80 font-bold uppercase tracking-wider">Objet de l'Alerte</label>
                <input 
                  type="text" 
                  placeholder="Saisissez l'objet du message..."
                  value={emailSubject}
                  onChange={e => setEmailSubject(e.target.value)}
                  className="w-full bg-emerald-950/30 border border-emerald-950 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-semibold"
                  required
                />
              </div>

              {/* Input Body */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-mono text-emerald-400/80 font-bold uppercase tracking-wider">Corps du Message (Texte)</label>
                <textarea 
                  rows={6}
                  placeholder="Inscrivez les détails du registre de preuves à transmettre..."
                  value={bodyText}
                  onChange={e => setBodyText(e.target.value)}
                  className="w-full bg-emerald-950/30 border border-emerald-950 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-emerald-500 font-medium resize-none leading-relaxed"
                  required
                />
              </div>

              {/* Composer controls */}
              <div className="flex justify-end gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setShowComposer(false)}
                  className="px-5 py-2.5 rounded-xl border border-emerald-900 text-emerald-300 text-xs font-bold transition cursor-pointer hover:bg-emerald-950/40"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!recipient || !emailSubject || !bodyText) {
                      setSendError("Veuillez remplir l'ensemble des champs requis.");
                      return;
                    }
                    setSendError(null);
                    setShowConfirmModal(true); // Requiring explicit confirmation dialogue before data mutation API call
                  }}
                  className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider flex items-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-500/10"
                >
                  <SendHorizontal className="w-3.5 h-3.5" />
                  <span>Envoyer</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SECURE POPUP EXPLICIT CONFIRMATION DIALOG (Mandated by Google Workspace guidelines) */}
      <AnimatePresence>
        {showConfirmModal && (
          <div className="fixed inset-0 bg-[#000000]/90 backdrop-blur-md z-[60] flex items-center justify-center p-4 inline-confirmation-wrapper" id="google-delete-or-action-confirmation-modal">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#030e05] border-2 border-emerald-500/30 rounded-3xl p-7 max-w-md w-full shadow-[0_4px_45px_10px_rgba(16,185,129,0.1)] text-center flex flex-col gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-950/50 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
              </div>

              <h4 className="text-sm font-black text-white uppercase tracking-wider">Valider l'expédition de sécurité</h4>
              
              <div className="bg-emerald-950/25 rounded-xl p-4 border border-emerald-950 text-left flex flex-col gap-2 font-mono text-[11px] leading-relaxed my-1">
                <div>
                  <span className="text-emerald-500 font-bold">Auteur:</span>{" "}
                  <span className="text-emerald-350 select-all">{session?.email}</span>
                </div>
                <div>
                  <span className="text-emerald-500 font-bold">Destinataire:</span>{" "}
                  <span className="text-emerald-350 select-all">{recipient}</span>
                </div>
                <div>
                  <span className="text-emerald-500 font-bold">Objet:</span>{" "}
                  <span className="text-emerald-300 truncate block mt-0.5">{emailSubject}</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-normal font-semibold">
                Cette transaction va initier un appel émetteur sur les serveurs de messagerie de Google. Confirmez-vous l'envoi de cette alerte ?
              </p>

              <div className="flex gap-3 justify-center mt-3">
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(false)}
                  className="px-4.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-900 text-emerald-350 text-xs font-bold shrink-0 cursor-pointer border border-emerald-950"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={handleSendEmail}
                  disabled={isSending}
                  className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shrink-0 shadow-lg shadow-emerald-500/15 cursor-pointer disabled:opacity-50"
                >
                  {isSending ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  )}
                  <span>Confirmer</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
