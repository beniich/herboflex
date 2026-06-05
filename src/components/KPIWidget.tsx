import React from "react";
import { ArrowUpRight, ArrowDownRight, Activity, Percent, ShieldCheck, Siren } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  subtext: string;
  type: "success" | "warning" | "danger" | "info" | "compliance";
  trend?: {
    direction: "up" | "down";
    percentage: number | string;
  };
  progress?: number;
}

export default function KPIWidget({ title, value, subtext, type, trend, progress }: KPICardProps) {
  // Styles based on type
  const typeStyles = {
    success: {
      bg: "bg-emerald-950/10",
      border: "border-emerald-500/20",
      iconBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      progressBg: "bg-emerald-400",
      accent: "emerald",
      icon: Activity
    },
    warning: {
      bg: "bg-amber-950/10",
      border: "border-amber-500/20",
      iconBg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
      progressBg: "bg-amber-400",
      accent: "amber",
      icon: AlertPropsIcon
    },
    danger: {
      bg: "bg-rose-950/10",
      border: "border-rose-500/20",
      iconBg: "bg-rose-500/10 text-rose-400 border-rose-500/20",
      progressBg: "bg-rose-550",
      accent: "rose",
      icon: Siren
    },
    info: {
      bg: "bg-blue-950/10",
      border: "border-blue-500/20",
      iconBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      progressBg: "bg-blue-400",
      accent: "blue",
      icon: Percent
    },
    compliance: {
      bg: "bg-purple-950/10",
      border: "border-purple-500/20",
      iconBg: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      progressBg: "bg-purple-400",
      accent: "purple",
      icon: ShieldCheck
    }
  };

  function AlertPropsIcon(props: any) {
    return <Siren {...props} className={props.className + " text-amber-400 animate-pulse-slow"} />;
  }

  const styles = typeStyles[type];
  const Icon = styles.icon;

  return (
    <div 
      className="relative p-5 rounded-2xl glass-card flex flex-col justify-between overflow-hidden shadow-2xl"
      id={`kpi-card-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex items-start justify-between min-h-[46px]">
        <div>
          <p className="text-[11px] font-bold text-emerald-400/80 uppercase tracking-wider">{title}</p>
          <h3 className="text-2xl font-black font-mono tracking-tight text-white mt-1">{value}</h3>
        </div>
        <div className={`w-10 h-10 rounded-xl ${styles.iconBg} flex items-center justify-center border shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {progress !== undefined && (
          <div className="w-full">
            <div className="flex justify-between items-center text-[10px] text-emerald-450 font-semibold font-mono mb-1">
              <span>PROGRESSION</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full h-1.5 bg-emerald-950 rounded-full overflow-hidden">
              <div 
                className={`h-full ${styles.progressBg} transition-all duration-700 ease-out`}
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 mt-1">
          {trend && (
            <span className={`inline-flex items-center gap-0.5 text-xs font-bold font-mono px-1.5 py-0.5 rounded ${
              trend.direction === "up" 
                ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20" 
                : "bg-rose-500/10 text-rose-300 border border-rose-500/20"
            }`}>
              {trend.direction === "up" ? (
                <ArrowUpRight className="w-3 h-3 text-emerald-400" />
              ) : (
                <ArrowDownRight className="w-3 h-3 text-rose-450" />
              )}
              {trend.percentage}
            </span>
          )}
          <span className="text-[11px] text-emerald-305/70 font-semibold">{subtext}</span>
        </div>
      </div>
    </div>
  );
}
