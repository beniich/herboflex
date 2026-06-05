import React, { useState } from "react";
import { 
  Clock, 
  Lock, 
  ShieldCheck, 
  CheckCircle2, 
  Award, 
  BookOpen, 
  PlayCircle, 
  ChevronRight, 
  AlertCircle,
  ThumbsUp,
  XCircle,
  HelpCircle
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  description: string;
  status: "In Progress" | "Not Started" | "Completed";
  progress: number;
  duration: string;
  questions: {
    question: string;
    options: string[];
    correct: number;
    explanation: string;
  }[];
}

export default function TrainingPortal() {
  // Mock course data with interactive questions for simulated micro-learning sessions
  const [courses, setCourses] = useState<Course[]>([
    {
      id: "phishing",
      title: "Prévention du Phishing Agro-Tech",
      description: "Apprenez à repérer les e-mails de harponnage imitant les coopératives agricoles ou les agences d'irrigation.",
      status: "In Progress",
      progress: 60,
      duration: "15 min",
      questions: [
        {
          question: "Un e-mail semble provenir du syndicat agricole demandant vos identifiants d'accès d'irrigation sur un domaine herboferme-agri.net. Que faites-vous ?",
          options: [
            "Je réponds avec les credentials car le domaine contient 'herboferme'.",
            "J'ignore et je saisis l'adresse officielle de l'applet pour tester.",
            "Je signale l'incident au SOC herboferme via l'onglet idné et je refuse de fournir d'infos.",
            "Je clique sur le lien pour inspecter la page d'authentification par curiosité."
          ],
          correct: 2,
          explanation: "Les attaques par spoofing de domaine utilisent souvent des suffixes plausibles comme 'herboferme-agri.net' pour berner les exploitants d'IoT. Ne transmettez jamais d'identifiants de sécurité par e-mail."
        }
      ]
    },
    {
      id: "iot",
      title: "Sécurité des Dispositifs LoRa & IoT",
      description: "Directives de sécurité pour l'autorisation des vannes d'irrigation et la configuration des clés de cryptage de sessions AppKEY.",
      status: "Not Started",
      progress: 0,
      duration: "25 min",
      questions: [
        {
          question: "Comment doit être stockée et mise à jour la clé maîtresse d'appairage LoRaWAN (AppKey) de nos capteurs de culture connectés ?",
          options: [
            "Écrite au marqueur indélébile directement sur le boîtier physique du boisseau.",
            "Centralisée dans un gestionnaire de secrets d'entreprise (KMS) chiffré à rotation automatique.",
            "Inscrite en clair dans le code source du micro-logiciel public GitHub.",
            "Partagée librement sur le canal Discord opératif d'Herboferme."
          ],
          correct: 1,
          explanation: "La conformité ISO-27001 CC6.3 exige d'isoler les secrets système et d'utiliser un stockage crypté avec contrôle strict d'accès (Secrets Manager)."
        }
      ]
    },
    {
      id: "privacy",
      title: "Fondamentaux de la Confidentialité des Données",
      description: "Gestion des données d'exploitation bio, respect du RGPD pour les données des acheteurs et partenaires commerciaux.",
      status: "In Progress",
      progress: 20,
      duration: "10 min",
      questions: [
        {
          question: "Où stockez-vous les registres de transactions de vente d'herbe médicinale contenant les noms et numéros de permis de nos clients partenaires ?",
          options: [
            "Dans un classeur ouvert à tous situé à la réception de l'exploitation.",
            "Dans la base Cloud SQL chiffrée, accessible uniquement via des rôles habilités avec MFA actif.",
            "Dans un message épinglé public sur Slack pour que l'équipe livraison l'ait en visuel.",
            "Dans un tableur Excel non protégé stocké sur une clé USB non cryptée."
          ],
          correct: 1,
          explanation: "Le stockage hautement confidentiel des identités requiert un chiffrement au repos via des rôles d'accès restreints aux responsables légaux qualifiés."
        }
      ]
    }
  ]);

  const [activeQuiz, setActiveQuiz] = useState<{
    courseId: string;
    questionIndex: number;
    selectedOption: number | null;
    submitted: boolean;
  } | null>(null);

  // Completed courses list with certified seals
  const completedCourses = [
    { id: "soc2", title: "Bases de la Conformité SOC-2", completedDate: "15 Oct 2025", duration: "30 min" },
    { id: "physical", title: "Sûreté Physique des Serres de Culture", completedDate: "28 Sep 2025", duration: "20 min" }
  ];

  const overallProgress = Math.round(
    ((courses.filter(c => c.status === "Completed").length + completedCourses.length) / 
    (courses.length + completedCourses.length)) * 100
  );

  const startQuiz = (courseId: string) => {
    setActiveQuiz({
      courseId,
      questionIndex: 0,
      selectedOption: null,
      submitted: false
    });
  };

  const submitAnswer = () => {
    if (!activeQuiz || activeQuiz.selectedOption === null) return;
    setActiveQuiz(prev => prev ? { ...prev, submitted: true } : null);
  };

  const closeQuizOrNext = () => {
    if (!activeQuiz) return;
    
    // Check if the answer is correct to progress the course
    const course = courses.find(c => c.id === activeQuiz.courseId);
    if (course && activeQuiz.submitted) {
      const q = course.questions[activeQuiz.questionIndex];
      const isCorrect = activeQuiz.selectedOption === q.correct;
      
      // Update course progress
      setCourses(prev => prev.map(c => {
        if (c.id === course.id) {
          if (isCorrect) {
            return { ...c, status: "Completed", progress: 100 };
          } else {
            return { ...c, status: "In Progress", progress: 50 };
          }
        }
        return c;
      }));
    }

    setActiveQuiz(null);
  };

  return (
    <div className="w-full text-white font-sans flex flex-col relative" id="training-portal-workspace">
      
      {/* Upper SOC-2 info alert bar */}
      <div className="bg-emerald-950/20 border border-emerald-900/40 p-4 rounded-xl mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 select-none">
        <div className="flex items-start gap-2.5">
          <Award className="text-emerald-450 w-5 h-5 shrink-0 mt-0.5 animate-pulse" />
          <div className="text-xs">
            <p className="font-extrabold uppercase tracking-wide text-emerald-400">Programme de Sensibilisation de Sécurité Organique (CO-02)</p>
            <p className="text-slate-300 mt-0.5 leading-relaxed">
              Vérification des compétences de l'équipe pour contrer les rançongiciels et les ingénieries sociales touchant le matériel agricole et les vannes LoRaWAN connectées.
            </p>
          </div>
        </div>
        <div className="bg-emerald-900/35 border border-emerald-800/45 px-2.5 py-1 rounded font-mono text-[9px] text-emerald-300 shrink-0 uppercase">
          Taux d'achèvement de l'équipe : Conforme (92%)
        </div>
      </div>

      {/* Main interactive Training Workspace row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: ACTIVE AND COMPLETED LESSONS */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Progress dashboard bar */}
          <div className="glass-card p-5 rounded-2xl border border-emerald-500/15 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-sm font-black text-white uppercase tracking-wider">Statut Général de votre Certification Secu</h2>
                <p className="text-[10px] text-emerald-400/70 font-mono mt-0.5">Mis à jour en temps réel après audit syndical</p>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400">
                {completedCourses.length + courses.filter(c => c.status === "Completed").length} / {courses.length + completedCourses.length} Cours Validés
              </span>
            </div>

            {/* Simulated premium metric bar */}
            <div className="relative pt-1">
              <div className="relative h-7 w-full bg-[#010903] rounded-full border border-emerald-900/50 shadow-inner overflow-hidden flex items-center px-4">
                <div 
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-emerald-500/70 to-emerald-400/80 rounded-full flex items-center px-4 transition-all duration-700"
                  style={{ width: `${overallProgress}%` }}
                >
                  <span className="font-bold text-slate-950 font-mono text-[10px] uppercase tracking-wider z-10 whitespace-nowrap">
                    Score individuel : {overallProgress}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          <h3 className="text-xs font-bold text-emerald-550 uppercase tracking-widest px-1">Formations de Sûreté Actives :</h3>

          {/* Training Courses List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.map(course => (
              <div 
                key={course.id}
                className="glass-card p-4 rounded-xl border border-emerald-500/10 flex flex-col justify-between h-48 hover:border-emerald-500/30 transition-all group relative"
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h4 className="font-black text-xs text-white uppercase tracking-wider leading-snug group-hover:text-emerald-300 transition-colors">
                      {course.title}
                    </h4>
                    <span className="text-[9px] font-mono font-bold text-emerald-450 uppercase mt-1 inline-block">
                      {course.duration} de formation
                    </span>
                  </div>
                  
                  {course.status === "Completed" ? (
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
                  ) : course.status === "In Progress" ? (
                    <Clock className="w-4.5 h-4.5 text-amber-400 shrink-0 animate-pulse" />
                  ) : (
                    <Lock className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </div>

                <p className="text-[11px] text-slate-350 leading-relaxed font-semibold my-2">
                  {course.description}
                </p>

                <div className="border-t border-emerald-900/15 pt-3 mt-1">
                  <div className="flex justify-between items-center gap-3">
                    <div className="flex-1">
                      <div className="flex justify-between text-[8px] font-mono text-emerald-500 font-extrabold mb-1">
                        <span>COMPLÉTÉ :</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="w-full h-1 bg-[#010903] rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            course.status === "Completed" ? "bg-emerald-400" : "bg-amber-400"
                          }`}
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                    
                    <button
                      onClick={() => startQuiz(course.id)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-black uppercase tracking-wider transition ${
                        course.status === "Completed"
                          ? "bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 cursor-pointer"
                          : "bg-emerald-500 text-emerald-950 hover:bg-emerald-405 hover:scale-105 cursor-pointer"
                      }`}
                    >
                      {course.status === "Completed" ? "Re-visiter" : course.status === "In Progress" ? "Reprendre" : "Commencer"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-xs font-bold text-emerald-550 uppercase tracking-widest px-1 mt-2">Certifications Validées & Historiques :</h3>

          {/* Certified elements checklist block */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {completedCourses.map(completed => (
              <div 
                key={completed.id}
                className="glass-card p-4 rounded-xl border border-emerald-500/10 flex items-center justify-between gap-4 bg-emerald-950/5 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-450/4 rounded-full blur-xl pointer-events-none" />
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-emerald-900/25 border border-emerald-500/20 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-xs text-white uppercase tracking-wider truncate">{completed.title}</h4>
                    <p className="text-[10px] text-emerald-400/60 font-mono mt-0.5 leading-none">Complété le {completed.completedDate}</p>
                  </div>
                </div>
                <div className="shrink-0 flex flex-col items-end">
                  <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 uppercase">
                    Certifié
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN: QUIZ AREA OR DETAILED TIPS PANEL */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* DYNAMIC INTERACTIVE LEARNING CARD / QUIZ */}
          {activeQuiz ? (() => {
            const course = courses.find(c => c.id === activeQuiz.courseId);
            if (!course) return null;
            const q = course.questions[activeQuiz.questionIndex];
            
            return (
              <div className="glass-card p-5 rounded-2xl border border-amber-500/20 shadow-xl relative animate-fade-in">
                <div className="absolute top-2 right-2 flex gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                </div>
                
                <div className="flex items-center gap-2 mb-4 text-amber-400 select-none">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Atelier de Validation Active</span>
                </div>

                <h4 className="font-black text-sm text-slate-100 uppercase tracking-tight mb-1 leading-snug">
                  {course.title}
                </h4>
                <p className="text-[10px] text-amber-300/85 font-semibold font-mono mb-4 border-b border-dashed border-emerald-900/15 pb-2">
                  Question d'évaluation {activeQuiz.questionIndex + 1} de {course.questions.length}
                </p>

                <p className="text-[11px] font-bold text-white mb-4 leading-normal">
                  {q.question}
                </p>

                {/* Option checkboxes */}
                <div className="flex flex-col gap-2.5">
                  {q.options.map((option, idx) => {
                    const isSelected = activeQuiz.selectedOption === idx;
                    const isCorrect = idx === q.correct;
                    const showFeedback = activeQuiz.submitted;
                    
                    let bgStyle = "bg-[#010903] border-emerald-900/40 hover:border-emerald-500/30";
                    if (isSelected) {
                      bgStyle = "bg-emerald-950/40 border-emerald-500/60 text-emerald-300 shadow-md";
                    }
                    if (showFeedback) {
                      if (isCorrect) bgStyle = "bg-emerald-950/60 border-emerald-400/80 text-emerald-350 shadow-md";
                      else if (isSelected) bgStyle = "bg-rose-950/40 border-rose-500/60 text-rose-300";
                    }

                    return (
                      <button
                        key={idx}
                        disabled={activeQuiz.submitted}
                        onClick={() => setActiveQuiz(prev => prev ? { ...prev, selectedOption: idx } : null)}
                        className={`w-full p-2.5 rounded-xl text-left text-[11px] font-semibold border transition leading-relaxed cursor-pointer ${bgStyle}`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="text-[10px] font-mono font-bold text-emerald-450 bg-emerald-950 px-1.5 py-0.2 rounded shrink-0">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="flex-1 mt-0.2">{option}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Submit action panel */}
                {!activeQuiz.submitted ? (
                  <button
                    onClick={submitAnswer}
                    disabled={activeQuiz.selectedOption === null}
                    className="w-full mt-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-widest hover:bg-amber-450 transition cursor-pointer disabled:opacity-40"
                  >
                    Valider la Réponse
                  </button>
                ) : (
                  <div className="mt-4 animate-fade-in">
                    <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-xl mb-4 text-[10px] font-semibold leading-relaxed">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        {activeQuiz.selectedOption === q.correct ? (
                          <>
                            <ThumbsUp className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="font-mono font-bold text-emerald-400 uppercase">Correct ! Objectif Atteint</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5 text-rose-400" />
                            <span className="font-mono font-bold text-rose-400 uppercase">Mauvais choix d'action</span>
                          </>
                        )}
                      </div>
                      <p className="text-slate-300">{q.explanation}</p>
                    </div>

                    <button
                      onClick={closeQuizOrNext}
                      className="w-full py-2 rounded-xl bg-emerald-500 text-emerald-950 font-black text-xs uppercase tracking-widest hover:bg-emerald-405 transition cursor-pointer"
                    >
                      Compléter & Enregistrer
                    </button>
                  </div>
                )}
              </div>
            );
          })() : (
            /* DEFAULT SECURITY EDUCATION TIPS PANEL */
            <div className="glass-card p-5 rounded-2xl border border-emerald-500/10 shadow-lg relative select-none">
              <h4 className="text-xs font-black text-white uppercase tracking-wider mb-3">CONSEILS DE SÉCURITÉ GALA</h4>
              <p className="text-[10px] text-emerald-500/70 font-mono tracking-widest uppercase mb-4 border-b border-dashed border-emerald-900/10 pb-2">Guidelines herboferme</p>
              
              <div className="space-y-4">
                <div className="flex gap-2.5">
                  <div className="w-5 h-5 rounded bg-emerald-950 border border-emerald-900 flex items-center justify-center shrink-0">
                    <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-[11px] font-semibold text-slate-350 leading-relaxed font-sans">
                    <strong className="text-white">Principe du moindre privilège</strong> : Ne partagez jamais vos authentifiants d'accès CISO avec les prestataires d'irrigation externes.
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <div className="w-5 h-5 rounded bg-emerald-950 border border-emerald-900 flex items-center justify-center shrink-0">
                    <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-[11px] font-semibold text-slate-350 leading-relaxed font-sans">
                    <strong className="text-white">Sécurité Physique (Serres)</strong> : Refermez soigneusement les sas hermétiques d'isolation pour éviter le sabotage de culture ou de boîtiers LoRa.
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <div className="w-5 h-5 rounded bg-emerald-950 border border-emerald-900 flex items-center justify-center shrink-0">
                    <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-[11px] font-semibold text-slate-350 leading-relaxed font-sans">
                    <strong className="text-white">Attentif aux anomalies</strong> : Si la télémétrie d’une vanne est instable (décalage RSSI), activez l'alerte réseau et lancez un calibrage à distance.
                  </div>
                </div>
              </div>

              <div className="mt-8 p-3 rounded-lg bg-emerald-950/20 border border-emerald-900/40 text-[10px] font-mono font-bold text-center text-emerald-400 uppercase tracking-widest animate-pulse">
                Prêt pour l'évaluation ?
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
