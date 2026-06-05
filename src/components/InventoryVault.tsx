import React, { useState } from "react";
import { 
  Lock, 
  LockKeyhole, 
  User, 
  Settings as SettingsIcon, 
  CheckCircle,
  PlusCircle, 
  Search, 
  Sliders, 
  Filter, 
  Calendar, 
  TrendingUp, 
  Activity, 
  AlertTriangle,
  FileSpreadsheet,
  X,
  RefreshCw,
  Cpu
} from "lucide-react";

// Crop item interface representing the inventory vault data
interface VaultItem {
  id: string;
  name: string;
  type: "lavender" | "ginseng";
  premium: boolean;
  aged: boolean;
  quantity: number;
  harvestDate: string;
  sensorStatus: "Active" | "Alert";
  zone: string;
  shelf: string;
  temperature: number;
  humidity: number;
  phValue: number;
  purity: number;
  serialNumber: string;
  qualityScore: number;
}

// Inline glowing Lavender SVG asset
const LavenderSvg = ({ premium = false }) => (
  <div className="relative w-full h-40 flex items-center justify-center overflow-hidden rounded-xl bg-slate-950/40 border border-purple-500/10 transition group-hover:border-purple-500/30">
    {/* Ambient radial color background */}
    <div className={`absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.12)_0%,transparent_70%)] ${premium ? 'animate-pulse' : ''}`} />
    
    <svg width="100" height="150" viewBox="0 0 120 180" className="relative z-10 drop-shadow-[0_0_15px_rgba(192,132,252,0.45)]">
      <defs>
        <linearGradient id="lavenderGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#9333ea" />
          <stop offset="60%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#e9d5ff" />
        </linearGradient>
        <linearGradient id="premiumGlow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="50%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <g>
        {/* Main stem */}
        <path d="M 60,165 L 60,35" stroke="#7e22ce" strokeWidth="2.5" strokeLinecap="round" />
        
        {/* Leaves */}
        <path d="M 60,140 Q 38,135 32,120 Q 50,130 60,140" fill="#10b981" opacity="0.8" />
        <path d="M 60,140 Q 82,135 88,120 Q 70,130 60,140" fill="#10b981" opacity="0.8" />
        <path d="M 60,115 Q 42,110 38,95 Q 52,105 60,115" fill="#059669" opacity="0.85" />
        <path d="M 60,115 Q 78,110 82,95 Q 68,105 60,115" fill="#059669" opacity="0.85" />
        
        {/* Stacked floral clusters */}
        {/* Flower Row 1 */}
        <g fill={premium ? "url(#premiumGlow)" : "url(#lavenderGrad)"}>
          <path d="M 60,110 C 44,106 44,88 60,94 C 76,88 76,106 60,110 Z" />
          {/* Flower Row 2 */}
          <path d="M 60,92 C 46,88 46,72 60,78 C 74,72 74,88 60,92 Z" />
          {/* Flower Row 3 */}
          <path d="M 60,74 C 48,70 48,56 60,61 C 72,56 72,70 60,74 Z" />
          {/* Flower Row 4 */}
          <path d="M 60,56 C 50,52 50,40 60,45 C 70,40 70,52 60,56 Z" />
        </g>
        
        {/* High-glow terminal buds */}
        <circle cx="60" cy="35" r="4.5" fill={premium ? "#fdf2f8" : "#f3e8ff"} className="animate-pulse" />
        <circle cx="56" cy="28" r="3" fill="#ffffff" />
        <circle cx="64" cy="28" r="3" fill="#ffffff" />

        {/* Small sparkling glow dots for Premium Lavender */}
        {premium && (
          <g fill="#f472b6" opacity="0.8">
            <circle cx="34" cy="100" r="1.5" className="animate-ping" />
            <circle cx="86" cy="80" r="1.5" />
            <circle cx="38" cy="65" r="2" />
            <circle cx="82" cy="50" r="1.5" className="animate-ping" />
          </g>
        )}
      </g>
    </svg>
  </div>
);

