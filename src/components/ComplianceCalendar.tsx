import React, { useState } from "react";
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  FileCheck, 
  ArrowUpRight, 
  RefreshCw,
  Users
} from "lucide-react";

interface ComplianceTask {
  id: string;
  day: number;
  title: string;
  category: "rotation" | "audit" | "backup" | "penetration" | "infrastructure";
  description: string;
  isCompleted: boolean;
  assignedTo: string;
  criticality: "low" | "medium" | "high";
}

export default function ComplianceCalendar() {
  // Current month: Juin 2026 (matching future current time metadata)
  const currentMonthYear = "Juin 2026";
  
  // Interactive list of compliance target tasks for the month
  const [tasks, setTasks] = useState<ComplianceTask[]>([
    {
      id: "task-1",
      day: 5,
      title: "Restauration d'Urgence Dr. S3 DR-Test",
      category: "backup",
      description: "Lancer le script de reconstruction sandbox de sauvegarde et auditer la conformité du grand livre.",
      isCompleted: true,
      assignedTo: "A. Moreau (CISO)",
      criticality: "high"
    },
    {
      id: "task-2",
      day: 10,
      title: "Rotation Clé d'Encryption API LoRa",
      category: "rotation",
      description: "Mise à jour périodique de nos jetons d'appairage d'irrigation pour neutraliser les bruits d'antenne.",
      isCompleted: false,
      assignedTo: "Oleg K. (Operator)",
      criticality: "high"
    },
    {
      id: "task-3",
      day: 15,
      title: "Audit Qualité Fournisseurs Tiers",
      category: "audit",
      description: "Exposer et vérifier les certifications ISO/SOC-2 actives d'AWS et MongoDB Atlas dans le registre.",
      isCompleted: true,
      assignedTo: "A. Moreau (CISO)",
      criticality: "medium"
    },
    {
      id: "task-4",
      day: 22,
      title: "Pentest Externe & Injection LoRa Scans",
      category: "penetration",
      description: "Simulation d'intrusion de fréquences interceptées sur le réseau physique de vanne connectée.",
      isCompleted: false,
      assignedTo: "A. Moreau (CISO)",
      criticality: "high"
    },
    {
      id: "task-5",
      day: 28,
      title: "Revue Trimestrielle des Accès IAM",
      category: "audit",
      description: "Rattacher les accréditations CISO et Operator, et radier les employés externes obsolètes.",
      isCompleted: false,
      assignedTo: "Direction RH",
      criticality: "medium"
    }
  ]);

  // Track currently selected day to inspect compliance schedule details!
  const [selectedDay, setSelectedDay] = useState<number>(5);

  const toggleTaskCompleted = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return { ...t, isCompleted: !t.isCompleted };
      }
      return t;
    }));
  };

  // June 2026 starts on a Monday (1st is Monday, June has 30 days)
  const weekdays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  const daysInJune = 30;
  
  // Tasks for currently highlighted day
  const tasksForSelectedDay = tasks.filter(t => t.day === selectedDay);

  // Helper determining day styling
  const getDayClass = (day: number) => {
    const dailyTasks = tasks.filter(t => t.day === day);
    const hasUncompleted = dailyTasks.some(t => !t.isCompleted);
    const hasCompleted = dailyTasks.every(t => t.isCompleted) && dailyTasks.length > 0;
    const isSelected = selectedDay === day;

    let styles = "bg-transparent text-slate-350 hover:bg-emerald-950/20";
    if (isSelected) {
      styles = "bg-emerald-950 text-white border-2 border-emerald-500 font-bold shadow-md";
    } else if (hasUncompleted) {
      styles = "bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold hover:bg-amber-500/15";
    } else if (hasCompleted) {
      styles = "bg-emerald-950/30 text-emerald-350 border border-emerald-800/40 font-bold hover:bg-emerald-950/40";
    }

    return styles;
  };

  return (
    <div className="w-full text-slate-100 font-sans flex flex-col relative" id="compliance-calendar-workspace">
      
      {/* Upper banner element */}
      <div className="bg-emerald-950/20 border border-emerald-900/40 p-4 rounded-xl mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 select-none animate-fade-in">
        <div className="flex items-start gap-2.5">
          <Calendar className="text-emerald-450 w-5 h-5 shrink-0 mt-0.5 animate-pulse" />
          <div className="text-xs">
            <p className="font-extrabold uppercase tracking-wide text-emerald-400">SOC-2 Annexe CC1.4 // Jalons Chronologiques Réglementaires</p>
            <p className="text-slate-300 mt-0.5 leading-relaxed">
              Planifiez, suivez et validez les audits d'infrastructure, rotations de secrets cryptographiques, et restaurations d'herboristerie automatique pour l'exercice en cours.
            </p>
          </div>
        </div>
        <div className="bg-emerald-900/35 border border-emerald-800/45 px-2.5 py-1 rounded font-mono text-[9px] text-emerald-300 shrink-0 uppercase">
          Taux de complétion des jalons : {Math.round((tasks.filter(t => t.isCompleted).length / tasks.length) * 100)}%
        </div>
      </div>

      {/* Grid calendar view column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT WINDOW: ACTUAL MONTHLY GRID */}
        <div className="lg:col-span-7 glass-card rounded-2xl overflow-hidden shadow-2xl border border-emerald-500/15">
          
          {/* Calendar header with direction and current month representation */}
          <div className="bg-emerald-950/40 border-b border-emerald-900/30 p-4 flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest font-black text-emerald-400">
              registre_calend_june
            </span>
            <div className="flex items-center gap-3">
              <button className="p-1 rounded bg-[#010903] text-emerald-500 hover:text-white transition opacity-40 cursor-default">
                <ChevronLeft size={16} />
              </button>
              <h3 className="text-xs font-mono font-black text-white uppercase tracking-wider">
                {currentMonthYear}
              </h3>
              <button className="p-1 rounded bg-[#010903] text-emerald-500 hover:text-white transition opacity-40 cursor-default">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="p-4">
            {/* Weekday indicator labels */}
            <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-mono uppercase tracking-widest text-emerald-500 font-extrabold select-none mb-3">
              {weekdays.map(day => (
                <div key={day} className="py-1">{day}</div>
              ))}
            </div>

            {/* Active June days grids */}
            <div className="grid grid-cols-7 gap-2.5" id="calendar-days-grid">
              {/* Generate 30 days of June */}
              {Array.from({ length: daysInJune }, (_, idx) => {
                const dayNum = idx + 1;
                const dailyTasks = tasks.filter(t => t.day === dayNum);
                
                return (
                  <button
                    key={dayNum}
                    onClick={() => setSelectedDay(dayNum)}
                    className={`h-11 rounded-xl flex flex-col justify-between p-1.5 transition-all text-xs relative cursor-pointer ${getDayClass(dayNum)}`}
                  >
                    <span className="font-mono font-bold leading-none">{dayNum}</span>
                    
                    {/* Tiny dots showing categories */}
                    <div className="flex gap-0.5 justify-center w-full">
                      {dailyTasks.map(t => (
                        <span 
                          key={t.id} 
                          className={`w-1 h-1 rounded-full ${
                            t.isCompleted 
                              ? "bg-emerald-400" 
                              : "bg-amber-400 animate-pulse"
                          }`} 
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* RIGHT ZONE: INSPECTION PANE SPECIFIC DAY METRIC */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          
          <div className="glass-card p-5 rounded-2xl border border-emerald-500/15 relative overflow-hidden shadow-xl min-h-[350px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/4 blur-[50px] rounded-full pointer-events-none" />
            
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-emerald-950">
              <div>
                <span className="text-[10px] text-emerald-450 font-mono block">JALONS DU JOUR :</span>
                <span className="text-sm font-black text-white uppercase tracking-wider font-sans">
                  {selectedDay} Juin 2026
                </span>
              </div>
              <div className="w-9 h-9 rounded-xl bg-emerald-950 border border-emerald-900/50 flex flex-col items-center justify-center font-mono text-[9px] font-black text-emerald-400">
                <span>{selectedDay}</span>
                <span className="text-[6px] tracking-none">J-J</span>
              </div>
            </div>

            {/* If tasks are scheduled for this day */}
            {tasksForSelectedDay.length > 0 ? (
              <div className="space-y-4">
                {tasksForSelectedDay.map(task => (
                  <div key={task.id} className="p-4 bg-[#010b05] border border-emerald-900/30 rounded-2xl flex flex-col justify-between gap-3 animate-fade-in">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <p className="font-black text-xs text-white uppercase tracking-wider leading-snug">
                          {task.title}
                        </p>
                        <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded uppercase font-black tracking-wide ${
                          task.criticality === "high" 
                            ? "bg-rose-500/10 text-rose-350 border border-rose-500/10" 
                            : "bg-blue-500/10 text-blue-350 border border-blue-500/10"
                        }`}>
                          {task.criticality}
                        </span>
                      </div>
                      <p className="text-[11px] font-semibold text-slate-350 leading-relaxed mt-2">
                        {task.description}
                      </p>
                    </div>

                    <div className="border-t border-emerald-900/10 pt-2.5 flex justify-between items-center">
                      <div className="text-[9px] font-mono text-emerald-450 font-bold flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" />
                        <span>Resp: {task.assignedTo}</span>
                      </div>
                      
                      <button
                        onClick={() => toggleTaskCompleted(task.id)}
                        className={`px-2.5 py-1 rounded-lg text-[9px] font-mono font-black uppercase tracking-wider flex items-center gap-1 transition cursor-pointer ${
                          task.isCompleted
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : "bg-amber-500 text-slate-950 hover:bg-amber-450"
                        }`}
                      >
                        {task.isCompleted ? (
                          <>
                            <CheckCircle2 size={11} />
                            Validé
                          </>
                        ) : "Signer l'Action"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* IF NO TASKS SCHEDULED */
              <div className="h-48 flex flex-col items-center justify-center text-center p-4 animate-fade-in">
                <FileCheck className="w-10 h-10 text-slate-500/40 mb-3" />
                <p className="text-xs font-sans text-slate-350 font-bold">Aucun jalon réglementaire actif le {selectedDay} Juin</p>
                <p className="text-[10px] text-emerald-450/75 font-mono mt-0.5">Cliquez sur un autre jour pour auditer les échéances.</p>
              </div>
            )}
          </div>

          {/* Quick-tips or stats below */}
          <div className="p-3 bg-emerald-950/15 border border-emerald-900/35 rounded-xl text-[10px] font-mono text-emerald-400 font-bold leading-relaxed flex items-center gap-2">
            <Clock className="w-4 h-4 shrink-0 text-emerald-400 animate-pulse" />
            <span>EXERCICE AUDIT CO-01 : Une rotation de clé ou d'API doit impérativement intervenir avant le 15 Juin pour validation SOC.</span>
          </div>

        </div>

      </div>

    </div>
  );
}
