import React, { useState } from "react";
import { Device } from "../types";
import { 
  Search, 
  SlidersHorizontal, 
  RotateCw, 
  Wrench, 
  Power, 
  ChevronLeft, 
  ChevronRight,
  MoreVertical,
  Activity,
  CheckCircle,
  AlertTriangle,
  WifiOff,
  RefreshCw,
  Gauge,
  Cpu
} from "lucide-react";

interface DeviceTableProps {
  devices: Device[];
  onDeviceAction: (id: string, action: string) => void;
  isLoading: boolean;
}

export default function DeviceTable({ devices, onDeviceAction, isLoading }: DeviceTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Set action dropdown state
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Extract unique types for dynamic filtering
  const deviceTypes = Array.from(new Set(devices.map(d => d.type)));

  // Filter logic
  const filteredDevices = devices.filter(device => {
    const matchesSearch = device.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          device.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          device.zone.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || device.status === statusFilter;
    const matchesType = typeFilter === "ALL" || device.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  // Pagination logic
  const totalPages = Math.max(1, Math.ceil(filteredDevices.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedDevices = filteredDevices.slice(startIndex, startIndex + itemsPerPage);

  const getStatusIcon = (status: Device["status"]) => {
    switch (status) {
      case "Active": 
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case "Alert": 
        return <AlertTriangle className="w-4 h-4 text-amber-450 animate-pulse" />;
      case "Offline": 
        return <WifiOff className="w-4 h-4 text-rose-450" />;
      case "Rebooting": 
        return <RefreshCw className="w-4 h-4 text-blue-400 animate-spin" />;
      case "Calibrating": 
        return <Gauge className="w-4 h-4 text-purple-400 animate-pulse" />;
    }
  };

  const getStatusColorClass = (status: Device["status"]) => {
    switch (status) {
      case "Active": return "bg-emerald-500/10 text-emerald-300 border-emerald-500/20";
      case "Alert": return "bg-amber-500/10 text-amber-300 border-amber-500/20";
      case "Offline": return "bg-rose-500/10 text-rose-300 border-rose-500/20";
      case "Rebooting": return "bg-blue-500/10 text-blue-300 border-blue-500/20";
      case "Calibrating": return "bg-purple-500/10 text-purple-300 border-purple-500/20";
    }
  };

  const executeAction = (id: string, action: string) => {
    onDeviceAction(id, action);
    setOpenMenuId(null);
  };

  return (
    <div className="glass-card rounded-2xl p-5 flex flex-col justify-between shadow-2xl animate-fade-in" id="device-table-panel">
      
      {/* Dynamic FilterBar & Search */}
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Registre des Équipements Connectés</h3>
            <p className="text-xs text-emerald-350/70 mt-1 font-semibold">Console de commande et d'audit des capteurs environnementaux sensibles</p>
          </div>
          <button 
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("ALL");
              setTypeFilter("ALL");
              setCurrentPage(1);
            }} 
            className="text-[10px] uppercase font-mono font-bold tracking-wider text-emerald-400 hover:text-emerald-350 border border-emerald-900/60 hover:border-emerald-500 bg-emerald-950/60 px-3 py-1.5 rounded-lg transition cursor-pointer"
          >
            Réinitialiser filtres
          </button>
        </div>

        {/* Filter inputs container */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-1.5">
          {/* Query search */}
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-emerald-500/60" />
            <input
              type="text"
              placeholder="Rechercher par nom, identifiant, zone..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-emerald-950/40 border border-emerald-900/60 hover:border-emerald-500 focus:border-emerald-405 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-emerald-700/50 focus:outline-none transition font-semibold"
              id="search-devices"
            />
          </div>

          {/* Type filter */}
          <div className="relative">
            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-emerald-950/40 border border-emerald-900/60 rounded-xl px-3 py-2 text-xs text-emerald-300 focus:outline-none focus:border-emerald-500 appearance-none transition cursor-pointer font-bold"
              id="filter-device-type"
            >
              <option value="ALL" className="bg-[#031508]">Tous les types ({devices.length})</option>
              {deviceTypes.map(t => (
                <option key={t} value={t} className="bg-[#031508]">{t}</option>
              ))}
            </select>
          </div>

          {/* Status filter */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-emerald-950/40 border border-emerald-900/60 rounded-xl px-3 py-2 text-xs text-emerald-300 focus:outline-none focus:border-emerald-500 appearance-none transition cursor-pointer font-bold"
              id="filter-device-status"
            >
              <option value="ALL" className="bg-[#031508]">Tous les états ({devices.length})</option>
              <option value="Active" className="bg-[#031508]">ACTIF</option>
              <option value="Alert" className="bg-[#031508]">ALERTE</option>
              <option value="Offline" className="bg-[#031508]">INDISPONIBLE</option>
              <option value="Rebooting" className="bg-[#031508]">REDÉMARRAGE</option>
              <option value="Calibrating" className="bg-[#031508]">CALIBRATION</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Container element */}
      <div className="overflow-x-auto relative rounded-xl border border-emerald-900/30 bg-emerald-950/5">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-emerald-900/40 bg-emerald-950/40 font-mono text-[10px] tracking-wider text-emerald-400/80 uppercase select-none font-extrabold">
              <th className="p-4">Identifiant / Type</th>
              <th className="p-4">Équipement</th>
              <th className="p-4">Zone Physique</th>
              <th className="p-4">Télémétrie clé</th>
              <th className="p-4">Statut Sûreté</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-900/20 text-xs">
            {paginatedDevices.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center p-8 text-emerald-500/60 font-mono uppercase">
                  Aucun équipement ne valide vos filtres d'audit.
                </td>
              </tr>
            ) : (
              paginatedDevices.map(device => {
                const isRebooting = device.status === "Rebooting";
                const isCalibrating = device.status === "Calibrating";

                return (
                  <tr 
                    key={device.id} 
                    className="hover:bg-emerald-950/20 transition-colors"
                    id={`device-row-${device.id}`}
                  >
                    {/* Device technical ID */}
                    <td className="p-4 font-mono">
                      <span className="text-emerald-400 font-bold block">{device.id}</span>
                      <span className="text-[10px] text-emerald-500/70 block uppercase mt-0.5">{device.type}</span>
                    </td>

                    {/* Device Human Name */}
                    <td className="p-4 font-sans font-bold text-white">
                      {device.name}
                    </td>

                    {/* Target location zone */}
                    <td className="p-4 font-semibold text-emerald-300">
                      {device.zone}
                    </td>

                    {/* Render live sensor readout summary */}
                    <td className="p-4">
                      <div className="flex flex-wrap gap-2.5 font-mono text-[10px]">
                        {device.metrics.temp !== undefined && (
                          <span className="bg-[#021105] text-emerald-400 border border-emerald-900/60 px-2 py-0.5 rounded font-bold">
                            T: {device.metrics.temp}°C
                          </span>
                        )}
                        {device.metrics.humidity !== undefined && (
                          <span className="bg-[#021105] text-emerald-400 border border-emerald-900/60 px-2 py-0.5 rounded font-bold">
                            H: {device.metrics.humidity}%
                          </span>
                        )}
                        {device.metrics.ph !== undefined && (
                          <span className="bg-[#021105] text-emerald-400 border border-emerald-900/60 px-2 py-0.5 rounded font-bold">
                            PH: {device.metrics.ph}
                          </span>
                        )}
                        {device.metrics.flowRate !== undefined && (
                          <span className="bg-[#021105] text-emerald-400 border border-emerald-900/60 px-2 py-0.5 rounded font-bold">
                            F: {device.metrics.flowRate}L/m
                          </span>
                        )}
                        <span className="bg-emerald-950/20 text-emerald-500/80 px-1.5 py-0.5 rounded">
                          RSSI: {device.metrics.rssi}dBm
                        </span>
                      </div>
                    </td>

                    {/* Custom Status badge with neon details */}
                    <td className="p-4">
                      <div className={`inline-flex items-center gap-1.5 text-[9px] font-extrabold uppercase mt-0.5 tracking-wider px-2 py-0.8 rounded border ${getStatusColorClass(device.status)}`}>
                        {getStatusIcon(device.status)}
                        <span>{device.status}</span>
                      </div>
                    </td>

                    {/* Responsive Actions Dropdowns with instant callback triggers */}
                    <td className="p-4 text-right relative">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => executeAction(device.id, "reboot")}
                          disabled={isRebooting || isCalibrating}
                          className="bg-emerald-950/60 hover:bg-emerald-900/50 disabled:opacity-40 text-emerald-300 hover:text-white border border-emerald-900/60 p-1.5 rounded-lg transition shrink-0 cursor-pointer"
                          title="Redémarrer le contrôleur"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${isRebooting ? "animate-spin text-blue-400" : ""}`} />
                        </button>
                        <button
                          onClick={() => executeAction(device.id, "calibrate")}
                          disabled={isRebooting || isCalibrating || device.status === "Offline"}
                          className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-emerald-950 p-1.5 rounded-lg transition shrink-0 cursor-pointer"
                          title="Lancer calibration d'urgence"
                        >
                          <Cpu className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination component with clean controls */}
      <div className="flex items-center justify-between gap-4 mt-6 select-none font-mono text-[11px] text-emerald-500/70 py-1 font-bold">
        <span>
          PAGE {currentPage} SUR {totalPages} ({filteredDevices.length} ÉQUIPEMENTS AUDITÉS)
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="p-1.5 hover:text-emerald-300 text-emerald-500 disabled:opacity-30 transition hover:border-emerald-500 bg-[#021105] rounded border border-emerald-900/60 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 hover:text-emerald-300 text-emerald-500 disabled:opacity-30 transition hover:border-emerald-500 bg-[#021105] rounded border border-emerald-900/60 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
