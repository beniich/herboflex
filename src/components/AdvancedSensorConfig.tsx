import React, { useState } from "react";
import { 
  Cpu, 
  Settings, 
  Activity, 
  CheckCircle, 
  CloudUpload, 
  RefreshCw, 
  Info, 
  HelpCircle,
  Sliders,
  Database,
  Check,
  RotateCcw
} from "lucide-react";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from "recharts";

interface FirmwareVersion {
  version: string;
  type: string;
  date: string;
  description: string;
  status: "Stable" | "Patch" | "Deprecated";
}

export default function AdvancedSensorConfig() {
  // Calibration states
  const [zeroOffset, setZeroOffset] = useState("0");
  const [spanAdjustment, setSpanAdjustment] = useState("10");
  const [tempComp, setTempComp] = useState(-5);
  const [calibrating, setCalibrating] = useState(false);
  const [calibrationSuccess, setCalibrationSuccess] = useState(false);

  // MQTT Config states
  const [brokerUrl, setBrokerUrl] = useState("wss://www.herboferme.com/wss-mqtt");
  const [clientId, setClientId] = useState("HF-CLIENT-991A");
  const [publishTopic, setPublishTopic] = useState("herboferme/sensors/884b/telemetry");
  const [tlsEnabled, setTlsEnabled] = useState(true);
  const [qosLevel, setQosLevel] = useState(true); // true = QoS 1, false = QoS 0
  const [configSaved, setConfigSaved] = useState(false);

  // Firmware states
  const [firmwareList, setFirmwareList] = useState<FirmwareVersion[]>([
    { version: "v2.3.1", type: "Stable", date: "24.07.2024", description: "Sensor restart description", status: "Stable" },
    { version: "v2.3.0", type: "Patch", date: "24.07.2024", description: "Firmware versions description", status: "Patch" },
    { version: "v2.2.5", type: "Deprecated", date: "12.06.2024", description: "Sensor revision a-tenoe", status: "Deprecated" },
    { version: "v2.2.4", type: "Stable", date: "01.05.2024", description: "Sensor updates description", status: "Deprecated" }
  ]);
  const [pushingUpdate, setPushingUpdate] = useState(false);

  // Mock calibration chart data
  const chartData = [
    { name: "00:00", value: 30 },
    { name: "04:00", value: 45 },
    { name: "08:00", value: 35 },
    { name: "12:00", value: 75 },
    { name: "16:00", value: 50 },
    { name: "20:00", value: 65 }
  ];

  const handleCalibrate = () => {
    setCalibrating(true);
    setCalibrationSuccess(false);
    setTimeout(() => {
      setCalibrating(false);
      setCalibrationSuccess(true);
      setTimeout(() => setCalibrationSuccess(false), 4000);
    }, 2000);
  };

  const handleSaveConfig = () => {
    setConfigSaved(true);
    setTimeout(() => setConfigSaved(false), 3000);
  };

  const handlePushUpdate = () => {
    setPushingUpdate(true);
    setTimeout(() => {
      setPushingUpdate(false);
      // Append a new version to the list
      const newVer: FirmwareVersion = {
        version: "v2.3.2-rc1",
        type: "Hotfix",
        date: new Date().toLocaleDateString("fr-FR"),
        description: "Emergency calibration and MQTT sync patch",
        status: "Stable"
      };
      setFirmwareList(prev => [newVer, ...prev]);
    }, 2500);
  };

  const handleRollback = (verStr: string) => {
    // Demote current versions
    setFirmwareList(prev => prev.map(f => {
      if (f.version === verStr) {
        return { ...f, status: "Stable" };
      }
      return { ...f, status: f.status === "Stable" ? "Patch" : f.status };
    }));
  };

  return (
    <div className="space-y-6 animate-fade-in" id="advanced-configurator-module">
      
      {/* Header element */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-emerald-950/10 border border-emerald-900/20 p-5 rounded-2xl">
        <div>
          <h2 className="text-lg font-black text-white uppercase tracking-wider">Configurateur de Capteur Avancé</h2>
          <p className="text-xs text-emerald-350 mt-1 font-semibold">Sensor ID: <span className="font-mono text-emerald-400 font-bold select-all">HF-IOT-884B</span></p>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-emerald-500/80 uppercase font-black bg-emerald-950/40 border border-emerald-900/60 px-3.5 py-1.5 rounded-xl">
          <Activity className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
          <span>Statut : Connecté [Bande US-915]</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Column 1: Calibration */}
        <section className="glass-card bg-[#051424]/60 backdrop-blur-md border border-emerald-900/30 p-6 rounded-2xl flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="font-black text-sm text-white uppercase tracking-wider">Calibration Directe</h3>
              <span className="text-[9px] font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded font-bold uppercase">Temps Réel</span>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[11px] mb-1.5 font-semibold">
                  <span className="text-slate-400">Décalage du Zéro (Zero Offset)</span>
                  <span className="text-emerald-400 font-mono font-extrabold">+0.000 ppm</span>
                </div>
                <div className="flex bg-[#020b04]/70 rounded-xl border border-emerald-900/40 overflow-hidden focus-within:border-emerald-500 transition-all">
                  <input 
                    type="text" 
                    value={zeroOffset} 
                    onChange={(e) => setZeroOffset(e.target.value)}
                    className="bg-transparent p-2.5 w-full text-xs text-white focus:outline-none font-mono"
                  />
                  <span className="p-2.5 text-[10px] text-emerald-500/70 border-l border-emerald-900/40 bg-emerald-950/20 font-mono font-bold">ppm</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1.5 font-semibold">
                  <span className="text-slate-400">Ajustement d'Étendue (Span)</span>
                  <span className="text-emerald-400 font-mono font-extrabold">+{spanAdjustment}%</span>
                </div>
                <div className="flex bg-[#020b04]/70 rounded-xl border border-emerald-900/40 overflow-hidden focus-within:border-emerald-500 transition-all">
                  <input 
                    type="text" 
                    value={spanAdjustment} 
                    onChange={(e) => setSpanAdjustment(e.target.value)}
                    className="bg-transparent p-2.5 w-full text-xs text-white focus:outline-none font-mono"
                  />
                  <span className="p-2.5 text-[10px] text-emerald-500/70 border-l border-emerald-900/40 bg-emerald-950/20 font-mono font-bold">%</span>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-2">Compensation Thermique (°C)</label>
                <input 
                  type="range" 
                  min="-10" 
                  max="10" 
                  value={tempComp}
                  onChange={(e) => setTempComp(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 h-1.5 bg-slate-900 rounded-lg appearance-none cursor-ew-resize mb-1.5"
                />
                <div className="flex justify-between text-[9px] text-slate-500 font-mono font-semibold">
                  <span>-10°C</span>
                  <span className="text-emerald-450 font-bold bg-emerald-950/20 px-1.5 py-0.2 rounded border border-emerald-900/30 font-mono text-[10px]">{tempComp}°C</span>
                  <span>+10°C</span>
                </div>
              </div>

              {/* Calibration Drift Chart with Recharts */}
              <div className="h-28 w-full bg-slate-950/60 rounded-xl p-2.5 border border-emerald-950/60">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 2, right: 2, left: -22, bottom: 2 }}>
                    <XAxis dataKey="name" stroke="#334155" fontSize={8} tickLine={false} />
                    <YAxis stroke="#334155" fontSize={8} tickLine={false} />
                    <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={1.8} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="mt-6">
            {calibrationSuccess && (
              <div className="p-2.5 mb-3 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono leading-relaxed flex items-start gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-400" />
                <span>Nœud recalibré avec succès. Registre d'audit scellé.</span>
              </div>
            )}
            <button 
              onClick={handleCalibrate}
              disabled={calibrating}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-slate-950 font-extrabold text-xs rounded-xl transition shadow-lg shadow-emerald-900/10 cursor-pointer flex items-center justify-center gap-2 tracking-wider mt-2"
            >
              <Sliders className={`w-4 h-4 ${calibrating ? "animate-spin" : ""}`} />
              <span>{calibrating ? "Calibration..." : "LANCER LA CALIBRATION"}</span>
            </button>
          </div>
        </section>

        {/* Column 2: MQTT Config */}
        <section className="glass-card bg-[#051424]/60 backdrop-blur-md border border-emerald-900/30 p-6 rounded-2xl flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="font-black text-sm text-white uppercase tracking-wider">MQTT Topic Configuration</h3>
              <Database className="w-4 h-4 text-emerald-450" />
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1.5">Broker URL (wss://)</label>
                <input 
                  type="text" 
                  value={brokerUrl} 
                  onChange={(e) => setBrokerUrl(e.target.value)}
                  className="w-full bg-slate-900/60 border border-emerald-950/30 rounded-xl p-2.5 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1.5">Client ID</label>
                <input 
                  type="text" 
                  value={clientId} 
                  onChange={(e) => setClientId(e.target.value)}
                  className="w-full bg-slate-900/60 border border-emerald-950/30 rounded-xl p-2.5 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1.5">Publish Topic</label>
                <input 
                  type="text" 
                  value={publishTopic} 
                  onChange={(e) => setPublishTopic(e.target.value)}
                  className="w-full bg-slate-900/60 border border-emerald-950/30 rounded-xl p-2.5 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* SSL switch overlay */}
              <div className="flex items-center justify-between p-3.5 bg-slate-900/50 rounded-xl border border-slate-850/40">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white leading-none">Chiffrement TLS / SSL</span>
                  <span className="text-[9px] text-slate-500 font-mono mt-0.5">Certificat wildcard activé</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={tlsEnabled} 
                    onChange={(e) => setTlsEnabled(e.target.checked)}
                    className="sr-only peer" 
                  />
                  <div className="w-9 h-5 bg-slate-800 border border-slate-700 rounded-full peer peer-checked:bg-emerald-500 after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:after:translate-x-4 shadow-[0_0_8px_rgba(16,185,129,0.3)]"></div>
                </label>
              </div>

              {/* QoS Level switch */}
              <div className="flex items-center justify-between p-3.5 bg-slate-900/50 rounded-xl border border-slate-850/40">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-white">Qualité de Service QoS 1</span>
                  <HelpCircle className="w-3.5 h-3.5 text-slate-500" title="At least once delivery guarantee" />
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={qosLevel} 
                    onChange={(e) => setQosLevel(e.target.checked)}
                    className="sr-only peer" 
                  />
                  <div className="w-9 h-5 bg-slate-800 border border-slate-700 rounded-full peer peer-checked:bg-emerald-500 after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:after:translate-x-4 shadow-[0_0_8px_rgba(16,185,129,0.3)]"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="mt-6">
            {configSaved && (
              <div className="p-2.5 mb-3 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono leading-relaxed flex items-start gap-1.5">
                <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-400" />
                <span>Paramètres enregistrés sur le nœud.</span>
              </div>
            )}
            <button 
              onClick={handleSaveConfig}
              className="w-full py-3 bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 font-extrabold text-xs rounded-xl transition cursor-pointer text-center"
            >
              SAUVEGARDER CONFIGURATION
            </button>
          </div>
        </section>

        {/* Column 3: Firmware */}
        <section className="glass-card bg-[#051424]/60 backdrop-blur-md border border-emerald-900/30 p-6 rounded-2xl flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="font-black text-sm text-white uppercase tracking-wider">Firmware History</h3>
              <Sliders className="w-4 h-4 text-emerald-450" />
            </div>

            <div className="space-y-3.5 overflow-y-auto max-h-[300px] pr-1.5">
              {firmwareList.map((f, idx) => (
                <div 
                  key={idx}
                  className={`p-3.5 bg-slate-900/60 rounded-xl border ${
                    f.status === "Stable" 
                      ? "border-emerald-500/20 text-emerald-350"
                      : (f.status === "Patch" ? "border-sky-500/20 text-slate-300" : "border-rose-500/20 text-slate-500 opacity-60")
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[12px] font-mono font-black">{f.version} - {f.status}</span>
                    <div className="flex items-center gap-1.5">
                      {f.status === "Stable" && (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                      )}
                      {f.status === "Patch" && (
                        <button 
                          onClick={() => handleRollback(f.version)}
                          className="text-[9px] uppercase font-mono bg-slate-850 text-emerald-400 hover:text-emerald-300 border border-emerald-900/40 px-2 py-0.5 rounded cursor-pointer"
                        >
                          Rollback
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono mt-1 font-semibold">{f.description} - {f.date}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 relative group cursor-pointer">
            <div className="absolute inset-0 bg-emerald-500 blur-2xl opacity-10 group-hover:opacity-20 transition" />
            
            <div 
              onClick={handlePushUpdate}
              className={`relative glass-panel bg-[#051424]/70 p-5 flex flex-col items-center justify-center gap-2 rounded-xl border-2 transition-all cursor-pointer ${
                pushingUpdate 
                  ? "border-amber-500/50 text-amber-400" 
                  : "border-emerald-500/40 text-emerald-450 hover:border-emerald-400"
              }`}
            >
              {pushingUpdate ? (
                <>
                  <RefreshCw className="w-6 h-6 text-amber-400 animate-spin" />
                  <span className="font-mono text-[11px] font-black uppercase tracking-widest text-center mt-1">Écriture en mémoire Flash...</span>
                </>
              ) : (
                <>
                  <CloudUpload className="w-6 h-6 text-emerald-400" />
                  <span className="font-mono text-xs font-black uppercase tracking-widest text-center mt-1">PUSH UPDATE</span>
                </>
              )}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
