import React, { useState, useEffect } from "react";
import { 
  Shield, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Play, 
  RefreshCw, 
  PlusCircle, 
  Check, 
  HelpCircle, 
  Eye, 
  Thermometer, 
  Sliders, 
  Lock, 
  LockOpen,
  ChevronRight, 
  Info,
  Layers,
  MapPin,
  ListTodo,
  TrendingUp,
  Battery,
  Database,
  Search,
  Bell,
  Sparkles,
  Zap
} from "lucide-react";

interface Incident {
  id: string;
  source: string;
  description: string;
  severity: "High" | "Medium";
  timestamp: string;
  status: "Active" | "Mitigated";
}

interface ActivityItem {
  id: string;
  title: string;
  time: string;
  type: "info" | "success" | "warning";
}

export default function ExecutiveDashboard() {
  // --- REAL-TIME TIME CLOCK ---
  const [currentTime, setCurrentTime] = useState("October 26, 2024 - 10:30:00 AM UTC");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      // Format to look exactly like the screenshot with optional real-time updates
      const options: Intl.DateTimeFormatOptions = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit', 
        timeZoneName: 'short' 
      };
      setCurrentTime(now.toLocaleDateString('en-US', options));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // --- COMPLIANCE SCORE LOGIC ---
  const [complianceScore, setComplianceScore] = useState(94);
  const [showComplianceControls, setShowComplianceControls] = useState(false);
  const [checklist, setChecklist] = useState([
    { id: "soc2_mfa", text: "Multi-Factor Authentication on root accounts", met: true },
    { id: "soc2_logs", text: "Encryption of audit logs in Cold Vault", met: true },
    { id: "soc2_dr", text: "Simulated Disaster Recovery test completed", met: true },
    { id: "soc2_encrypt", text: "Database AES-256 flight encryption status", met: true },
    { id: "soc2_isolation", text: "Isolation of Research Lab neural channels", met: false }, // Clicking toggle raises score to 100% !
    { id: "soc2_access", text: "Quarterly RBAC permissions attestation review", met: true }
  ]);

  const handleChecklistToggle = (id: string) => {
    const updated = checklist.map(item => {
      if (item.id === id) {
        return { ...item, met: !item.met };
      }
      return item;
    });
    setChecklist(updated);
    
    // Dynamic math for score
    const metCount = updated.filter(i => i.met).length;
    const scoreVal = Math.round((metCount / updated.length) * 100);
    setComplianceScore(scoreVal);
    pushActivity(`Compliance requirement altered. Current score: ${scoreVal}%`, "info");
  };

  // --- DYNAMIC ACTIVE SENSORS STATE ---
  const [activeSensorsCount, setActiveSensorsCount] = useState(3842);
  const [mockSensorsAdded, setMockSensorsAdded] = useState(12);

  // --- CRITICAL INCIDENTS STATE ---
  const [incidents, setIncidents] = useState<Incident[]>([
    { id: "inc-1", source: "Processing Unit Beta", description: "Extreme core temperature delta detected", severity: "High", timestamp: "10:15 AM", status: "Active" },
    { id: "inc-2", source: "Greenhouse A", description: "Unauthorized access door sensor telemetry bypassed", severity: "High", timestamp: "09:42 AM", status: "Active" },
    { id: "inc-3", source: "Perimeter Fence North", description: "Laser barrier minor signal degradation", severity: "Medium", timestamp: "09:30 AM", status: "Active" },
    { id: "inc-4", source: "IoT Gateway Zone 2", description: "Anomalous connection burst detected", severity: "Medium", timestamp: "08:15 AM", status: "Active" },
    { id: "inc-5", source: "Research Lab C", description: "Blower backup battery automatic activation", severity: "Medium", timestamp: "08:10 AM", status: "Active" },
    { id: "inc-6", source: "Processing Unit Alpha", description: "Pressure relief valve vibration bypass", severity: "Medium", timestamp: "07:55 AM", status: "Active" },
    { id: "inc-7", source: "Hangar Access Road", description: "Network port continuous authentication failure", severity: "Medium", timestamp: "07:40 AM", status: "Active" },
    { id: "inc-8", source: "Water Inflow Main", description: "PH meter baseline sensor telemetry failure", severity: "Medium", timestamp: "07:22 AM", status: "Active" }
  ]);

  const activeIncidents = incidents.filter(i => i.status === "Active");
  const criticalCount = activeIncidents.length;
  const highSeverityCount = activeIncidents.filter(i => i.severity === "High").length;
  const mediumSeverityCount = activeIncidents.filter(i => i.severity === "Medium").length;

  const [showIncidentModal, setShowIncidentModal] = useState(false);

  const resolveIncident = (id: string, description: string) => {
    setIncidents(prev => prev.map(inc => {
      if (inc.id === id) {
        return { ...inc, status: "Mitigated" };
      }
      return inc;
    }));
    pushActivity(`Mitigated alert [${id}]: ${description}`, "success");
  };

  const resolveAllIncidents = () => {
    setIncidents(prev => prev.map(inc => ({ ...inc, status: "Mitigated" })));
    pushActivity("All active critical incidents successfully acknowledged & mitigated by CISO.", "success");
    triggerToast("Emergency HUD system purged of all active alerts.");
  };

  // --- RECENT ACTIVITIES TIMELINE ---
  const [activities, setActivities] = useState<ActivityItem[]>([
    { id: "act-1", title: "Admin User Login", time: "10:15 AM", type: "info" },
    { id: "act-2", title: "Firmware Update Completed", time: "08:45 AM", type: "success" },
    { id: "act-3", title: "New Compliance Report Generated", time: "08:00 AM", type: "success" },
  ]);

  const pushActivity = (title: string, type: ActivityItem["type"] = "info") => {
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    const newAct: ActivityItem = {
      id: "act-" + Math.random().toString(36).substring(2, 9),
      title,
      time: timeStr,
      type
    };
    setActivities(prev => [newAct, ...prev]);
  };

  // --- ISOMETRIC MAP ZOOM & PAN ENGINE ---
  const [zoomScale, setZoomScale] = useState(1);
  const [hoveredZoneName, setHoveredZoneName] = useState<string | null>(null);
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  // Preset mock zones with real-time variables
  const [zoneStats, setZoneStats] = useState({
    "Greenhouse A": { temp: 24, status: "Secure", detail: "Leaf Canopy sensor normal. Humidity index 64%." },
    "Processing Unit Yellow": { temp: 28, status: "Warning", detail: "Auxiliary vent turbine offline. Temperature climbing." },
    "Processing Unit Red": { temp: 62, status: "Critical", detail: "Alert! High-pressure flow valve bypass triggered on core boiler." },
    "Research Lab Cyan": { temp: 21, status: "Secure", detail: "Cleanroom airlock pressurized. AES-256 neural channel online." },
    "Research Lab Green": { temp: 22, status: "Secure", detail: "Somatic microclimate incubator running perfectly." },
    "Perimeter Fence North": { temp: 18, status: "Warning", detail: "Zone 4 laser barrier alignment report: 88% signal coherence." }
  });

  const handleZoneTelemetriesAdjust = (zone: keyof typeof zoneStats, attribute: "temp", value: number) => {
    setZoneStats(prev => {
      const updatedZ = { ...prev[zone] };
      updatedZ[attribute] = value;
      // Dynamically alter status depending on temp
      if (value > 55) {
        updatedZ.status = "Critical";
      } else if (value > 27) {
        updatedZ.status = "Warning";
      } else {
        updatedZ.status = "Secure";
      }
      return { ...prev, [zone]: updatedZ };
    });
    pushActivity(`Sensor telemetry manual adjustment: ${String(zone)} temperature set to ${value}°C.`, "info");
  };

  // --- DATABASE SERVING FLOW CHARTS (Live sparkling waveform) ---
  const [sparklineData, setSparklineData] = useState<number[]>([25, 30, 22, 38, 35, 45, 52, 40, 58, 62, 45, 50, 42, 60, 55, 68, 72, 60, 75, 70, 85, 80, 82]);
  
  useEffect(() => {
    const chartPulse = setInterval(() => {
      setSparklineData(prev => {
        const nextVal = Math.max(15, Math.min(95, prev[prev.length - 1] + (Math.random() * 16 - 8)));
        return [...prev.slice(1), Math.round(nextVal)];
      });
    }, 1500);
    return () => clearInterval(chartPulse);
  }, []);

  // --- MOCK NOTIFIER HUD ---
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Helper to reboot zone system
  const rebootZoneSystems = (zone: string) => {
    triggerToast(`Initializing remote hard-reboot protocol for ${zone} system controller...`);
    pushActivity(`Dispatched LoRaWAN hardware reset sequence to ${zone}.`, "warning");
    
    // Simulate resolution after 2.5 seconds
    setTimeout(() => {
      triggerToast(`Reboot complete! ${zone} communication restored.`);
      setZoneStats(prev => {
        if (zone in prev) {
          const key = zone as keyof typeof zoneStats;
          return {
            ...prev,
            [key]: {
              ...prev[key],
              temp: 24,
              status: "Secure"
            }
          };
        }
        return prev;
      });
      // Resolve any corresponding active incident dynamically
      if (zone.includes("Processing Unit")) {
        setIncidents(prev => prev.map(inc => {
          if (inc.source.includes("Processing Unit")) {
            return { ...inc, status: "Mitigated" };
          }
          return inc;
        }));
      }
      pushActivity(`${zone} operational variables verified. Telemetry nominal.`, "success");
    }, 2800);
  };

  // SVG Render Calculation helper
  const getDialArc = (percentage: number) => {
    // 180 degree gauge arc calculation
    const radius = 55;
    const circumference = Math.PI * radius; // Half circle arc length
    const offset = circumference - (percentage / 100) * circumference;
    return { circumference, offset };
  };

  const dialArc = getDialArc(complianceScore);

  return (
    <div className="w-full min-h-screen bg-[#070b0e] text-slate-100 flex flex-col relative select-none animate-fade-in font-sans" id="executive-dashboard-hud">
      
      {/* Toast Banner overlay */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-55 flex items-center gap-3.5 bg-emerald-950/95 border border-emerald-400/45 px-5 py-4 rounded-xl shadow-2xl animate-bounce">
          <Sparkles className="w-5 h-5 text-emerald-350 animate-pulse" />
          <span className="text-[12px] font-bold tracking-wide text-emerald-100">{toastMessage}</span>
        </div>
      )}

      {/* --- DASHBOARD HEADER PANEL --- */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-6 border-b border-cyan-950/20">
        <div>
          <h1 className="text-2xl md:text-3.5xl font-black text-white tracking-tight flex items-center gap-2">
            Executive Dashboard
            <span className="text-[9px] bg-cyan-900/30 border border-cyan-400/30 text-cyan-300 font-mono tracking-widest px-2 py-0.5 rounded font-black uppercase">CISO CENTER</span>
          </h1>
          <p className="text-[12px] text-slate-400/80 mt-1 font-semibold flex items-center gap-1.5 leading-none">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            Live ISO-27001 SOC-2 Telemetries for {currentTime}
          </p>
        </div>

        {/* Action controllers matching user preferences */}
        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <button 
            onClick={() => {
              setActiveSensorsCount(prev => prev + 1);
              setMockSensorsAdded(prev => prev + 1);
              pushActivity("New custom LoRaWAN sensor registered on sub-metering channel.", "info");
              triggerToast("IoT Sensor Registered successfully.");
            }}
            className="px-4 py-2 bg-[#0d1f27] hover:bg-[#132d39] text-cyan-350 border border-cyan-500/20 text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-2 shadow-inner"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Monitor</span>
          </button>

          <button 
            onClick={() => {
              pushActivity("Initiated global network path diagnostics bypass test.", "info");
              triggerToast("Analyzing communication paths... All routes 100% integral.");
            }}
            className="p-2 bg-[#0d1f27] hover:bg-[#132d39] text-cyan-350 border border-cyan-500/20 rounded-xl transition cursor-pointer"
            title="Scan System Routing"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* --- UPPER ROW: KPADS GRIDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        
        {/* CARD 1: COMPLIANCE GAUGING OVERALL */}
        <div className="relative bg-[#081115]/65 backdrop-blur-md rounded-2xl border border-cyan-950/50 p-5 flex flex-col gap-4 shadow-xl overflow-hidden min-h-[160px] group transition duration-300 hover:border-cyan-500/20">
          
          <div className="flex justify-between items-center select-none">
            <span className="text-xs font-bold text-slate-400 tracking-wide">Compliance Score</span>
            <button 
              onClick={() => setShowComplianceControls(!showComplianceControls)}
              className="text-slate-400 hover:text-cyan-350 p-1 rounded-lg hover:bg-[#10232d] transition"
              title="Inspect compliance targets"
            >
              <Info className="w-4.5 h-4.5" />
            </button>
          </div>

          <div className="flex items-center gap-6">
            
            {/* Elegant SVG gauge meter */}
            <div className="relative w-28 h-20 flex items-center justify-center shrink-0">
              <svg className="w-28 h-28 transform -rotate-180" viewBox="0 0 120 120">
                {/* Background arc */}
                <circle
                  cx="60"
                  cy="60"
                  r="55"
                  fill="none"
                  stroke="#101e26"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={Math.PI * 55}
                />
                {/* Dynamic foreground progress arc */}
                <circle
                  cx="60"
                  cy="60"
                  r="55"
                  fill="none"
                  stroke="url(#complianceGrad)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={dialArc.circumference}
                  strokeDashoffset={dialArc.offset}
                  className="transition-all duration-1000 ease-out"
                />
                
                {/* SVG gradient definition */}
                <defs>
                  <linearGradient id="complianceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="60%" stopColor="#eab308" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
              {/* Inner score label */}
              <div className="absolute inset-x-0 bottom-4 text-center">
                <span className="text-2.5xl font-black text-white tracking-tight">{complianceScore}%</span>
              </div>
            </div>

            <div className="flex flex-col gap-1 pr-2">
              <span className="text-[12px] font-extrabold text-cyan-300 tracking-wide">SOC 2 Type II / ISO 27001 Compliant</span>
              <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">
                {complianceScore === 100 
                  ? "All rigorous security constraints have been perfectly validated." 
                  : "Requires isolation parameter review on the Research Lab neural node to achieve 100% compliance."}
              </p>
            </div>

          </div>

          {/* Collapsible Interactive compliance requirement checklist */}
          {showComplianceControls && (
            <div className="mt-2 pt-3 border-t border-cyan-950/45 flex flex-col gap-2 bg-[#050b0f] p-3 rounded-lg animate-slide-in">
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest font-mono">SOC-2 controls checklist</span>
              <div className="flex flex-col gap-1.5 mt-1 max-h-[140px] overflow-y-auto pr-1">
                {checklist.map(item => (
                  <button 
                    key={item.id}
                    onClick={() => handleChecklistToggle(item.id)}
                    className="flex items-center justify-between text-left p-1.5 hover:bg-white/5 rounded-md text-[10.5px] transition group-list"
                  >
                    <span className={`pr-1.5 ${item.met ? "text-slate-300" : "text-amber-350 font-bold"}`}>
                      {item.text}
                    </span>
                    {item.met ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* CARD 2: ACTIVE SENSORS DIGITAL MONITOR */}
        <div className="bg-[#081115]/65 backdrop-blur-md rounded-2xl border border-cyan-950/50 p-5 flex flex-col gap-2 shadow-xl overflow-hidden min-h-[160px] relative group transition duration-300 hover:border-cyan-500/20">
          
          <div className="flex justify-between items-center select-none">
            <span className="text-xs font-bold text-slate-400 tracking-wide">Active Sensors</span>
            <span className="text-[10px] text-cyan-400 font-mono tracking-wide font-extrabold px-1.5 bg-cyan-950/60 rounded">LORA M-2-M</span>
          </div>

          {/* Gigantic readout stats */}
          <div className="flex items-end justify-between mt-1">
            <div className="flex flex-col">
              <div className="text-4.5xl font-black text-white leading-none tracking-tight">
                {activeSensorsCount.toLocaleString()}
              </div>
              <span className="text-[11.5px] font-bold text-emerald-400 mt-2 block">
                {mockSensorsAdded} New Devices Added Today
              </span>
            </div>

            {/* Icons indicators panel showing quick category state overview */}
            <div className="flex gap-1.5 bg-[#0e1f26]/60 p-2 border border-cyan-950/45 rounded-xl shrink-0">
              <span className="p-1 text-cyan-300" title="Security visual feeds active"><Eye className="w-3.5 h-3.5" /></span>
              <span className="p-1 text-emerald-300" title="Climate & Humidify checks ok"><Thermometer className="w-3.5 h-3.5" /></span>
              <span className="p-1 text-amber-300" title="Actuators and power gates ok"><Activity className="w-3.5 h-3.5" /></span>
              <span className="p-1 text-[#436475]" title="Neural encryption channel locks on"><Lock className="w-3.5 h-3.5" /></span>
            </div>
          </div>

          <div className="border-t border-cyan-950/30 w-full my-1" />
          
          <div className="text-[10px] text-slate-400/80 leading-relaxed font-semibold">
            All nodes utilize low-latency LoRaWAN networks bound over 128-bit key frames. Click "Add Monitor" to append elements.
          </div>

        </div>

        {/* CARD 3: SECURITY ALERTS EMERGENCY FLASHER */}
        <div 
          className={`rounded-2xl border p-5 flex flex-col gap-2 shadow-xl overflow-hidden min-h-[160px] relative transition duration-500 ${
            criticalCount > 0 
              ? "bg-[#180d0f]/95 border-rose-500/40 shadow-rose-950/15" 
              : "bg-[#081115]/65 border-cyan-950/50"
          }`}
          style={criticalCount > 0 ? {
            boxShadow: "0 0 25px -3px rgba(239, 68, 68, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.05)"
          } : undefined}
        >
          {/* Inner flasher backdrop when incident lives */}
          {criticalCount > 0 && (
            <div className="absolute inset-0 bg-red-950/15 animate-pulse pointer-events-none" />
          )}

          <div className="flex justify-between items-center z-10 select-none">
            <span className="text-xs font-bold text-slate-400 tracking-wide">Security Alerts</span>
            <span className="text-[9px] bg-red-900/20 text-red-400 border border-red-500/30 font-mono tracking-widest px-1.5 rounded font-black uppercase">LIVE SOC-2 FIRES</span>
          </div>

          <div className="flex items-center justify-between gap-2.5 mt-1.5 z-10">
            <div className="flex items-center gap-4">
              <span className={`text-5xl font-black leading-none tracking-tight ${criticalCount > 0 ? "text-rose-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.4)]" : "text-emerald-450"}`}>
                {criticalCount}
              </span>
              <div className="flex flex-col text-left">
                <span className="text-xs font-extrabold text-white">Critical Incidents</span>
                <span className="text-[11.5px] text-slate-400/90 font-semibold mt-0.5">
                  {highSeverityCount} High, {mediumSeverityCount} Medium
                </span>
              </div>
            </div>

            {/* View Details clickable panel */}
            <button
              onClick={() => setShowIncidentModal(true)}
              className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-xs tracking-wider rounded-xl shadow-lg transition-all transform hover:scale-[1.03] cursor-pointer flex items-center gap-1 shrink-0"
            >
              <span>View Details</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="border-t border-rose-950/40 w-full mt-2.5 pt-2 z-10 flex items-center justify-between text-[10px]" id="alert-warning-block">
            <span className="text-rose-400/80 font-bold uppercase tracking-wide flex items-center gap-1.5 font-mono">
              <AlertTriangle className="w-3.5 h-3.5" />
              CRITICAL BREACH WARNINGS
            </span>
            {/* Display triple hazard blinking triangles shown in screenshot */}
            <div className="flex gap-1 animate-pulse shrink-0">
              <span className="text-rose-400 font-extrabold">🚨</span>
              <span className="text-rose-400 font-extrabold">🚨</span>
              <span className="text-rose-400 font-extrabold">🚨</span>
            </div>
          </div>

        </div>

      </div>

      {/* --- MIDDLE ROW: MAP (ISOMETRIC FACILITY BLUEPRINT) & SYSTEM PANEL SIDES --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-stretch">
        
        {/* MAP CONTAINER (LEFT 9 COLUMNS) */}
        <div className="lg:col-span-8 bg-[#081115]/65 border border-cyan-950/50 rounded-2xl p-5 flex flex-col justify-between shadow-xl min-h-[460px] relative overflow-hidden group">
          
          {/* Zoom & toolbar panel */}
          <div className="flex justify-between items-start z-20 select-none">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">Spatial Mapping Synoptic</span>
              <p className="text-[11px] text-cyan-400/80 font-semibold mt-0.5">Isometric mesh tracking real-time sensor temperatures</p>
            </div>
            
            {/* Isometric scale control widget shown floating on top-left in layout */}
            <div className="flex items-center gap-1 bg-[#0d212a] border border-cyan-950 px-2 py-1 rounded-xl">
              <button 
                onClick={() => setZoomScale(prev => Math.min(1.4, prev + 0.1))}
                className="w-5.5 h-5.5 bg-[#122e3a] hover:bg-cyan-900 duration-150 text-cyan-350 text-xs font-bold flex items-center justify-center rounded cursor-pointer"
                title="Zoom In"
              >
                +
              </button>
              <button 
                onClick={() => setZoomScale(prev => Math.max(0.7, prev - 0.1))}
                className="w-5.5 h-5.5 bg-[#122e3a] hover:bg-cyan-900 duration-150 text-cyan-350 text-xs font-bold flex items-center justify-center rounded cursor-pointer"
                title="Zoom Out"
              >
                -
              </button>
              <button 
                onClick={() => setZoomScale(1)}
                className="text-[9px] font-mono text-cyan-500 px-1 font-bold"
              >
                RESET
              </button>
            </div>
          </div>

          {/* CORE ISOMETRIC EMBEDDED RENDER ENGINE */}
          <div className="relative w-full h-[320px] bg-slate-950/30 border border-cyan-950/40 rounded-xl mt-4.5 overflow-hidden select-none">
            {/* Cyber grid dots texture layer */}
            <div className="absolute inset-0 bg-[radial-gradient(#142d3c_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

            {/* Neural glowing mesh connection lines background animation */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
              <path d="M 120,240 L 280,140 L 450,110" fill="none" stroke="#06b6d2" strokeWidth="1" strokeDasharray="5,5" />
              <path d="M 280,140 L 320,180 L 480,240" fill="none" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3,3" />
              <path d="M 450,110 L 590,190" fill="none" stroke="#22c55e" strokeWidth="1" strokeDasharray="4,4" />
              <path d="M 280,140 L 190,80" fill="none" stroke="#eab308" strokeWidth="1" />
            </svg>

            {/* Scale Transform Layer */}
            <div 
              className="absolute inset-0 w-full h-full transition-transform duration-300 origin-center"
              style={{ transform: `scale(${zoomScale})` }}
            >
              
              {/* --- REGION Polygon 1: Greenhouse A ---- */}
              <div 
                className="absolute"
                style={{ left: "20%", top: "45%" }}
                onMouseEnter={() => setHoveredZoneName("Greenhouse A")}
                onMouseLeave={() => setHoveredZoneName(null)}
                onClick={() => setSelectedZone("Greenhouse A")}
              >
                <svg width="180" height="120" className="cursor-pointer overflow-visible">
                  {/* Isometric Projection Polygon styled as layout */}
                  <polygon 
                    points="90,10 170,50 90,90 10,50" 
                    className={`transition duration-300 ${
                      selectedZone === "Greenhouse A" 
                        ? "fill-emerald-950/45 stroke-emerald-400 stroke-[2.5]" 
                        : "fill-emerald-950/15 hover:fill-emerald-950/30 stroke-emerald-600/40 stroke-2"
                    }`}
                  />
                  <text x="90" y="55" textAnchor="middle" className="fill-emerald-300 text-[10px] font-black uppercase tracking-wider select-none pointer-events-none">Greenhouse A</text>
                  {/* Small internal structures representation */}
                  <line x1="30" y1="40" x2="150" y2="40" stroke="rgba(16,185,129,0.15)" strokeWidth="1" />
                  <line x1="50" y1="60" x2="130" y2="60" stroke="rgba(16,185,129,0.15)" strokeWidth="1" />
                  
                  {/* Pulsing Locator pin */}
                  <circle cx="90" cy="30" r="4" className="fill-emerald-400 animate-ping" />
                  <circle cx="90" cy="30" r="3" className="fill-emerald-500" />
                </svg>
              </div>

              {/* --- REGION Polygon 2: Processing Unit Yellow --- */}
              <div 
                className="absolute"
                style={{ left: "42%", top: "25%" }}
                onMouseEnter={() => setHoveredZoneName("Processing Unit Yellow")}
                onMouseLeave={() => setHoveredZoneName(null)}
                onClick={() => setSelectedZone("Processing Unit Yellow")}
              >
                <svg width="150" height="90" className="cursor-pointer overflow-visible">
                  <polygon 
                    points="75,5 145,40 75,75 5,40" 
                    className={`transition duration-300 ${
                      selectedZone === "Processing Unit Yellow" 
                        ? "fill-amber-950/45 stroke-amber-400 stroke-[2.5]" 
                        : "fill-amber-950/15 hover:fill-amber-950/30 stroke-amber-600/40 stroke-2"
                    }`}
                  />
                  <text x="75" y="45" textAnchor="middle" className="fill-amber-300 text-[10px] font-black uppercase tracking-wider select-none pointer-events-none">Processing Unit</text>
                  
                  {/* Warning blinking pin */}
                  <circle cx="75" cy="20" r="5" className="fill-amber-400 animate-ping" />
                  <circle cx="75" cy="20" r="3.5" className="fill-amber-500" />
                </svg>
              </div>

              {/* --- REGION Polygon 3: Processing Unit Red (ALERT BREACH ZONE) --- */}
              <div 
                className="absolute animate-pulse"
                style={{ left: "55%", top: "45%" }}
                onMouseEnter={() => setHoveredZoneName("Processing Unit Red")}
                onMouseLeave={() => setHoveredZoneName(null)}
                onClick={() => setSelectedZone("Processing Unit Red")}
              >
                <svg width="150" height="90" className="cursor-pointer overflow-visible">
                  <polygon 
                    points="75,5 145,40 75,75 5,40" 
                    className={`transition duration-300 ${
                      selectedZone === "Processing Unit Red" 
                        ? "fill-rose-950/60 stroke-rose-500 stroke-[3]" 
                        : "fill-rose-950/30 hover:fill-rose-950/45 stroke-rose-500/60 stroke-2 animate-pulse"
                    }`}
                    style={{
                      filter: "drop-shadow(0 0 8px rgba(239, 68, 68, 0.45))"
                    }}
                  />
                  <text x="75" y="45" textAnchor="middle" className="fill-rose-300 text-[10px] font-black uppercase tracking-wider select-none pointer-events-none font-bold">Processing Unit</text>
                  
                  {/* Active critical incident indicator pin */}
                  <circle cx="100" cy="30" r="6" className="fill-rose-500 animate-ping" />
                  <circle cx="100" cy="30" r="4.5" className="fill-rose-600" />
                </svg>
                {/* Floating label warning tag */}
                <div className="absolute top-[-10px] right-[10px] bg-rose-500 px-1.5 py-0.5 text-[8.5px] font-black uppercase rounded text-white shadow-lg animate-bounce select-none pointer-events-none">
                  CRITICAL ALERT
                </div>
              </div>

              {/* --- REGION Polygon 4: Research Lab Cyan --- */}
              <div 
                className="absolute"
                style={{ left: "37%", top: "65%" }}
                onMouseEnter={() => setHoveredZoneName("Research Lab Cyan")}
                onMouseLeave={() => setHoveredZoneName(null)}
                onClick={() => setSelectedZone("Research Lab Cyan")}
              >
                <svg width="150" height="90" className="cursor-pointer overflow-visible">
                  <polygon 
                    points="75,5 145,40 75,75 5,40" 
                    className={`transition duration-300 ${
                      selectedZone === "Research Lab Cyan" 
                        ? "fill-cyan-950/45 stroke-cyan-400 stroke-[2.5]" 
                        : "fill-cyan-950/15 hover:fill-cyan-950/30 stroke-cyan-600/40 stroke-2"
                    }`}
                  />
                  <text x="75" y="45" textAnchor="middle" className="fill-cyan-300 text-[10px] font-black uppercase tracking-wider select-none pointer-events-none">Research Lab</text>
                  
                  <circle cx="75" cy="20" r="4" className="fill-cyan-400 animate-ping" />
                  <circle cx="75" cy="20" r="3" className="fill-cyan-500" />
                </svg>
              </div>

              {/* --- REGION Polygon 5: Research Lab Green --- */}
              <div 
                className="absolute"
                style={{ left: "50%", top: "65%" }}
                onMouseEnter={() => setHoveredZoneName("Research Lab Green")}
                onMouseLeave={() => setHoveredZoneName(null)}
                onClick={() => setSelectedZone("Research Lab Green")}
              >
                <svg width="140" height="80" className="cursor-pointer overflow-visible">
                  <polygon 
                    points="70,5 135,35 70,65 5,35" 
                    className={`transition duration-300 ${
                      selectedZone === "Research Lab Green" 
                        ? "fill-emerald-950/45 stroke-emerald-400 stroke-[2.5]" 
                        : "fill-emerald-950/15 hover:fill-emerald-950/30 stroke-emerald-600/40 stroke-2"
                    }`}
                  />
                  <text x="70" y="38" textAnchor="middle" className="fill-emerald-300 text-[10px] font-black uppercase tracking-wider select-none pointer-events-none">Research Lab</text>
                  
                  <circle cx="70" cy="18" r="4" className="fill-emerald-400 animate-ping" />
                  <circle cx="70" cy="18" r="3" className="fill-emerald-500" />
                </svg>
              </div>

              {/* Outside Fence structure lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="20" y1="120" x2="310" y2="30" stroke="rgba(67,100,117,0.35)" strokeWidth="1.5" />
                <line x1="310" y1="30" x2="710" y2="190" stroke="rgba(67,100,117,0.35)" strokeWidth="1.5" />
                <line x1="710" y1="190" x2="490" y2="280" stroke="rgba(67,100,117,0.35)" strokeWidth="1.5" />
                <line x1="490" y1="280" x2="20" y2="120" stroke="rgba(67,100,117,0.35)" strokeWidth="1.5" />
              </svg>

              {/* Active Fence Alert labels */}
              <div className="absolute left-[38%] top-[12%] text-[#5e7e8b] font-mono text-[8.5px] font-black uppercase tracking-wider">Perimeter Fence North</div>
              <div className="absolute right-[15%] top-[40%] text-[#5e7e8b] font-mono text-[8.5px] font-black uppercase tracking-wider">Perimeter Fence East</div>

            </div>

            {/* --- PERSISTENT FLOATING DETAILED INSPECTOR BALOON MATCHING SCREENSHOT SCREEN --- */}
            {selectedZone && (
              <div className="absolute bottom-5 left-5 right-5 max-w-md bg-[#050b0f]/95 border border-cyan-500/35 p-3.5 rounded-xl shadow-2xl animate-slide-in z-30">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono tracking-wider text-cyan-400 font-bold uppercase">SECURE LORA FEED INSPECTOR</span>
                    <h4 className="text-sm font-black text-white uppercase mt-1">{selectedZone}</h4>
                  </div>
                  <button 
                    onClick={() => setSelectedZone(null)}
                    className="text-xs text-rose-400 hover:text-white transition font-mono font-bold"
                  >
                    CLOSE [X]
                  </button>
                </div>

                {/* Pull dynamic values depending on selected Zone */}
                {(() => {
                  // Key mapping helper
                  let key: key5Node = "Greenhouse A";
                  if (selectedZone.includes("Yellow")) key = "Processing Unit Yellow";
                  else if (selectedZone.includes("Red")) key = "Processing Unit Red";
                  else if (selectedZone.includes("Cyan")) key = "Research Lab Cyan";
                  else if (selectedZone.includes("Green")) key = "Research Lab Green";
                  type key5Node = "Greenhouse A" | "Processing Unit Yellow" | "Processing Unit Red" | "Research Lab Cyan" | "Research Lab Green";

                  const data = zoneStats[key] || { temp: 24, status: "Secure", detail: "Active telemetry normal." };

                  return (
                    <div className="mt-2.5 flex flex-col gap-3">
                      <div className="grid grid-cols-2 gap-2 text-xs bg-[#0b1419] p-2.5 rounded-lg border border-cyan-950">
                        <div className="flex flex-col">
                          <span className="text-[9px] text-[#426b7c] font-bold font-mono">NODE ID</span>
                          <span className="font-mono text-cyan-200 mt-0.5 font-bold">HBF-{Math.round(data.temp * 15 + 124)}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] text-[#426b7c] font-bold font-mono">STATUS</span>
                          <span className={`font-mono mt-0.5 font-bold uppercase ${
                            data.status === "Secure" ? "text-emerald-450" : data.status === "Warning" ? "text-amber-400" : "text-rose-500"
                          }`}>
                            {data.status}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] text-[#426b7c] font-bold font-mono text-left">TEMPERATURE</span>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="font-mono text-white font-bold">{data.temp} °C</span>
                            {/* Manual scroll bar to dynamically adjust simulated temperatures! */}
                            <input 
                              type="range" 
                              min="10" 
                              max="90" 
                              value={data.temp} 
                              onChange={(e) => handleZoneTelemetriesAdjust(key, "temp", parseInt(e.target.value))}
                              className="w-16 h-1 bg-cyan-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] text-[#426b7c] font-bold font-mono">RSSI STRENGTH</span>
                          <span className="font-mono text-cyan-200 mt-0.5 font-bold">-76 dBm</span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-350 bg-white/5 p-2 rounded leading-relaxed border border-white/5 font-semibold">
                        {data.detail}
                      </p>

                      <div className="flex gap-2 justify-end">
                        <button 
                          onClick={() => rebootZoneSystems(selectedZone)}
                          className="px-3.5 py-2 bg-indigo-950/60 hover:bg-indigo-900/40 text-indigo-300 font-bold text-[10.5px] rounded-lg border border-indigo-500/25 transition cursor-pointer flex items-center gap-1.5"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>Reboot Actuators</span>
                        </button>
                        {data.status !== "Secure" && (
                          <button 
                            onClick={() => {
                              handleZoneTelemetriesAdjust(key, "temp", 24);
                              triggerToast(`${selectedZone} anomalies resolved. Safety thresholds restored.`);
                            }}
                            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold text-[10.5px] rounded-lg transition cursor-pointer"
                          >
                            Purge Emergency
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}

              </div>
            )}

            {/* Map Legend card perfectly overlapping in bottom right corner of blueprint */}
            <div className="absolute bottom-4.5 right-4.5 bg-[#050b0f]/90 border border-cyan-950 p-2.5 rounded-xl z-20 min-w-[120px] shadow-2xl select-none pointer-events-auto">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono block mb-1.5 pb-1 border-b border-cyan-950">Map Legend</span>
              <div className="flex flex-col gap-1.5 text-[10.5px]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20" />
                  <span className="text-slate-300">Normal</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500 ring-2 ring-amber-500/20 animate-pulse" />
                  <span className="text-slate-300">Warning</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500 ring-2 ring-rose-500/20 animate-ping" />
                  <span className="text-slate-300">Critical</span>
                </div>
                <div className="flex items-center gap-2 border-t border-cyan-950 pt-1 mt-1 text-[9px] text-[#4d6a78]">
                  <span>© 2026 Space Map</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* SYSTEM HEALTH COLUMN (RIGHT 4 COLUMNS) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* SYSTEM HEALTH CARD */}
          <div className="bg-[#081115]/65 border border-cyan-950/50 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
            
            <div className="flex justify-between items-center select-none pb-2 border-b border-cyan-950/20">
              <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">System Health</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            {/* list rows inside card */}
            <div className="flex flex-col gap-3">
              
              {/* Row 1: Database Cluster with dynamic sparklines */}
              <div className="bg-[#0c1a24]/50 border border-cyan-950 rounded-xl p-3 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1 px-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                      <CheckCircle2 className="w-4 h-4 text-emerald-450" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-xs font-bold text-white">Database Cluster</h4>
                      <span className="text-[10px] text-emerald-400 font-semibold block mt-0.5">Healthy &bull; 99.99% Uptime</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">PRIMARY</span>
                </div>

                {/* Animated real-time SVG waveform path graph */}
                <div className="h-10 w-full mt-1.5 overflow-hidden relative">
                  <svg className="w-full h-full overflow-visible">
                    {/* Filled Gradient path under line */}
                    <path 
                      d={`M 0,40 ${sparklineData.map((val, idx) => `L ${(idx / (sparklineData.length - 1)) * 250},${40 - (val / 100) * 35}`).join(" ")} L 250,40 Z`}
                      fill="url(#sparkFillGrad)"
                      className="transition-all duration-300"
                    />
                    {/* Glowing waveform stroke */}
                    <path 
                      d={sparklineData.reduce((acc, val, idx) => `${acc} ${idx === 0 ? "M" : "L"} ${(idx / (sparklineData.length - 1)) * 250},${40 - (val / 100) * 35}`, "")}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      className="transition-all duration-300 drop-shadow-[0_0_4px_rgba(16,185,129,0.5)]"
                    />

                    {/* Gradient details */}
                    <defs>
                      <linearGradient id="sparkFillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>

              {/* Row 2: Analytics Engine */}
              <div className="bg-[#0c1a24]/30 border border-cyan-950/50 rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-bold text-white">Analytics Engine</h4>
                    <span className="text-[10px] text-emerald-400 font-semibold block mt-0.5">Healthy &bull; 2% Latency</span>
                  </div>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">12ms</span>
              </div>

              {/* Row 3: IoT Gateway */}
              <div className="bg-[#0c1a24]/30 border border-cyan-950/50 rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-bold text-white">IoT Gateway</h4>
                    <span className="text-[10px] text-emerald-400 font-semibold block mt-0.5">Healthy &bull; 0% Packet Loss</span>
                  </div>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">915MHz</span>
              </div>

              {/* Row 4: Network Firewall */}
              <div className="bg-[#0c1a24]/30 border border-cyan-950/50 rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-bold text-white">Network Firewall</h4>
                    <span className="text-[10px] text-emerald-400 font-semibold block mt-0.5">Healthy &bull; No Active Threats</span>
                  </div>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">WAF_ON</span>
              </div>

            </div>

          </div>

          {/* RECENT ACTIVITIES CARD */}
          <div className="bg-[#081115]/65 border border-cyan-950/50 rounded-2xl p-5 shadow-xl flex flex-col gap-4 flex-1">
            
            <div className="flex justify-between items-center select-none pb-2 border-b border-cyan-950/20">
              <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">Recent Activities</span>
              <span className="text-[10px] text-slate-500 font-mono">AUDIT_LOG_A</span>
            </div>

            {/* Activities Vertical timeline */}
            <div className="flex flex-col gap-4 text-left relative pl-4.5">
              
              {/* Vertical timeline vertical connector line thread */}
              <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-cyan-950/60" />

              {activities.map((item, idx) => {
                
                // Dot icon colors
                let dotStyle = "bg-cyan-500 ring-cyan-500/25";
                if (item.type === "success") dotStyle = "bg-emerald-500 ring-emerald-500/20";
                if (item.type === "warning") dotStyle = "bg-rose-500 ring-rose-500/25 animate-ping";

                return (
                  <div key={item.id} className="relative flex flex-col gap-1 text-xs">
                    
                    {/* Overlapping connector point bullet */}
                    <div className={`absolute left-[-17px] top-1.5 w-2 h-2 rounded-full ring-4 ${dotStyle}`} />

                    <div className="flex items-center justify-between gap-2.5">
                      <span className="font-extrabold text-[#edf9ff] tracking-wide leading-tight">{item.title}</span>
                      <span className="text-[9.5px] font-mono text-slate-500 shrink-0 font-bold">{item.time}</span>
                    </div>
                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </div>

      {/* --- REUSABLE SECURITY INCIDENTS DETAIL MITIGATOR MODAL --- */}
      {showIncidentModal && (
        <div className="fixed inset-0 z-50 bg-[#020508]/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#081115] border border-red-500/35 p-6 rounded-2xl shadow-2xl relative flex flex-col gap-5 text-slate-100 animate-slide-in">
            
            {/* Header with flasher */}
            <div className="flex justify-between items-center border-b border-cyan-950/30 pb-3">
              <div className="flex items-center gap-2.5 text-rose-400">
                <AlertTriangle className="w-5 h-5 text-rose-500 animate-pulse" />
                <span className="text-sm font-black uppercase tracking-wider font-mono">Active Critical Incidents HUD (SOC-2 Compliance)</span>
              </div>
              <button 
                onClick={() => setShowIncidentModal(false)}
                className="text-slate-400 hover:text-white hover:bg-slate-900 px-2 py-1 rounded-lg transition text-xs font-mono font-bold"
              >
                [X] CLOSE
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-semibold">
              Warning! Each alarm resolved below immediately triggers corresponding physical firmware micro-updates, registers in the immutable audit log trails, and updates active compliance models.
            </p>

            {/* List scroll panel */}
            <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-1">
              {activeIncidents.length === 0 ? (
                <div className="py-12 flex flex-col items-center gap-3 bg-[#0d212a]/30 border border-dashed border-cyan-900/40 rounded-xl text-emerald-450">
                  <CheckCircle2 className="w-12 h-12" />
                  <div className="text-center">
                    <span className="text-sm font-black uppercase tracking-wider block">Zero Active Fires Detected!</span>
                    <span className="text-xs text-slate-400 block mt-1">Outstanding conformances and threat matrix clear.</span>
                  </div>
                </div>
              ) : (
                activeIncidents.map(inc => (
                  <div 
                    key={inc.id}
                    className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                      inc.severity === "High" 
                        ? "bg-[#180d0f]/60 border-rose-500/30" 
                        : "bg-[#16120e]/60 border-amber-500/25"
                    }`}
                  >
                    <div className="flex items-start gap-3 text-left">
                      <span className={`text-[9.5px] font-mono px-2 py-0.5 rounded uppercase font-black tracking-wider ${
                        inc.severity === "High" 
                          ? "bg-rose-500/10 text-rose-400 border border-rose-500/30" 
                          : "bg-amber-500/10 text-amber-450 border border-amber-500/20"
                      }`}>
                        {inc.severity}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-white">{inc.source}</span>
                          <span className="text-[10px] text-slate-500 font-mono mt-0.5">{inc.timestamp}</span>
                        </div>
                        <p className="text-[11.5px] text-slate-300 mt-1 font-semibold leading-relaxed">
                          {inc.description}
                        </p>
                      </div>
                    </div>

                    <button 
                      onClick={() => resolveIncident(inc.id, inc.description)}
                      className="px-4.5 py-1.5 bg-[#0d212a] hover:bg-emerald-950/40 border border-cyan-500/15 hover:border-emerald-500/30 font-extrabold text-[10.5px] text-cyan-330 hover:text-emerald-400 rounded-lg transition shrink-0 cursor-pointer"
                    >
                      Mitigate Alert
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Actions footer */}
            <div className="flex gap-2 justify-between items-center mt-2 pt-3.5 border-t border-cyan-950/30">
              <span className="text-[10.5px] font-mono text-slate-500 font-bold">MUTED OVERLoRa_COMMUNICATOR_V4</span>
              <div className="flex gap-2">
                {activeIncidents.length > 0 && (
                  <button 
                    onClick={resolveAllIncidents}
                    className="px-4.5 py-2 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-extrabold text-xs tracking-wide rounded-xl cursor-pointer shadow-lg"
                  >
                    Mitigate All Alarms
                  </button>
                )}
                <button 
                  onClick={() => setShowIncidentModal(false)}
                  className="px-4 py-2 bg-[#0d212a] hover:bg-[#122c36] text-slate-300 font-bold text-xs rounded-xl border border-cyan-950 transition"
                >
                  Return to HUD
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* --- FOOTER CREDIT LINE --- */}
      <footer className="mt-10 py-5.5 border-t border-cyan-950/20 text-slate-500 text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] leading-relaxed select-none">
        <p className="font-semibold">&copy; 2024 Herboferme. All rights reserved. Privacy Policy. Terms of Service.</p>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span className="font-mono text-[10px] tracking-wide text-emerald-405 font-bold uppercase">SECURED BY HERBOFERME CYBER-OPERATIONS ARM</span>
        </div>
      </footer>

    </div>
  );
}
