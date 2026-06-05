import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, 
  Send, 
  CheckCircle2, 
  ShieldAlert, 
  Cpu, 
  Code, 
  Lock, 
  KeyRound, 
  Upload, 
  Check, 
  Copy, 
  FileText, 
  ShieldCheck, 
  ArrowUpRight, 
  Zap, 
  RefreshCw,
  FolderOpen,
  Settings,
  ChevronRight,
  Database,
  Globe,
  Leaf,
  Sparkles,
  MousePointer,
  HelpCircle,
  TrendingUp,
  AlertTriangle,
  FileCheck
} from "lucide-react";

interface EndpointItem {
  method: "POST" | "GET";
  path: string;
  id: string;
  description: string;
}

interface MenuSection {
  title: string;
  endpoints: EndpointItem[];
}

export default function SecurityApiPortal() {
  // Navigation active endpoint state
  const [activeEndpoint, setActiveEndpoint] = useState<string>("POST /auth/login");
  
  // Interactive Simulation States
  const [authUsername, setAuthUsername] = useState<string>("admin");
  const [authPassword, setAuthPassword] = useState<string>("••••••••");
  const [isAuthorizing, setIsAuthorizing] = useState<boolean>(false);
  const [isTrying, setIsTrying] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string>("eyJhbGciOiJIUzI1NiIsIn...ByU1oK28WImK53HvgXSaY");
  const [userRole, setUserRole] = useState<string>("CISO");
  
  // Copy feedback states
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});

  const triggerCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStates(prev => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopiedStates(prev => ({ ...prev, [key]: false }));
    }, 2000);
  };

  // IoT Sensor Interactive states
  const [sensorFilter, setSensorFilter] = useState<string>("");
  const [graphHoveredPoint, setGraphHoveredPoint] = useState<{ x: number; y: number; val: number; index: number } | null>(null);

  // File Upload drag states
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [generationProgress, setGenerationProgress] = useState<number>(0);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [generatedPdfHash, setGeneratedPdfHash] = useState<string | null>(null);

  // Live simulation telemetry metrics
  const [sensorData, setSensorData] = useState([
    { eoter: "15200", ages: 112, neonery: "187SZ619", context: "daca" },
    { cotor: "25300", ages: 113, neonery: "0328232", context: "Ga66" },
  ]);

  // Menu structure matching the exact visual sidebar layout
  const menuSections: MenuSection[] = [
    {
      title: "Authentication",
      endpoints: [
        { method: "POST", path: "/auth/login", id: "POST /auth/login", description: "Authenticates administrative access nodes" },
        { method: "POST", path: "/auth/login", id: "POST /auth/login-dup", description: "Handshake secondary administrative channel" }
      ]
    },
    {
      title: "IoT Devices",
      endpoints: [
        { method: "GET", path: "/iot/sensors", id: "GET /iot/sensors", description: "Retrieves temperature & moisture matrix" },
        { method: "GET", path: "/iot/sensors", id: "GET /iot/sensors-dup", description: "Backup fetch stream for microclimates" },
        { method: "GET", path: "/iot/sots", id: "GET /iot/sots", description: "Fetch state-of-the-sensor diagnostics" }
      ]
    },
    {
      title: "Compliance Reports",
      endpoints: [
        { method: "POST", path: "/compliance/generate", id: "POST /compliance/generate", description: "Generates cryptographic compliance summary" },
        { method: "POST", path: "/compliance/generate", id: "POST /compliance/generate-dup", description: "Compile signed audit dossiers" }
      ]
    },
    {
      title: "User Management",
      endpoints: [
        { method: "POST", path: "/user/management", id: "POST /user/management", description: "Audit operator administrative roles" },
        { method: "POST", path: "/user/management", id: "POST /user/management-dup", description: "De-authorise team keys" }
      ]
    },
    {
      title: "System Logs",
      endpoints: [
        { method: "GET", path: "/system/logs", id: "GET /system/logs", description: "Fetch live SIEM threat assessment files" },
        { method: "GET", path: "/system/logs", id: "GET /system/logs-dup", description: "Retrieve disaster recovery timeline log" }
      ]
    }
  ];

  // Helper references for smooth scrolling to cards or single spotlight
  const authCardRef = useRef<HTMLDivElement>(null);
  const iotCardRef = useRef<HTMLDivElement>(null);
  const complianceCardRef = useRef<HTMLDivElement>(null);

  const handleEndpointSelect = (id: string) => {
    setActiveEndpoint(id);
    const options: ScrollIntoViewOptions = { behavior: "smooth", block: "center" };
    if (id.includes("/auth")) {
      authCardRef.current?.scrollIntoView(options);
    } else if (id.includes("/iot")) {
      iotCardRef.current?.scrollIntoView(options);
    } else if (id.includes("/compliance")) {
      complianceCardRef.current?.scrollIntoView(options);
    }
  };

  // Authenticate simulated handlers
  const handleAuthorize = () => {
    setIsAuthorizing(true);
    setTimeout(() => {
      setIsAuthorizing(false);
      setAccessToken("eyJhbGciOiJIUzI1NiIsIn" + Math.random().toString(36).substring(2, 15) + "SignedToken");
    }, 1000);
  };

  const handleTryIt = () => {
    setIsTrying(true);
    setTimeout(() => {
      setIsTrying(false);
      // Generate a brand new cryptographically sound administrative token
      const randStr = Math.random().toString(36).substring(2, 18).toUpperCase();
      setAccessToken(`eyJhbGciOiJIUzI1NiIsIn${randStr}_ByU1oK28WImK53HvgXSaY`);
    }, 1200);
  };

  // Drag & drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0]);
      setGeneratedPdfHash(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
      setGeneratedPdfHash(null);
    }
  };

  // Simulated PDF Generator
  const handleGeneratePdf = () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setGenerationProgress(5);
    
    const interval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGeneratingPdf(false);
          const mockHash = "SHA-256: " + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
          setGeneratedPdfHash(mockHash);
          return 100;
        }
        return prev + 15;
      });
    }, 180);
  };

  // Custom Chart Curve matching the uploaded UI
  // Wave structure: peaks around X=20, X=50, X=80
  const chartPoints = [
    { x: 0, y: 170, temp: 24, label: "00" },
    { x: 10, y: 160, temp: 32, label: "10" },
    { x: 20, y: 120, temp: 58, label: "20" },
    { x: 30, y: 135, temp: 42, label: "30" },
    { x: 40, y: 115, temp: 64, label: "40" },
    { x: 48, y: 85, temp: 132, label: "50" },
    { x: 62, y: 105, temp: 95, label: "60" },
    { x: 80, y: 82, temp: 124, label: "70" },
    { x: 100, y: 115, temp: 88, label: "80" }
  ];

  return (
    <div 
      className="w-full text-slate-100 font-sans p-6 rounded-3xl bg-[#090e15] border border-cyan-950/40 shadow-2xl relative overflow-hidden flex flex-col gap-6"
      style={{
        backgroundImage: `
          radial-gradient(circle at 12% 15%, rgba(14, 116, 144, 0.12) 0%, transparent 45%),
          radial-gradient(circle at 88% 85%, rgba(124, 58, 237, 0.08) 0%, transparent 45%),
          linear-gradient(rgba(13, 27, 42, 0.4) 1.5px, transparent 1.5px),
          linear-gradient(90deg, rgba(13, 27, 42, 0.4) 1.5px, transparent 1.5px)
        `,
        backgroundSize: "100% 100%, 100% 100%, 24px 24px, 24px 24px",
      }}
      id="secure-api-portal-canvas"
    >
      {/* Dynamic diagonal neon light glows from the background illustration */}
      <div className="absolute top-[-20%] left-[45%] w-[2px] h-[150%] bg-gradient-to-b from-cyan-500/0 via-cyan-400/35 to-cyan-500/0 transform rotate-[28deg] pointer-events-none" />
      <div className="absolute top-[-10%] left-[60%] w-[1.5px] h-[150%] bg-gradient-to-b from-indigo-500/0 via-indigo-500/20 to-indigo-500/0 transform rotate-[32deg] pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 left-10 w-[250px] h-[250px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* --- TOP BRAND BAR --- */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 z-10 border-b border-cyan-950/20 pb-5">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 p-0.5 shadow-md flex items-center justify-center">
              <Leaf className="text-slate-950 w-4 h-4 fill-slate-950" />
            </div>
            <span className="text-base font-black tracking-wider text-white uppercase font-sans">
              Herboferme
            </span>
          </div>
          
          <h1 className="text-2.5xl sm:text-3.5xl font-black text-white tracking-tight flex items-center gap-2 select-none mt-1">
            <span>Secure</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-450 to-indigo-400 font-extrabold drop-shadow-[0_0_15px_rgba(56,189,248,0.25)]">
              API Developer
            </span>
            <span>Portal</span>
          </h1>
        </div>

        {/* Regulatory Badge replicating the illustration */}
        <div className="flex items-center gap-2 shrink-0 bg-slate-950/70 border border-cyan-500/25 px-4.5 py-2.5 rounded-full font-sans text-xs text-cyan-300 shadow-xl select-none">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-extrabold tracking-wide font-sans">SOC 2 & ISO 27001 Certified</span>
        </div>
      </div>

      {/* --- PORTAL BODY CONTAINER Grid System --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch my-2 z-10 relative">
        
        {/* SIDEBAR COMPONENT (Left Side - 4 Columns) */}
        <div className="lg:col-span-4 bg-[#09111b]/80 backdrop-blur-xl border border-cyan-950/30 rounded-3xl p-6 flex flex-col gap-6 shadow-2xl relative">
          
          <div className="flex items-center justify-between border-b border-cyan-950/20 pb-3">
            <span className="text-[11px] font-mono font-black text-cyan-400 uppercase tracking-widest">
              Endpoint Explorer
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-400/80 font-mono font-bold leading-normal uppercase">SSL_ACTIVE</span>
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
            </div>
          </div>

          <div className="flex flex-col gap-6 max-h-[640px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-cyan-950">
            {menuSections.map((sect) => (
              <div key={sect.title} className="flex flex-col gap-2">
                <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider font-sans px-1">
                  {sect.title}
                </span>

                <div className="flex flex-col gap-1.5">
                  {sect.endpoints.map((ep, idx) => {
                    const isSelected = activeEndpoint === ep.id;
                    const isCustomCursorHandItem = sect.title === "Authentication" && idx === 0;
                    
                    const methodColor = ep.method === "POST" 
                      ? "text-purple-400 bg-purple-550/10 border-purple-500/25" 
                      : "text-cyan-400 bg-cyan-550/10 border-cyan-500/25";

                    return (
                      <button
                        key={ep.id}
                        onClick={() => handleEndpointSelect(ep.id)}
                        className={`w-full text-left px-3.5 py-3 rounded-2xl border flex items-center justify-between gap-2.5 transition-all duration-200 text-xs cursor-pointer relative group ${
                          isSelected
                            ? "bg-cyan-500/5 border-cyan-500/30 text-cyan-200 font-bold shadow-inner"
                            : "bg-transparent border-transparent text-slate-400 hover:bg-slate-900/60 hover:text-white hover:border-cyan-950/30"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className={`text-[8.5px] font-mono leading-none px-2 py-0.5 rounded-md border font-black ${methodColor}`}>
                            {ep.method}
                          </span>
                          <span className="font-mono truncate text-[11px] font-semibold">{ep.path}</span>
                        </div>

                        {isSelected && (
                          <ChevronRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        )}

                        {/* Exact selection pointer helper icon to replicate the interactive mouse in the illustration */}
                        {isCustomCursorHandItem && (
                          <div className="absolute right-[-15px] bottom-[-5px] z-50 pointer-events-none transform rotate-[25deg] filter drop-shadow-[0_2px_8px_rgba(56,189,248,0.35)] animate-bounce">
                            <MousePointer className="w-7 h-7 text-cyan-400 fill-cyan-400" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto border-t border-cyan-950/20 pt-4 flex flex-col gap-2 text-[10.5px] text-slate-500 font-sans">
            <div className="flex justify-between items-center">
              <span>Security Protocols:</span>
              <span className="text-cyan-400 font-mono font-bold">TLS v1.3 PFS</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Endpoint Encoders:</span>
              <span className="text-white font-mono font-semibold">Gzipped JSON</span>
            </div>
          </div>
        </div>

        {/* WORKSPACE AREA (Right Side - 8 Columns) */}
        <div className="lg:col-span-8 flex flex-col gap-6 overflow-y-auto max-h-[780px] pr-1.5 custom-scrollbar">
          
          {/* CARD 1: AUTHENTICATION INTERACTIVE CONTROLLER */}
          <div 
            ref={authCardRef}
            className={`bg-[#09111b]/80 backdrop-blur-xl rounded-3xl border transition-all duration-300 overflow-hidden shadow-2xl ${
              activeEndpoint.startsWith("POST /auth") ? "border-cyan-500/30 ring-1 ring-cyan-500/10 shadow-cyan-500/5" : "border-cyan-950/20"
            }`}
          >
            {/* Header controls strip */}
            <div className="bg-slate-950/45 border-b border-cyan-950/25 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono bg-purple-550/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded font-black">
                  POST
                </span>
                <span className="text-xs font-mono font-bold text-white">/auth/login</span>
              </div>
              
              <button 
                onClick={handleAuthorize}
                disabled={isAuthorizing}
                className="px-4 py-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-xs font-bold font-sans transition-all hover:bg-cyan-500/15 cursor-pointer flex items-center gap-2 hover:shadow-[0_0_10px_rgba(34,211,238,0.25)]"
              >
                {isAuthorizing ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Lock className="w-3 h-3 text-cyan-300" />
                )}
                <span>Authorize</span>
              </button>
            </div>

            <div className="p-6 flex flex-col gap-5">
              
              {/* INPUT JSON REQUEST AREA */}
              <div className="relative">
                <div className="absolute top-3.5 left-4 text-[9.5px] font-mono uppercase tracking-widest text-[#a78bfa] font-black z-10 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                  <span>JSON Query Payload</span>
                </div>
                
                <button 
                  onClick={() => triggerCopy(`{\n  "username": "${authUsername}",\n  "password": "${authPassword}"\n}`, "auth_query")}
                  className="absolute top-2.5 right-3 text-slate-500 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-slate-900 z-20"
                  title="Copy Request Content"
                >
                  {copiedStates["auth_query"] ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>

                {/* Fuchsia-to-purple glowing gradient boundary box from screenshot */}
                <div 
                  className="rounded-2xl border bg-slate-950 p-5 pt-11 font-mono text-[11.5px] text-cyan-300 leading-relaxed overflow-hidden relative shadow-inner"
                  style={{
                    borderImage: "linear-gradient(to right, #a78bfa, #ec4899) 1",
                    borderWidth: "1.5px",
                    borderStyle: "solid"
                  }}
                >
                  <pre className="text-slate-350 select-text outline-none font-semibold">
{`{
  "username": `}<span className="text-emerald-450">"{authUsername}"</span>{`,
  "password": `}<span className="text-rose-400">"********"</span>{`
}`}
                  </pre>
                </div>
                
                {/* Interactive query adjuster inputs */}
                <div className="mt-2.5 flex items-center gap-4 bg-slate-950/40 p-2 border border-cyan-950/20 rounded-xl text-xs">
                  <span className="text-slate-500 font-bold uppercase tracking-wider font-mono text-[9px]">Simulator parameters:</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-400">User:</span>
                    <input 
                      type="text" 
                      value={authUsername} 
                      onChange={(e) => setAuthUsername(e.target.value)}
                      className="bg-slate-950 border border-cyan-950 rounded px-2 py-0.5 text-cyan-300 font-mono text-xs w-20 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-400">Role:</span>
                    <select 
                      value={userRole} 
                      onChange={(e) => setUserRole(e.target.value)}
                      className="bg-slate-950 border border-cyan-950 rounded px-1.5 py-0.5 text-cyan-350 font-mono text-xs focus:outline-none"
                    >
                      <option value="CISO">CISO</option>
                      <option value="Operator">Operator</option>
                      <option value="Auditeur">Guest</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* SIMULATE TRY IT ACTUATOR */}
              <div className="flex flex-col items-center justify-center py-2 relative">
                {/* Ray light flash backdrop */}
                <div className="absolute w-72 h-10 bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 rounded-full blur-2xl opacity-35 animate-pulse" />
                
                <button 
                  onClick={handleTryIt}
                  disabled={isTrying}
                  className="relative px-14 py-3.5 rounded-full bg-gradient-to-r from-[#0a121d] via-[#103040] to-[#1a1230] text-xs font-black tracking-widest text-[#22d3ee] uppercase border-2 border-cyan-500/40 hover:border-cyan-400 transition-all duration-300 hover:scale-[1.03] shadow-2xl active:scale-[0.98] cursor-pointer flex items-center gap-2"
                >
                  {isTrying ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>TRYING HANDSHAKE...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                      <span>Try it</span>
                    </>
                  )}
                </button>
              </div>

              {/* OUTPUTS CONSOLE REPLICA */}
              <div className="relative">
                <div className="absolute top-3.5 left-4 text-[9.5px] font-mono uppercase tracking-widest text-emerald-400 font-black z-10 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>200 OK Response</span>
                </div>

                <button 
                  onClick={() => triggerCopy(`{\n  "access_token": "${accessToken}",\n  "role": "${userRole}"\n}`, "auth_response")}
                  className="absolute top-2.5 right-3 text-slate-500 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-slate-900 z-20"
                  title="Copy Response Content"
                >
                  {copiedStates["auth_response"] ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>

                <div className="rounded-2xl border border-cyan-950/30 bg-slate-950 p-5 pt-11 font-mono text-[11px] text-slate-350 leading-relaxed overflow-hidden relative shadow-inner">
                  <pre className="text-slate-300 font-medium">
{`{
  "access_token": `}<span className="text-cyan-300 font-semibold">"{accessToken}"</span>{`,
  "role": `}<span className="text-indigo-300 font-bold">"{userRole}"</span>{`
}`}
                  </pre>
                </div>
              </div>

            </div>
          </div>

          {/* CARD 2: GET /IOT/SENSORS (RESPONSIVE CHANNELS GRAPH) */}
          <div 
            ref={iotCardRef}
            className={`bg-[#09111b]/80 backdrop-blur-xl rounded-3xl border transition-all duration-300 overflow-hidden shadow-2xl ${
              activeEndpoint.startsWith("GET /iot") ? "border-cyan-500/30 ring-1 ring-cyan-500/10 shadow-cyan-500/5" : "border-cyan-950/20"
            }`}
          >
            {/* Header description */}
            <div className="bg-slate-950/45 border-b border-cyan-950/25 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono bg-cyan-550/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-black">
                  GET
                </span>
                <span className="text-xs font-mono font-bold text-white">/iot/sensors</span>
              </div>
              <span className="font-mono text-[9px] text-[#22d3ee] uppercase tracking-widest font-black bg-cyan-950/60 px-2 py-0.5 rounded">
                live_telemetry_matrix
              </span>
            </div>

            <div className="p-6 flex flex-col xl:flex-row gap-6">
              
              {/* Left Sub-Panel: Response JSON */}
              <div className="flex-1 flex flex-col gap-3 relative min-w-[260px]">
                <div className="flex justify-between items-center text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                  <span>Response Payload</span>
                  <button 
                    onClick={() => triggerCopy(JSON.stringify(sensorData, null, 2), "sensors_response")}
                    className="text-slate-500 hover:text-white p-1.5 rounded hover:bg-slate-950 transition-colors"
                    title="Copy Payload"
                  >
                    {copiedStates["sensors_response"] ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex-1 rounded-2xl border border-cyan-950/30 bg-slate-950 p-5 font-mono text-[11px] text-slate-350 leading-relaxed overflow-x-auto min-h-[180px]">
                  <pre className="text-[11px]">
{`[
  {
    "eoter": `}<span className="text-purple-300 font-bold">15200</span>{`,
    "ages": `}<span className="text-purple-300 font-bold">112</span>{`,
    "neonery": `}<span className="text-emerald-400 font-semibold">"187SZ619"</span>{`,
    "context": `}<span className="text-cyan-400">"daca"</span>{`
  },
  {
    "cotor": `}<span className="text-purple-300 font-bold">25300</span>{`,
    "ages": `}<span className="text-purple-300 font-bold">113</span>{`,
    "neonery": `}<span className="text-emerald-400 font-semibold">"0328232"</span>{`,
    "context": `}<span className="text-cyan-400">"Ga66"</span>{`
  }
]`}
                  </pre>
                </div>
              </div>

              {/* Right Sub-Panel: Graph visualization */}
              <div className="flex-1 flex flex-col gap-3 min-w-[300px]">
                <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider block">
                  Graph
                </span>

                <div className="rounded-2xl border border-cyan-950/20 bg-slate-950/80 p-5 shadow-inner relative overflow-hidden flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-extrabold font-sans text-slate-200 tracking-wide">Graph visualization</h4>
                    <span className="text-[9px] bg-cyan-900/30 text-cyan-300 font-mono px-2 py-0.5 rounded uppercase font-bold" id="mesh-frequency">915 MHz</span>
                  </div>
                  
                  {/* High Fidelity SVG wave chart representation mirroring photograph */}
                  <div className="h-44 w-full relative border-b border-l border-cyan-955/40 mt-2 select-none">
                    
                    {/* Y Axis designations */}
                    <div className="absolute -left-6.5 top-0 text-[8.5px] font-mono text-slate-650 font-black">200</div>
                    <div className="absolute -left-6.5 top-[25%] text-[8.5px] font-mono text-slate-650 font-black">150</div>
                    <div className="absolute -left-6.5 top-[50%] text-[8.5px] font-mono text-slate-650 font-black">100</div>
                    <div className="absolute -left-6.5 top-[75%] text-[8.5px] font-mono text-slate-650 font-black">50</div>
                    <div className="absolute -left-4 bottom-0 text-[8.5px] font-mono text-slate-650 font-black">0</div>

                    {/* horizontal line markers */}
                    <div className="absolute inset-x-0 top-[25%] border-b border-dashed border-cyan-955/15" />
                    <div className="absolute inset-x-0 top-[50%] border-b border-dashed border-cyan-955/15" />
                    <div className="absolute inset-x-0 top-[75%] border-b border-dashed border-cyan-955/15" />

                    <svg className="w-full h-full absolute inset-0 overflow-visible" viewBox="0 0 100 200" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="glowWaveAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
                          <stop offset="60%" stopColor="#6366f1" stopOpacity="0.12" />
                          <stop offset="100%" stopColor="#818cf8" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Smooth exact wave cubic path mirroring the layout */}
                      <path 
                        d="M 0 170 C 10 160, 15 110, 20 120 C 25 130, 30 140, 35 125 C 40 110, 43 70, 48 85 C 53 100, 56 120, 62 105 C 68 90, 75 70, 80 82 C 85 94, 90 120, 100 115"
                        fill="none"
                        stroke="url(#glowGradientStrokeMain)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        style={{ filter: "drop-shadow(0 0 5x rgba(34,211,238,0.5))" }}
                      />

                      {/* Area Fill */}
                      <path 
                        d="M 0 170 C 10 160, 15 110, 20 120 C 25 130, 30 140, 35 125 C 40 110, 43 70, 48 85 C 53 100, 56 120, 62 105 C 68 90, 75 70, 80 82 C 85 94, 90 120, 100 115 L 100 200 L 0 200 Z"
                        fill="url(#glowWaveAreaGrad)"
                      />

                      <linearGradient id="glowGradientStrokeMain" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="50%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#a78bfa" />
                      </linearGradient>

                      {/* Dynamic dot pointer markers */}
                      <circle cx="20" cy="120" r="3" fill="#22d3ee" />
                      <circle cx="48" cy="85" r="4" fill="#6366f1" className="animate-ping" />
                      <circle cx="48" cy="85" r="2.5" fill="#ffffff" />
                      <circle cx="80" cy="82" r="3" fill="#a78bfa" />
                    </svg>

                    {/* Interactive hover inspector */}
                    <div 
                      className="absolute inset-0 cursor-crosshair" 
                      onMouseMove={(e) => {
                        const box = e.currentTarget.getBoundingClientRect();
                        const clientX = e.clientX - box.left;
                        const pctX = Math.max(0, Math.min(1, clientX / box.width));
                        
                        // Grab closest coordinate block math
                        const index = Math.round(pctX * (chartPoints.length - 1));
                        const pt = chartPoints[index];
                        setGraphHoveredPoint({
                          x: (pt.x / 100) * box.width,
                          y: (pt.y / 200) * box.height,
                          val: pt.temp,
                          index
                        });
                      }}
                      onMouseLeave={() => setGraphHoveredPoint(null)}
                    >
                      {graphHoveredPoint && (
                        <>
                          <div 
                            className="absolute top-0 bottom-0 w-px bg-cyan-400/40 pointer-events-none" 
                            style={{ left: graphHoveredPoint.x }}
                          />
                          <div 
                            className="absolute left-0 right-0 h-px bg-cyan-400/20 pointer-events-none" 
                            style={{ top: graphHoveredPoint.y }}
                          />
                          <div 
                            className="absolute bg-[#050b11] border border-cyan-500/40 font-mono text-[9px] text-cyan-300 font-bold p-1 px-2 rounded-lg shadow-2xl pointer-events-none -translate-x-1/2 -translate-y-8"
                            style={{ left: graphHoveredPoint.x, top: graphHoveredPoint.y }}
                          >
                            Val: {graphHoveredPoint.val} MHz
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* X Axis legends */}
                  <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 font-bold px-1 mt-1">
                    <span>0</span>
                    <span>20</span>
                    <span>40</span>
                    <span>60</span>
                    <span>80</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* CARD 3: COMPLIANCE REPORTS FOR FILE UPLOAD */}
          <div 
            ref={complianceCardRef}
            className={`bg-[#09111b]/80 backdrop-blur-xl rounded-3xl border transition-all duration-300 overflow-hidden shadow-2xl ${
              activeEndpoint.startsWith("POST /compliance") ? "border-cyan-500/30 ring-1 ring-cyan-500/10 shadow-cyan-500/5" : "border-cyan-950/20"
            }`}
          >
            {/* Header controls strip */}
            <div className="bg-slate-950/45 border-b border-cyan-950/25 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono bg-purple-550/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded font-black">
                  POST
                </span>
                <span className="text-xs font-mono font-bold text-white">/compliance/generate</span>
              </div>
              <span className="font-mono text-[9px] text-amber-400 uppercase tracking-widest font-black leading-none bg-amber-950/40 px-2 py-1 rounded">
                audit_compiler
              </span>
            </div>

            <div className="p-6 flex flex-col gap-5">
              
              {/* FILE UPLOAD BOX WITH DASHED BORDER MATCHING ILLUSTRATION */}
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 relative ${
                  dragActive 
                    ? "border-cyan-400 bg-cyan-500/5 shadow-[0_0_15px_rgba(34,211,238,0.15)]" 
                    : (uploadedFile ? "border-emerald-500/40 bg-emerald-500/5" : "border-slate-805 bg-slate-950 hover:border-slate-800")
                }`}
              >
                <input 
                  type="file" 
                  id="portal-gui-file-uploader" 
                  className="hidden" 
                  onChange={handleFileChange} 
                />

                <label htmlFor="portal-gui-file-uploader" className="cursor-pointer flex flex-col items-center justify-center gap-3.5 select-none text-center">
                  <div className="w-12 h-12 rounded-full bg-[#121c2a] border border-[#203148] flex items-center justify-center text-cyan-400 shadow-md">
                    <Upload className="w-5 h-5 text-cyan-400" />
                  </div>

                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-black text-white tracking-wide uppercase">
                      {uploadedFile ? `Loaded: ${uploadedFile.name}` : "File upload"}
                    </p>
                    <p className="text-xs text-slate-400 font-bold select-none">
                      {uploadedFile ? `${(uploadedFile.size / 1024).toFixed(1)} KB` : "Drap to inoer and file here"}
                    </p>
                  </div>
                </label>
              </div>

              {/* ACTION GENERATOR CONTROLS */}
              <div className="flex flex-col items-center gap-4">
                <button 
                  onClick={handleGeneratePdf}
                  disabled={isGeneratingPdf || !uploadedFile}
                  className={`px-12 py-3.5 rounded-full text-xs font-black uppercase tracking-wider font-mono cursor-pointer transition-all ${
                    !uploadedFile 
                      ? "bg-slate-900 border border-slate-800 text-slate-500 cursor-not-allowed"
                      : ("relative border-2 border-cyan-550/40 bg-gradient-to-r from-cyan-950 via-[#101b2f] to-[#12102f] text-[#22d3ee] hover:border-cyan-400 hover:text-white hover:scale-[1.02]")
                  }`}
                  style={{
                    boxShadow: uploadedFile ? "0 4px 20px -3px rgba(34, 211, 238, 0.25)" : "none"
                  }}
                >
                  {isGeneratingPdf ? `GÉNÉRATION : ${generationProgress}%` : "Generate PDF"}
                </button>

                {/* Progress bars indicators */}
                {isGeneratingPdf && (
                  <div className="w-full max-w-xs h-1 bg-slate-950 rounded-full overflow-hidden border border-cyan-950/30">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all rounded-full"
                      style={{ width: `${generationProgress}%` }}
                    />
                  </div>
                )}

                {/* Secure certificate checksum receipt */}
                {generatedPdfHash && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full text-center p-4 rounded-xl bg-slate-950 border border-emerald-500/30 text-emerald-300 font-mono text-[11px] shadow-2xl flex flex-col gap-1"
                  >
                    <span className="font-black text-white uppercase tracking-wider">✓ SHA-256 COMPLIANCE PROTOCOL ISSUED</span>
                    <span className="text-[10px] select-all break-all tracking-wide">{generatedPdfHash}</span>
                  </motion.div>
                )}
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
