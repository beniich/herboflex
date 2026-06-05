import React, { useState, useEffect } from "react";
import { 
  Globe, 
  Search, 
  MapPin, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Layers, 
  Info,
  ChevronRight,
  TrendingUp,
  Cpu,
  RefreshCw,
  Clock
} from "lucide-react";

interface Hotspot {
  id: string;
  name: string;
  status: "Optimal" | "Secure" | "Stable" | "Warning";
  temp: string;
  humidity: string;
  activeSensors: number;
  totalSensors: number;
  ph: string;
  lastAudit: string;
  top: string;
  left: string;
  description: string;
}

export default function GlobalOverview() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);
  const [liveSync, setLiveSync] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date().toUTCString());

  // Static list of global hotspots reflecting the requested system
  const [hotspots, setHotspots] = useState<Hotspot[]>([
    {
      id: "north_farm",
      name: "North Farm",
      status: "Optimal",
      temp: "22.0°C",
      humidity: "72%",
      activeSensors: 840,
      totalSensors: 850,
      ph: "6.2",
      lastAudit: "Today, 08:30 UTC",
      top: "30%",
      left: "45%",
      description: "Principal pôle de culture hydroponique en climat subarctique contrôlé."
    },
    {
      id: "east_greenhouse",
      name: "East Greenhouse",
      status: "Secure",
      temp: "22.5°C",
      humidity: "85%",
      activeSensors: 1245,
      totalSensors: 1300,
      ph: "6.5",
      lastAudit: "Today, 10:15 UTC",
      top: "45%",
      left: "75%",
      description: "Serre automatisée multi-couches gérée par protocoles LoRa de haute altitude."
    },
    {
      id: "west_nursery",
      name: "West Nursery",
      status: "Stable",
      temp: "19.0°C",
      humidity: "60%",
      activeSensors: 350,
      totalSensors: 360,
      ph: "6.0",
      lastAudit: "Yesterday, 14:00 UTC",
      top: "40%",
      left: "25%",
      description: "Zone de germination d'espèces botaniques protégées à forte sensibilité hygrométrique."
    },
    {
      id: "south_valley",
      name: "South Valley",
      status: "Warning",
      temp: "26.0°C",
      humidity: "45%",
      activeSensors: 780,
      totalSensors: 820,
      ph: "5.8",
      lastAudit: "Today, 11:45 UTC",
      top: "60%",
      left: "35%",
      description: "Secteur de production d'herbe aride haut de gamme. Surveillance thermique requise."
    }
  ]);

  // Simulate real-time data drift if live sync is on
  useEffect(() => {
    if (!liveSync) return;
    const interval = setInterval(() => {
      setHotspots(prev => prev.map(h => {
        // Drift temp slightly
        const tempFloat = parseFloat(h.temp) + (Math.random() - 0.5) * 0.2;
        // Drift humidity slightly
        const humInt = Math.max(20, Math.min(100, parseInt(h.humidity) + Math.round((Math.random() - 0.5) * 2)));
        // Adjust active sensors slightly
        const activeVar = h.activeSensors + (Math.random() > 0.85 ? (Math.random() > 0.5 ? 1 : -1) : 0);
        
        return {
          ...h,
          temp: `${tempFloat.toFixed(1)}°C`,
          humidity: `${humInt}%`,
          activeSensors: Math.max(100, Math.min(h.totalSensors, activeVar))
        };
      }));
      setCurrentTime(new Date().toUTCString());
    }, 4000);

    return () => clearInterval(interval);
  }, [liveSync]);

  // Filter hotspots based on search query
  const filteredHotspots = hotspots.filter(h => 
    h.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    h.status.toLowerCase().includes(searchTerm.toLowerCase()) || 
    h.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Optimal": return "bg-emerald-500 text-emerald-400 border-emerald-500/30";
      case "Secure": return "bg-blue-500 text-blue-400 border-blue-500/30";
      case "Stable": return "bg-sky-500 text-sky-400 border-sky-500/30";
      case "Warning": return "bg-amber-500 text-amber-400 border-amber-500/30";
      default: return "bg-slate-500 text-slate-400 border-slate-500/30";
    }
  };

  const selectHotspotById = (id: string) => {
    const h = hotspots.find(hot => hot.id === id);
    if (h) setSelectedHotspot(h);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 animate-fade-in" id="global-overview-module">
      
      {/* Search and facility overview panels left-aligned */}
      <aside className="w-full lg:w-72 bg-emerald-950/10 border border-emerald-900/30 backdrop-blur-md p-5 rounded-2xl flex flex-col justify-between shrink-0">
        <div className="space-y-5">
          
          {/* Header context */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Contrôle de Secteur</h3>
            <p className="text-[11px] text-emerald-400/80 font-mono mt-0.5 font-bold">Herboferme Global Mesh</p>
          </div>

          {/* Search box built in */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Rechercher une serre..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900/60 border border-emerald-905/30 rounded-xl py-2 pl-9 pr-4 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition font-semibold"
            />
          </div>

          <div className="space-y-1.5">
            <div className="text-[10px] font-bold text-slate-500 uppercase px-1 mb-2">Sites d'Opérations ({filteredHotspots.length})</div>
            {filteredHotspots.map(h => (
              <div 
                key={h.id}
                onClick={() => setSelectedHotspot(h)}
                className={`p-3 rounded-xl cursor-pointer border transition-all ${
                  selectedHotspot?.id === h.id 
                    ? "bg-emerald-950/40 border-emerald-550/60 text-emerald-300"
                    : "bg-slate-900/30 hover:bg-slate-800/40 border-slate-800 text-slate-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="font-bold text-xs">{h.name}</span>
                  </div>
                  <span className={`text-[8.5px] font-mono px-1.5 py-0.5 rounded border ${getStatusColor(h.status)}`}>
                    {h.status}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-500 mt-2 font-mono">
                  <span>Temp: {h.temp}</span>
                  <span>Sensors: {h.activeSensors}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Synchronization Status */}
        <div className="mt-8 pt-4 border-t border-emerald-900/20">
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/40 border border-slate-900/80">
            <div className="flex items-center gap-2.5">
              <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${liveSync ? "animate-spin" : ""}`} />
              <div>
                <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide leading-none">Live Sync Network</p>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5 block">{currentTime.slice(17, 25)} UTC</span>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={liveSync} 
                onChange={(e) => setLiveSync(e.target.checked)}
                className="sr-only peer" 
              />
              <div className="w-9 h-5 bg-slate-800 border border-slate-700 rounded-full peer peer-checked:bg-emerald-500 after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:after:translate-x-4 shadow-[0_0_8px_rgba(16,185,129,0.3)]"></div>
            </label>
          </div>
        </div>
      </aside>

      {/* Main Map Screen component area */}
      <main className="flex-1 relative bg-emerald-950/5 border border-emerald-900/30 p-4 rounded-3xl flex flex-col justify-between shadow-2xl overflow-hidden min-h-[580px]">
        
        {/* Upper HUD indicators */}
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400 z-10 p-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Santé globale du Mesh : <span className="text-emerald-450 font-bold">Optimal</span></span>
          </div>
          <p className="font-mono text-[10px] uppercase text-emerald-500/70">{currentTime}</p>
        </div>

        {/* Outer stylized vector world map back canvas */}
        <div 
          className="relative w-full h-[380px] my-auto bg-center bg-no-repeat bg-contain"
          style={{
            backgroundImage: `url('https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/World_map_blank_without_borders.svg/1000px-World_map_blank_without_borders.svg.png')`,
            filter: "invert(1) hue-rotate(185deg) brightness(0.25) contrast(1.3) opacity(0.35)",
            mixBlendMode: "screen",
          }}
        />

        {/* Hotspots absolute engine layers on top */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {hotspots.map(h => {
            const isSelected = selectedHotspot?.id === h.id;
            return (
              <div 
                key={h.id}
                style={{ top: h.top, left: h.left }}
                className="absolute pointer-events-auto group cursor-pointer"
              >
                {/* Radiant wave */}
                <div className={`absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full animate-ping opacity-25 ${
                  h.status === "Warning" ? "bg-amber-450" : "bg-emerald-500"
                }`} />
                
                {/* Physical pinpoint dot */}
                <div 
                  onClick={() => setSelectedHotspot(h)}
                  className={`w-4.5 h-4.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#051424] shadow-lg transition-all duration-300 relative ${
                    isSelected 
                      ? "bg-white scale-140 ring-4 ring-emerald-500/40" 
                      : (h.status === "Warning" ? "bg-amber-450 hover:scale-130" : "bg-emerald-500 hover:scale-130")
                  }`}
                />

                {/* Floating label tag */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-950/80 border border-emerald-900/30 px-2 py-0.5 rounded text-[10px] text-slate-300 font-mono font-bold tracking-tight whitespace-nowrap shadow-xl">
                  {h.name}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic bottom detailed floating summary popup mimicking the Mapbox detail widget */}
        {selectedHotspot ? (
          <div className="z-30 glass-panel bg-[#051424]/90 p-5 w-full max-w-md border-emerald-500/40 border-2 shadow-2xl inline-self-center lg:absolute lg:bottom-6 lg:right-6 animate-fade-in flex flex-col gap-3.5">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-black text-sm text-white tracking-wide uppercase">{selectedHotspot.name} - Résumé</h4>
                <p className="text-[10px] text-slate-400 mt-1">{selectedHotspot.description}</p>
              </div>
              <button 
                onClick={() => setSelectedHotspot(null)}
                className="text-xs text-rose-450 hover:text-rose-400 transition font-bold font-mono"
              >
                [FERMER]
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3.5 text-xs bg-slate-900/50 p-3.5 rounded-xl border border-emerald-950/60">
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500 font-bold uppercase font-mono tracking-wider">Capteurs Actifs</span>
                <span className="font-mono text-white mt-0.5 font-black">{selectedHotspot.activeSensors} / {selectedHotspot.totalSensors}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500 font-bold uppercase font-mono tracking-wider">Température Moyenne</span>
                <span className="font-mono text-white mt-0.5 font-black">{selectedHotspot.temp}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500 font-bold uppercase font-mono tracking-wider">Taux d'Humidité</span>
                <span className="font-mono text-white mt-0.5 font-black">{selectedHotspot.humidity}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500 font-bold uppercase font-mono tracking-wider">Qualité du Sol (pH)</span>
                <span className="font-mono text-white mt-0.5 font-black">{selectedHotspot.ph} pH</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-900 pt-3 font-mono">
              <div className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-emerald-450" />
                <span>Audité : {selectedHotspot.lastAudit}</span>
              </div>
              <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded border ${getStatusColor(selectedHotspot.status)}`}>
                Statut : {selectedHotspot.status}
              </span>
            </div>
          </div>
        ) : (
          <div className="z-15 text-center p-4 bg-emerald-950/20 border border-dashed border-emerald-900/30 rounded-2xl max-w-sm mx-auto mb-6">
            <Globe className="w-8 h-8 text-emerald-500/40 animate-pulse-slow mx-auto mb-2" />
            <p className="text-[11px] text-emerald-350 font-bold uppercase tracking-wider">Aiguillage Spatial</p>
            <p className="text-[10px] text-slate-400 mt-1 leading-normal font-semibold">
              Sélectionnez un point d'interaction sur la carte ou le volet de gauche pour inspecter la télémétrie des cultures à chaud.
            </p>
          </div>
        )}

        {/* Map credits */}
        <div className="flex items-center justify-between text-[10px] text-slate-500">
          <span><i className="fas fa-map-marked-alt mr-1"></i> mapbox simulated map</span>
          <span>© HERBOFERME GEOLOC ENGINE</span>
        </div>
      </main>
    </div>
  );
}