// Inline glowing Ginseng SVG asset
const GinsengSvg = ({ aged = false }) => (
  <div className="relative w-full h-40 flex items-center justify-center overflow-hidden rounded-xl bg-slate-950/40 border border-emerald-500/10 transition group-hover:border-emerald-500/30">
    {/* Ambient radial color background */}
    <div className={`absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.12)_0%,transparent_70%)] ${aged ? 'animate-pulse' : ''}`} />
    
    <svg width="100" height="150" viewBox="0 0 120 180" className="relative z-10 drop-shadow-[0_0_15px_rgba(52,211,153,0.4)]">
      <defs>
        <linearGradient id="ginsengGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f0fdf4" />
          <stop offset="40%" stopColor="#a7f3d0" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
        <linearGradient id="agedGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="40%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>
      </defs>
      <g>
        {/* Leaf system on top */}
        <g stroke="#047857" strokeWidth="1">
          {/* Leaf 1 (center) */}
          <path d="M 60,55 Q 60,25 60,20 Q 60,25 60,55" fill={aged ? "#eab308" : "#34d399"} />
          {/* Leaf 2 */}
          <path d="M 60,55 Q 82,35 87,30 Q 75,40 60,55" fill={aged ? "#ca8a04" : "#10b981"} />
          {/* Leaf 3 */}
          <path d="M 60,55 Q 38,35 33,30 Q 45,40 60,55" fill={aged ? "#ca8a04" : "#10b981"} />
          {/* Leaf 4 */}
          <path d="M 60,55 Q 86,50 93,50 Q 76,55 60,55" fill={aged ? "#854d0e" : "#059669"} />
          {/* Leaf 5 */}
          <path d="M 60,55 Q 34,50 27,50 Q 44,55 60,55" fill={aged ? "#854d0e" : "#059669"} />
        </g>
        
        {/* Red flower seed head */}
        <path d="M 60,30 Q 64,12 68,8" stroke="#047857" strokeWidth="1" fill="none" />
        <circle cx="68" cy="8" r="3.5" fill="#ef4444" className="animate-pulse" />
        <circle cx="65" cy="11" r="2.5" fill="#f87171" />

        {/* Thick bifurcated medical-grade root */}
        <path 
          d="M 54,70 Q 66,70 63,90 Q 65,115 50,132 Q 42,148 44,163 M 58,90 Q 50,110 64,132 Q 74,148 76,166" 
          stroke={aged ? "url(#agedGrad)" : "url(#ginsengGrad)"} 
          strokeWidth="7" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          fill="none" 
        />
        
        {/* Small hair branches */}
        <path d="M 46,138 Q 32,148 26,162" stroke={aged ? "#fef08a" : "#a7f3d0"} strokeWidth="1.8" fill="none" />
        <path d="M 66,136 Q 78,148 83,162" stroke={aged ? "#fef08a" : "#a7f3d0"} strokeWidth="1.8" fill="none" />
        
        {/* Fine rootlets and hairs */}
        <path d="M 26,162 Q 22,168 18,175" stroke={aged ? "#eab308" : "#34d399"} strokeWidth="0.8" />
        <path d="M 44,163 Q 41,170 36,177" stroke={aged ? "#ca8a04" : "#10b981"} strokeWidth="0.8" />
        <path d="M 76,166 Q 80,172 83,178" stroke={aged ? "#ca8a04" : "#10b981"} strokeWidth="0.8" />
        <path d="M 83,162 Q 88,168 91,175" stroke={aged ? "#eab308" : "#34d399"} strokeWidth="0.8" />
      </g>
    </svg>
  </div>
);

