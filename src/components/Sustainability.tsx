import React, { useState } from "react";
import { Leaf, Zap, Droplet, Target, ShieldCheck, TrendingUp, Sparkles, RefreshCw } from "lucide-react";

export default function Sustainability() {
  // Toggle between active metric graphs: co2, energy, or water
  const [activeMetricChart, setActiveMetricChart] = useState<"co2" | "energy" | "water">("co2");

  // Mock static data datasets for sustainability trend graphics
  const trendsData = {
    co2: {
      label: "Réduction des Émissions CO2 Equivalentes",
      unit: "% cumulé",
      color: "#10b981",
      points: [2, 4, 3, 6, 8, 7, 9, 11, 10, 12],
      kpiValue: "12%",
      kpiSubtext: "Objectif annuel : 15%"
    },
    energy: {
      label: "Énergie Verte Auto-Générée (Solaire)",
      unit: "kWh",
      color: "#38bdf8",
      points: [110, 150, 180, 220, 260, 290, 310, 330, 320, 350],
      kpiValue: "350 kWh",
      kpiSubtext: "Consommation vannes : 100% propre"
    },
    water: {
      label: "Économie Majeur de l'Eau (Goutte à Goutte)",
      unit: "Litres",
      color: "#a78bfa",
      points: [400, 550, 700, 800, 850, 950, 1020, 1100, 1150, 1200],
      kpiValue: "1,200 L",
      kpiSubtext: "Ratio d'efficacité : +40%"
    }
  };

  const getSvgPathString = (points: number[]) => {
    const widthStep = 100 / (points.length - 1);
    const maxVal = Math.max(...points);
    const minVal = Math.min(...points) * 0.9;
    const heightRange = maxVal - minVal || 1;

    return points.map((val, idx) => {
      const x = idx * widthStep;
      const y = 90 - ((val - minVal) / heightRange) * 80; // Scale to 10-90 bound
      return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
    }).join(" ");
  };

  const getSvgAreaPathString = (points: number[]) => {
    const path = getSvgPathString(points);
    return `${path} L 100 100 L 0 100 Z`;
  };

  const currentDataset = trendsData[activeMetricChart];

  return (
    <div className="w-full text-slate-100 font-sans flex flex-col relative" id="sustainability-dashboard-workspace">
      
      {/* Informative eco SOC-2 banner */}
      <div className="bg-emerald-950/20 border border-emerald-900/40 p-4 rounded-xl mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 select-none animate-fade-in text-xs font-semibold leading-relaxed">
        <div className="flex items-start gap-2.5">
          <Leaf className="text-emerald-450 w-5 h-5 shrink-0 mt-0.5 animate-pulse" />
          <div>
            <p className="font-extrabold uppercase tracking-wide text-emerald-400">SOC-2 Critère Environnemental & RSE (ESG-04)</p>
            <p className="text-slate-300 mt-0.5">
              Suivi formel des rendements d'herboristerie écologique. L'automatisation intelligente d'irrigation combine efficacité hydrique et réduction d'empreinte carbone.
            </p>
          </div>
        </div>
        <div className="bg-emerald-900/35 border border-emerald-800/45 px-2.5 py-1 rounded font-mono text-[9px] text-emerald-300 shrink-0 uppercase">
          Score Éco-Rendement : A+ EXCELLENT
        </div>
      </div>

      {/* Sustainability Metrics KPIs grid Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        
        {/* KPI 1: CO2 */}
        <button
          onClick={() => setActiveMetricChart("co2")}
          className={`glass-card p-5 rounded-2xl flex flex-col justify-between text-left relative overflow-hidden border cursor-pointer hover:scale-101 active:scale-99 transition-all ${
            activeMetricChart === "co2" ? "border-emerald-500 shadow-md shadow-emerald-500/5" : "border-emerald-500/10"
          }`}
        >
          <div className="flex justify-between items-start w-full">
            <div>
              <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-black mb-1">CONSERVATION CO₂</p>
              <h4 className="text-2xl font-black text-white font-mono tracking-tight">{trendsData.co2.kpiValue}</h4>
            </div>
            <div className="p-2 bg-emerald-950/40 rounded-xl border border-emerald-900/40 text-emerald-400">
              <Leaf size={16} />
            </div>
          </div>
          <p className="text-[10px] text-emerald-450/80 font-bold mt-4 leading-none">{trendsData.co2.kpiSubtext}</p>
        </button>

        {/* KPI 2: ENERGY */}
        <button
          onClick={() => setActiveMetricChart("energy")}
          className={`glass-card p-5 rounded-2xl flex flex-col justify-between text-left relative overflow-hidden border cursor-pointer hover:scale-101 active:scale-99 transition-all ${
            activeMetricChart === "energy" ? "border-sky-500 shadow-md shadow-sky-500/5" : "border-emerald-500/10"
          }`}
        >
          <div className="flex justify-between items-start w-full">
            <div>
              <p className="text-[10px] font-mono text-sky-400 uppercase tracking-widest font-black mb-1">ÉNERGIE NETTE SOLAIRE</p>
              <h4 className="text-2xl font-black text-white font-mono tracking-tight">{trendsData.energy.kpiValue}</h4>
            </div>
            <div className="p-2 bg-sky-950/40 rounded-xl border border-sky-900/40 text-sky-400">
              <Zap size={16} />
            </div>
          </div>
          <p className="text-[10px] text-sky-450/80 font-bold mt-4 leading-none">{trendsData.energy.kpiSubtext}</p>
        </button>

        {/* KPI 3: WATER */}
        <button
          onClick={() => setActiveMetricChart("water")}
          className={`glass-card p-5 rounded-2xl flex flex-col justify-between text-left relative overflow-hidden border cursor-pointer hover:scale-101 active:scale-99 transition-all ${
            activeMetricChart === "water" ? "border-purple-500 shadow-md shadow-purple-500/5" : "border-emerald-500/10"
          }`}
        >
          <div className="flex justify-between items-start w-full">
            <div>
              <p className="text-[10px] font-mono text-purple-400 uppercase tracking-widest font-black mb-1">ÉCONOMIE D'EAU DOUCE</p>
              <h4 className="text-2xl font-black text-white font-mono tracking-tight">{trendsData.water.kpiValue}</h4>
            </div>
            <div className="p-2 bg-purple-950/40 rounded-xl border border-purple-900/40 text-purple-400">
              <Droplet size={16} />
            </div>
          </div>
          <p className="text-[10px] text-purple-450/80 font-bold mt-4 leading-none">{trendsData.water.kpiSubtext}</p>
        </button>

      </div>

      {/* Dynamic vector interactive trend chart */}
      <div className="glass-card rounded-2xl overflow-hidden border border-emerald-500/15 shadow-2xl relative">
        <div className="bg-emerald-950/40 border-b border-emerald-900/35 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <h3 className="text-xs font-mono font-black text-white uppercase tracking-wider">
              {currentDataset.label} (Tendance mensuelle)
            </h3>
          </div>
          <div className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-900/40 font-mono text-[9px] text-emerald-405 font-bold uppercase tracking-wider">
            Échelle de transition {currentDataset.unit}
          </div>
        </div>

        <div className="p-5 flex flex-col gap-6 relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/4 blur-[60px] rounded-full pointer-events-none" />

          {/* Svg line visualization graph */}
          <div className="h-56 w-full relative mb-1 border-b border-l border-emerald-900/40">
            {/* Grid line indices */}
            <div className="absolute inset-x-0 bottom-1/4 border-b border-dashed border-emerald-900/10" />
            <div className="absolute inset-x-0 bottom-2/4 border-b border-dashed border-emerald-900/10" />
            <div className="absolute inset-x-0 bottom-3/4 border-b border-dashed border-emerald-900/10" />

            {/* X labels Months */}
            <div className="absolute inset-x-0 -bottom-5 flex justify-between px-2 text-[8px] font-mono text-emerald-500/60 uppercase">
              <span>Sept</span>
              <span>Oct</span>
              <span>Nov</span>
              <span>Déc</span>
              <span>Jan</span>
              <span>Fév</span>
              <span>Mar</span>
              <span>Avr</span>
              <span>Mai</span>
              <span>Juin</span>
            </div>

            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="ecoGlowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={currentDataset.color} stopOpacity="0.25" />
                  <stop offset="100%" stopColor={currentDataset.color} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path 
                d={getSvgAreaPathString(currentDataset.points)} 
                fill="url(#ecoGlowGrad)" 
                className="transition-all duration-500 ease-in-out" 
              />
              <path 
                d={getSvgPathString(currentDataset.points)} 
                fill="none" 
                stroke={currentDataset.color} 
                strokeWidth="2.5" 
                vectorEffect="non-scaling-stroke" 
                className="transition-all duration-500 ease-in-out drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]" 
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-emerald-900/20 items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="text-emerald-400 w-4.5 h-4.5 shrink-0" />
              <div>
                <span className="text-[9px] font-mono text-emerald-450 block leading-none">EFFORT ISO-14001</span>
                <span className="text-xs font-cyan font-bold text-white block mt-1 uppercase">Empreinte réduite</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="text-emerald-400 w-4.5 h-4.5 shrink-0" />
              <div>
                <span className="text-[9px] font-mono text-emerald-450 block leading-none">Vérification RSE</span>
                <span className="text-xs font-cyan font-bold text-white block mt-1 uppercase">Greenhouse certifiée</span>
              </div>
            </div>

            <div className="bg-emerald-950/25 border border-emerald-900/35 p-2 rounded-xl text-[10px] text-slate-350 font-semibold leading-relaxed">
              Un calibrage optimal de la pression d'eau LoRa-connectée permet d'abaisser les fuites de serre de <strong className="text-white">99.8%</strong>.
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
