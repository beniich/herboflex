import React, { useState, useEffect } from "react";
import { Clock, Cpu, Server, Activity, ArrowUpRight, ArrowDownRight, User, Terminal, CheckCircle2, RefreshCw } from "lucide-react";

export default function PerformanceMetrics() {
  const [activeTab, setActiveTab] = useState<string>("Dashboard");
  const [currentTime, setCurrentTime] = useState<string>("");
  
  // Custom states that simulate real-time metrics fluctuation near the image values
  const [latency, setLatency] = useState<number>(42);
  const [avgLatency, setAvgLatency] = useState<number>(38);
  const [p99, setP99] = useState<number>(110);
  const [throughput, setThroughput] = useState<number>(3200);
  const [reads, setReads] = useState<number>(2800);
  const [writes, setWrites] = useState<number>(400);
  const [cpu, setCpu] = useState<number>(15);
  const [memory, setMemory] = useState<number>(60);
  const [activeNodes, setActiveNodes] = useState<number>(12);
  const [nodesTotal, setNodesTotal] = useState<number>(16);
  const [isNodesActive, setIsNodesActive] = useState<boolean>(true);
  
  // Fluctuating values for sparklines and charts
  const [tick, setTick] = useState<number>(0);

  useEffect(() => {
    // 1. Dynamic UTC Clock aligned to: Oct 27, 2023 - 14:32:45 UTC
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" };
      const datePart = now.toLocaleDateString("en-US", options);
      const timePart = now.toTimeString().split(" ")[0]; // HH:MM:SS
      setCurrentTime(`${datePart} - ${timePart} UTC`);
    };
    updateTime();
    const clockInterval = setInterval(updateTime, 1000);

    // 2. Continuous slight oscillation to maintain a "live" feel
    const metricsInterval = setInterval(() => {
      setTick((t) => t + 1);
      
      setLatency((prev) => {
        const delta = Math.floor(Math.random() * 3) - 1; // -1, 0, +1
        const next = prev + delta;
        return next >= 40 && next <= 45 ? next : 42;
      });

      setThroughput((prev) => {
        const delta = Math.floor(Math.random() * 10) - 5;
        const next = prev + delta;
        return next >= 3180 && next <= 3220 ? next : 3200;
      });

      setReads((prev) => {
        const delta = Math.floor(Math.random() * 8) - 4;
        const next = prev + delta;
        return next >= 2780 && next <= 2820 ? next : 2800;
      });

      setWrites((prev) => {
        const delta = Math.floor(Math.random() * 4) - 2;
        const next = prev + delta;
        return next >= 395 && next <= 405 ? next : 400;
      });

      setCpu((prev) => {
        // CPU fluctuates slightly around 15%
        const delta = (Math.random() * 2 - 1);
        const next = parseFloat((prev + delta).toFixed(1));
        return next >= 13 && next <= 17 ? next : 15;
      });

      setMemory((prev) => {
        // Memory fluctuates slightly around 60%
        const delta = Math.floor(Math.random() * 2) - 1;
        const next = prev + delta;
        return next >= 59 && next <= 61 ? next : 60;
      });
    }, 2500);

    return () => {
      clearInterval(clockInterval);
      clearInterval(metricsInterval);
    };
  }, []);

  // Helper to draw clean circular percentage speedometer gauge tracks
  const drawCircularGauge = (percentage: number, colorClass: string, radius: number = 16) => {
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;
    return (
      <svg className="w-14 h-14 transform -rotate-90 shrink-0" viewBox="0 0 40 40">
        <circle
          cx="20"
          cy="20"
          r={radius}
          className="stroke-slate-900/40"
          strokeWidth="3"
          fill="transparent"
        />
        <circle
          cx="20"
          cy="20"
          r={radius}
          className={`${colorClass} transition-all duration-1000 ease-out`}
          strokeWidth="3.5"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
        />
      </svg>
    );
  };

  return (
    <div 
      className="w-full text-slate-100 font-sans p-6 rounded-3xl bg-[#030a10]/95 border border-slate-900 shadow-2xl relative overflow-hidden flex flex-col gap-6"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 0%, rgba(13, 148, 136, 0.15) 0%, transparent 55%),
          linear-gradient(rgba(10, 20, 30, 0.4) 1px, transparent 1px),
          linear-gradient(90deg, rgba(10, 20, 30, 0.4) 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 24px 24px, 24px 24px",
      }}
      id="performance-dashboard-workspace"
    >
      
      {/* 1. Header Row matches visual #1 */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5 font-sans">
            <span className="text-teal-400 font-extrabold">Herboferme:</span>
            <span className="font-medium text-slate-200">Back-end Performance & Health Metrics</span>
          </h1>
          
          {/* Subtitle / Tab menu mimics Image #1 precisely */}
          <div className="flex items-center gap-1 mt-3 border-b border-slate-900/60 pb-1 shrink-0 relative">
            {["Dashboard", "Metrics", "Compliance", "Settings"].map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 text-xs font-semibold tracking-wide uppercase transition-all duration-300 relative rounded-lg cursor-pointer ${
                    isActive ? "text-teal-400 font-bold" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {tab}
                  {isActive && (
                    <span className="absolute bottom-0 left-4 right-4 h-[3px] bg-teal-400 rounded-full shadow-[0_0_8px_#14b8a6]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Clock block with user avatar */}
        <div className="flex items-center gap-4 self-end md:self-center">
          <div className="px-4 py-2 rounded-2xl bg-slate-950/80 border border-slate-900 shadow-inner flex items-center gap-2 font-mono text-xs text-slate-300 font-semibold">
            <Clock className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
            <span>{currentTime || "Oct 27, 2023 - 14:32:45 UTC"}</span>
          </div>

          <div className="w-8 h-8 rounded-full bg-slate-900 border border-teal-500/20 flex items-center justify-center text-teal-400 hover:border-teal-400 transition cursor-pointer hover:shadow-lg shadow-teal-500/10">
            <User className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* 2. Main Double-Card Visual Layout with Radial Dial in Center */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch my-2">
        
        {/* LEFT CARD: REQUEST LATENCY (MS) */}
        <div className="lg:col-span-5 bg-slate-950/45 backdrop-blur-xl rounded-2xl border border-teal-500/15 shadow-2xl flex flex-col justify-between overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 blur-[50px] rounded-full pointer-events-none" />
          
          {/* Windows/Mac OS tab controls bar */}
          <div className="bg-slate-950/50 border-b border-slate-900/50 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/75" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/75" />
            </div>
            <span className="font-mono text-[9px] text-teal-400 uppercase tracking-widest font-black">
              request_latency_monitor // node_884b
            </span>
          </div>

          <div className="p-5 flex-1 flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-base font-bold text-white tracking-wide">Request Latency (ms)</h2>
                <p className="text-[10px] text-slate-400 font-medium">Real-time last 60 minutes</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black font-mono text-[#38bdf8] drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]">
                  {latency} <span className="text-xs font-semibold text-slate-400 font-mono">ms</span>
                </span>
              </div>
            </div>

            {/* Custom High Fidelity Live Chart SVG with Highlight guides */}
            <div className="h-44 w-full relative border-b border-l border-slate-900/80 my-2">
              {/* Horizontal Grid lines and labels */}
              <div className="absolute -left-7 top-0 text-[8.5px] font-mono text-slate-500">120 ms</div>
              <div className="absolute -left-7 top-[25%] text-[8.5px] font-mono text-slate-500">90 ms</div>
              <div className="absolute -left-7 top-[50%] text-[8.5px] font-mono text-slate-500">60 ms</div>
              <div className="absolute -left-7 top-[75%] text-[8.5px] font-mono text-slate-500">42 ms</div>
              <div className="absolute -left-4 bottom-0 text-[8.5px] font-mono text-slate-500">0</div>

              <div className="absolute inset-x-0 top-[25%] border-b border-dashed border-slate-900/30" />
              <div className="absolute inset-x-0 top-[50%] border-b border-dashed border-slate-900/30" />
              <div className="absolute inset-x-0 top-[75%] border-b border-dashed border-slate-900/30" />

              {/* Vertical Glowing Highlight Selection bar (around x=65%) */}
              <div 
                className="absolute left-[65%] top-0 bottom-0 w-[4px] bg-[#14b8a6]/10 border-l border-r border-[#14b8a6]/20 flex items-center justify-center"
                style={{ filter: "drop-shadow(0 0 4px rgba(20, 184, 166, 0.15))" }}
              >
                <div className="h-full w-px bg-teal-400/40" />
              </div>

              {/* Peak indicator dot & text on the chart */}
              <div className="absolute left-[65%] top-[12%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <span className="bg-slate-950/95 border border-teal-500/30 text-teal-300 font-mono text-[9px] px-1.5 py-0.5 rounded shadow-xl font-bold mb-1">
                  120 ms
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-teal-400 ring-4 ring-teal-400/20 animate-ping" />
                <span className="w-1.5 h-1.5 rounded-full bg-white absolute top-6" />
              </div>

              {/* SVG path exactly mimicking the image waveform */}
              <svg className="w-full h-full absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="latencyAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Wave path */}
                <path
                  d="M 0 55 C 5 54, 8 58, 12 50 C 16 42, 18 64, 22 55 C 26 46, 30 52, 34 40 C 38 62, 42 58, 46 52 C 50 46, 54 48, 58 55 C 62 62, 63 12, 65 14 C 67 16, 68 52, 72 49 C 76 46, 80 52, 84 45 C 88 38, 92 58, 100 54"
                  fill="none"
                  stroke="#14b8a6"
                  strokeWidth="2.2"
                  vectorEffect="non-scaling-stroke"
                  style={{ filter: "drop-shadow(0 0 3px rgba(20, 184, 166, 0.6))" }}
                />

                <path
                  d="M 0 55 C 5 54, 8 58, 12 50 C 16 42, 18 64, 22 55 C 26 46, 30 52, 34 40 C 38 62, 42 58, 46 52 C 50 46, 54 48, 58 55 C 62 62, 63 12, 65 14 C 67 16, 68 52, 72 49 C 76 46, 80 52, 84 45 C 88 38, 92 58, 100 54 L 100 100 L 0 100 Z"
                  fill="url(#latencyAreaGrad)"
                />
              </svg>

              {/* Dynamic current value indicator on the rightmost edge */}
              <div 
                className="absolute right-0 flex items-center gap-1 bg-slate-900 border border-slate-700/60 rounded px-1 animate-pulse"
                style={{ bottom: "46%" }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                <span className="text-[8.5px] font-mono text-teal-300 font-bold">{latency} ms</span>
              </div>

              {/* Bottom time indicators */}
              <div className="absolute left-2 bottom-1 text-[8px] font-mono text-slate-500">1:00</div>
              <div className="absolute left-[25%] bottom-1 text-[8px] font-mono text-slate-500">10:00</div>
              <div className="absolute left-[50%] bottom-1 text-[8px] font-mono text-slate-500">20:00</div>
              <div className="absolute left-[75%] bottom-1 text-[8px] font-mono text-slate-500">35:00</div>
              <div className="absolute right-2 bottom-1 text-[8px] font-mono text-slate-500">40:00</div>
            </div>

            {/* Custom Semicircular Gauge indicators row */}
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-900/30">
              <div className="bg-slate-950/50 p-3.5 rounded-xl border border-slate-900 flex items-center gap-3.5 hover:border-teal-500/20 transition-all">
                {drawCircularGauge(85, "stroke-teal-400 drop-shadow-[0_0_4px_rgba(20,184,166,0.5)]", 15)}
                <div>
                  <span className="text-[10px] text-slate-400 font-medium block leading-none">Avg Latency:</span>
                  <span className="text-sm font-bold font-mono text-white block mt-1">{avgLatency} ms</span>
                </div>
              </div>

              <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-900 flex items-center gap-2.5 hover:border-amber-500/20 transition-all">
                {drawCircularGauge(95, "stroke-amber-400 drop-shadow-[0_0_4px_rgba(245,158,11,0.5)]", 15)}
                <div>
                  <span className="text-[10px] text-slate-400 font-medium block leading-none">P99:</span>
                  <span className="text-sm font-semibold font-mono text-white block mt-1">{p99} ms</span>
                </div>
              </div>

              <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-900 flex items-center gap-2.5 hover:border-rose-500/20 transition-all">
                {drawCircularGauge(4, "stroke-rose-500 drop-shadow-[0_0_4px_rgba(244,63,94,0.5)]", 15)}
                <div>
                  <span className="text-[10px] text-slate-400 font-medium block leading-none">Error Rate:</span>
                  <span className="text-sm font-semibold font-mono text-white block mt-1">0.02%</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* MIDDLE DIAL: SYSTEM HEARTBEAT */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center p-3.5 rounded-2xl bg-[#01090f]/75 border border-slate-900 shadow-xl relative min-h-[300px]">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-black mb-6 hover:text-teal-300 transition-colors">
            System Heartbeat
          </span>

          {/* Core concentric circular dials of nested visual elements */}
          <div className="relative w-40 h-40 flex items-center justify-center">
            {/* Outer pulsating echo */}
            <div className="absolute inset-0 border border-teal-500/10 rounded-full animate-ping pointer-events-none" />
            
            {/* Outer dotted circular dial spinning */}
            <div className="absolute inset-1 border border-teal-500/20 rounded-full border-dashed animate-[spin_40s_linear_infinite]" />
            
            {/* Tick dials */}
            <svg className="absolute inset-1.5 w-[92%] h-[92%] opacity-60 animate-[spin_50s_linear_infinite_reverse]" viewBox="0 0 100 100">
              {[...Array(40)].map((_, i) => (
                <line
                  key={i}
                  x1="50"
                  y1="4"
                  x2="50"
                  y2="8"
                  stroke={i % 5 === 0 ? "#14b8a6" : "rgba(20, 184, 166, 0.3)"}
                  strokeWidth="1.5"
                  transform={`rotate(${i * 9} 50 50)`}
                />
              ))}
            </svg>

            {/* Middle solid arc ring */}
            <svg className="absolute inset-4 w-[80%] h-[80%] transform -rotate-90 animate-[spin_12s_ease-in-out_infinite]" viewBox="0 0 36 36">
              <path
                className="stroke-teal-400/80"
                strokeDasharray="40 100"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="transparent"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831"
                style={{ filter: "drop-shadow(0 0 4px rgba(20,184,166,0.4))" }}
              />
            </svg>

            {/* Deep dark central node glass hub */}
            <div className="w-24 h-24 rounded-full bg-slate-950/90 border border-teal-500/25 flex flex-col items-center justify-center z-10 shadow-[0_0_20px_rgba(20,184,166,0.15)] select-none">
              <span className="text-[8px] font-mono text-slate-400 tracking-widest font-extrabold uppercase leading-none">STATUS:</span>
              <p className="text-[13px] font-black text-teal-400 tracking-wider font-mono mt-1 drop-shadow-[0_0_6px_#14b8a6]">
                HEALTHY
              </p>
              
              <div className="flex items-center gap-1.5 mt-2.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-teal-500"></span>
                </span>
                <span className="text-[9px] font-mono text-slate-350">Synced</span>
              </div>
            </div>
          </div>

          <div className="text-center mt-6">
            <span className="text-[9.5px] font-semibold text-slate-400 font-sans block uppercase tracking-wide">Last Heartbeat:</span>
            <span className="text-xs font-bold text-white font-mono mt-0.5 block">2s ago</span>
          </div>
        </div>

        {/* RIGHT CARD: DATABASE THROUGHPUT (OPS/S) */}
        <div className="lg:col-span-5 bg-slate-950/45 backdrop-blur-xl rounded-2xl border border-teal-500/15 shadow-2xl flex flex-col justify-between overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-505/5 blur-[50px] rounded-full pointer-events-none" />
          
          <div className="bg-slate-950/50 border-b border-slate-900/50 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/75" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/75" />
            </div>
            <span className="font-mono text-[9px] text-teal-400 uppercase tracking-widest font-black">
              database_throughput_engine // db_6642
            </span>
          </div>

          <div className="p-5 flex-1 flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-base font-bold text-white tracking-wide">Database Throughput (ops/s)</h2>
                <p className="text-[10px] text-slate-400 font-medium">Read and write</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black font-mono text-indigo-400 drop-shadow-[0_0_12px_rgba(129,140,248,0.35)]">
                  {throughput.toLocaleString()} <span className="text-xs font-semibold text-slate-400 font-mono">ops/s</span>
                </span>
              </div>
            </div>

            {/* Custom High Fidelity Live Chart SVG with Highlight guides */}
            <div className="h-44 w-full relative border-b border-l border-slate-900/80 my-2">
              <div className="absolute -left-7 top-0 text-[8.5px] font-mono text-slate-500">4,500 ops/s</div>
              <div className="absolute -left-7 top-[25%] text-[8.5px] font-mono text-slate-500">3,500 ops/s</div>
              <div className="absolute -left-7 top-[50%] text-[8.5px] font-mono text-slate-500">2,800 ops/s</div>
              <div className="absolute -left-7 top-[75%] text-[8.5px] font-mono text-slate-500">1,500 ops/s</div>
              <div className="absolute -left-4 bottom-0 text-[8.5px] font-mono text-slate-500">0</div>

              <div className="absolute inset-x-0 top-[25%] border-b border-dashed border-slate-900/25" />
              <div className="absolute inset-x-0 top-[50%] border-b border-dashed border-slate-900/25" />
              <div className="absolute inset-x-0 top-[75%] border-b border-dashed border-slate-900/25" />

              {/* Purple Highlight Selection slice (around x=75%) */}
              <div className="absolute left-[75%] top-0 bottom-0 w-8 bg-indigo-500/5 border-l border-r border-indigo-500/15 pointer-events-none" />

              {/* Writes peak marker dot & text on the chart */}
              <div className="absolute left-[75%] top-[14%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <span className="bg-slate-950/95 border border-indigo-500/30 text-indigo-300 font-mono text-[9px] px-1.5 py-0.5 rounded shadow-xl font-bold mb-1">
                  4,500 ops/s
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 ring-4 ring-indigo-400/20 animate-ping" />
                <span className="w-1.5 h-1.5 rounded-full bg-white absolute top-6" />
              </div>

              {/* Double wave SVG paths */}
              <svg className="w-full h-full absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="throughputAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Primary curve path */}
                <path
                  d="M 0 54 C 5 52, 10 58, 15 48 C 20 38, 25 54, 30 45 C 35 36, 40 48, 45 40 C 50 46, 55 42, 60 48 C 65 54, 70 11, 75 14 C 80 17, 85 45, 90 42 C 95 38, 98 48, 100 44"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="2.2"
                  vectorEffect="non-scaling-stroke"
                  style={{ filter: "drop-shadow(0 0 3px rgba(99, 102, 241, 0.6))" }}
                />

                <path
                  d="M 0 54 C 5 52, 10 58, 15 48 C 20 38, 25 54, 30 45 C 35 36, 40 48, 45 40 C 50 46, 55 42, 60 48 C 65 54, 70 11, 75 14 C 80 17, 85 45, 90 42 C 95 38, 98 48, 100 44 L 100 100 L 0 100 Z"
                  fill="url(#throughputAreaGrad)"
                />
              </svg>

              {/* Real-time slider block on right edge */}
              <div 
                className="absolute right-0 flex items-center gap-1 bg-slate-900 border border-slate-700/60 rounded px-1"
                style={{ bottom: "52%" }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <span className="text-[8.5px] font-mono text-indigo-300 font-bold">3,200 ops/s</span>
              </div>

              {/* Bottom labels */}
              <div className="absolute left-2 bottom-1 text-[8px] font-mono text-slate-500">1:00</div>
              <div className="absolute left-[25%] bottom-1 text-[8px] font-mono text-slate-500">10:00</div>
              <div className="absolute left-[50%] bottom-1 text-[8px] font-mono text-slate-500">22:00</div>
              <div className="absolute left-[75%] bottom-1 text-[8px] font-mono text-slate-500">35:00</div>
              <div className="absolute right-2 bottom-1 text-[8px] font-mono text-slate-500">40:00</div>
            </div>

            {/* Bullet list status and progress capsule bar at bottom */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-3 border-t border-slate-900/30 gap-4 mt-1">
              <div className="flex items-center gap-4.5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#38bdf8] shadow-[0_0_6px_#38bdf8]" />
                  <span className="text-[10.5px] text-slate-400 font-sans">
                    Reads/s: <strong className="text-white font-mono ml-0.5">{reads}</strong>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#a78bfa] shadow-[0_0_6px_#a78bfa]" />
                  <span className="text-[10.5px] text-slate-400 font-sans">
                    Writes/s: <strong className="text-white font-mono ml-0.5">{writes}</strong>
                  </span>
                </div>
              </div>

              {/* Progress pool slider block precisely formatted matches Image #1 */}
              <div className="w-full sm:w-44 flex flex-col gap-1 sm:self-center">
                <div className="flex justify-between items-center text-[10px] text-slate-400 font-sans">
                  <span>Connection Pool:</span>
                  <span className="text-white font-mono font-bold">85/100</span>
                </div>
                <div className="w-full h-2.5 bg-slate-950 rounded-full border border-slate-900 p-[1.5px] overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-emerald-400 transition-all duration-1000" 
                    style={{ width: "85%" }} 
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* 4. Bottom Row Bento Widgets (4 column bento row) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
        
        {/* WIDGET 1: CPU USAGE */}
        <div className="bg-slate-950/45 border border-teal-500/12 rounded-2xl p-5 flex items-center justify-between hover:border-teal-400/20 transition-all duration-300 relative shadow-2xl overflow-hidden group">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500" />
          <div className="flex flex-col leading-relaxed justify-between h-full gap-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-extrabold">
              CPU Usage
            </span>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-black font-mono text-white tracking-tight">
                {cpu}%
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Small reactive mini sparkline curve in green */}
            <div className="w-16 h-8 opacity-75 mr-2">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path 
                  d="M 0 50 Q 15 40, 30 65 T 60 30 T 90 70 L 100 45" 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="2.5" 
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke" 
                />
              </svg>
            </div>
            
            {/* Percentage gauge mini */}
            <div className="relative flex items-center justify-center shrink-0">
              {drawCircularGauge(cpu, "stroke-emerald-400", 14)}
              <span className="absolute text-[8.5px] font-mono text-slate-300 font-bold">{Math.round(cpu)}%</span>
            </div>
          </div>
        </div>

        {/* WIDGET 2: MEMORY USAGE */}
        <div className="bg-slate-950/45 border border-teal-500/12 rounded-2xl p-5 flex items-center justify-between hover:border-teal-400/20 transition-all duration-300 relative shadow-2xl overflow-hidden group">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-[#38bdf8]" />
          <div className="flex flex-col leading-relaxed justify-between h-full gap-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-extrabold">
              Memory Usage
            </span>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-black font-mono text-white tracking-tight">
                {memory}%
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Small blue/cyan sparkline graph curve */}
            <div className="w-16 h-8 opacity-75 mr-2">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path 
                  d="M 0 65 Q 20 80, 40 45 T 70 70 T 100 50" 
                  fill="none" 
                  stroke="#38bdf8" 
                  strokeWidth="2.5" 
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke" 
                />
              </svg>
            </div>

            {/* Percentage gauge mini */}
            <div className="relative flex items-center justify-center shrink-0">
              {drawCircularGauge(memory, "stroke-sky-400", 14)}
              <span className="absolute text-[8.5px] font-mono text-slate-305 font-bold">{memory}%</span>
            </div>
          </div>
        </div>

        {/* WIDGET 3: ACTIVE NODES */}
        <div className="bg-slate-950/45 border border-teal-500/12 rounded-2xl p-5 flex items-center justify-between hover:border-teal-400/20 transition-all duration-300 relative shadow-2xl overflow-hidden group">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500" />
          <div className="flex flex-col leading-relaxed justify-between h-full gap-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-extrabold">
              Active Nodes
            </span>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="text-2xl font-black font-mono text-white tracking-tight">
                {isNodesActive ? "12 / 16" : "0 / 16"}
              </span>
            </div>
          </div>

          {/* Interactive Toggle slider capsule nicely matching Image 1 */}
          <div className="flex flex-col items-end gap-1.5">
            <button 
              onClick={() => setIsNodesActive(!isNodesActive)}
              className={`w-11 h-6 rounded-full p-[1.5px] transition-colors duration-300 cursor-pointer ${
                isNodesActive ? "bg-emerald-500" : "bg-slate-900 border border-slate-800"
              }`}
            >
              <div 
                className={`w-4.5 h-4.5 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                  isNodesActive ? "translate-x-5" : "translate-x-0"
                }`} 
              />
            </button>
            <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest leading-none">
              {isNodesActive ? "ONLINE" : "OFFLINE"}
            </span>
          </div>
        </div>

        {/* WIDGET 4: UPTIME */}
        <div className="bg-slate-950/45 border border-teal-500/12 rounded-2xl p-5 flex items-center justify-between hover:border-teal-400/20 transition-all duration-300 relative shadow-2xl overflow-hidden group">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-purple-500" />
          <div className="flex flex-col leading-relaxed justify-between h-full gap-2.5">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-extrabold">
              Uptime
            </span>
            <div className="flex flex-col">
              <span className="text-[19px] font-black font-mono text-teal-300 leading-none drop-shadow-[0_0_8px_rgba(20,184,166,0.25)]">
                99.998%
              </span>
              <span className="text-[10px] font-mono text-slate-450 mt-1 block">
                45d 12h
              </span>
            </div>
          </div>

          <div className="p-2.5 bg-slate-900/60 border border-slate-800 rounded-xl relative">
            <Server className="w-5 h-5 text-teal-400/60 animate-bounce" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-teal-405 animate-pulse" />
          </div>
        </div>

      </div>

    </div>
  );
}
