import React, { useState, useEffect, useRef } from "react";
import { 
  Server, 
  Database, 
  Cloud, 
  Terminal, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  RefreshCw, 
  Calendar, 
  Lock, 
  Unlock, 
  CloudDownload,
  AlertOctagon,
  ArrowRight,
  Play,
  Settings,
  ChevronRight,
  ShieldCheck,
  Check,
  Copy
} from "lucide-react";

interface LogEntry {
  time: string;
  type: "INFO" | "SUCCESS" | "WARN" | "ERROR" | "CRITICAL";
  message: string;
}

export default function DisasterRecovery() {
  // Simulation Controller States
  const [simulationMode, setSimulationMode] = useState<"success" | "failure">("success");
  const [simulationState, setSimulationState] = useState<"idle" | "running" | "completed">("idle");
  const [progress, setProgress] = useState(0);
  const [currentAction, setCurrentAction] = useState("Waiting for execution...");
  
  // Real-time logs state
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isCopied, setIsCopied] = useState(false);
  const consoleEndRef = useRef<HTMLDivElement>(null);

  // Editable configurations for the simulation to make it hyper interactive
  const [s3Bucket, setS3Bucket] = useState("herboferme-backups-secure");
  const [mongoVersion, setMongoVersion] = useState("v5.0.6");
  const [archiveSize, setArchiveSize] = useState("2.4 GB");

  // Format dynamic time stamps
  const getTimestamp = (offsetSec: number = 0) => {
    const d = new Date();
    if (offsetSec !== 0) {
      d.setSeconds(d.getSeconds() + offsetSec);
    }
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
  };

  // Auto scroll terminal logs
  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // Log sequence script trigger
  const runSimulation = () => {
    if (simulationState === "running") return;
    
    setSimulationState("running");
    setProgress(0);
    setLogs([]);

    const startTime = new Date();
    
    // Add logs step-by-step matching the simulated progress percentage
    const addLog = (type: LogEntry["type"], message: string, secOffset: number) => {
      const logTime = new Date(startTime.getTime() + secOffset * 1000);
      const hh = String(logTime.getHours()).padStart(2, '0');
      const mm = String(logTime.getMinutes()).padStart(2, '0');
      const ss = String(logTime.getSeconds()).padStart(2, '0');
      
      setLogs((prev) => [...prev, { time: `${hh}:${mm}:${ss}`, type, message }]);
    };

    // Step 1: Initialize
    setTimeout(() => {
      setProgress(5);
      setCurrentAction("Initializing recover script...");
      addLog("INFO", "Initiating 'restore-test.sh' script...", 0);
    }, 500);

    // Step 2: S3 Connect
    setTimeout(() => {
      setProgress(15);
      setCurrentAction("Securing AWS connection...");
      addLog("INFO", `Connecting to AWS S3 bucket '${s3Bucket}'... Success.`, 2);
    }, 1500);

    // Step 3: Archive download
    setTimeout(() => {
      setProgress(30);
      setCurrentAction("Downloading backup archive...");
      addLog("INFO", `Downloading encrypted backup archive (${archiveSize})...`, 4);
    }, 3000);

    // Step 4: Archive complete + decrypt
    setTimeout(() => {
      setProgress(50);
      setCurrentAction("Decrypting downloaded pack...");
      addLog("INFO", "Download complete. Decrypting archive...", 8);
    }, 5500);

    // Step 5: Container start
    setTimeout(() => {
      setProgress(65);
      setCurrentAction("Allocating MongoDB pod...");
      addLog("INFO", `Spinning up temporary MongoDB container (${mongoVersion})...`, 12);
    }, 7500);

    // Branching logic: Success or Failure simulations
    if (simulationMode === "success") {
      // Step 6: Restoring (Progress increments)
      setTimeout(() => {
        setProgress(72);
        setCurrentAction("Restoring tables...");
        addLog("INFO", "Restoring data to MongoDB... (45% complete)", 15);
      }, 9500);

      setTimeout(() => {
        setProgress(78);
        setCurrentAction("Rebuilding indexes...");
        addLog("INFO", "Restoring data to MongoDB... (85% complete)", 18);
      }, 11500);

      setTimeout(() => {
        setProgress(85);
        setCurrentAction("Finalizing collection keys...");
        addLog("INFO", "Restoring data to MongoDB... (88% complete)", 20);
      }, 13000);

      // Step 7: Completed DB Restore
      setTimeout(() => {
        setProgress(90);
        setCurrentAction("Data restore successful.");
        addLog("SUCCESS", "Data restore complete.", 22);
      }, 15000);

      // Step 8: verification checksums
      setTimeout(() => {
        setProgress(94);
        setCurrentAction("Running data verification...");
        addLog("INFO", "Verifying data integrity with checksums...", 24);
      }, 16500);

      setTimeout(() => {
        setProgress(97);
        setCurrentAction("Integrity match validated.");
        addLog("SUCCESS", "Verification passed. No discrepancies found.", 26);
      }, 18500);

      // Step 9: Teardown
      setTimeout(() => {
        setProgress(99);
        setCurrentAction("Cleaning environment...");
        addLog("INFO", "Teardown initiated. Destroying temporary container and cleaning up...", 28);
      }, 20500);

      // Final: Finish
      setTimeout(() => {
        setProgress(100);
        setCurrentAction("Finished successfully.");
        setSimulationState("completed");
        addLog("INFO", "Process 'restore-test.sh' finished successfully.", 31);
      }, 22500);

    } else {
      // Failure Simulation Mode
      setTimeout(() => {
        setProgress(72);
        setCurrentAction("Extracting keys...");
        addLog("INFO", "Restoring data to MongoDB... (45% complete)", 9500);
      }, 9500);

      setTimeout(() => {
        setProgress(76);
        setCurrentAction("Encountered corrupted blocks.");
        addLog("ERROR", "Checksum download mismatch! Downloaded archive cryptographically corrupt.", 11500);
      }, 11500);

      setTimeout(() => {
        setProgress(80);
        setCurrentAction("Retrying backup extraction...");
        addLog("WARN", "Retrying decryption fallback scheme (Attempt 2/3)...", 13500);
      }, 13500);

      setTimeout(() => {
        setProgress(84);
        setCurrentAction("Decrypt retry error.");
        addLog("ERROR", "Checksum download mismatch on retry attempt 2! Keys do not align with cloud bucket salt.", 15500);
      }, 15500);

      setTimeout(() => {
        setProgress(88);
        setCurrentAction("Aborting restore task.");
        addLog("CRITICAL", "Verification failed. 2 critical data integrity errors detected in segment block #402f.", 17500);
      }, 17500);

      setTimeout(() => {
        setProgress(95);
        setCurrentAction("Cleaning up corrupt instances...");
        addLog("INFO", "Teardown initiated. Cleaning environment and warning network coordinators...", 19500);
      }, 19500);

      setTimeout(() => {
        setProgress(100);
        setCurrentAction("Terminated with exit code 1.");
        setSimulationState("completed");
        addLog("ERROR", "Process 'restore-test.sh' terminated with error exit code 1.", 21500);
      }, 21500);
    }
  };

  const copyToClipboard = () => {
    const textToCopy = logs.map(l => `[${l.time}] ${l.type}: ${l.message}`).join("\n");
    navigator.clipboard.writeText(textToCopy);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Seed default logs on mount
  useEffect(() => {
    setLogs([
      { time: "14:32:01", type: "INFO", message: "Initiating 'restore-test.sh' script..." },
      { time: "14:32:03", type: "INFO", message: "Connecting to AWS S3 bucket 'herboferme-backups-secure'... Success." },
      { time: "14:32:05", type: "INFO", message: "Downloading encrypted backup archive (2.4 GB)..." },
      { time: "14:32:18", type: "INFO", message: "Download complete. Decrypting archive..." },
      { time: "14:32:25", type: "INFO", message: "Spinning up temporary MongoDB container (v5.0.6)..." },
      { time: "14:32:28", type: "INFO", message: "Restoring data to MongoDB... (45% complete)" },
      { time: "14:32:38", type: "INFO", message: "Restoring data to MongoDB... (85% complete)" },
      { time: "14:32:36", type: "INFO", message: "Restoring data to MongoDB... (88% complete)" },
      { time: "14:32:42", type: "SUCCESS", message: "Data restore complete." },
      { time: "14:32:43", type: "INFO", message: "Verifying data integrity with checksums..." },
      { time: "14:32:48", type: "SUCCESS", message: "Verification passed. No discrepancies found." },
      { time: "14:32:50", type: "INFO", message: "Teardown initiated. Destroying temporary container and cleaning up..." },
      { time: "14:32:55", type: "INFO", message: "Process 'restore-test.sh' finished successfully." }
    ]);
  }, []);

  return (
    <div 
      className="w-full text-slate-100 font-sans p-6 rounded-3xl bg-[#030911] border border-slate-900 shadow-2xl relative overflow-hidden flex flex-col gap-6"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 10%, rgba(14, 116, 144, 0.12) 0%, transparent 60%),
          linear-gradient(rgba(12, 28, 48, 0.3) 1px, transparent 1px),
          linear-gradient(90deg, rgba(12, 28, 48, 0.3) 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 28px 28px, 28px 28px",
      }}
      id="dr-simulation-center"
    >
      {/* Dynamic Grid Overlay Decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(99,102,241,0.05),transparent_70%)] pointer-events-none" />

      {/* TOP HEADER: TITLE & TEST COUNTDOWN */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 z-10">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2 font-sans uppercase">
            <span>Herboferme - Disaster Recovery Simulation Center</span>
          </h1>
          <p className="text-xs text-slate-400 font-medium">
            Backup & Disaster Recovery Simulation: <span className="font-mono text-cyan-400 font-bold">'restore-test.sh'</span> Process
          </p>
        </div>

        {/* Next Test Countdown Badge */}
        <div className="flex items-center gap-3.5 bg-slate-950/80 border border-cyan-500/25 px-4.5 py-2.5 rounded-2xl shadow-[inset_0_1px_5px_rgba(20,184,166,0.07)]">
          <div className="text-left">
            <p className="text-[9px] font-bold text-slate-450 uppercase tracking-wider font-sans">Next Test in</p>
            <p className="text-base font-black text-white font-mono leading-none mt-0.5">14 Days</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Calendar className="w-5 h-5 animate-pulse" />
          </div>
        </div>
      </div>

      {/* HIGH FIDELITY DIAGRAM FLOW BOARD */}
      <div className="w-full bg-slate-950/45 backdrop-blur-xl border border-slate-900 rounded-2xl p-6.5 relative overflow-hidden flex flex-col gap-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-44 h-44 bg-cyan-500/5 blur-[80px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-44 h-44 bg-indigo-500/5 blur-[80px] rounded-full pointer-events-none" />

        {/* 3 NODE DIAGRAM CONTAINER */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center justify-center select-none py-4 relative">
          
          {/* NODE 1: AWS S3 COLD STORAGE */}
          <div className="md:col-span-3 bg-slate-950/70 border border-slate-900 p-5 rounded-2xl flex flex-col items-center justify-center text-center relative group hover:border-cyan-500/25 transition-all">
            {/* Glowing neon background circle */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/0 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-all blur" />
            
            <div className="w-16 h-16 rounded-full bg-[#020b13] border-2 border-dashed border-cyan-500/20 flex items-center justify-center text-cyan-400 relative mb-3">
              <Cloud className="w-8 h-8" />
              <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                <Lock className="w-3 h-3" />
              </div>
            </div>

            <span className="text-sm font-black text-white block">AWS S3</span>
            <span className="text-[10px] text-slate-400 mt-1 block font-mono font-medium">(Cold Storage)</span>

            {/* Simulated file stats overlay */}
            <div className="mt-3.5 px-3 py-1 bg-slate-900/60 border border-slate-800 rounded-lg text-[9px] font-mono text-cyan-300">
              {s3Bucket}
            </div>
          </div>

          {/* DYNAMIC PIPELINE DIRECTORS: AWS -> SCRIPT */}
          <div className="md:col-span-1 flex flex-row md:flex-col items-center justify-center gap-1">
            <div className="flex md:flex-col gap-1.5 items-center justify-center">
              <span className={`w-2.5 h-1 md:w-1 md:h-2.5 rounded-full ${simulationState === "running" ? "bg-cyan-400 animate-ping" : "bg-slate-800"}`} />
              <div className="flex items-center text-cyan-400/50">
                <ArrowRight className="w-4 h-4 md:rotate-0" />
              </div>
              <span className={`w-2.5 h-1 md:w-1 md:h-2.5 rounded-full ${simulationState === "running" ? "bg-cyan-400" : "bg-slate-800"}`} />
            </div>
          </div>

          {/* NODE 2: SCRIP EXECUTION ENGINE (CENTERED GLOWING DIAL) */}
          <div className="md:col-span-3 flex flex-col items-center justify-center text-center py-4 px-2 relative">
            <div className="relative w-36 h-36 flex items-center justify-center">
              {/* Spinning progress loader loop */}
              <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle 
                  cx="50" 
                  cy="50" 
                  r="42" 
                  stroke="rgba(15, 23, 42, 0.6)" 
                  strokeWidth="6" 
                  fill="transparent" 
                />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="42" 
                  stroke={simulationMode === "failure" && simulationState === "running" && progress > 70 ? "#f43f5e" : "#06b6d4"}
                  strokeWidth="7" 
                  strokeDasharray="264" 
                  strokeDashoffset={264 - (progress / 100) * 264}
                  strokeLinecap="round"
                  fill="transparent" 
                  className="transition-all duration-300"
                  style={{
                    filter: `drop-shadow(0 0 8px ${simulationMode === "failure" && simulationState === "running" && progress > 70 ? "rgba(244,63,94,0.4)" : "rgba(6,182,212,0.4)"})`
                  }}
                />
              </svg>

              <div className="w-24 h-24 rounded-full bg-slate-950 border border-slate-800 flex flex-col items-center justify-center z-10 shadow-2xl relative">
                <Terminal className={`w-7 h-7 mb-1 ${simulationState === "running" ? "text-cyan-400 animate-pulse" : "text-slate-400"}`} />
                <span className="text-lg font-black font-mono text-white select-none">
                  {progress}%
                </span>
                <span className="text-[8px] font-bold text-slate-450 tracking-wider font-mono uppercase mt-0.5">
                  Execution
                </span>
              </div>
            </div>

            <span className="text-xs font-mono font-bold text-slate-300 mt-4 block leading-none">
              'restore-test.sh'
            </span>
            <span className="text-[10px] font-semibold text-cyan-400/80 mt-1.5 block uppercase tracking-wider">
              {currentAction}
            </span>
          </div>

          {/* DYNAMIC PIPELINE DIRECTORS: SCRIPT -> TEMPORARY DB */}
          <div className="md:col-span-1 flex flex-row md:flex-col items-center justify-center gap-1">
            <div className="flex md:flex-col gap-1.5 items-center justify-center">
              <span className={`w-2.5 h-1 md:w-1 md:h-2.5 rounded-full ${simulationState === "running" && progress > 65 ? "bg-indigo-400 animate-ping" : "bg-slate-800"}`} />
              <div className="flex items-center text-indigo-400/50">
                <ArrowRight className="w-4 h-4 md:rotate-0" />
              </div>
              <span className={`w-2.5 h-1 md:w-1 md:h-2.5 rounded-full ${simulationState === "running" && progress > 65 ? "bg-indigo-400" : "bg-slate-800"}`} />
            </div>
          </div>

          {/* NODE 3: TEMPORARY RESTORE CONTAINER */}
          <div className="md:col-span-3 bg-slate-950/70 border border-slate-900 p-5 rounded-2xl flex flex-col items-center justify-center text-center relative group hover:border-indigo-500/25 transition-all">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500/0 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-all blur" />
            
            <div className="w-16 h-16 rounded-full bg-[#020b13] border-2 border-dashed border-indigo-500/20 flex items-center justify-center text-indigo-400 relative mb-3">
              {simulationState === "running" ? (
                <div className="relative">
                  <Database className="w-8 h-8 text-indigo-400 animate-pulse" />
                  <span className="absolute -inset-2 rounded-full border border-indigo-500/30 animate-ping pointer-events-none" />
                </div>
              ) : (
                <Database className="w-8 h-8" />
              )}
              
              <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-indigo-500/10 border border-indigo-400/40 flex items-center justify-center text-indigo-300">
                {simulationState === "completed" && simulationMode === "success" ? (
                  <Unlock className="w-3 h-3 text-emerald-400" />
                ) : (
                  <Lock className="w-3 h-3" />
                )}
              </div>
            </div>

            <span className="text-sm font-black text-white block">Temporary MongoDB</span>
            <span className="text-[10px] text-slate-400 mt-1 block font-mono font-medium">(Restore Container)</span>

            {/* Setup specs badge */}
            <div className="mt-3.5 px-3 py-1 bg-slate-900/60 border border-slate-800 rounded-lg text-[9px] font-mono text-indigo-300">
              {mongoVersion}
            </div>
          </div>

        </div>

        {/* BOTTOM TOGGLES & RUN SIMULATOR CONTROLS (MATCHES SCREENSHOT PRECISELY) */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4.5 pt-5 border-t border-slate-900/35">
          
          {/* INTERACTIVE TOGGLE GROUP FOR SOC-2 AUDIT SIMULATIONS */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-slate-950 p-2 rounded-2xl border border-slate-900">
            
            {/* SUCCESS TOGGLE SHIELD BUTTON */}
            <button 
              onClick={() => {
                setSimulationMode("success");
                if (simulationState === "idle") {
                  setLogs([]);
                }
              }}
              className={`px-4.5 py-3 rounded-xl border flex items-center gap-2.5 transition-all text-xs cursor-pointer ${
                simulationMode === "success" 
                  ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-300 shadow-[inset_0_1px_4px_rgba(16,185,129,0.15)] font-bold" 
                  : "bg-transparent border-transparent text-slate-400 hover:text-white"
              }`}
            >
              <CheckCircle2 className={`w-4 h-4 ${simulationMode === "success" ? "text-emerald-400 animate-bounce" : "text-slate-450"}`} />
              <div className="text-left font-sans">
                <span className="block leading-none uppercase font-extrabold text-[10px] tracking-wider">SUCCESS</span>
                <span className="text-[9px] font-mono font-medium text-slate-400 mt-0.5 block leading-none">Data Integrity Verified</span>
              </div>
            </button>

            {/* FAILURE TOGGLE SLIDER BUTTON */}
            <button 
              onClick={() => {
                setSimulationMode("failure");
                if (simulationState === "idle") {
                  setLogs([]);
                }
              }}
              className={`px-4.5 py-3 rounded-xl border flex items-center gap-3 transition-all text-xs cursor-pointer ${
                simulationMode === "failure" 
                  ? "bg-rose-950/30 border-rose-500/40 text-rose-300 shadow-[inset_0_1px_4px_rgba(244,63,94,0.15)] font-bold" 
                  : "bg-transparent border-transparent text-slate-400 hover:text-white"
              }`}
            >
              <XCircle className={`w-4 h-4 ${simulationMode === "failure" ? "text-rose-450 animate-pulse" : "text-slate-450"}`} />
              <div className="text-left font-sans flex-1">
                <span className="block leading-none uppercase font-extrabold text-[10px] tracking-wider">FAILURE</span>
                <span className="text-[9px] font-mono font-medium text-slate-400 mt-0.5 block leading-none">Simulate Corrupt Pack</span>
              </div>

              {/* Slider pill toggle element */}
              <div className={`w-8 h-4.5 rounded-full p-0.5 transition-colors duration-300 relative ${simulationMode === "failure" ? "bg-rose-505" : "bg-slate-800"}`}>
                <div className={`w-3.5 h-3.5 rounded-full bg-white transition-transform ${simulationMode === "failure" ? "translate-x-3.5" : "translate-x-0"}`} />
              </div>
            </button>

          </div>

          {/* RUN CRITICAL SCRIPT TRIGGER */}
          <button 
            onClick={runSimulation}
            disabled={simulationState === "running"}
            className="px-8.5 py-4.5 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-550 hover:to-indigo-550 disabled:from-slate-800 disabled:to-slate-900 text-white font-extrabold text-xs tracking-widest uppercase rounded-xl shadow-lg hover:shadow-cyan-500/10 cursor-pointer transition-all duration-300 flex items-center justify-center gap-3.5"
          >
            {simulationState === "running" ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
                <span>Simulating...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 text-white fill-current" />
                <span>Execute 'restore-test.sh'</span>
              </>
            )}
          </button>
        </div>

      </div>

      {/* PROCESS LOG BLOCK (REAL-TIME CONSOLE CONFORMS TO THE SCREENSHOT EXACTLY) */}
      <div className="flex-1 flex flex-col gap-3 relative min-h-[340px]">
        
        {/* Terminal Title & Controls bar */}
        <div className="flex justify-between items-center px-1">
          <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Terminal className="text-cyan-400 w-4 h-4" />
            <span>Process Logs (Real-time)</span>
          </span>

          <div className="flex items-center gap-3">
            {/* Quick parameter specs configuration toggle to satisfy high visual layout */}
            <div className="flex items-center gap-3 px-3 py-1 bg-slate-950/60 border border-slate-900 rounded-xl relative group">
              <span className="text-[9.5px] font-mono text-slate-400 font-bold uppercase transition-all">Config Sandbox</span>
              <Settings className="w-3.5 h-3.5 text-slate-450 hover:text-cyan-400 cursor-pointer transition" />
              
              {/* Quick Config popover element */}
              <div className="absolute right-0 top-7 w-56 p-4 rounded-xl bg-slate-950/95 border border-slate-900 hidden group-hover:block z-50 shadow-2xl">
                <span className="text-[10px] font-mono uppercase text-slate-450 tracking-wider block mb-2 font-black">Environment Specs</span>
                <div className="flex flex-col gap-2.5">
                  <label className="flex flex-col gap-1 text-[9.5px] font-mono font-semibold text-slate-400">
                    S3 BUCKET:
                    <input 
                      type="text" 
                      value={s3Bucket} 
                      onChange={(e) => setS3Bucket(e.target.value)} 
                      className="bg-slate-900 text-cyan-300 p-1 px-2 border border-slate-800 rounded outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1 text-[9.5px] font-mono font-semibold text-slate-400">
                    MONGO VERSION:
                    <input 
                      type="text" 
                      value={mongoVersion} 
                      onChange={(e) => setMongoVersion(e.target.value)} 
                      className="bg-slate-900 text-indigo-300 p-1 px-2 border border-slate-800 rounded outline-none"
                    />
                  </label>
                  
                  <label className="flex flex-col gap-1 text-[9.5px] font-mono font-semibold text-slate-400">
                    BACKUP SIZE:
                    <input 
                      type="text" 
                      value={archiveSize} 
                      onChange={(e) => setArchiveSize(e.target.value)} 
                      className="bg-slate-900 text-teal-300 p-1 px-2 border border-slate-800 rounded outline-none"
                    />
                  </label>
                </div>
              </div>
            </div>

            <button 
              onClick={copyToClipboard}
              className="p-2 bg-slate-950/80 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-900 rounded-xl transition cursor-pointer select-none"
              title="Copier les logs de transaction"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-450" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* GLOWING BLACK CONSOLE SCREEN WITH CUSTOM AUTOSCROLL COMPLIANT OUTPUT */}
        <div className="flex-1 rounded-2xl border border-slate-900 bg-black/75 p-5 font-mono text-xs text-slate-300 leading-relaxed overflow-y-auto max-h-[300px] shadow-inner relative flex flex-col gap-1.5 custom-scrollbar min-h-[220px]">
          {logs.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-500 py-10 select-none">
              <Terminal className="w-8 h-8 opacity-40 mb-2 animate-bounce" />
              <p className="font-mono text-[11px] font-bold">Consoles inactive. Click 'Execute restore-test.sh' to stream real-time logs.</p>
            </div>
          ) : (
            logs.map((log, i) => {
              const colorClass = log.type === "SUCCESS" 
                ? "text-emerald-400 font-bold" 
                : log.type === "WARN" 
                  ? "text-amber-400 font-semibold" 
                  : log.type === "ERROR" 
                    ? "text-rose-400 font-bold" 
                    : log.type === "CRITICAL" 
                      ? "text-rose-500 bg-rose-950/20 px-1 border border-rose-500/20 font-black" 
                      : "text-slate-205";

              const prefixColor = log.type === "SUCCESS" 
                ? "text-emerald-500 font-extrabold" 
                : log.type === "ERROR" 
                  ? "text-rose-505 font-extrabold" 
                  : log.type === "CRITICAL" 
                    ? "text-rose-550 font-extrabold animate-pulse" 
                    : "text-cyan-500";

              return (
                <div key={i} className="flex gap-2.5 items-start hover:bg-white/5 py-0.5 px-1 rounded transition duration-150">
                  <span className="text-slate-500 font-medium whitespace-nowrap">[{log.time}]</span>
                  <span className={`${prefixColor} font-mono font-bold whitespace-nowrap text-[10.5px]`}>{log.type}:</span>
                  <span className={`${colorClass} flex-1 text-[11px]`}>{log.message}</span>
                </div>
              );
            })
          )}
          
          {simulationState === "running" && (
            <div className="flex items-center gap-1.5 mt-1 select-none">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
              <span className="text-[10px] text-cyan-400/80 font-semibold animate-pulse">Running active script transaction pipeline...</span>
            </div>
          )}

          {/* Glowing blinking terminal cursor block */}
          {logs.length > 0 && simulationState !== "running" && (
            <span className="inline-block w-2.5 h-4.5 bg-cyan-400 ml-1 mt-1 animate-[pulse_0.8s_infinite] select-none" />
          )}
          
          <div ref={consoleEndRef} />
        </div>

      </div>

    </div>
  );
}