export default function InventoryVault() {
  // Initial database of harvest stock batches conforming strictly to the image layout
  const [items, setItems] = useState<VaultItem[]>([
    {
      id: "BTCH-001",
      name: "LAVENDER STOCKS",
      type: "lavender",
      premium: false,
      aged: false,
      quantity: 500,
      harvestDate: "2023-10-27",
      sensorStatus: "Active",
      zone: "Alpha-SECURE",
      shelf: "A-12-04",
      temperature: 11.8,
      humidity: 58.4,
      phValue: 6.2,
      purity: 99.85,
      serialNumber: "SN-LAV-808DBB3C-01",
      qualityScore: 94
    },
    {
      id: "BTCH-002",
      name: "GINSENG STOCKS",
      type: "ginseng",
      premium: false,
      aged: false,
      quantity: 120,
      harvestDate: "2023-11-15",
      sensorStatus: "Active",
      zone: "Beta-SECURE",
      shelf: "B-09-11",
      temperature: 12.2,
      humidity: 60.1,
      phValue: 6.5,
      purity: 98.90,
      serialNumber: "SN-GIN-808DBB3C-02",
      qualityScore: 92
    },
    {
      id: "BTCH-003",
      name: "LAVENDER STOCKS (PREMIUM)",
      type: "lavender",
      premium: true,
      aged: false,
      quantity: 250,
      harvestDate: "2023-10-30",
      sensorStatus: "Active",
      zone: "Alpha-SECURE",
      shelf: "A-12-07",
      temperature: 11.5,
      humidity: 59.0,
      phValue: 6.4,
      purity: 99.95,
      serialNumber: "SN-LAV-808DBB3C-03",
      qualityScore: 98
    },
    {
      id: "BTCH-004",
      name: "GINSENG STOCKS (AGED)",
      type: "ginseng",
      premium: false,
      aged: true,
      quantity: 80,
      harvestDate: "2023-11-20",
      sensorStatus: "Active",
      zone: "Delta-MAX-VAULT",
      shelf: "D-01-05",
      temperature: 12.5,
      humidity: 55.2,
      phValue: 6.6,
      purity: 99.70,
      serialNumber: "SN-GIN-808DBB3C-04",
      qualityScore: 99
    },
    {
      id: "BTCH-005",
      name: "LAVENDER STOCKS (PREMIUM)",
      type: "lavender",
      premium: true,
      aged: false,
      quantity: 500,
      harvestDate: "2023-10-27",
      sensorStatus: "Active",
      zone: "Alpha-SECURE",
      shelf: "A-12-05",
      temperature: 11.6,
      humidity: 58.2,
      phValue: 6.3,
      purity: 99.96,
      serialNumber: "SN-LAV-808DBB3C-05",
      qualityScore: 97
    },
    {
      id: "BTCH-006",
      name: "GINSENG STOCKS (AGED)",
      type: "ginseng",
      premium: false,
      aged: true,
      quantity: 120,
      harvestDate: "2023-11-15",
      sensorStatus: "Active",
      zone: "Delta-MAX-VAULT",
      shelf: "D-01-08",
      temperature: 12.4,
      humidity: 56.1,
      phValue: 6.5,
      purity: 99.82,
      serialNumber: "SN-GIN-808DBB3C-06",
      qualityScore: 98
    },
    {
      id: "BTCH-007",
      name: "LAVENDER STOCKS (PREMIUM)",
      type: "lavender",
      premium: true,
      aged: false,
      quantity: 250,
      harvestDate: "2023-10-30",
      sensorStatus: "Active",
      zone: "Alpha-SECURE",
      shelf: "A-12-09",
      temperature: 11.7,
      humidity: 59.1,
      phValue: 6.3,
      purity: 99.98,
      serialNumber: "SN-LAV-808DBB3C-07",
      qualityScore: 99
    },
    {
      id: "BTCH-008",
      name: "GINSENG STOCKS (AGED)",
      type: "ginseng",
      premium: false,
      aged: true,
      quantity: 80,
      harvestDate: "2023-11-20",
      sensorStatus: "Active",
      zone: "Delta-MAX-VAULT",
      shelf: "D-01-12",
      temperature: 12.6,
      humidity: 55.6,
      phValue: 6.7,
      purity: 99.78,
      serialNumber: "SN-GIN-808DBB3C-08",
      qualityScore: 96
    }
  ]);

  // States
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<"all" | "lavender" | "ginseng">("all");
  const [filterQuality, setFilterQuality] = useState<"all" | "premium" | "aged">("all");
  const [selectedBatch, setSelectedBatch] = useState<VaultItem | null>(null);
  
  // Create state for adding a batch
  const [showAddModal, setShowAddModal] = useState(false);
  const [newBatchName, setNewBatchName] = useState("");
  const [newBatchType, setNewBatchType] = useState<"lavender" | "ginseng">("lavender");
  const [newQuantity, setNewQuantity] = useState(150);
  const [newHarvestDate, setNewHarvestDate] = useState("2026-06-05");
  const [newPremium, setNewPremium] = useState(false);
  const [newAged, setNewAged] = useState(false);
  
  // Security lock system state
  const [vaultLocked, setVaultLocked] = useState(true);
  const [isSealing, setIsSealing] = useState(false);
  const [ambientCarbonPurity, setAmbientCarbonPurity] = useState(99.94);
  const [isRecalculating, setIsRecalculating] = useState(false);

  // Search/Filter operations logic
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.serialNumber.toLowerCase().includes(search.toLowerCase()) ||
                          item.shelf.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "all" ? true : item.type === filterType;
    const matchesQuality = filterQuality === "all" ? true :
                           filterQuality === "premium" ? item.premium :
                           filterQuality === "aged" ? item.aged : true;
    return matchesSearch && matchesType && matchesQuality;
  });

  // Handle adding a new item
  const handleAddBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBatchName.trim()) return;

    const formattedName = `${newBatchName.trim().toUpperCase()} ${newPremium ? '(PREMIUM)' : ''} ${newAged ? '(AGED)' : ''}`.trim();
    
    const newId = `BTCH-00${items.length + 1}`;
    const generatedBatch: VaultItem = {
      id: newId,
      name: formattedName,
      type: newBatchType,
      premium: newPremium,
      aged: newAged,
      quantity: newQuantity,
      harvestDate: newHarvestDate,
      sensorStatus: "Active",
      zone: newBatchType === "lavender" ? "Alpha-SECURE" : "Beta-SECURE",
      shelf: `${newBatchType === "lavender" ? 'A' : 'B'}-12-${Math.floor(Math.random() * 20 + 20)}`,
      temperature: newBatchType === "lavender" ? 11.5 + Math.random() : 12.0 + Math.random(),
      humidity: 55 + Math.floor(Math.random() * 8),
      phValue: 6.0 + parseFloat((Math.random() * 0.9).toFixed(1)),
      purity: 99.7 + parseFloat((Math.random() * 0.2).toFixed(2)),
      serialNumber: `SN-${newBatchType === "lavender" ? 'LAV' : 'GIN'}-808DBB3C-0${items.length + 1}`,
      qualityScore: 90 + Math.floor(Math.random() * 10)
    };

    setItems([...items, generatedBatch]);
    setShowAddModal(false);
    // Reset inputs
    setNewBatchName("");
    setNewPremium(false);
    setNewAged(false);
    setNewQuantity(150);
  };

  // Toggle secure lock
  const handleToggleVaultSeal = () => {
    setIsSealing(true);
    setTimeout(() => {
      setVaultLocked(!vaultLocked);
      setIsSealing(false);
    }, 1800);
  };

  // Trigger telemetry recall
  const handleTelemetryRecalculate = () => {
    setIsRecalculating(true);
    setTimeout(() => {
      setAmbientCarbonPurity(99.90 + Math.random() * 0.09);
      setItems(prev => prev.map(item => ({
        ...item,
        temperature: item.temperature + (Math.random() * 0.4 - 0.2),
        humidity: item.humidity + (Math.random() * 0.6 - 0.3)
      })));
      setIsRecalculating(false);
    }, 1200);
  };

  return (
    <div className="bg-[#021f14]/40 border border-emerald-900/30 rounded-2xl p-6 text-white flex flex-col gap-6 shadow-2xl relative" id="herbal-inventory-gated-suite">
      
      {/* GLOWING AMBIENT EFFECTS */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      {/* COMPONENT HEADER ALIGNED WITH THE USER'S PROVIDED SCREENSHOT DISPLAY */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-b border-emerald-900/40 pb-5 gap-4" id="inventory-header-panel">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-black relative shadow-lg shadow-emerald-500/5">
            <Lock className="w-5 h-5 animate-pulse-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-emerald-400 tracking-widest font-bold uppercase bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-900/40">
                RESERVE CRYPTO-BOTANIQUE
              </span>
              <span className={`w-2 h-2 rounded-full ${vaultLocked ? 'bg-emerald-400' : 'bg-amber-400'} animate-ping`} />
            </div>
            <h3 className="text-lg font-black tracking-tight text-white uppercase mt-0.5 flex items-center gap-1.5 font-sans">
              High-Value Herbal Inventory Vault
            </h3>
          </div>
        </div>

        {/* Action controls & secure stats toggle */}
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={handleTelemetryRecalculate}
            disabled={isRecalculating}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-emerald-800/60 bg-emerald-950/20 hover:bg-emerald-950/40 text-emerald-300 font-mono text-xs font-bold transition duration-200 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRecalculating ? 'animate-spin' : ''}`} />
            <span>{isRecalculating ? "Calibration..." : "Analyser Capteurs"}</span>
          </button>

          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-emerald-500 hover:bg-emerald-405 text-emerald-950 font-bold text-xs px-3.5 py-1.8 rounded-xl transition duration-200 cursor-pointer shadow-md shadow-emerald-500/10 flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Nouveau Lot</span>
          </button>

          <div className="flex items-center gap-1.5 bg-emerald-950/50 border border-emerald-900 px-3 py-1.5 rounded-xl select-none text-xs">
            <LockKeyhole className={`w-3.5 h-3.5 ${vaultLocked ? "text-emerald-400" : "text-amber-400"}`} />
            <span className="text-zinc-400 font-mono font-bold uppercase">Status:</span>
            <span className={`font-mono font-black ${vaultLocked ? "text-emerald-400" : "text-amber-400"}`}>
              {vaultLocked ? "COFFRE DÉFENSIF" : "DÉVERROUILLÉ"}
            </span>
          </div>
        </div>
      </div>

      {/* METRICS SUMMARY BAR */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-950/40 border border-emerald-900/30">
        <div className="flex flex-col gap-0.5 border-r border-emerald-900/30">
          <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-mono font-bold">Volume Total de Lavande</span>
          <span className="text-xl font-black text-white">{items.filter(i => i.type === "lavender").reduce((acc, current) => acc + current.quantity, 0)} kg</span>
          <span className="text-[9px] text-purple-300/60">4 zones thermo-régulées</span>
        </div>
        <div className="flex flex-col gap-0.5 border-r border-emerald-900/30 md:pl-4">
          <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-mono font-bold">Volume Total de Ginseng</span>
          <span className="text-xl font-black text-white">{items.filter(i => i.type === "ginseng").reduce((acc, current) => acc + current.quantity, 0)} kg</span>
          <span className="text-[9px] text-amber-300/60">3 dômes cryptés de sûreté</span>
        </div>
        <div className="flex flex-col gap-0.5 border-r border-emerald-900/30 md:pl-4">
          <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-mono font-bold">Générateurs d'Azote</span>
          <span className="text-xl font-black text-emerald-400">99.94%</span>
          <span className="text-[9px] text-emerald-500/60">Filtres HEPA (ISO Cla-5)</span>
        </div>
        <div className="flex flex-col gap-0.5 md:pl-4">
          <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-mono font-bold">Intégrité d'Audit</span>
          <span className="text-xl font-black text-sky-400">SOC-2 Type II</span>
          <span className="text-[9px] text-emerald-500/60">Signature physique validée</span>
        </div>
      </div>

      {/* QUICK SEARCH & FILTERS CONTROLS */}
      <div className="flex flex-col lg:flex-row items-stretch justify-between gap-4 bg-[#031d11]/80 p-3.5 rounded-xl border border-emerald-900/30">
        <div className="flex-1 flex flex-col md:flex-row items-center gap-3">
          
          {/* SEARCH COMPONENT */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-emerald-400/60 absolute left-3 top-2.5" />
            <input 
              type="text"
              placeholder="Rechercher par nom, SN ou étagère..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950/60 border border-emerald-900/40 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50 transition font-mono"
            />
          </div>

          {/* TYPE CLASSIFIER CONTROLS */}
          <div className="flex items-center gap-1 bg-slate-950/60 p-1 rounded-xl border border-emerald-900/40 w-full md:w-auto overflow-x-auto shrink-0">
            <button
              onClick={() => setFilterType("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${filterType === "all" ? 'bg-emerald-500 text-emerald-950' : 'text-zinc-400 hover:text-white'}`}
            >
              Tous
            </button>
            <button
              onClick={() => setFilterType("lavender")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${filterType === "lavender" ? 'bg-purple-600 text-white' : 'text-purple-300 hover:text-white'}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              Lavender ({items.filter(i => i.type === "lavender").length})
            </button>
            <button
              onClick={() => setFilterType("ginseng")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${filterType === "ginseng" ? 'bg-emerald-600 text-white' : 'text-emerald-300 hover:text-white'}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Ginseng ({items.filter(i => i.type === "ginseng").length})
            </button>
          </div>
        </div>

        {/* QUALITY GRADES CLASSIFIERS */}
        <div className="flex items-center gap-2 overflow-x-auto shrink-0">
          <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase hidden xl:inline">Trier Classification:</span>
          <div className="flex items-center gap-1 bg-slate-950/40 p-1 rounded-xl border border-emerald-950">
            <button
              onClick={() => setFilterQuality("all")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${filterQuality === "all" ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-800' : 'text-zinc-450 hover:text-white'}`}
            >
              Tout
            </button>
            <button
              onClick={() => setFilterQuality("premium")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${filterQuality === "premium" ? 'bg-purple-950/60 text-purple-300 border border-purple-800' : 'text-zinc-450 hover:text-white'}`}
            >
              Premium Unique
            </button>
            <button
              onClick={() => setFilterQuality("aged")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${filterQuality === "aged" ? 'bg-amber-950/60 text-amber-300 border border-amber-800' : 'text-zinc-450 hover:text-white'}`}
            >
              Aged / Rares
            </button>
          </div>
        </div>
      </div>

      {/* PRIMARY HERBAL STOCK CARDS GRID - REPLICATING THE PROVIDED DESIGN SCREENSHOT */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="herbal-vault-cards-grid">
        {filteredItems.map((item) => {
          return (
            <div 
              key={item.id}
              onClick={() => setSelectedBatch(item)}
              className="bg-[#031d12]/90 border border-emerald-500/20 rounded-2xl p-4.5 flex flex-col gap-4 hover:border-emerald-500/50 transition-all duration-300 group cursor-pointer hover:shadow-xl hover:shadow-emerald-500/5 hover:-translate-y-1 relative"
              id={`vault-item-${item.id}`}
            >
              {/* Glow indicator at the cards corners depending on crop type */}
              <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full blur-xs ${item.premium ? 'bg-purple-400 animate-pulse' : (item.aged ? 'bg-amber-400 animate-pulse' : 'hidden')}`} />

              {/* Stack illustration visually rendering Lavender vs Ginseng with dynamic glowing filter */}
              {item.type === "lavender" ? (
                <LavenderSvg premium={item.premium} />
              ) : (
                <GinsengSvg aged={item.aged} />
              )}

              {/* Title representation with bold letter spacing matching the photo exactly */}
              <div className="text-center">
                <h4 className="font-sans font-bold text-[12.5px] tracking-wider text-slate-100 uppercase group-hover:text-emerald-400 transition-colors duration-200">
                  {item.name}
                </h4>
              </div>

              {/* Metrics block exactly as in the photo */}
              <div className="flex flex-col divide-y divide-emerald-950 text-xs mt-1">
                {/* Quantity Row */}
                <div className="flex justify-between items-center py-2.2 text-emerald-350/90 font-medium">
                  <span className="text-zinc-400 text-[11px] font-sans">Quantity:</span>
                  <span className="text-white font-mono font-bold">{item.quantity} kg</span>
                </div>
                {/* Harvest Date Row */}
                <div className="flex justify-between items-center py-2.2 text-emerald-350/90 font-medium">
                  <span className="text-zinc-400 text-[11px] font-sans">Harvest Date:</span>
                  <span className="text-white font-mono font-bold">{item.harvestDate}</span>
                </div>
                {/* Link Status Row */}
                <div className="flex justify-between items-center py-2.2 text-emerald-350/90 font-medium">
                  <span className="text-zinc-400 text-[11px] font-sans">Sensor-Link Status:</span>
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold font-mono">
                    <span>Active</span>
                    <CheckCircle className="w-4 h-4 text-emerald-400 fill-emerald-500/10 shrink-0" />
                  </div>
                </div>
              </div>

              {/* Premium micro status details (appears on hover) */}
              <div className="flex justify-between items-center mt-1 pt-1.5 border-t border-emerald-900/20 text-[10px] text-emerald-500/70 font-mono font-bold uppercase">
                <span>{item.id}</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-950/40">{item.shelf}</span>
              </div>
            </div>
          );
        })}

        {/* Empty placeholder view should filters return 0 matching items */}
        {filteredItems.length === 0 && (
          <div className="col-span-full py-20 rounded-2xl border border-dashed border-emerald-900/40 bg-slate-950/20 text-center flex flex-col items-center justify-center gap-3">
            <AlertTriangle className="w-10 h-10 text-amber-500/80 animate-bounce" />
            <div>
              <p className="text-sm font-bold text-white">Aucun lot de culture identifié</p>
              <p className="text-xs text-zinc-400 mt-1">Ajustez vos filtres ou lancez un scan de recalibration système</p>
            </div>
            <button 
              onClick={() => { setSearch(""); setFilterType("all"); setFilterQuality("all"); }}
              className="mt-2 text-xs text-emerald-400 hover:text-emerald-300 underline underline-offset-4 cursor-pointer"
            >
              Réinitialiser les verrous de recherche
            </button>
          </div>
        )}
      </div>

      {/* INVENTORY SUITE FOOTER ALIGNED WITH THE USER'S ATTESTED LOGOS AND LABELS */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-t border-emerald-900/30 pt-5 mt-4 gap-4" id="inventory-compliancy-footer-block">
        <div className="flex items-center gap-2 text-[10px] text-emerald-500/60 font-mono font-bold uppercase">
          <Cpu className="w-4 h-4 text-emerald-500" />
          <span>Contrôle thermique centralisé via protocole TLS v1.3 conforme ISO/CEI 27001</span>
        </div>

        {/* COMPLIANCE CERTIFICATE SHIELD BADGES INSIDE VAULT FOOTER */}
        <div className="flex items-center gap-4 text-right">
          
          {/* SOC 2 Badges */}
          <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950/40 border border-[#0d9488]/20 select-none shadow-sm shadow-[#0d9488]/5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-sky-450 to-teal-500 flex items-center justify-center font-mono text-[9px] font-black text-slate-950">
              SOC
            </div>
            <div className="text-left font-sans">
              <span className="block text-[8px] uppercase text-sky-400/85 font-black tracking-widest leading-none">Security</span>
              <span className="block text-[11px] font-black text-white uppercase leading-none mt-1">SOC 2 Certified</span>
            </div>
          </div>

          {/* ISO 27001 Compliance Badge */}
          <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950/40 border border-emerald-900/40 select-none shadow-sm shadow-emerald-500/5">
            <div className="w-7 h-7 rounded-full bg-[#052e16] border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Lock className="w-3.5 h-3.5" />
            </div>
            <div className="text-left font-sans">
              <span className="block text-[8px] uppercase text-emerald-400/85 font-black tracking-widest leading-none">ISO 27001</span>
              <span className="block text-[11px] font-black text-white uppercase leading-none mt-1">ISO Compliance</span>
            </div>
          </div>

        </div>
      </div>

      {/* INTERACTIVE CROP DETAILS DRAWER MODAL OVERLAY */}
      {selectedBatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#02180f] border border-emerald-500/45 rounded-2xl p-6 max-w-lg w-full text-white relative shadow-2xl animate-scale-up" id="batch-inspection-modal">
            
            {/* Close button modal overlay */}
            <button 
              onClick={() => setSelectedBatch(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-emerald-900/30 text-zinc-400 hover:text-white transition duration-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5 border-b border-emerald-900/40 pb-4">
              <div className={`p-2.5 rounded-xl ${selectedBatch.type === 'lavender' ? 'bg-purple-950/40 border border-purple-800/30 text-purple-400' : 'bg-emerald-950/40 border border-emerald-800/30 text-emerald-400'}`}>
                {selectedBatch.type === 'lavender' ? <Activity className="w-5 h-5 animate-pulse" /> : <TrendingUp className="w-5 h-5 animate-pulse" />}
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest block bg-emerald-950/30 border border-emerald-900 px-2 py-0.5 rounded w-max">
                  {selectedBatch.id} // SECURE SHELF
                </span>
                <h4 className="text-base font-black text-white tracking-tight mt-1">
                  {selectedBatch.name}
                </h4>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 my-5">
              <div className="p-3 bg-slate-950/50 rounded-xl border border-emerald-900/30">
                <span className="text-[10px] text-zinc-400 block font-mono">Emplacement (Coordinate)</span>
                <span className="text-sm font-black text-white block mt-0.5 font-mono">{selectedBatch.shelf}</span>
                <span className="text-[9px] text-emerald-550 block font-mono mt-0.5 uppercase">{selectedBatch.zone}</span>
              </div>
              <div className="p-3 bg-slate-950/50 rounded-xl border border-emerald-900/30">
                <span className="text-[10px] text-zinc-400 block font-mono">Contrôle de Pureté</span>
                <span className="text-sm font-black text-emerald-350 block mt-0.5 font-mono">{selectedBatch.purity}%</span>
                <span className="text-[9px] text-zinc-500 block font-mono mt-0.5">Note de Sûreté: {selectedBatch.qualityScore}/100</span>
              </div>
            </div>

            {/* REAL-TIME ENVIRO CAPTURE GRAPHICS */}
            <div className="p-4 bg-slate-950/80 rounded-xl border border-emerald-900/30 flex flex-col gap-3">
              <h5 className="text-[11px] font-mono text-emerald-400 font-bold uppercase tracking-wider flex items-center justify-between">
                <span>Mesures Actuelles Atmosphériques</span>
                <span className="text-[9px] text-emerald-500 animate-pulse">● LIVE</span>
              </h5>
              
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-lg bg-emerald-950/10 border border-emerald-900/20">
                  <span className="block text-[9px] text-zinc-400">Température</span>
                  <span className="text-base font-black text-white block mt-0.5 font-mono">{selectedBatch.temperature.toFixed(1)} °C</span>
                  <span className="text-[8px] text-emerald-500 font-mono italic">Target: 12.0°C</span>
                </div>
                <div className="p-2 rounded-lg bg-emerald-950/10 border border-emerald-900/20">
                  <span className="block text-[9px] text-zinc-400">Humidité Rel</span>
                  <span className="text-base font-black text-white block mt-0.5 font-mono">{selectedBatch.humidity.toFixed(1)} %</span>
                  <span className="text-[8px] text-emerald-500 font-mono italic">Target: 60.0%</span>
                </div>
                <div className="p-2 rounded-lg bg-emerald-950/10 border border-emerald-900/20">
                  <span className="block text-[9px] text-zinc-400">Acidité (pH)</span>
                  <span className="text-base font-black text-white block mt-0.5 font-mono">{selectedBatch.phValue} pH</span>
                  <span className="text-[8px] text-purple-400 font-mono italic">Optimal</span>
                </div>
              </div>
              
              {/* Mini SVG graph wave to represent sensors metrics shifts */}
              <div className="mt-2 h-16 w-full bg-slate-950 border border-emerald-950 rounded p-1 flex items-end">
                <svg viewBox="0 0 100 30" width="100%" height="100%" preserveAspectRatio="none">
                  <path d="M0,15 Q15,5 30,12 T60,8 T90,20 L100,15" fill="none" stroke="#10b981" strokeWidth="1.5" />
                  <path d="M0,20 Q20,10 40,25 T80,15 T100,12" fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
                </svg>
              </div>
            </div>

            {/* AUDIT LOG IN THE CHIP */}
            <div className="my-4 text-xs font-mono text-zinc-400 bg-slate-950/40 p-3 rounded-xl border border-emerald-900/20 flex flex-col gap-1">
              <div className="text-white font-bold text-[10px] uppercase tracking-wide flex justify-between">
                <span>Signature Hash Cryptologique</span>
                <span className="text-emerald-400 text-[9px]">VALIDATION TOTALE</span>
              </div>
              <p className="text-[10px] leading-tight truncate text-emerald-300 font-bold mt-1">Ref: {selectedBatch.serialNumber}</p>
              <p className="text-[10px] leading-tight text-neutral-450 truncate font-mono">Enc_Key: SHA256-808DBB3C105B4982A4F04D06DF97FD72</p>
            </div>

            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => setSelectedBatch(null)}
                className="flex-1 bg-emerald-950/50 hover:bg-emerald-900/30 border border-emerald-800/60 text-emerald-300 font-bold text-xs py-2 px-4 rounded-xl transition duration-200 cursor-pointer"
              >
                Fermer Diagnostic
              </button>
              <button 
                onClick={() => {
                  setItems(prev => prev.map(item => {
                    if (item.id === selectedBatch.id) {
                      return { ...item, quantity: item.quantity + 10 };
                    }
                    return item;
                  }));
                  setSelectedBatch(prev => prev ? { ...prev, quantity: prev.quantity + 10 } : null);
                }}
                className="bg-emerald-500 hover:bg-emerald-405 text-emerald-950 font-bold text-xs py-2 px-4 rounded-xl transition duration-200 cursor-pointer shadow-md shadow-emerald-500/10"
              >
                + Ajouter 10 kg
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD BATCH MODAL OVERLAY */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xs animate-fade-in">
          <form 
            onSubmit={handleAddBatch}
            className="bg-[#01140e] border border-emerald-500/40 rounded-2xl p-6 max-w-md w-full text-white relative shadow-2xl animate-scale-up" id="bulk-registration-form"
          >
            <button 
              type="button"
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-emerald-900/40 text-zinc-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h4 className="text-base font-black text-white tracking-tight border-b border-emerald-900/40 pb-3 uppercase flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-emerald-400" />
              <span>Enregistrement Stock Herbes</span>
            </h4>

            <div className="flex flex-col gap-4 my-4 text-xs font-mono">
              <div>
                <label className="block text-zinc-400 font-bold mb-1.5 uppercase tracking-wide">Nom de Référence:</label>
                <input 
                  type="text"
                  required
                  placeholder="EX: Lavender Stocks Delta-1"
                  value={newBatchName}
                  onChange={(e) => setNewBatchName(e.target.value)}
                  className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-4 py-2.5 text-xs text-white uppercase focus:outline-none focus:border-emerald-500/50 transition font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 font-bold mb-1.5 uppercase tracking-wide">Type d'Herbe:</label>
                  <select
                    value={newBatchType}
                    onChange={(e: any) => setNewBatchType(e.target.value)}
                    className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-550 transition font-mono"
                  >
                    <option value="lavender">Lavender (Lavande)</option>
                    <option value="ginseng">Ginseng</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 font-bold mb-1.5 uppercase tracking-wide">Poids Initial (kg):</label>
                  <input 
                    type="number"
                    required
                    min={10}
                    max={1000}
                    value={newQuantity}
                    onChange={(e) => setNewQuantity(parseInt(e.target.value))}
                    className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-550 transition font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 font-bold mb-1.5 uppercase tracking-wide">Date de Récolte:</label>
                <input 
                  type="date"
                  required
                  value={newHarvestDate}
                  onChange={(e) => setNewHarvestDate(e.target.value)}
                  className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-550 transition font-mono"
                />
              </div>

              <div className="flex flex-col gap-2 p-3 bg-slate-950 border border-emerald-900/60 rounded-xl mt-1">
                <label className="flex items-center gap-2 cursor-pointer font-sans text-xs">
                  <input 
                    type="checkbox"
                    checked={newPremium}
                    onChange={(e) => {
                      setNewPremium(e.target.checked);
                      if (e.target.checked) setNewAged(false);
                    }}
                    className="rounded border-emerald-900 text-emerald-500 focus:ring-emerald-500 h-4 w-4"
                  />
                  <div>
                    <span className="font-bold text-white block uppercase text-[10px]">Classification Premium</span>
                    <span className="text-[9px] text-zinc-400 leading-none">Sélection de haute intensité aromatique</span>
                  </div>
                </label>

                <label className="flex items-center gap-2 cursor-pointer pt-2 border-t border-emerald-900/30 mt-1 font-sans text-xs">
                  <input 
                    type="checkbox"
                    checked={newAged}
                    onChange={(e) => {
                      setNewAged(e.target.checked);
                      if (e.target.checked) setNewPremium(false);
                    }}
                    className="rounded border-emerald-900 text-emerald-500 focus:ring-emerald-500 h-4 w-4"
                  />
                  <div>
                    <span className="font-bold text-white block uppercase text-[10px]">Classification Aged (Vieilli Réf)</span>
                    <span className="text-[9px] text-zinc-400 leading-none">Vieillissement contrôlé en conditions d'azote</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button 
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 bg-emerald-950/40 hover:bg-emerald-900/20 border border-emerald-900 text-white font-bold text-xs py-2 px-4 rounded-xl transition cursor-pointer"
              >
                Annuler
              </button>
              <button 
                type="submit"
                className="flex-1 bg-emerald-500 hover:bg-emerald-405 text-emerald-950 font-bold text-xs py-2 px-4 rounded-xl transition cursor-pointer shadow-md shadow-emerald-500/10"
              >
                Sceller le Lot d'Herbe
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
