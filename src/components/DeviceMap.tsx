import React, { useState } from "react";
import { Device } from "../types";
import { Cpu, Thermometer, Droplet, Radio, Battery, Zap, Ban, RefreshCw, KeyRound, Wind, Terminal } from "lucide-react";

interface DeviceMapProps {
  devices: Device[];
  onDeviceAction: (id: string, action: string) => void;
}

export default function DeviceMap({ devices, onDeviceAction }: DeviceMapProps) {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);

  // Map of physical areas coordinates / layouts (relative viewport percentages representing a facility layout)
  const zones = [
    {
      id: "Serre Principale A",
      name: "Serre Principale A (Ambiances)",
      x: "10%", y: "15%", w: "38%", h: "35%",
      color: "from-emerald-950/20 to-emerald-900/10",
      border: "border-emerald-500/30",
      icon: Thermometer,
      desc: "Zone d'herboristerie protégée de haute température"
    },
    {
      id: "Zone Hydroponique 1",
      name: "Zone Hydroponique Sols & PH",
      x: "52%", y: "15%", w: "38%", h: "35%",
      color: "from-blue-950/20 to-blue-900/10",
      border: "border-blue-500/30",
      icon: Droplet,
      desc: "Lits de culture à niveau de PH régulé"
    },
    {
      id: "Serre Principale B",
      name: "Serre Principale B (Irrigation)",
      x: "10%", y: "55%", w: "38%", h: "35%",
      color: "from-cyan-950/20 to-cyan-900/10",
      border: "border-cyan-500/30",
      icon: Droplet,
      desc: "Vannes motorisées et micro-irrigation programmée"
    },
    {
      id: "Portail Périmètre Nord",
      name: "Contrôle d'Accès Nord / Logistique",
      x: "52%", y: "55%", w: "15%", h: "18%",
      color: "from-purple-950/20 to-purple-900/10",
      border: "border-purple-500/30",
      icon: KeyRound,
      desc: "Portique d'authentification des employés par QR"
    },
    {
      id: "Hangar de Cold Storage",
      name: "Entrepôt Climatisé de Stockage",
      x: "70%", y: "55%", w: "20%", h: "18%",
      color: "from-amber-950/20 to-amber-900/10",
      border: "border-amber-500/30",
      icon: Wind,
      desc: "Stockage réfrigéré ventilé des récoltes d'herbes"
    },
    {
      id: "Salle d'Énergie",
      name: "Centrale Électrique Principale",
      x: "52%", y: "76%", w: "38%", h: "14%",
      color: "from-rose-950/20 to-rose-900/10",
      border: "border-rose-500/30",
      icon: Zap,
      desc: "Systèmes de conversion solaire, onduleurs, générateur"
    }
  ];

  // Helper to find device in a zone
  const getDevicesInZone = (zoneId: string) => {
    return devices.filter(d => d.zone === zoneId);
  };

  // Helper to determine status color marker
  const getStatusColor = (status: Device["status"]) => {
    switch (status) {
      case "Active": return "bg-emerald-400 text-emerald-400 ring-emerald-500/20";
      case "Alert": return "bg-amber-400 text-amber-400 ring-amber-500/20";
      case "Offline": return "bg-rose-550 text-rose-550 ring-rose-550/25";
      case "Rebooting": return "bg-blue-400 text-blue-400 ring-blue-500/20 animate-spin";
      case "Calibrating": return "bg-purple-400 text-purple-400 ring-purple-500/20 animate-pulse";
      default: return "bg-slate-500 text-slate-500 ring-slate-500/20";
    }
  };

  const getStatusBadge = (status: Device["status"]) => {
    switch (status) {
      case "Active": return "bg-emerald-500/10 text-emerald-350 border-emerald-500/30";
      case "Alert": return "bg-amber-500/10 text-amber-300 border-amber-500/30 animate-pulse";
      case "Offline": return "bg-rose-500/10 text-rose-350 border-rose-500/30";
      case "Rebooting": return "bg-blue-500/10 text-blue-300 border-blue-500/30";
      case "Calibrating": return "bg-purple-500/10 text-purple-300 border-purple-500/30";
    }
  };

  const activeZoneData = selectedZone ? zones.find(z => z.id === selectedZone) : null;
  const activeZoneDevices = selectedZone ? getDevicesInZone(selectedZone) : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in" id="device-map-container">
      {/* Visual blueprint map of Herboferme */}
      <div className="lg:col-span-2 glass-card rounded-2xl p-5 flex flex-col justify-between min-h-[460px] relative overflow-hidden shadow-2xl">
        
        {/* Header toolbar */}
        <div className="flex items-center justify-between z-10">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Carte Synoptique des Installations Herboferme</h3>
            <p className="text-[11px] text-emerald-350/70 mt-1 font-semibold">Surveillance spatiale en temps réel des capteurs réglementaires</p>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-950/60 border border-emerald-900/60 px-2.5 py-1.5 rounded-xl text-[10px] text-emerald-400 font-mono font-bold">
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>TRANSMISSION: LORA_SECURE</span>
          </div>
        </div>

        {/* Blueprint Layout Engine */}
        <div className="relative w-full h-[320px] bg-emerald-950/10 border border-emerald-900/40 rounded-xl mt-4 overflow-hidden select-none">
          {/* Visual grid overlay for architectural blueprint feel */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f371b60_1.5px,transparent_1.5px),linear-gradient(to_bottom,#0f371b60_1.5px,transparent_1.5px)] bg-[size:16px_16px] pointer-events-none" />

          {/* Render individual architectural zones */}
          {zones.map(zone => {
            const isHovered = hoveredZone === zone.id || selectedZone === zone.id;
            const zoneDevices = getDevicesInZone(zone.id);
            const hasAlert = zoneDevices.some(d => d.status === "Alert");
            const hasOffline = zoneDevices.some(d => d.status === "Offline");
            
            let zoneAccentBorder = "border-emerald-900/40";
            if (isHovered) {
              zoneAccentBorder = zone.border;
            } else if (hasOffline) {
              zoneAccentBorder = "border-rose-500/50";
            } else if (hasAlert) {
              zoneAccentBorder = "border-amber-500/50";
            }

            return (
              <div
                key={zone.id}
                className={`absolute rounded-xl border bg-gradient-to-br p-3.5 flex flex-col justify-between transition-all duration-300 cursor-pointer ${zone.color} ${zoneAccentBorder} group shadow-lg`}
                style={{
                  left: zone.x,
                  top: zone.y,
                  width: zone.w,
                  height: zone.h
                }}
                onMouseEnter={() => setHoveredZone(zone.id)}
                onMouseLeave={() => setHoveredZone(null)}
                onClick={() => setSelectedZone(zone.id === selectedZone ? null : zone.id)}
                id={`zone-${zone.id.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {/* Zone info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 overflow-hidden">
                    <zone.icon className={`w-3.5 h-3.5 text-emerald-450 transition duration-150 group-hover:text-emerald-350`} />
                    <span className="text-[10px] font-extrabold font-sans tracking-wide text-slate-200 truncate uppercase mt-0.5">
                      {zone.id.split(" ").slice(0, 2).join(" ")}
                    </span>
                  </div>
                  <span className="text-[9px] font-mono font-bold text-emerald-400">
                    {zoneDevices.length} IoT
                  </span>
                </div>

                {/* Markers list positioned flat */}
                <div className="flex items-center gap-1.5 overflow-x-auto select-none mt-1">
                  {zoneDevices.length === 0 ? (
                    <span className="text-[8px] text-emerald-600 font-mono uppercase">Aucun nœud</span>
                  ) : (
                    zoneDevices.map(device => (
                      <span
                        key={device.id}
                        className={`w-2 h-2 rounded-full ring-2 shrink-0 transition-all duration-300 ${getStatusColor(device.status)}`}
                        title={`${device.name} - ${device.status}`}
                      />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Informative legende */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-[10px] text-emerald-500/80 border-t border-emerald-900/30 pt-3 z-10 font-mono uppercase font-bold">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-emerald-500/20" />
            <span>ACTIF ({devices.filter(d => d.status === "Active").length})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-amber-500/20 animate-pulse" />
            <span>ALERTE ({devices.filter(d => d.status === "Alert").length})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-rose-500/25" />
            <span>INDISPONIBLE ({devices.filter(d => d.status === "Offline").length})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400 ring-2 ring-blue-500/25 animate-spin" />
            <span>REBOOT ({devices.filter(d => d.status === "Rebooting").length})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-400 ring-2 ring-purple-500/25 animate-pulse" />
            <span>CALIB ({devices.filter(d => d.status === "Calibrating").length})</span>
          </div>
        </div>
      </div>

      {/* Selected Node Inspector Drawer */}
      <div className="glass-card rounded-2xl p-5 flex flex-col justify-between h-auto shadow-2xl">
        {activeZoneData ? (
          <div className="flex flex-col h-full justify-between gap-6">
            
            {/* Top info */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-wider text-emerald-400 font-bold uppercase">
                  Inspecteur Métier
                </span>
                <button 
                  onClick={() => setSelectedZone(null)}
                  className="text-xs text-rose-400 hover:text-rose-350 transition font-mono font-bold cursor-pointer"
                >
                  Fermer [X]
                </button>
              </div>

              <h4 className="text-sm font-black text-white mt-2 uppercase">{activeZoneData.name}</h4>
              <p className="text-xs text-emerald-300/80 mt-1 leading-relaxed font-semibold">
                {activeZoneData.desc}
              </p>

              <div className="border-t border-emerald-900/30 my-4" />

              {/* Devices in this zone */}
              <div className="flex flex-col gap-3.5">
                <p className="text-[10px] font-bold text-emerald-450 tracking-wider uppercase">
                  Capteurs déclarés ({activeZoneDevices.length})
                </p>
                
                {activeZoneDevices.length === 0 ? (
                  <p className="text-xs text-emerald-600 italic">Aucun capteur monté dans cette zone physique.</p>
                ) : (
                  activeZoneDevices.map(device => {
                    const isRebooting = device.status === "Rebooting";
                    const isCalibrating = device.status === "Calibrating";
                    
                    return (
                      <div 
                        key={device.id} 
                        className="bg-emerald-950/20 border border-emerald-900/40 rounded-xl p-3.5 flex flex-col gap-3"
                        id={`inspector-device-${device.id}`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9px] font-mono text-emerald-450 block">{device.id}</span>
                            <span className="text-xs font-bold text-white block mt-0.5">{device.name}</span>
                          </div>
                          <span className={`text-[9px] px-2 py-0.5 rounded border uppercase font-bold tracking-wider ${getStatusBadge(device.status)}`}>
                            {device.status}
                          </span>
                        </div>

                        {/* Telemetry output */}
                        <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950/40 p-2.5 rounded-lg border border-emerald-900/40">
                          {device.metrics.temp !== undefined && (
                            <div className="flex flex-col">
                              <span className="text-[9px] text-emerald-500/70 font-bold font-mono uppercase">TEMP</span>
                              <span className="font-mono text-white mt-0.5 font-bold">{device.metrics.temp} °C</span>
                            </div>
                          )}
                          {device.metrics.humidity !== undefined && (
                            <div className="flex flex-col">
                              <span className="text-[9px] text-emerald-500/70 font-bold font-mono uppercase">HUMIDITÉ</span>
                              <span className="font-mono text-white mt-0.5 font-bold">{device.metrics.humidity} %</span>
                            </div>
                          )}
                          {device.metrics.ph !== undefined && (
                            <div className="flex flex-col">
                              <span className="text-[9px] text-emerald-500/70 font-bold font-mono uppercase">PH SOL</span>
                              <span className="font-mono text-white mt-0.5 font-bold">{device.metrics.ph} PH</span>
                            </div>
                          )}
                          {device.metrics.flowRate !== undefined && (
                            <div className="flex flex-col">
                              <span className="text-[9px] text-emerald-500/70 font-bold font-mono uppercase">DÉBIT</span>
                              <span className="font-mono text-white mt-0.5 font-bold">{device.metrics.flowRate} L/min</span>
                            </div>
                          )}
                          {device.metrics.battery !== undefined && (
                            <div className="flex flex-col">
                              <span className="text-[9px] text-emerald-500/70 font-bold font-mono uppercase">BATTERIE</span>
                              <span className="font-mono text-white mt-0.5 font-bold">{device.metrics.battery} %</span>
                            </div>
                          )}
                          <div className="flex flex-col">
                            <span className="text-[9px] text-emerald-500/70 font-bold font-mono uppercase">RSSI LORA</span>
                            <span className="font-mono text-white mt-0.5 font-bold">{device.metrics.rssi} dBm</span>
                          </div>
                        </div>

                        {/* Direct action triggers */}
                        <div className="flex gap-2">
                          <button
                            onClick={() => onDeviceAction(device.id, "reboot")}
                            disabled={isRebooting || isCalibrating}
                            className="flex-1 bg-emerald-950/60 hover:bg-emerald-900/40 disabled:opacity-40 text-emerald-300 border border-emerald-900/60 py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                          >
                            <RefreshCw className={`w-3 h-3 ${isRebooting ? "animate-spin text-blue-400" : ""}`} />
                            <span>Rebooter</span>
                          </button>
                          <button
                            onClick={() => onDeviceAction(device.id, "calibrate")}
                            disabled={isRebooting || isCalibrating || device.status === "Offline"}
                            className="flex-1 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-emerald-950 py-1.5 rounded-lg text-[10px] font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer"
                          >
                            <Cpu className="w-3 h-3" />
                            <span>Calibrer</span>
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Bottom help */}
            <div className="text-[10px] text-emerald-300/60 leading-relaxed bg-emerald-950/20 p-3 rounded-lg border border-emerald-900/40 font-semibold">
              Chaque action sur un nœud IoT s'effectue "à distance" via paquets LoRaWAN cryptés AES-128 et est immédiatement enregistrée de manière immuable dans le ledger SOC-2.
            </div>

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center h-full gap-4 text-emerald-650/40 p-6 border border-dashed border-emerald-900/40 rounded-xl bg-emerald-950/5/30">
            <Cpu className="w-12 h-12 text-emerald-600/40 animate-pulse-slow" />
            <div>
              <h4 className="text-[11px] font-bold text-emerald-405 uppercase tracking-wider">Aiguillage de Zone Actuelle</h4>
              <p className="text-xs text-emerald-305/70 max-w-[200px] mx-auto mt-1 leading-relaxed font-semibold">
                Saisissez une zone physique du plan synoptique à gauche pour auditer ses composantes IoT.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
