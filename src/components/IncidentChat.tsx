import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, Shield, Activity, Terminal, Send, Users, BadgeAlert, Sparkles, CheckCircle, Clock } from "lucide-react";

interface ChatMessage {
  id: string;
  senderName: string;
  senderRole: string;
  avatar: string;
  avatarColor: string;
  content: string;
  timestamp: string;
  isSystem?: boolean;
}

export default function IncidentChat() {
  const [activeChannel, setActiveChannel] = useState("#sensor-alerts");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      senderName: "Système de Télémétrie Lora",
      senderRole: "Automate",
      avatar: "SYS",
      avatarColor: "bg-rose-950/60 border-rose-500/40 text-rose-350",
      content: "🚨 ALERTE : Anomalie détectée sur la vanne motorisée de la chambre d'atmosphère HF-884B. Dérive thermique +4.2°C à 10:24 UTC.",
      timestamp: "10:24 UTC",
      isSystem: true
    },
    {
      id: "2",
      senderName: "Janice Doe",
      senderRole: "CISO",
      avatar: "JD",
      avatarColor: "bg-purple-900 text-purple-200 border-purple-505/20",
      content: "Je prends en charge l'évaluation. Smith, êtes-vous disponible pour inspecter la signature de calibrage LoRaWAN ?",
      timestamp: "10:26 UTC"
    },
    {
      id: "3",
      senderName: "Arthur Smith",
      senderRole: "Sec-Ops Analyst",
      avatar: "AS",
      avatarColor: "bg-blue-900 text-blue-200 border-blue-505/20",
      content: "Reçu CISO. Je vérifie les registres de transactions cryptographiques dans l'immuable ledger.",
      timestamp: "10:30 UTC"
    },
    {
      id: "4",
      senderName: "Grand Livre d'Audit",
      senderRole: "Blockchain Agent",
      avatar: "LED",
      avatarColor: "bg-emerald-950 text-emerald-350 border-emerald-500/20",
      content: "✓ COMPLIANCE OK : Validation cryptographique SHA-256 réussie pour le bloc #1041. Données d'intégrité scellées.",
      timestamp: "10:31 UTC",
      isSystem: true
    },
    {
      id: "5",
      senderName: "Arthur Smith",
      senderRole: "Sec-Ops Analyst",
      avatar: "AS",
      avatarColor: "bg-blue-900 text-blue-200 border-blue-505/20",
      content: "La signature cryptographique du capteur est valide. J'applique un correctif compensatoire de -10.5 au calibrage de dérive.",
      timestamp: "10:36 UTC"
    }
  ]);

  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      senderName: "CISO Habilité",
      senderRole: "Moi (CISO)",
      avatar: "CISO",
      avatarColor: "bg-emerald-500 text-emerald-950 font-black",
      content: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " UTC"
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText("");

    // Setup an simulated response after a small delay
    setTimeout(() => {
      const responseMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        senderName: "Arthur Smith",
        senderRole: "Sec-Ops Analyst",
        avatar: "AS",
        avatarColor: "bg-blue-900 text-blue-200 border-blue-505/20",
        content: `Transmis reçu. Commande de mitigation propagée avec succès sur le nœud d'irrigation. Validation de conformité SOC-2 Type II confirmée sur le salon ${activeChannel}.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " UTC"
      };
      setMessages(prev => [...prev, responseMsg]);
    }, 1500);
  };

  return (
    <div className="w-full text-slate-100 font-sans flex flex-col gap-6 animate-fade-in" id="incident-chat-root">
      
      {/* Header Info Strip */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-purple-950/10 border border-purple-900/30 rounded-xl gap-3">
        <div className="flex items-center gap-2.5">
          <MessageSquare className="text-purple-400 w-4 h-4 animate-pulse shrink-0" />
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-300 block">
              CANAL DE RESPONSABILITÉ INCIDENTS (SOC-2 CC7.3 // A.16)
            </span>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Canaux de coordination sécurisés cryptographiquement pour l'isolement et la résolution de menaces IoT physiques.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 bg-purple-900/20 border border-purple-800/40 px-2.5 py-1 rounded font-mono text-[9px] text-purple-350 font-bold">
          <span>ALERTE DE NIVEAU 2 ACCÈS SÉCURISÉ AES-256</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch min-h-[550px]">
        
        {/* LEFT BAR: CHANNELS */}
        <div className="lg:col-span-3 bg-[#010c05]/60 border border-emerald-900/40 rounded-2xl p-4 flex flex-col gap-4">
          <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest block border-b border-emerald-900/30 pb-2">
            Salons Opérationnels
          </span>
          <div className="flex flex-col gap-1.5">
            {[
              { name: "# sensor-alerts", desc: "Alarmes sur l'irrigation et climat", count: 1 },
              { name: "# compliance-audit", desc: "Preuves SOC-2 et signatures", count: 0 },
              { name: "# threat-hunting", desc: "Analyse d'IPs et SIEM", count: 0 },
              { name: "# backup-recovery", desc: "Restauration disaster recovery", count: 0 }
            ].map((chan) => (
              <button
                key={chan.name}
                onClick={() => setActiveChannel(chan.name)}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition flex flex-col gap-0.5 border cursor-pointer ${
                  activeChannel === chan.name
                    ? "bg-purple-950/40 border-purple-500/30 text-white"
                    : "bg-transparent border-transparent text-emerald-400/80 hover:bg-emerald-950/10 hover:text-white"
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="text-xs font-bold font-mono">{chan.name}</span>
                  {chan.count > 0 && (
                    <span className="w-4 h-4 rounded-full bg-rose-500 text-[10px] text-center font-bold text-white flex items-center justify-center animate-pulse">
                      {chan.count}
                    </span>
                  )}
                </div>
                <span className="text-[9px] text-slate-400 font-medium">{chan.desc}</span>
              </button>
            ))}
          </div>

          <div className="mt-auto bg-emerald-950/20 rounded-xl p-3 border border-emerald-900/30">
            <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-wider block font-bold mb-1">Membres Actifs</span>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5 text-[10px]">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Janice Doe (CISO)</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px]">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Arthur Smith (Analyst)</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px]">
                <div className="w-2 h-2 rounded-full bg-slate-500" />
                <span>David Lee (External Auditor)</span>
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE BAR: INCIDENT MESSAGES CHAT */}
        <div className="lg:col-span-6 bg-slate-950/40 border border-emerald-900/40 rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xl">
          {/* Channel Header bar with OS buttons */}
          <div className="bg-emerald-950/40 border-b border-emerald-900/30 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 font-mono text-xs font-bold text-emerald-400 uppercase tracking-wide">
                Salon : {activeChannel}
              </span>
            </div>
            <div className="text-[9px] font-mono text-emerald-350 bg-emerald-950/60 border border-emerald-905 px-2 py-0.5 rounded uppercase font-bold">
              Journal chiffré AES_GCM_256
            </div>
          </div>

          {/* Messages Flow Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[420px] scrollbar-thin scrollbar-thumb-emerald-900">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 items-start transition duration-200 ${
                  msg.isSystem ? "opacity-95" : ""
                }`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 select-none shadow border ${msg.avatarColor}`}>
                  {msg.avatar}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-bold text-white">{msg.senderName}</span>
                    <span className="text-[9px] text-purple-400 font-bold bg-purple-500/10 px-1.5 py-0.2 rounded font-mono">
                      {msg.senderRole}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono ml-auto">{msg.timestamp}</span>
                  </div>

                  <div className={`text-xs leading-relaxed mt-1.5 p-3 rounded-xl border ${
                    msg.isSystem
                      ? "bg-rose-950/15 border-rose-900/40 text-rose-200 font-mono italic"
                      : "bg-[#021307]/40 border-emerald-900/20 text-slate-200"
                  }`}>
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Text Input Footer Form */}
          <form onSubmit={handleSendMessage} className="p-3 bg-emerald-950/30 border-t border-emerald-900/30 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Rédigez un message sécurisé chiffré..."
              className="flex-1 bg-[#010e05] text-xs text-white placeholder-emerald-700 border border-emerald-900/60 focus:border-purple-500/60 focus:outline-none rounded-xl px-4 py-3"
            />
            <button
              type="submit"
              className="px-4 bg-purple-600 hover:bg-purple-500 text-white rounded-xl flex items-center justify-center transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* RIGHT BAR: CONTEXT PANEL */}
        <div className="lg:col-span-3 bg-[#010c05]/60 border border-emerald-900/40 rounded-2xl p-4 flex flex-col gap-4">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block border-b border-emerald-900/30 pb-2">
            Contexte d'Incident
          </span>

          <div className="bg-black/40 rounded-xl p-3 border border-emerald-950 flex flex-col gap-1.5">
            <span className="text-[9px] font-mono text-rose-450 uppercase font-extrabold block mb-1">Alertes Enregistrées</span>
            <div className="font-mono text-[10px] flex flex-col gap-2">
              <div className="p-1.5 rounded bg-rose-950/10 border border-rose-900/20">
                <span className="text-rose-400 font-bold block">10:24 ALERTE THERMIQUE</span>
                <span className="text-slate-400 text-[9px]">Sonde HF-884B - Seuil Dépassé</span>
              </div>
              <div className="p-1.5 rounded bg-emerald-950/10 border border-emerald-900/20">
                <span className="text-emerald-400 font-bold block">10:31 CRYPTO VERIFIED</span>
                <span className="text-slate-400 text-[9px]">Ancrage SHA-256 Validé</span>
              </div>
            </div>
          </div>

          {/* Sparkline chart component */}
          <div className="bg-black/40 rounded-xl p-3 border border-emerald-950 flex-1 flex flex-col justify-between">
            <div>
              <span className="text-[9px] font-mono text-emerald-450 uppercase font-bold block mb-1">Courbe en direct (Déviation)</span>
              <p className="text-[10px] text-slate-400">Fluctuations de calibrage corrigées.</p>
            </div>
            
            <div className="h-28 w-full mt-2 relative overflow-hidden border-b border-l border-emerald-900/30">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="glowG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M 0 50 Q 20 20 40 70 T 80 40 T 100 20 L 100 100 L 0 100" fill="url(#glowG)" />
                <path d="M 0 50 Q 20 20 40 70 T 80 40 T 100 20" fill="none" stroke="#10b981" strokeWidth="1.5" />
              </svg>
            </div>
            
            <span className="text-[9px] font-mono text-emerald-500/70 block mt-1 text-center font-bold">
              RÉSOLU • CORRECTIF EN COURS
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
