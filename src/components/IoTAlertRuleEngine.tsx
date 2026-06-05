import React, { useState } from "react";
import { 
  Cpu, 
  Layers, 
  Trash2, 
  SlidersHorizontal, 
  ShieldAlert, 
  Power, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  PlusCircle,
  TrendingUp,
  Sliders
} from "lucide-react";

interface Rule {
  id: string;
  name: string;
  description: string;
  thresholdType: "temperature" | "offline" | "flow_rate" | "rssi_drop";
  thresholdValue: number;
  thresholdUnit: string;
  timeLimit: number; // in minutes
  isActive: boolean;
  severity: "low" | "medium" | "high" | "critical";
  lastTriggered: string | null;
}

export default function IoTAlertRuleEngine() {
  const [rules, setRules] = useState<Rule[]>([
    {
      id: "rule-1",
      name: "Dérive Thermique Critique (Chambre Froide)",
      description: "Se déclenche lorsque la température d’un boisseau s’élève de façon consécutive.",
      thresholdType: "temperature",
      thresholdValue: 30,
      thresholdUnit: "°C",
      timeLimit: 5,
      isActive: true,
      severity: "critical",
      lastTriggered: "Hier, 14:12"
    },
    {
      id: "rule-2",
      name: "Perte de Synchrone LoRa WAN",
      description: "Surveille l'intervalle de pulsations et signale toute interruption prolongée.",
      thresholdType: "offline",
      thresholdValue: 3,
      thresholdUnit: "battements manqués",
      timeLimit: 15,
      isActive: true,
      severity: "high",
      lastTriggered: "02 Juin, 09:30"
    },
    {
      id: "rule-3",
      name: "Anomalie d'Débit d'Eau Réseau Principal",
      description: "Intercepte toute augmentation suspecte de pression indiquant une potentielle fuite.",
      thresholdType: "flow_rate",
      thresholdValue: 85,
      thresholdUnit: "L/min",
      timeLimit: 2,
      isActive: false,
      severity: "medium",
      lastTriggered: null
    }
  ]);

  // Form states for creating custom rules
  const [showForm, setShowForm] = useState(false);
  const [formName, setFormName] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formType, setFormType] = useState<"temperature" | "offline" | "flow_rate" | "rssi_drop">("temperature");
  const [formVal, setFormVal] = useState<number>(30);
  const [formTime, setFormTime] = useState<number>(5);
  const [formSeverity, setFormSeverity] = useState<"low" | "medium" | "high" | "critical">("medium");

  const toggleRule = (id: string) => {
    setRules(prev => prev.map(r => {
      if (r.id === id) {
        return { ...r, isActive: !r.isActive };
      }
      return r;
    }));
  };

  const deleteRule = (id: string) => {
    setRules(prev => prev.filter(r => r.id !== id));
  };

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formDesc) return;

    let unit = "°C";
    if (formType === "offline") unit = "battements manqués";
    else if (formType === "flow_rate") unit = "L/min";
    else if (formType === "rssi_drop") unit = "dBm";

    const newRule: Rule = {
      id: `rule-${Date.now()}`,
      name: formName,
      description: formDesc,
      thresholdType: formType,
      thresholdValue: parseFloat(formVal.toString()),
      thresholdUnit: unit,
      timeLimit: formTime,
      isActive: true,
      severity: formSeverity,
      lastTriggered: null
    };

    setRules(prev => [...prev, newRule]);
    setFormName("");
    setFormDesc("");
    setShowForm(false);
  };

  // Adjust sliders helper
  const handleSliderChange = (id: string, value: number) => {
    setRules(prev => prev.map(r => {
      if (r.id === id) {
        return { ...r, thresholdValue: value };
      }
      return r;
    }));
  };

  return (
    <div className="w-full text-slate-100 font-sans flex flex-col relative" id="iot-alert-rule-engine-workspace">
      
      {/* Upper info security card */}
      <div className="bg-emerald-950/20 border border-emerald-900/40 p-4 rounded-xl mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 select-none animate-fade-in">
        <div className="flex items-start gap-2.5">
          <ShieldAlert className="text-emerald-450 w-5 h-5 shrink-0 mt-0.5 animate-pulse" />
          <div className="text-xs">
            <p className="font-extrabold uppercase tracking-wide text-emerald-400">SOC-2 Annexe CC6.6 // Système de Filtrage & Détection d'Instabilité</p>
            <p className="text-slate-300 mt-0.5 leading-relaxed">
              Planifiez et modifiez en temps réel les seuils de tolérance et de signalement de panne IoT. Les ajustements modifient dynamiquement l'état d'évaluation synoptique.
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-emerald-500 hover:bg-emerald-405 text-emerald-950 px-3 py-2 rounded-xl text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2 transition cursor-pointer shrink-0"
        >
          <PlusCircle size={14} />
          {showForm ? "Fermer Créateur" : "Ajouter Règle"}
        </button>
      </div>

      {/* Main Content split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: ACTIVE RULES CONFIGURATION CARDS */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          
          <h3 className="text-xs font-black text-emerald-500 uppercase tracking-widest px-1">Seuils et Surveillance en Temps Réel :</h3>
          
          <div className="flex flex-col gap-4">
            {rules.map(rule => (
              <div 
                key={rule.id}
                className={`glass-card p-5 rounded-2xl relative overflow-hidden border transition-all ${
                  rule.isActive 
                    ? "border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.06)]" 
                    : "border-slate-800/40 opacity-70"
                }`}
              >
                {/* Glow decor for critical alerts */}
                {rule.isActive && rule.severity === "critical" && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 blur-2xl rounded-full pointer-events-none" />
                )}

                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-start gap-3">
                    <button 
                      onClick={() => toggleRule(rule.id)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all cursor-pointer ${
                        rule.isActive
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-inner"
                          : "bg-slate-950/40 text-slate-500 border-slate-800"
                      }`}
                      title={rule.isActive ? "Désactiver la Règle" : "Activer la Règle"}
                    >
                      <Power className="w-4.5 h-4.5" />
                    </button>
                    <div>
                      <h4 className="text-sm font-black text-white uppercase tracking-wider">
                        {rule.name}
                      </h4>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className={`text-[8px] font-mono font-black uppercase px-2 py-0.5 rounded ${
                          rule.severity === "critical" 
                            ? "bg-rose-500/10 text-rose-300 border border-rose-500/20" 
                            : rule.severity === "high"
                            ? "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                            : "bg-blue-500/10 text-blue-300 border border-blue-500/20"
                        }`}>
                          NIVEAU {rule.severity}
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400/70 font-semibold uppercase leading-none">
                          {rule.thresholdType.replace("_", " ")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => deleteRule(rule.id)}
                    className="p-2 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-slate-900/40 transition cursor-pointer"
                    title="Supprimer la règle"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                <p className="text-[11px] font-semibold font-sans text-slate-350 leading-relaxed mt-3">
                  {rule.description}
                </p>

                {/* SLIDER FOR THRESHOLD MODIFICATION */}
                <div className="mt-5 pt-4 border-t border-emerald-900/15">
                  <div className="flex justify-between items-center text-[10px] font-mono text-emerald-400 font-black uppercase mb-1.5">
                    <span>SEUIL DE SÉCURITÉ ACTIF :</span>
                    <span className="text-white bg-emerald-950 border border-emerald-900/40 px-2 py-0.5 rounded font-bold">
                      {rule.thresholdValue} {rule.thresholdUnit}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <input 
                      type="range"
                      min={rule.thresholdType === "temperature" ? 15 : (rule.thresholdType === "offline" ? 1 : 10)}
                      max={rule.thresholdType === "temperature" ? 60 : (rule.thresholdType === "offline" ? 10 : 250)}
                      value={rule.thresholdValue}
                      disabled={!rule.isActive}
                      onChange={(e) => handleSliderChange(rule.id, parseInt(e.target.value))}
                      className="flex-1 accent-emerald-400 h-1 bg-[#010903] rounded-lg cursor-pointer disabled:opacity-30"
                    />
                    <div className="text-[10px] text-slate-400 font-mono tracking-tight shrink-0">
                      Tolérance : {rule.timeLimit} min
                    </div>
                  </div>
                </div>

                {rule.lastTriggered && (
                  <div className="mt-2.5 flex items-center gap-1.5 text-[9px] font-mono text-amber-300 font-semibold">
                    <AlertTriangle className="w-3 h-3 text-amber-400 animate-pulse" />
                    <span>Dernier dépassement enregistré : {rule.lastTriggered}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN: CREATION FORM OR SYSTEM METADATA STATS */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* INTERACTIVE RULE MAKER SCREEN */}
          {showForm ? (
            <form onSubmit={handleCreateRule} className="glass-card p-5 rounded-2xl border border-emerald-500/25 animate-fade-in shadow-xl">
              <div className="flex items-center gap-2 mb-4 text-emerald-400 select-none">
                <Sliders className="w-4 h-4 text-emerald-450 animate-pulse" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Créateur de Règle de Sûreté</span>
              </div>

              <div className="space-y-4 text-xs font-semibold leading-relaxed">
                <div>
                  <label className="block text-[9px] font-mono font-black text-emerald-500 uppercase tracking-wider mb-1">
                    NOM DE LA RÈGLE
                  </label>
                  <input 
                    type="text" 
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Alerte Fuite vanne serre A"
                    className="w-full bg-[#010903] border border-emerald-900/60 rounded-xl px-3 py-2 text-white text-xs font-semibold focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-mono font-black text-emerald-500 uppercase tracking-wider mb-1">
                    DESCRIPTION TECHNIQUE
                  </label>
                  <textarea 
                    required
                    rows={2}
                    value={formDesc}
                    onChange={(e) => setFormDesc(e.target.value)}
                    placeholder="Décrivez les conditions de l'infraction."
                    className="w-full bg-[#010903] border border-emerald-900/60 rounded-xl px-3 py-2 text-white text-xs font-semibold focus:outline-none focus:border-emerald-500 resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-mono font-black text-emerald-500 uppercase tracking-wider mb-1">
                      TYPE DU SIGNAL
                    </label>
                    <select 
                      value={formType}
                      onChange={(e: any) => setFormType(e.target.value)}
                      className="w-full bg-[#010903] border border-emerald-900/60 rounded-xl px-2 py-2 text-white text-[11px] font-semibold focus:outline-none focus:border-emerald-500"
                    >
                      <option value="temperature">Température (°C)</option>
                      <option value="offline">Inactivité (missed hb)</option>
                      <option value="flow_rate">Pression d'eau (L/min)</option>
                      <option value="rssi_drop">Affaiblissement RSSI (dBm)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-[9px] font-mono font-black text-emerald-500 uppercase tracking-wider mb-1">
                      GRAVITÉ SOC
                    </label>
                    <select 
                      value={formSeverity}
                      onChange={(e: any) => setFormSeverity(e.target.value)}
                      className="w-full bg-[#010903] border border-emerald-900/60 rounded-xl px-2 py-2 text-white text-[11px] font-semibold focus:outline-none focus:border-emerald-500"
                    >
                      <option value="low">FAIBLE</option>
                      <option value="medium">MODÉRÉ</option>
                      <option value="high">ÉLEVÉ</option>
                      <option value="critical">CRITIQUE</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-mono font-black text-emerald-500 uppercase tracking-wider mb-1">
                      VALEUR DU SEUIL
                    </label>
                    <input 
                      type="number"
                      required
                      value={formVal}
                      onChange={(e) => setFormVal(parseInt(e.target.value))}
                      className="w-full bg-[#010903] border border-emerald-900/60 rounded-xl px-3 py-2 text-white text-xs font-semibold focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono font-black text-emerald-500 uppercase tracking-wider mb-1">
                      TOLÉRANCE (MINUTES)
                    </label>
                    <input 
                      type="number"
                      required
                      value={formTime}
                      onChange={(e) => setFormTime(parseInt(e.target.value))}
                      className="w-full bg-[#010903] border border-emerald-900/60 rounded-xl px-3 py-2 text-white text-xs font-semibold focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 mt-2 rounded-xl bg-emerald-500 hover:bg-emerald-405 text-emerald-950 font-black text-xs uppercase tracking-widest transition cursor-pointer"
                >
                  Déployer la Règle de Sûreté
                </button>
              </div>
            </form>
          ) : (
            /* DEFAULT INFORMATION METRIC BLOCK */
            <div className="glass-card p-5 rounded-2xl border border-emerald-500/10 shadow-lg select-none">
              <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1">Diagnostic du Récepteur LoRa</h4>
              <p className="text-[9px] font-mono text-emerald-400/80 uppercase mb-4">Statistiques d'alarme de l'antenne</p>

              <div className="space-y-4">
                <div className="p-3 bg-[#010903] border border-emerald-900/30 rounded-xl">
                  <div className="flex justify-between items-center text-[10px] font-mono leading-none mb-1.5 font-bold">
                    <span className="text-emerald-450">Débit de Filtrage</span>
                    <span className="text-white">100% correct</span>
                  </div>
                  <div className="w-full h-1.5 bg-emerald-950 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: "100%" }} />
                  </div>
                </div>

                <div className="p-3 bg-[#010903] border border-emerald-900/30 rounded-xl">
                  <div className="flex justify-between items-center text-[10px] font-mono leading-none mb-1.5 font-bold">
                    <span className="text-emerald-450">Vannes Contrôlées</span>
                    <span className="text-white">12 actives // 12 conformes</span>
                  </div>
                  <div className="w-full h-1.5 bg-emerald-950 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: "100%" }} />
                  </div>
                </div>

                <div className="p-3 bg-[#010903] border border-emerald-900/30 rounded-xl">
                  <div className="flex justify-between items-center text-[10px] font-mono leading-none mb-1.5 font-bold">
                    <span className="text-amber-300">RSSI Moyen de Dispersion</span>
                    <span className="text-white">-74 dBm (Satisfaisant)</span>
                  </div>
                  <div className="w-full h-1.5 bg-emerald-950 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: "75%" }} />
                  </div>
                </div>
              </div>

              <div className="mt-6 text-center">
                <span className="text-[10px] text-slate-400/80 font-semibold">Besoin d'un filtrage personnalisé ?</span>
                <p 
                  onClick={() => setShowForm(true)}
                  className="text-emerald-450 hover:text-white transition text-[10px] font-mono font-bold uppercase cursor-pointer mt-1 border-b border-dashed border-emerald-800 hover:border-white inline-block pb-0.5"
                >
                  Ajouter un filtre maintenant
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
