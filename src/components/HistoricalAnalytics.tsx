import React, { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { ArrowUpRight, AlertTriangle, Calendar, Sliders, LineChart, ZoomIn, RefreshCw, BadgeAlert } from "lucide-react";

const mockHistoricalData = [
  { time: "00:00 UTC", temp: 22, hum: 55, pH: 6.2 },
  { time: "02:00 UTC", temp: 21, hum: 56, pH: 6.2 },
  { time: "04:00 UTC", temp: 23, hum: 52, pH: 6.3 },
  { time: "06:00 UTC", temp: 25, hum: 50, pH: 6.4 },
  { time: "08:00 UTC", temp: 28, hum: 45, pH: 6.3 },
  { time: "10:00 UTC", temp: 32, hum: 38, pH: 6.1 },
  { time: "12:00 UTC", temp: 31, hum: 40, pH: 6.2 },
  { time: "14:00 UTC", temp: 29, hum: 44, pH: 6.3 },
  { time: "16:00 UTC", temp: 26, hum: 49, pH: 6.4 },
  { time: "18:00 UTC", temp: 24, hum: 52, pH: 6.3 },
  { time: "20:00 UTC", temp: 23, hum: 53, pH: 6.2 },
  { time: "22:00 UTC", temp: 22, hum: 54, pH: 6.2 }
];

export default function HistoricalAnalytics() {
  const [showTemp, setShowTemp] = useState(true);
  const [showHum, setShowHum] = useState(true);
  const [showPh, setShowPh] = useState(false);
  const [range, setRange] = useState("7d");
  const [isZooming, setIsZooming] = useState(false);

  const handleZoomSim = () => {
    setIsZooming(true);
    setTimeout(() => {
      setIsZooming(false);
    }, 1500);
  };

  return (
    <div className="w-full text-slate-105 font-sans flex flex-col gap-6 animate-fade-in" id="historical-analytics-root">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-sky-950/10 border border-sky-900/30 rounded-xl gap-3">
        <div className="flex items-center gap-2.5">
          <LineChart className="text-sky-400 w-4 h-4 animate-pulse shrink-0" />
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-300 block">
              EXPLORATEUR DE TÉLÉMÉTRIES & HISTORIQUES (SOC-2 CC6.1 // A.12)
            </span>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Évaluation à haute résolution temporelle des données d'exploitation. Analyseur de dérive et détections d'anomalies.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {["24h", "7d", "30d"].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-2.5 py-1 rounded-lg text-[10px] uppercase font-bold tracking-wider font-mono border transition cursor-pointer ${
                range === r
                  ? "bg-sky-500/10 border-sky-500/30 text-sky-305"
                  : "bg-transparent border-transparent text-slate-400 hover:text-white"
              }`}
            >
              {r === "24h" ? "24 Heures" : (r === "7d" ? "7 Jours" : "30 Jours")}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
        
        {/* LEFT BAR: CHANNELS & RANGE CONTROLS */}
        <div className="lg:col-span-1 bg-[#010c05]/65 border border-emerald-900/40 rounded-2xl p-5 flex flex-col gap-5">
          <div>
            <span className="text-[10px] font-mono font-bold text-sky-450 uppercase tracking-widest block border-b border-sky-900/10 pb-2">
              Choix des Métriques
            </span>
            <div className="space-y-3 mt-4">
              <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-300 select-none">
                <input
                  type="checkbox"
                  checked={showTemp}
                  onChange={(e) => setShowTemp(e.target.checked)}
                  className="rounded border-sky-550/40 bg-black/60 text-sky-500 focus:ring-0 w-4 h-4"
                />
                <span className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-sm bg-sky-400" />
                  Température (°C)
                </span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-300 select-none">
                <input
                  type="checkbox"
                  checked={showHum}
                  onChange={(e) => setShowHum(e.target.checked)}
                  className="rounded border-purple-550/40 bg-black/60 text-purple-500 focus:ring-0 w-4 h-4"
                />
                <span className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-sm bg-purple-400" />
                  Humidité relative (%)
                </span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-300 select-none">
                <input
                  type="checkbox"
                  checked={showPh}
                  onChange={(e) => setShowPh(e.target.checked)}
                  className="rounded border-rose-550/40 bg-black/60 text-rose-500 focus:ring-0 w-4 h-4"
                />
                <span className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-sm bg-rose-400" />
                  Ph du Sol Bio (Moisture)
                </span>
              </label>
            </div>
          </div>

          <div className="mt-auto pt-4 border-t border-emerald-900/15">
            <span className="text-[9px] font-mono text-emerald-500 uppercase tracking-wider block font-bold mb-1">Résolution Temporelle</span>
            <p className="text-[10.5px] text-slate-400 leading-normal">
              Acquisition continue LoRa/LoraWAN à intervalle de 5 minutes avec certificat d'intégrité de capteurs.
            </p>
          </div>
        </div>

        {/* CHART WORKSPACE: GRAPH AND ZOOM */}
        <div className="lg:col-span-3 bg-slate-950/40 border border-sky-500/25 rounded-2xl flex flex-col justify-between overflow-hidden shadow-2xl relative">
          
          {/* Header OS style with Zoom Indicator */}
          <div className="bg-sky-950/40 border-b border-sky-900/30 px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-sky-500/80" />
              <span className="ml-2 font-mono text-xs font-bold text-sky-400 uppercase tracking-wide">
                graph_telemetry_stream // zoom : 7 jours
              </span>
            </div>
            
            <button
              onClick={handleZoomSim}
              className="px-2.5 py-1 text-[9.5px] font-mono font-bold bg-sky-500/10 border border-sky-500/25 hover:bg-sky-500/20 text-sky-300 rounded flex items-center gap-1 transition"
            >
              <ZoomIn size={12} className={isZooming ? "animate-spin" : ""} />
              <span>{isZooming ? "Zoom en cours..." : "Zoomer Zone Critique"}</span>
            </button>
          </div>

          <div className="p-4 flex-1 h-72 relative">
            {/* Draw Simulated Zoom Rectangle overlay if Zoom action is activated */}
            {isZooming && (
              <div className="absolute inset-5 bg-sky-500/5 border-2 border-dashed border-sky-400/40 rounded-xl z-20 flex items-center justify-center backdrop-blur-[1px] transition-all">
                <span className="bg-slate-950/90 text-sky-400 font-mono text-xs px-3 py-1.5 rounded-lg border border-sky-500/30 shadow-xl flex items-center gap-1.5 font-bold">
                  <RefreshCw size={13} className="animate-spin" />
                  RECIBLAGE DE RÉSISTIVITÉ NŒUD HF-884B
                </span>
              </div>
            )}

            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockHistoricalData}>
                <defs>
                  <linearGradient id="gTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="gHum" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="gPh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#022d1f" opacity={0.15} />
                <XAxis dataKey="time" stroke="#064e3b" fontSize={9} fontStyle="bold" style={{ fill: "#34d399", opacity: 0.8 }} />
                <YAxis stroke="#064e3b" fontSize={9} fontStyle="bold" style={{ fill: "#34d399", opacity: 0.8 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#02140a", borderColor: "#0284c7", borderRadius: "8px", fontSize: "11px" }}
                  itemStyle={{ color: "#fff" }}
                />
                {showTemp && (
                  <Area
                    type="monotone"
                    dataKey="temp"
                    stroke="#38bdf8"
                    strokeWidth={2}
                    fill="url(#gTemp)"
                    name="Température (°C)"
                  />
                )}
                {showHum && (
                  <Area
                    type="monotone"
                    dataKey="hum"
                    stroke="#a855f7"
                    strokeWidth={2}
                    fill="url(#gHum)"
                    name="Humidité relative (%)"
                  />
                )}
                {showPh && (
                  <Area
                    type="monotone"
                    dataKey="pH"
                    stroke="#f43f5e"
                    strokeWidth={2}
                    fill="url(#gPh)"
                    name="pH Terroir"
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>

        </div>

      </div>

      {/* BENTO GRID BOTTOM: ANOMALIES DETECTED LOG (Matches Image #5) */}
      <div className="bg-[#02180c]/60 border border-emerald-900/40 p-5 rounded-2xl flex flex-col gap-4 shadow-xl">
        <div className="flex items-center gap-2">
          <AlertTriangle className="text-amber-500 w-4 h-4" />
          <span className="text-xs font-mono font-bold uppercase text-emerald-400 tracking-wider">
            Anomalies climatiques physiques interceptées
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl bg-orange-950/20 border border-orange-500/20 hover:border-orange-500/40 transition">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-orange-500/10 text-orange-350 border border-orange-500/10">
                10:24 UTC
              </span>
              <span className="text-[9px] font-mono font-black text-rose-450 uppercase tracking-widest">
                Gravité: Critique
              </span>
            </div>
            <p className="text-xs font-bold text-white mt-2 leading-relaxed">Spike Thermique (+4.2°C) - Sonde de calibrage d'atmosphère HF-884B</p>
            <p className="text-[11px] text-slate-350 mt-1 leading-relaxed">
              Origine potentielle: Dérive d'impédance de l'antenne ou surcharge du variateur de compensation. Corrigé manuellement par recalibrage.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-blue-950/20 border border-blue-500/20 hover:border-blue-500/40 transition">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-350 border border-blue-500/10">
                Aujourd’hui, 06:12 UTC
              </span>
              <span className="text-[9px] font-mono font-black text-blue-450 uppercase tracking-widest">
                Gravité: Modérée
              </span>
            </div>
            <p className="text-xs font-bold text-white mt-2 leading-relaxed">Chute d'Hygrométrie incubateur de Lavande bio</p>
            <p className="text-[11px] text-slate-350 mt-1 leading-relaxed">
              Origine potentielle: Débit irrégulier lors de la phase cyclique d'irrigation. Stabilisé automatiquement à 51%.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
