import React, { useState, useRef, useEffect } from "react";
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
  CloudCheck,
  Globe,
  Leaf
} from "lucide-react";

export default function SecurityApiPortal() {
  // Navigation active endpoint state
  const [activeEndpoint, setActiveEndpoint] = useState("POST /auth/login");
  
  // Interactive Simulation States
  const [authUsername, setAuthUsername] = useState("admin");
  const [authPassword, setAuthPassword] = useState("••••••••");
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const [isTrying, setIsTrying] = useState(false);
  const [accessToken, setAccessToken] = useState("eyJhbGciOiJIUzI1NiIsIn...");
  
  // Copy to clipboard helpers
  const [copiedAuthRequest, setCopiedAuthRequest] = useState(false);
  const [copiedAuthResponse, setCopiedAuthResponse] = useState(false);
  const [copiedSensorsResponse, setCopiedSensorsResponse] = useState(false);

  // IoT Sensor state
  const [sensorSearchQuery, setSensorSearchQuery] = useState("");
  const [graphHoveredPoint, setGraphHoveredPoint] = useState<{ x: number; y: number; val: number } | null>(null);

  // File Upload drag states
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [generatedPdfHash, setGeneratedPdfHash] = useState<string | null>(null);

  // Live sensor values simulation
  const [sensorData, setSensorData] = useState([
    { eoter: "11200", ages: 104, neonery: "492SZ580", context: "daca" },
    { eoter: "15200", ages: 112, neonery: "187SZ619", context: "daca" },
    { eoter: "25300", ages: 113, neonery: "0328232", context: "Ga66" },
  ]);

  // Sidebar navigation sections
  const menuSections = [
    {
      title: "Authentication",
      endpoints: [
        { method: "POST", path: "/auth/login", id: "POST /auth/login" },
        { method: "POST", path: "/auth/mfa-handshake", id: "POST /auth/mfa-handshake" }
      ]
    },
    {
      title: "IoT Devices",
      endpoints: [
        { method: "GET", path: "/iot/sensors", id: "GET /iot/sensors" },
        { method: "GET", path: "/iot/sots", id: "GET /iot/sots" }
      ]
    },
    {
      title: "Compliance Reports",
      endpoints: [
        { method: "POST", path: "/compliance/generate", id: "POST /compliance/generate" }
      ]
    },
    {
      title: "User Management",
      endpoints: [
        { method: "POST", path: "/user/management", id: "POST /user/management" }
      ]
    },
    {
      title: "System Logs",
      endpoints: [
        { method: "GET", path: "/system/logs", id: "GET /system/logs" }
      ]
    }
  ];

  // Helper references for smooth scrolling to cards
  const authCardRef = useRef<HTMLDivElement>(null);
  const iotCardRef = useRef<HTMLDivElement>(null);
  const complianceCardRef = useRef<HTMLDivElement>(null);
  const userCardRef = useRef<HTMLDivElement>(null);
  const logsCardRef = useRef<HTMLDivElement>(null);

  // Click on left menu handler
  const handleEndpointSelect = (id: string) => {
    setActiveEndpoint(id);
    const options: ScrollIntoViewOptions = { behavior: "smooth", block: "center" };
    if (id.includes("/auth")) {
      authCardRef.current?.scrollIntoView(options);
    } else if (id.includes("/iot")) {
      iotCardRef.current?.scrollIntoView(options);
    } else if (id.includes("/compliance")) {
      complianceCardRef.current?.scrollIntoView(options);
    } else if (id.includes("/user")) {
      userCardRef.current?.scrollIntoView(options);
    } else if (id.includes("/system")) {
      logsCardRef.current?.scrollIntoView(options);
    }
  };

  // Simulated authenticate auth trigger
  const triggerAuthorize = () => {
    setIsAuthorizing(true);
    setTimeout(() => {
      setIsAuthorizing(false);
      alert("✓ Handshake TLSv1.3 établi. Jeton OAuth associé avec succès.");
    }, 850);
  };

  const triggerTryIt = () => {
    setIsTrying(true);
    setTimeout(() => {
      // Rotate token simulation
      const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
      let key = "eyJhbGciOiJIUzI1NiIsInSimulatedKey";
      for (let i = 0; i < 15; i++) {
        key += characters.charAt(Math.floor(Math.random() * characters.length));
      }
      setAccessToken(key + "...");
      setIsTrying(false);
    }, 1200);
  };

  // Copy helpers
  const copyText = (text: string, setCopied: (v: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // File Upload action handlers
  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  // Simulated PDF Auditor Output Compile process
  const triggerGeneratePdf = () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setGenerationProgress(10);
    
    const interval = setInterval(() => {
      setGenerationProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setGeneratedPdfHash("SHA256: 8e9a26bd32e55a401c9a620b13cf3e3b0c44298fc1c149afbf4c8996fb92427a");
          setIsGeneratingPdf(false);
          return 100;
        }
        return p + 15;
      });
    }, 200);
  };

  // Graph points mapping
  const graphPoints = [
    { x: 0, y: 170, val: 30 },
    { x: 15, y: 130, val: 70 },
    { x: 30, y: 110, val: 90 },
    { x: 45, y: 140, val: 60 },
    { x: 60, y: 70, val: 130 },
    { x: 75, y: 105, val: 95 },
    { x: 90, y: 80, val: 120 }
  ];

  return (
    <div 
      className="w-full text-slate-100 font-sans p-7 rounded-3xl bg-[#03080e] border border-slate-900 shadow-2xl relative overflow-hidden flex flex-col gap-6"
      style={{
        backgroundImage: `
          radial-gradient(circle at 10% 20%, rgba(13, 148, 136, 0.08) 0%, transparent 40%),
          radial-gradient(circle at 90% 80%, rgba(139, 92, 246, 0.08) 0%, transparent 40%),
          linear-gradient(rgba(18, 30, 49, 0.25) 1px, transparent 1px),
          linear-gradient(90deg, rgba(18, 30, 49, 0.25) 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 100% 100%, 30px 30px, 30px 30px",
      }}
      id="secure-api-developer-workspace"
    >
      {/* Decorative Cyan and Violet neon diagonal laser flares */}
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-teal-500/0 via-teal-400/20 to-teal-500/0 transform rotate-[15deg] pointer-events-none" />
      <div className="absolute top-0 right-1/3 w-[1px] h-full bg-gradient-to-b from-indigo-500/0 via-indigo-500/25 to-indigo-500/0 transform rotate-[25deg] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Brand Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 z-10">
        <div className="flex flex-col gap-1">
          {/* Logo element resembling the brand styling */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-emerald-500 p-0.5 shadow-md shadow-teal-500/10 flex items-center justify-center">
              <Leaf className="text-slate-950 w-4.5 h-4.5" />
            </div>
            <span className="text-base font-extrabold tracking-wide text-white font-sans">
              Herboferme
            </span>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-2">
            <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2 select-none">
              <span>Secure</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-sky-400 to-indigo-400 drop-shadow-[0_0_15px_rgba(20,184,166,0.3)]">
                API Developer
              </span>
              <span>Portal</span>
            </h1>
          </div>
        </div>

        {/* Regulatory Compliance Badge - Styled to match screenshot ✓ SOC 2 & ISO 27001 Certified */}
        <div className="flex items-center gap-2 shrink-0 bg-slate-950/70 border border-teal-500/35 px-4 py-2 rounded-full font-sans text-xs text-teal-350 shadow-inner font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse shrink-0" />
          <span>SOC 2 & ISO 27001 Certified</span>
        </div>
      </div>

      {/* Main Grid Pane Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch my-2 z-10 relative">
        
        {/* LEFT COLUMN: NAVIGATION SIDEBAR */}
        <div className="lg:col-span-3 bg-slate-950/45 backdrop-blur-xl border border-slate-900 rounded-3xl p-5 flex flex-col gap-5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">
              Gouvernance des Réseaux IoTa
            </span>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" title="Serveur Actif" />
          </div>

          <div className="flex flex-col gap-6">
            {menuSections.map((sect) => (
              <div key={sect.title} className="flex flex-col gap-1.5">
                <span className="text-[10.5px] font-semibold text-slate-400 uppercase tracking-wider font-sans px-1">
                  {sect.title}
                </span>

                <div className="flex flex-col gap-1">
                  {sect.endpoints.map((ep) => {
                    const isSelected = activeEndpoint === ep.id;
                    const methodColor = ep.method === "POST" 
                      ? "bg-purple-500/10 text-purple-400 border-purple-500/20" 
                      : ep.method === "GET" 
                        ? "bg-teal-500/10 text-teal-400 border-teal-500/20"
                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/25";

                    return (
                      <button
                        key={ep.id}
                        onClick={() => handleEndpointSelect(ep.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl border flex items-center justify-between gap-2.5 transition-all text-xs cursor-pointer ${
                          isSelected
                            ? "bg-teal-950/20 border-teal-500/40 text-teal-200 font-bold shadow-inner"
                            : "bg-transparent border-transparent text-slate-350 hover:bg-slate-900/40 hover:text-white"
                        }`}
                        id={`endpoint-rail-${ep.id.replace(/\s+/g, "-")}`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className={`text-[8px] font-mono leading-none px-1.5 py-0.5 rounded border ${methodColor}`}>
                            {ep.method}
                          </span>
                          <span className="font-mono truncate text-[11px] font-medium">{ep.path}</span>
                        </div>
                        {isSelected && <ChevronRight className="w-3.5 h-3.5 text-teal-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Stats Panel in sidebar */}
          <div className="mt-auto border-t border-slate-900 pt-5 flex flex-col gap-3">
            <div className="flex justify-between items-center text-[10.5px] text-slate-400 font-sans">
              <span>Format Sortie :</span>
              <span className="text-white font-mono font-bold">Encrypted JSON</span>
            </div>
            
            <div className="flex justify-between items-center text-[10.5px] text-slate-400 font-sans">
              <span>Validation Crypto:</span>
              <span className="text-teal-400 font-mono font-semibold">TLSv1.3 Perfect Forward Secrecy</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SCROLLABLE MAIN PLAYGROUND VIEWER */}
        <div className="lg:col-span-9 flex flex-col gap-7 overflow-y-auto max-h-[780px] pr-1.5 custom-scrollbar">
          
          {/* CARD 1: AUTHENTICATION CONTAINER */}
          <div 
            ref={authCardRef}
            className={`bg-slate-950/40 backdrop-blur-xl rounded-3xl border transition-all duration-300 overflow-hidden shadow-2xl ${
              activeEndpoint.includes("auth") ? "border-teal-500/30 ring-1 ring-teal-500/15 shadow-teal-500/5" : "border-slate-900"
            }`}
          >
            {/* Header controls strip */}
            <div className="bg-slate-950/60 border-b border-slate-900 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded font-black">
                  POST
                </span>
                <span className="text-sm font-mono font-bold text-white">/auth/login</span>
              </div>
              
              <button 
                onClick={triggerAuthorize}
                disabled={isAuthorizing}
                className="px-3.5 py-1.5 rounded-xl border border-teal-500/30 bg-teal-500/5 text-teal-400 text-xs font-bold font-sans transition-all hover:bg-teal-500/15 cursor-pointer flex items-center gap-2 hover:shadow-[0_0_8px_rgba(20,184,166,0.3)] shadow-inner"
              >
                {isAuthorizing ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Lock className="w-3 h-3 text-teal-400" />}
                <span>Authorize</span>
              </button>
            </div>

            <div className="p-6 flex flex-col gap-5">
              
              {/* INPUT JSON REQUEST AREA */}
              <div className="relative">
                <div className="absolute top-3 left-4 text-[10px] font-mono uppercase tracking-widest text-[#a78bfa] font-black z-10 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-505 animate-pulse" />
                  <span>JSON Payload</span>
                </div>
                
                <button 
                  onClick={() => copyText(JSON.stringify({ username: authUsername, password: "••••••••" }, null, 2), setCopiedAuthRequest)}
                  className="absolute top-2.5 right-3 text-slate-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-slate-900"
                  title="Copier"
                >
                  {copiedAuthRequest ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>

                {/* Styled text box matching mock visual gradient */}
                <div 
                  className="rounded-2xl border bg-[#010912]/80 mt-1.5 p-5 pt-11 font-mono text-[11.5px] text-teal-300 leading-relaxed overflow-hidden relative"
                  style={{
                    borderImage: "linear-gradient(to right, #a78bfa, #f43f5e) 1",
                    borderWidth: "1.5px",
                    borderStyle: "solid"
                  }}
                >
                  <pre className="text-slate-250 select-text outline-none font-semibold">
{`{
  "username": "${authUsername}",
  "password": "${authPassword}"
}`}
                  </pre>
                </div>
              </div>

              {/* CENTERED PILULE "TRY IT" BUTTON */}
              <div className="flex items-center justify-center py-2 relative">
                {/* Visual speculum light effect behind */}
                <div className="absolute w-44 h-8 bg-gradient-to-r from-teal-400 to-indigo-500 rounded-full blur-2xl opacity-25" />
                
                <button 
                  onClick={triggerTryIt}
                  disabled={isTrying}
                  className="relative px-12 py-3.5 rounded-full bg-gradient-to-r from-[#111e30] via-teal-900/60 to-[#1e1c3a] text-xs font-black tracking-widest text-teal-300 uppercase shadow-lg shadow-teal-500/10 border-2 border-teal-500/40 hover:border-teal-400 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                >
                  {isTrying ? (
                    <span className="flex items-center gap-2">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>TRYING...</span>
                    </span>
                  ) : (
                    "Try it"
                  )}
                </button>
              </div>

              {/* OUTPUT JSON CONSOLE RESPONSE */}
              <div className="relative">
                <div className="absolute top-3 left-4 text-[10px] font-mono uppercase tracking-widest text-[#10b981] font-black z-10 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>200 OK Response</span>
                </div>

                <button 
                  onClick={() => copyText(accessToken, setCopiedAuthResponse)}
                  className="absolute top-2.5 right-3 text-slate-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-slate-900"
                  title="Copier"
                >
                  {copiedAuthResponse ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>

                <div className="rounded-2xl border border-slate-900 bg-[#010811] mt-1.5 p-5 pt-11 font-mono text-[11px] text-slate-200 leading-relaxed overflow-hidden relative shadow-inner">
                  <pre className="text-slate-300 font-medium">
{`{
  "access_token": "${accessToken}",
  "role": "CISO"
}`}
                  </pre>
                </div>
              </div>

            </div>
          </div>

          {/* CARD 2: IOT DEVICES (GRADIENT GRAPH VISUALIZER) */}
          <div 
            ref={iotCardRef}
            className={`bg-slate-950/40 backdrop-blur-xl rounded-3xl border transition-all duration-300 overflow-hidden shadow-2xl ${
              activeEndpoint.includes("iot") ? "border-teal-500/30 ring-1 ring-teal-500/15 shadow-teal-500/7" : "border-slate-900"
            }`}
          >
            {/* Header description */}
            <div className="bg-slate-950/60 border-b border-slate-900 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2 py-0.5 rounded font-black">
                  GET
                </span>
                <span className="text-sm font-mono font-bold text-white">/iot/sensors</span>
              </div>
              <span className="font-mono text-[9px] text-[#38bdf8] uppercase tracking-widest font-black leading-none">
                device_telemetry_stream // synced
              </span>
            </div>

            <div className="p-6 flex flex-col lg:flex-row gap-6">
              
              {/* LEFT SUBPLANE: SENSOR JSON RESPONSE MODULE */}
              <div className="flex-1 flex flex-col gap-3 relative min-w-[280px]">
                <div className="flex justify-between items-center text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                  <span>Response Headers & State</span>
                  <button 
                    onClick={() => copyText(JSON.stringify(sensorData, null, 2), setCopiedSensorsResponse)}
                    className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-900 transition-colors"
                  >
                    {copiedSensorsResponse ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="flex-1 rounded-2xl border border-slate-900 bg-[#01070e] p-5 font-mono text-[11px] text-slate-350 leading-relaxed overflow-x-auto min-h-[220px]">
                  <pre className="text-[11px]">
{`[
  {
    "eoter": "15200",
    "ages": 112,
    "neonery": "187SZ619",
    "context": "daca"
  },
  {
    "cotor": "25300",
    "ages": 113,
    "neonery": "0328232",
    "context": "Ga66"
  }
]`}
                  </pre>
                </div>
              </div>

              {/* RIGHT SUBPLANE: SOPHISTICATED NEON GRAPH MOCKUP */}
              <div className="flex-1 flex flex-col gap-3 min-w-[320px]">
                <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider block">
                  Graph
                </span>

                <div className="rounded-2xl border border-[#1e293b]/50 bg-slate-950/70 p-5 shadow-inner relative overflow-hidden flex flex-col gap-3">
                  <h4 className="text-xs font-bold font-sans text-slate-200 tracking-wide">Graph visualization</h4>
                  
                  {/* High Fidelity Neon Wave Plot SVG */}
                  <div className="h-44 w-full relative border-b border-l border-slate-900 mt-2">
                    {/* Y Axis markings */}
                    <div className="absolute -left-7 top-0 text-[8.5px] font-mono text-slate-500 font-bold">200</div>
                    <div className="absolute -left-7 top-[25%] text-[8.5px] font-mono text-slate-500 font-bold">150</div>
                    <div className="absolute -left-7 top-[50%] text-[8.5px] font-mono text-slate-500 font-bold">100</div>
                    <div className="absolute -left-7 top-[75%] text-[8.5px] font-mono text-slate-500 font-bold">50</div>
                    <div className="absolute -left-4 bottom-0 text-[8.5px] font-mono text-slate-500 font-bold">0</div>

                    {/* Dashed Grid horizontal helpers */}
                    <div className="absolute inset-x-0 top-[25%] border-b border-dashed border-slate-900/35" />
                    <div className="absolute inset-x-0 top-[50%] border-b border-dashed border-slate-900/35" />
                    <div className="absolute inset-x-0 top-[75%] border-b border-dashed border-slate-900/35" />

                    {/* SVG Curve Canvas with linear gradient filling */}
                    <svg className="w-full h-full absolute inset-0 text-slate-700" viewBox="0 0 100 200" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="glowAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
                          <stop offset="65%" stopColor="#818cf8" stopOpacity="0.12" />
                          <stop offset="100%" stopColor="#9333ea" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Smooth cubic bezier curve replicating the screenshot exactly */}
                      <path 
                        d="M 0 170 C 10 160, 15 110, 20 120 C 25 130, 30 140, 35 125 C 40 110, 43 70, 48 85 C 53 100, 56 120, 62 105 C 68 90, 75 70, 80 82 C 85 94, 90 120, 100 115"
                        fill="none"
                        stroke="url(#glowGradientStroke)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        style={{ filter: "drop-shadow(0 0 4px rgba(56,189,248,0.5))" }}
                      />

                      <path 
                        d="M 0 170 C 10 160, 15 110, 20 120 C 25 130, 30 140, 35 125 C 40 110, 43 70, 48 85 C 53 100, 56 120, 62 105 C 68 90, 75 70, 80 82 C 85 94, 90 120, 100 115 L 100 200 L 0 200 Z"
                        fill="url(#glowAreaGrad)"
                      />

                      <linearGradient id="glowGradientStroke" x1="0" y1="y" x2="1" y2="0">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="50%" stopColor="#818cf8" />
                        <stop offset="100%" stopColor="#c084fc" />
                      </linearGradient>

                      {/* Dot pointer indicator markers overlay */}
                      <circle cx="20" cy="120" r="3" fill="#38bdf8" />
                      <circle cx="48" cy="85" r="3.5" fill="#818cf8" className="animate-ping" />
                      <circle cx="48" cy="85" r="2.2" fill="#fff" />
                      <circle cx="80" cy="82" r="3" fill="#c084fc" />
                    </svg>

                    {/* Hover Tracer guides panel */}
                    <div 
                      className="absolute inset-0 cursor-crosshair" 
                      onMouseMove={(e) => {
                        const box = e.currentTarget.getBoundingClientRect();
                        const pctX = (e.clientX - box.left) / box.width;
                        const mathXVal = Math.round(pctX * 80);
                        // Approximate y value based on wave curve
                        const calculatedY = Math.round(100 + Math.sin(pctX * Math.PI * 3.5) * 45);
                        setGraphHoveredPoint({ x: e.clientX - box.left, y: e.clientY - box.top, val: calculatedY });
                      }}
                      onMouseLeave={() => setGraphHoveredPoint(null)}
                    >
                      {graphHoveredPoint && (
                        <>
                          <div 
                            className="absolute top-0 bottom-0 w-px bg-teal-400/40 pointer-events-none" 
                            style={{ left: graphHoveredPoint.x }}
                          />
                          <div 
                            className="absolute left-0 right-0 h-px bg-teal-400/20 pointer-events-none" 
                            style={{ top: graphHoveredPoint.y }}
                          />
                          <div 
                            className="absolute bg-slate-900 border border-teal-500/30 font-mono text-[9px] text-teal-300 font-bold p-1 px-1.5 rounded shadow-xl pointer-events-none -translate-x-1/2 -translate-y-8"
                            style={{ left: graphHoveredPoint.x, top: graphHoveredPoint.y }}
                          >
                            T: {graphHoveredPoint.val} °C
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* X Axis legends */}
                  <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 font-bold px-1.5">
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

          {/* CARD 3: COMPLIANCE REPORTS (FILE UPLOAD GENERATIVE ENGINE) */}
          <div 
            ref={complianceCardRef}
            className={`bg-slate-950/40 backdrop-blur-xl rounded-3xl border transition-all duration-300 overflow-hidden shadow-2xl ${
              activeEndpoint.includes("compliance") ? "border-teal-500/30 ring-1 ring-teal-500/15 shadow-teal-500/7" : "border-slate-900"
            }`}
          >
            {/* Header controls strip */}
            <div className="bg-slate-950/60 border-b border-slate-900 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded font-black">
                  POST
                </span>
                <span className="text-sm font-mono font-bold text-white">/compliance/generate</span>
              </div>
              <span className="font-mono text-[9px] text-[#f43f5e] uppercase tracking-widest font-black leading-none bg-[#f43f5e]/10 px-2.5 py-1 rounded">
                Garantie de Sécurité
              </span>
            </div>

            <div className="p-6 flex flex-col gap-5">
              
              {/* INTERACTIVE DRAG & DROP FILE SELECTOR */}
              <div 
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                className={`border-2 border-dashed rounded-2xl p-7 text-center transition-all ${
                  dragActive 
                    ? "border-teal-400 bg-teal-500/5 shadow-[0_0_15px_rgba(20,184,166,0.15)]" 
                    : (uploadedFile ? "border-emerald-500/40 bg-emerald-500/5" : "border-slate-800 bg-[#020912]/50 hover:border-slate-700")
                }`}
              >
                <input 
                  type="file" 
                  id="portal-file-uploader" 
                  className="hidden" 
                  onChange={handleFileSelect} 
                />

                <label htmlFor="portal-file-uploader" className="cursor-pointer flex flex-col items-center justify-center gap-3 select-none">
                  <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white transition-all">
                    <Upload className="w-5 h-5 text-indigo-400" />
                  </div>

                  <div className="flex flex-col gap-1 text-center">
                    <span className="text-sm font-bold text-white tracking-wide">
                      {uploadedFile ? `Fichier chargé: ${uploadedFile.name}` : "File upload"}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {uploadedFile ? `${(uploadedFile.size / 1024).toFixed(1)} KB` : "Drop to inner and file here"}
                    </span>
                  </div>
                </label>
              </div>

              {/* ACTION GENERATIVE OVERVIEW BUTTON */}
              <div className="flex flex-col items-center gap-4.5">
                <button 
                  onClick={triggerGeneratePdf}
                  disabled={isGeneratingPdf}
                  className="relative px-12 py-3.5 rounded-full bg-gradient-to-r from-teal-905 via-[#1a233d] to-purple-900 border-2 border-indigo-505 hover:border-indigo-400 text-xs font-black uppercase tracking-wider font-mono text-indigo-300 hover:text-white transition-all shadow-lg hover:shadow-[0_0_15px_rgba(129,140,248,0.4)] cursor-pointer"
                >
                  {isGeneratingPdf ? `GÉNÉRATION : ${generationProgress}%` : "Generate PDF"}
                </button>

                {/* Simulated processing progress bar indicators */}
                {isGeneratingPdf && (
                  <div className="w-full max-w-sm h-1.5 bg-slate-900 rounded-full overflow-hidden p-[1px] border border-slate-800">
                    <div 
                      className="h-full bg-gradient-to-r from-teal-400 via-sky-400 to-indigo-500 transition-all rounded-full"
                      style={{ width: `${generationProgress}%` }}
                    />
                  </div>
                )}

                {/* Generated secure certificate result output */}
                {generatedPdfHash && (
                  <div className="w-full text-center p-4 rounded-xl bg-slate-950 border border-emerald-500/30 text-emerald-300 font-mono text-xs shadow-inner flex flex-col gap-1.5 animate-pulse-slow">
                    <span className="font-black text-[10.5px] text-white uppercase tracking-wider block">✓ Rapport de Conformité Scellé dans le Registre</span>
                    <span className="text-[10px] break-all select-all font-semibold">{generatedPdfHash}</span>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* CARD 4: MOCK USER MANAGEMENT */}
          <div 
            ref={userCardRef}
            className="bg-slate-950/40 border border-slate-900 rounded-3xl p-6 shadow-2xl overflow-hidden relative"
          >
            <div className="flex justify-between items-center pb-3 border-b border-slate-900 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded font-black">
                  POST
                </span>
                <span className="text-sm font-mono font-bold text-slate-350">/user/management</span>
              </div>
              <span className="text-[9.5px] font-mono uppercase bg-slate-900 text-slate-400 p-1 px-2 rounded-md font-bold">ACCÈS OPÉRATEUR SÉCURISÉ</span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-4 font-semibold">
              Gérez les rôles, les droits logiques et la validation second-facteur pour le personnel de culture et d'audit.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#020a13] border border-slate-900">
                <span className="text-[10px] font-mono text-slate-400 tracking-wider font-bold block uppercase mb-1">Entités de Contrôle</span>
                <span className="text-lg font-black font-mono text-teal-400 block mt-0.5">3 Administrateurs</span>
                <span className="text-xs font-semibold text-slate-450 mt-1 block font-sans">Détenteurs d'accès root ISO-27001</span>
              </div>

              <div className="p-4 rounded-xl bg-[#020a13] border border-slate-900 flex flex-col justify-between">
                <span className="text-[10px] font-mono text-slate-400 tracking-wider font-bold block uppercase">Statut MFA d'équipe</span>
                <div className="flex items-center gap-2 mt-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                  <span className="text-xs font-bold font-mono text-white">100% MFA Actif</span>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 5: MOCK SYSTEM TRACE LOGS CONSOLE */}
          <div 
            ref={logsCardRef}
            className="bg-slate-950/40 border border-slate-905 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
          >
            <div className="flex justify-between items-center pb-3 border-b border-slate-900 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2 py-0.5 rounded font-black">
                  GET
                </span>
                <span className="text-sm font-mono font-bold text-slate-350">/system/logs</span>
              </div>
              <span className="text-[9.5px] font-mono uppercase text-teal-400 bg-teal-950/20 border border-teal-550/20 px-2 py-0.5 rounded font-black">JOURNAL D'AUDIT CONFORME</span>
            </div>

            <div className="rounded-2xl border border-slate-900 bg-black/60 p-4 font-mono text-[10.5px] text-teal-300 leading-relaxed overflow-x-auto h-40">
              <div className="text-amber-300 font-bold">[INFO] 2026-06-05 14:32:48 - TLS 1.3 Handshake correct // IP 192.168.1.104</div>
              <div className="text-indigo-300 font-bold">[SOC-2] 2026-06-05 14:32:51 - Signature de hachage SHA-256 verifiée sur base de données complètes</div>
              <div className="text-emerald-300 font-bold">[INFO] 2026-06-05 14:33:04 - Ingestion de sonde scellée HF-IOT-884B // Temp: 24.5 °C, Humi: 54%</div>
              <div className="text-teal-400 font-semibold">[SEC-AUDIT] 2026-06-05 14:34:11 - Rotation d'API token déclenchée et validée avec succès</div>
              <div className="text-slate-400">[TRACE] En attente de transactions supplementaires...</div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
