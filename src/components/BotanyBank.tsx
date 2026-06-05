import React, { useState, useEffect } from "react";
import { 
  Sprout, 
  Search, 
  Filter, 
  Thermometer, 
  Droplet, 
  Wind, 
  PlusCircle, 
  TrendingUp, 
  Activity, 
  Info, 
  CheckCircle, 
  Flame, 
  Compass, 
  Layers, 
  Settings, 
  HelpCircle,
  Database,
  ArrowRight,
  Shield,
  Gauge,
  Trees,
  Flower
} from "lucide-react";

interface Specimen {
  id: string;
  name: string;
  botanicalName: string;
  category: "flower" | "seed" | "tree";
  stockQty: number; // in grams or units
  germinationRate: number; // %
  optimalTemp: number; // °C
  optimalHumidity: number; // %
  vaultSector: string;
  description: string;
  medicalUtility: string;
  purityScore: number; // %
  phase: "Dormant" | "Germinating" | "Sprout" | "Mature";
}

export default function BotanyBank() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "flower" | "seed" | "tree">("all");
  const [selectedSpecimen, setSelectedSpecimen] = useState<Specimen | null>(null);
  
  // Custom climate controls for the total botany preservation vault
  const [vaultTemp, setVaultTemp] = useState(4.5);
  const [vaultHumidity, setVaultHumidity] = useState(45);
  const [nitroLevel, setNitroLevel] = useState(98.2);
  const [savedSettings, setSavedSettings] = useState(false);

  // Forms for adding specimen
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newBotanicalName, setNewBotanicalName] = useState("");
  const [newCategory, setNewCategory] = useState<"flower" | "seed" | "tree">("seed");
  const [newStock, setNewStock] = useState(120);
  const [newGerminationRate, setNewGerminationRate] = useState(85);
  const [newTemp, setNewTemp] = useState(15);
  const [newHumidity, setNewHumidity] = useState(55);
  const [newSector, setNewSector] = useState("Sec-A1");
  const [newDescription, setNewDescription] = useState("");
  const [newUtility, setNewUtility] = useState("");

  const [specimens, setSpecimens] = useState<Specimen[]>([
    {
      id: "SPEC-01",
      name: "Lotus Bleu Égyptien",
      botanicalName: "Nymphaea caerulea",
      category: "flower",
      stockQty: 450,
      germinationRate: 92,
      optimalTemp: 24,
      optimalHumidity: 80,
      vaultSector: "Cryo-Fleur Alpha",
      description: "Fleur historique réputée pour ses propriétés relaxante et apaisante.",
      medicalUtility: "Anxiolytique naturel & sédatif doux.",
      purityScore: 99.4,
      phase: "Mature"
    },
    {
      id: "SPEC-02",
      name: "Orchidée Impériale",
      botanicalName: "Orchidaceae regalis",
      category: "flower",
      stockQty: 180,
      germinationRate: 78,
      optimalTemp: 21,
      optimalHumidity: 70,
      vaultSector: "Cryo-Fleur Bêta",
      description: "Espèce rare extraite de haute altitude à croissance lente et délicate.",
      medicalUtility: "Antioxydant pour régénération cellulaire.",
      purityScore: 98.9,
      phase: "Sprout"
    },
    {
      id: "SPEC-03",
      name: "Sémence de Ginkgo Biloba",
      botanicalName: "Ginkgo biloba",
      category: "seed",
      stockQty: 2500,
      germinationRate: 96,
      optimalTemp: 15,
      optimalHumidity: 50,
      vaultSector: "Silo-Graines S1",
      description: "Graines issues de l'un des arbres les plus anciens de la planète.",
      medicalUtility: "Neuroprotecteur & stimulant circulatoire cérébral.",
      purityScore: 99.8,
      phase: "Dormant"
    },
    {
      id: "SPEC-04",
      name: "Sémence d'Arganier Sauvage",
      botanicalName: "Argania spinosa",
      category: "seed",
      stockQty: 1200,
      germinationRate: 84,
      optimalTemp: 28,
      optimalHumidity: 40,
      vaultSector: "Silo-Graines S3",
      description: "Graine résistante provenant des zones arides d'Herboferme.",
      medicalUtility: "Soutien dermatologique & barrière lipidique.",
      purityScore: 97.4,
      phase: "Dormant"
    },
    {
      id: "SPEC-05",
      name: "Érable à Sucre Patrimonial",
      botanicalName: "Acer saccharum",
      category: "tree",
      stockQty: 45,
      germinationRate: 88,
      optimalTemp: 12,
      optimalHumidity: 60,
      vaultSector: "Arboretum Cryo A",
      description: "Jeunes pousses d'érables pour reboisement certifié haute capacité de carbone.",
      medicalUtility: "Stabilisateur de nappe & polyphénols actifs.",
      purityScore: 99.1,
      phase: "Sprout"
    },
    {
      id: "SPEC-06",
      name: "Mélèze Doré Subarctique",
      botanicalName: "Larix laricina",
      category: "tree",
      stockQty: 30,
      germinationRate: 75,
      optimalTemp: 8,
      optimalHumidity: 55,
      vaultSector: "Arboretum Cryo B",
      description: "Résineux hautement résistant adapté pour la barrière de vent arctique commandée.",
      medicalUtility: "Expectorant & résines antiseptiques herbo-militaires.",
      purityScore: 96.5,
      phase: "Mature"
    },
    {
      id: "SPEC-07",
      name: "Safran Actif Doré",
      botanicalName: "Crocus sativus herbo",
      category: "flower",
      stockQty: 85,
      germinationRate: 89,
      optimalTemp: 18,
      optimalHumidity: 50,
      vaultSector: "Cryo-Fleur Alpha",
      description: "Cormes et pistils précieux requérant un contrôle hygrométrique laser précis.",
      medicalUtility: "Régulateur d'humeur intense & antidépresseur naturel.",
      purityScore: 99.9,
      phase: "Germinating"
    }
  ]);

  // Handle Specimen Adding
  const handleAddSpecimen = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newObj: Specimen = {
      id: `SPEC-0${specimens.length + 1}`,
      name: newName,
      botanicalName: newBotanicalName || "Inconnu",
      category: newCategory,
      stockQty: newStock,
      germinationRate: newGerminationRate,
      optimalTemp: newTemp,
      optimalHumidity: newHumidity,
      vaultSector: newSector,
      description: newDescription || "Échantillon botanique sécurisé.",
      medicalUtility: newUtility || "En cours d'homologation.",
      purityScore: parseFloat((95 + Math.random() * 4.9).toFixed(1)),
      phase: "Dormant"
    };

    setSpecimens([...specimens, newObj]);
    setShowAddModal(false);
    // Reset fields
    setNewName("");
    setNewBotanicalName("");
    setNewDescription("");
    setNewUtility("");
  };

  // Simulate Accelerated Germination (reactor activation animation)
  const [incubatingSpecimenId, setIncubatingSpecimenId] = useState<string | null>(null);
  const handleSimulateGermination = (id: string) => {
    setIncubatingSpecimenId(id);
    setTimeout(() => {
      setSpecimens(prev => prev.map(s => {
        if (s.id === id) {
          let nextPhase: "Dormant" | "Germinating" | "Sprout" | "Mature" = s.phase;
          let extraRate = 0;
          if (s.phase === "Dormant") {
            nextPhase = "Germinating";
            extraRate = 2;
          } else if (s.phase === "Germinating") {
            nextPhase = "Sprout";
            extraRate = 3;
          } else if (s.phase === "Sprout") {
            nextPhase = "Mature";
            extraRate = 1;
          } else {
            // Already mature, reset to dormant
            nextPhase = "Dormant";
          }
          return {
            ...s,
            phase: nextPhase,
            germinationRate: Math.min(100, s.germinationRate + extraRate)
          };
        }
        return s;
      }));
      setIncubatingSpecimenId(null);
    }, 1800);
  };

  const handleSaveVaultClimate = () => {
    setSavedSettings(true);
    setTimeout(() => setSavedSettings(false), 2500);
  };

  // Filter list
  const filteredSpecimens = specimens.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.botanicalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" ? true : s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fade-in" id="botany-bank-module">
      
      {/* Premium glass header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-emerald-950/10 border border-emerald-900/20 p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[80px] rounded-full pointer-events-none" />
        <div>
          <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/50 border border-emerald-900/40 px-2.5 py-0.5 rounded uppercase tracking-wider">
            Système Herboferme OS v4
          </span>
          <h2 className="text-xl font-black text-white uppercase tracking-wider mt-1.5">
            Banque de Semences & Conservatoire Botanique
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Gestion sécurisée et activation génétique contrôlée des espèces de fleurs, de graines et d'arbres.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs rounded-xl transition shadow-lg cursor-pointer flex items-center gap-2 tracking-wider"
          >
            <PlusCircle className="w-4 h-4 text-slate-950" />
            <span>ENREGISTRER ÉCHANTILLON</span>
          </button>
        </div>
      </div>

      {/* Climate control HUD */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3 glass-panel p-5 border border-emerald-900/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-4">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono">
                CONTRÔLE DU CRYOCONSERVATEUR CENTRAL
              </span>
              <span className="text-[9px] font-mono text-zinc-500">CONSTAT : OPTIMAL</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1">
              {/* Thermometer Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-rose-500" />
                    Température Consigne
                  </span>
                  <span className="text-white font-mono font-bold">{vaultTemp.toFixed(1)}°C</span>
                </div>
                <input 
                  type="range"
                  min="-10"
                  max="20"
                  step="0.5"
                  value={vaultTemp}
                  onChange={(e) => setVaultTemp(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 h-1.5 bg-slate-900 rounded-lg appearance-none cursor-ew-resize"
                />
                <div className="flex justify-between text-[8px] text-slate-500 font-mono">
                  <span>-10.0°C</span>
                  <span>Cryo-Safe Zone</span>
                  <span>+20.0°C</span>
                </div>
              </div>

              {/* Humidity Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Droplet className="w-3.5 h-3.5 text-blue-400" />
                    Humidité Relative
                  </span>
                  <span className="text-white font-mono font-bold">{vaultHumidity}%</span>
                </div>
                <input 
                  type="range"
                  min="20"
                  max="85"
                  value={vaultHumidity}
                  onChange={(e) => setVaultHumidity(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 h-1.5 bg-slate-900 rounded-lg appearance-none cursor-ew-resize"
                />
                <div className="flex justify-between text-[8px] text-slate-500 font-mono">
                  <span>Hygr-Low (20%)</span>
                  <span>Optimum</span>
                  <span>Hygr-High (85%)</span>
                </div>
              </div>

              {/* Nitrogen Level */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Wind className="w-3.5 h-3.5 text-emerald-400" />
                    Pureté d'Azote (N₂)
                  </span>
                  <span className="text-white font-mono font-bold">{nitroLevel.toFixed(1)}%</span>
                </div>
                <input 
                  type="range"
                  min="90"
                  max="100"
                  step="0.1"
                  value={nitroLevel}
                  onChange={(e) => setNitroLevel(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 h-1.5 bg-slate-900 rounded-lg appearance-none cursor-ew-resize"
                />
                <div className="flex justify-between text-[8px] text-slate-500 font-mono">
                  <span>90.0% N₂</span>
                  <span>Atmosphère Inerte</span>
                  <span>100% N₂</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-2.5 border-t border-slate-900 flex justify-between items-center">
            <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
              Sondes de pressions certifiées ISO 14644-1.
            </span>
            {savedSettings && (
              <span className="text-[10px] text-emerald-450 font-mono font-bold animate-pulse">
                Consigne transmise au régulateur PLC !
              </span>
            )}
            <button 
              onClick={handleSaveVaultClimate}
              className="px-3.5 py-1.5 bg-slate-800 text-slate-200 hover:bg-slate-755 rounded-lg border border-slate-700 text-xs font-black transition cursor-pointer"
            >
              METTRE À JOUR CLIMAT
            </button>
          </div>
        </div>

        {/* Aggregate Stats Card */}
        <div className="glass-panel p-5 border border-emerald-900/20 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono text-emerald-400 font-bold block mb-1.5">RECORDS GLOBALS SÉMENCES</span>
            <div className="space-y-2 mt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold">Total Fleurs :</span>
                <span className="font-mono font-bold text-white">
                  {specimens.filter(s => s.category === "flower").length} espèces
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold">Total Graines :</span>
                <span className="font-mono font-bold text-white">
                  {specimens.filter(s => s.category === "seed").length} espèces
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold">Total Arbres :</span>
                <span className="font-mono font-bold text-white">
                  {specimens.filter(s => s.category === "tree").length} espèces
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-900 text-center">
            <span className="text-[10px] font-mono text-zinc-500 block leading-tight">
              Taux de Germination Moyen global
            </span>
            <span className="text-lg font-black text-emerald-400 font-mono mt-0.5 block animate-pulse">
              {(specimens.reduce((acc, current) => acc + current.germinationRate, 0) / specimens.length).toFixed(1)}%
            </span>
          </div>
        </div>
      </div>

      {/* Database Explorer Grid Controls */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left main catalog */}
        <div className="flex-1 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-emerald-950/10 border border-emerald-900/20 p-3 rounded-xl">
            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input 
                type="text"
                placeholder="Rechercher fleur, grain, arbre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-950 border border-emerald-950 rounded-xl py-1.5 pl-9 pr-4 text-xs text-white placeholder-slate-500 font-semibold focus:outline-none focus:border-emerald-500 transition"
              />
            </div>

            {/* Category tabs */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-emerald-950 w-full sm:w-auto">
              <button 
                onClick={() => setSelectedCategory("all")}
                className={`flex-1 sm:flex-initial px-3 py-1.5 text-xs font-bold rounded transition cursor-pointer whitespace-nowrap ${selectedCategory === "all" ? "bg-emerald-500 text-slate-950" : "text-slate-400 hover:text-white"}`}
              >
                Tous
              </button>
              <button 
                onClick={() => setSelectedCategory("flower")}
                className={`flex-1 sm:flex-initial px-3 py-1.5 text-xs font-bold rounded transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${selectedCategory === "flower" ? "bg-purple-600 text-white" : "text-slate-400 hover:text-white"}`}
              >
                <Flower className="w-3.5 h-3.5" />
                <span>Fleurs ({specimens.filter(s => s.category === "flower").length})</span>
              </button>
              <button 
                onClick={() => setSelectedCategory("seed")}
                className={`flex-1 sm:flex-initial px-3 py-1.5 text-xs font-bold rounded transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${selectedCategory === "seed" ? "bg-emerald-600 text-white" : "text-slate-400 hover:text-white"}`}
              >
                <Sprout className="w-3.5 h-3.5" />
                <span>Graines ({specimens.filter(s => s.category === "seed").length})</span>
              </button>
              <button 
                onClick={() => setSelectedCategory("tree")}
                className={`flex-1 sm:flex-initial px-3 py-1.5 text-xs font-bold rounded transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${selectedCategory === "tree" ? "bg-teal-600 text-white" : "text-slate-400 hover:text-white"}`}
              >
                <Trees className="w-3.5 h-3.5" />
                <span>Arbres ({specimens.filter(s => s.category === "tree").length})</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSpecimens.map(s => {
              const isSelected = selectedSpecimen?.id === s.id;
              
              const getBadgeColor = (cat: string) => {
                switch (cat) {
                  case "flower": return "text-purple-400 border-purple-500/30 bg-purple-950/20";
                  case "seed": return "text-emerald-400 border-emerald-500/30 bg-emerald-950/20";
                  case "tree": return "text-teal-400 border-teal-500/30 bg-teal-950/20";
                  default: return "text-slate-400 border-slate-500/30 bg-slate-900/20";
                }
              };

              const getPhaseBadgeColor = (phase: string) => {
                switch (phase) {
                  case "Dormant": return "text-slate-400 bg-slate-900 border-slate-800";
                  case "Germinating": return "text-amber-400 bg-amber-950/20 border-amber-500/20";
                  case "Sprout": return "text-sky-400 bg-sky-950/20 border-sky-500/20";
                  case "Mature": return "text-emerald-400 bg-emerald-950/20 border-emerald-500/20";
                  default: return "text-slate-400 bg-slate-900 border-slate-800";
                }
              };

              // Handcrafted icon depending on type
              const renderSpecimenIcon = () => {
                if (s.category === "flower") {
                  return (
                    <div className="w-10 h-10 rounded-xl bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-purple-400 shadow-inner">
                      <Flower className="w-5 h-5 animate-pulse-slow" />
                    </div>
                  );
                } else if (s.category === "seed") {
                  return (
                    <div className="w-10 h-10 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-inner">
                      <Sprout className="w-5 h-5" />
                    </div>
                  );
                } else {
                  return (
                    <div className="w-10 h-10 rounded-xl bg-teal-950/40 border border-teal-500/30 flex items-center justify-center text-teal-450 shadow-inner">
                      <Trees className="w-5 h-5" />
                    </div>
                  );
                }
              };

              return (
                <div 
                  key={s.id}
                  onClick={() => setSelectedSpecimen(s)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between h-48 relative overflow-hidden group ${
                    isSelected 
                      ? "bg-emerald-950/30 border-emerald-500/60 shadow-xl shadow-emerald-500/5 ring-1 ring-emerald-500/30" 
                      : "bg-slate-950/30 hover:bg-slate-900/40 border-slate-850/60"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex gap-2.5">
                      {renderSpecimenIcon()}
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-extrabold text-xs text-white group-hover:text-emerald-400 transition-colors">
                            {s.name}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 italic block mt-0.5">
                          {s.botanicalName}
                        </span>
                      </div>
                    </div>
                    <span className={`text-[8px] font-mono uppercase px-1.5 py-0.5 rounded border ${getBadgeColor(s.category)}`}>
                      {s.category}
                    </span>
                  </div>

                  <div className="my-2 text-[10px] text-slate-400 font-semibold line-clamp-2">
                    {s.description}
                  </div>

                  <div className="border-t border-slate-900/60 pt-2 flex items-center justify-between font-mono text-[9px]">
                    <div>
                      <span className="ext text-slate-500">Stock : </span>
                      <span className="text-white font-extrabold">{s.stockQty} {s.category === "seed" ? "g" : "pousse(s)"}</span>
                    </div>
                    <span className={`px-1.5 rounded border font-bold capitalize ${getPhaseBadgeColor(s.phase)}`}>
                      {s.phase === "Mature" ? "Établi" : s.phase === "Sprout" ? "Jeune Pousse" : s.phase === "Germinating" ? "En Germination" : "Dormant (Froid)"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Detail Inspection & Stimulation Panel */}
        <aside className="w-full lg:w-80 bg-emerald-950/10 border border-emerald-900/30 backdrop-blur-md p-5 rounded-2xl flex flex-col justify-between shrink-0 min-h-[460px]">
          {selectedSpecimen ? (
            <div className="space-y-4.5 flex-1 flex flex-col justify-between">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[9px] font-mono text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded border border-emerald-900/40">
                      ID: {selectedSpecimen.id}
                    </span>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider mt-1">{selectedSpecimen.name}</h3>
                  </div>
                  <span className="text-xs font-bold text-sky-450 uppercase font-mono bg-sky-950/40 border border-sky-900/40 px-2 py-0.5 rounded">
                    {selectedSpecimen.purityScore}% Pureté
                  </span>
                </div>

                <div className="space-y-3 font-semibold text-xs text-slate-300">
                  <div className="p-3 bg-slate-950/60 rounded-xl border border-emerald-900/20">
                    <span className="text-[9px] text-slate-500 uppercase font-mono block">Utilité Médicale & Usage</span>
                    <p className="text-slate-200 mt-1 first-letter:uppercase">{selectedSpecimen.medicalUtility}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center font-mono">
                    <div className="p-2.5 bg-slate-900/40 border border-slate-800 rounded-lg">
                      <span className="block text-[8px] text-slate-500 uppercase font-mono">Taux de Viabilité</span>
                      <span className="text-emerald-400 font-black text-sm mt-0.5 block">{selectedSpecimen.germinationRate}%</span>
                    </div>
                    <div className="p-2.5 bg-slate-900/40 border border-slate-800 rounded-lg">
                      <span className="block text-[8px] text-slate-500 uppercase font-mono">Climat Idéal</span>
                      <span className="text-teal-400 font-black text-sm mt-0.5 block">{selectedSpecimen.optimalTemp}°C / {selectedSpecimen.optimalHumidity}%</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] p-2 rounded bg-slate-950/30 text-zinc-400 font-mono">
                    <span>Emplacement Coffret :</span>
                    <span className="text-white font-bold">{selectedSpecimen.vaultSector}</span>
                  </div>

                  {/* Seed / Flower graphic visual state depending on Phase */}
                  <div className="p-3.5 bg-emerald-950/30 border border-emerald-900/40 rounded-xl flex flex-col items-center justify-center gap-1">
                    <span className="text-[8px] font-mono text-emerald-450 uppercase tracking-widest font-bold">État d'évolution génétique</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`w-2 h-2 rounded-full ${selectedSpecimen.phase === "Dormant" ? "bg-slate-500" : selectedSpecimen.phase === "Germinating" ? "bg-amber-400" : selectedSpecimen.phase === "Sprout" ? "bg-sky-400" : "bg-emerald-450 animate-pulse"}`} />
                      <span className="text-xs font-bold text-white font-mono uppercase">{selectedSpecimen.phase}</span>
                    </div>
                    
                    {/* Tiny CSS graphic demonstrating growth */}
                    <div className="w-full bg-slate-950 rounded-full h-1 my-2 overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${selectedSpecimen.phase === "Dormant" ? "bg-slate-500 w-1/4" : selectedSpecimen.phase === "Germinating" ? "bg-amber-450 w-2/4" : selectedSpecimen.phase === "Sprout" ? "bg-sky-400 w-3/4" : "bg-emerald-500 w-full"}`} 
                      />
                    </div>
                    <span className="text-[8px] text-slate-500 text-center font-semibold max-w-xs leading-normal">
                      {selectedSpecimen.phase === "Dormant" && "Conserve à 4°C sous gaz inerte. En attente de dégel."}
                      {selectedSpecimen.phase === "Germinating" && "Hydro-pulsation activée. Division cellulaire observée."}
                      {selectedSpecimen.phase === "Sprout" && "Apparition du cotylédon. Transférer précautionneusement au dôme."}
                      {selectedSpecimen.phase === "Mature" && "Stabilité médicinale totale. Disponible pour distribution."}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-900 space-y-2 mt-4 inline-self-stretch">
                <button 
                  onClick={() => handleSimulateGermination(selectedSpecimen.id)}
                  disabled={incubatingSpecimenId !== null}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-505 disabled:opacity-50 text-slate-950 font-black text-xs rounded-xl transition cursor-pointer flex items-center justify-center gap-2 tracking-wider"
                >
                  <Activity className={`w-3.5 h-3.5 ${incubatingSpecimenId === selectedSpecimen.id ? "animate-spin" : ""}`} />
                  <span>
                    {incubatingSpecimenId === selectedSpecimen.id ? "HYDRO-STIMULATION EN COURS..." : "STIMULER DÉVELOPPEMENT"}
                  </span>
                </button>
                <p className="text-[10px] text-slate-500 text-center leading-normal font-mono">
                  L'accélération génétique stimule le cycle de vie artificiel de l'espèce de façon sécurisée.
                </p>
              </div>

            </div>
          ) : (
            <div className="my-auto text-center py-10 space-y-3.5">
              <Compass className="w-9 h-9 text-emerald-500/20 mx-auto animate-spin-slow" />
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Diagnostic d'Échantillon</h4>
                <p className="text-[10px] text-slate-500 mt-1 font-semibold leading-normal">
                  Veuillez sélectionner un spécimen de fleur, graine ou arbre dans le catalogue pour ouvrir la console d'accélération génétique et de supervision climatique.
                </p>
              </div>
            </div>
          )}
        </aside>

      </div>

      {/* REGISTER SPECIMEN MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <form 
            onSubmit={handleAddSpecimen}
            className="bg-[#02140e] border border-emerald-500/40 rounded-2xl p-6 max-w-md w-full text-white relative shadow-2xl animate-scale-up"
          >
            <h4 className="text-sm font-black text-white tracking-tight border-b border-emerald-900/40 pb-3 uppercase flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-emerald-400" />
              <span>Enregistrer un Échantillon Botanique</span>
            </h4>

            <div className="flex flex-col gap-3.5 my-4 text-xs font-mono">
              <div>
                <label className="block text-zinc-400 font-bold mb-1 uppercase tracking-wide">Nom Vulgaire :</label>
                <input 
                  type="text"
                  required
                  placeholder="EX: Rose Musquée d'Herboferme"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50 transition font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-bold mb-1 uppercase tracking-wide">Nom Botanique (Latin) :</label>
                <input 
                  type="text"
                  placeholder="EX: Rosa moschata herbo"
                  value={newBotanicalName}
                  onChange={(e) => setNewBotanicalName(e.target.value)}
                  className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50 transition font-mono italic"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 font-bold mb-1 uppercase tracking-wide">Classification :</label>
                  <select
                    value={newCategory}
                    onChange={(e: any) => setNewCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-550 transition font-mono"
                  >
                    <option value="flower">Fleur (Flower)</option>
                    <option value="seed">Graine (Seed)</option>
                    <option value="tree">Arbre (Tree)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 font-bold mb-1 uppercase tracking-wide">Stock Initial :</label>
                  <input 
                    type="number"
                    required
                    min={1}
                    value={newStock}
                    onChange={(e) => setNewStock(parseInt(e.target.value))}
                    className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-550 transition font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] text-zinc-400 font-extrabold mb-1 uppercase tracking-wider">Viabilité % :</label>
                  <input 
                    type="number"
                    min={1}
                    max={100}
                    value={newGerminationRate}
                    onChange={(e) => setNewGerminationRate(parseInt(e.target.value))}
                    className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-2 py-2 text-[11px] text-white focus:outline-none focus:border-emerald-550 transition font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-zinc-400 font-extrabold mb-1 uppercase tracking-wider">Temp Idéale :</label>
                  <input 
                    type="number"
                    value={newTemp}
                    onChange={(e) => setNewTemp(parseInt(e.target.value))}
                    className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-2 py-2 text-[11px] text-white focus:outline-none focus:border-emerald-550 transition font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-zinc-400 font-extrabold mb-1 uppercase tracking-wider">Hygrométrie :</label>
                  <input 
                    type="number"
                    min={0}
                    max={100}
                    value={newHumidity}
                    onChange={(e) => setNewHumidity(parseInt(e.target.value))}
                    className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-2 py-2 text-[11px] text-white focus:outline-none focus:border-emerald-550 transition font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 font-bold mb-1 uppercase tracking-wide">Secteur Coffre Cryo :</label>
                <input 
                  type="text"
                  placeholder="EX: Cryo-A1, Silo-G1"
                  value={newSector}
                  onChange={(e) => setNewSector(e.target.value)}
                  className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-550 transition font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-bold mb-1 uppercase tracking-wide">Description de l'Espèce :</label>
                <textarea 
                  rows={2}
                  placeholder="Informations sur la croissance, historique..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-550 transition font-sans"
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-bold mb-1 uppercase tracking-wide">Usage Thérapeutique / Industriel :</label>
                <input 
                  type="text"
                  placeholder="EX: Traitement d'inflammations cutanées, relaxation..."
                  value={newUtility}
                  onChange={(e) => setNewUtility(e.target.value)}
                  className="w-full bg-slate-950 border border-emerald-900 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-550 transition font-sans"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-5">
              <button 
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 bg-emerald-950/40 hover:bg-emerald-900/20 border border-emerald-900 text-white font-bold text-xs py-2 px-4 rounded-xl transition cursor-pointer"
              >
                Annuler
              </button>
              <submit 
                onClick={handleAddSpecimen}
                className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs py-2 px-4 rounded-xl transition cursor-pointer shadow-md text-center inline-flex items-center justify-center font-sans uppercase font-black"
              >
                Valider Coffrage
              </submit>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
