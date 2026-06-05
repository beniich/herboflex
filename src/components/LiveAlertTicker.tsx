import React, { useState, useEffect } from "react";
import { AlertCircle, ShieldAlert, BadgeInfo, Terminal, CheckCircle } from "lucide-react";

interface LiveAlertTickerProps {
  alerts: {
    id: string;
    message: string;
    severity: "warning" | "danger" | "success" | "info";
    timestamp: string;
  }[];
}

export default function LiveAlertTicker({ alerts }: LiveAlertTickerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (alerts.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % alerts.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [alerts.length]);

  if (alerts.length === 0) {
    return (
      <div className="bg-white border border-slate-200 p-4 rounded-2xl flex items-center justify-between text-xs text-slate-600 font-semibold" id="live-alert-ticker">
        <div className="flex items-center gap-3">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>STATUT SYSTÈME : Aucune anomalie de conformité en suspens</span>
        </div>
        <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded font-bold uppercase">
          Idéal
        </span>
      </div>
    );
  }

  const activeAlert = alerts[currentIndex];

  const severityIcons = {
    danger: <ShieldAlert className="w-4 h-4 text-rose-450 animate-pulse-slow" />,
    warning: <AlertCircle className="w-4 h-4 text-amber-400 animate-pulse" />,
    success: <CheckCircle className="w-4 h-4 text-emerald-400" />,
    info: <BadgeInfo className="w-4 h-4 text-blue-400 animate-pulse-slow" />
  };

  const severityStyles = {
    danger: "border-rose-500/20 bg-rose-950/20 text-rose-200",
    warning: "border-amber-500/20 bg-amber-950/20 text-amber-200",
    success: "border-emerald-500/20 bg-emerald-950/20 text-emerald-200",
    info: "border-blue-500/20 bg-blue-950/20 text-blue-200"
  };

  return (
    <div 
      className={`border px-5 py-3 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3 min-h-[50px] transition-all duration-300 backdrop-blur-md ${severityStyles[activeAlert.severity]}`}
      id="live-alert-ticker"
    >
      <div className="flex items-center gap-3">
        {severityIcons[activeAlert.severity]}
        <div className="flex flex-col md:flex-row md:items-center gap-1.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider bg-black/40 text-current px-2 py-0.5 rounded border border-current/15 shrink-0">
            {activeAlert.id}
          </span>
          <span className="text-xs font-semibold tracking-tight">
            {activeAlert.message}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 border-t border-current/5 md:border-0 pt-2 md:pt-0">
        <span className="font-mono text-[10px] text-emerald-505/60">
          Relevé : {activeAlert.timestamp}
        </span>
        <div className="flex items-center gap-1.5 font-mono text-[9px] bg-emerald-950/65 text-emerald-300 border border-emerald-900/60 px-2 py-1 rounded">
          <Terminal className="w-3.5 h-3.5" />
          <span>CYCLED {currentIndex + 1}/{alerts.length}</span>
        </div>
      </div>
    </div>
  );
}
