import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  Trophy, 
  Sparkles, 
  Sliders, 
  Activity, 
  BookOpen, 
  AlertTriangle, 
  CheckCircle2, 
  RefreshCw,
  Award,
  Gauge
} from 'lucide-react';

// Tipos y Simulador
import { RocketConfig, LeaderboardEntry, AerodynamicShapeType } from './types';
import { simulateRocket, calculateGeometry, getCd, getShapeLabel } from './physics';

// Componentes modulares
import MetricsPanel from './components/MetricsPanel';
import TelemetryCharts from './components/TelemetryCharts';
import ScienceCards from './components/ScienceCards';
import LeaderboardTable from './components/LeaderboardTable';
import SteamManual from './components/SteamManual';
import IsometricView3D from './components/IsometricView3D';
import RealLaunchManager from './components/RealLaunchManager';
import TeacherDashboard from './components/TeacherDashboard';
import StabilityCalculatorWidget from './components/StabilityCalculatorWidget';
import DownloadsSection from './components/DownloadsSection';
import { Save, Folder, Trash, Play, Wind, Mountain, Scale } from 'lucide-react';

// Imágenes de Aerodinámica de Punta
import ogivaNosecone from './assets/images/ogiva_nosecone_1784261031660.jpg';
import conicaNosecone from './assets/images/conica_nosecone_1784261042567.jpg';
import esfericaNosecone from './assets/images/esferica_nosecone_1784261053705.jpg';

// Imágenes de Envases Comerciales
import envase1Img from './assets/images/envase_1_1784681440611.jpg';
import envase2Img from './assets/images/envase_2_1784681450985.jpg';
import envase3Img from './assets/images/envase_3_1784681460355.jpg';
import envase4Img from './assets/images/envase_4_1784681469990.jpg';

// Constantes iniciales
const DEFAULT_LEADERBOARD: LeaderboardEntry[] = [
  {
    id: "1",
    teamName: "AeroKids STEM",
    rocketName: "Apolo X-1",
    maxHeight: 38.45,
    escapeVelocity: 110.5,
    stages: 2,
    pressurePSI: 75,
    waterPercentage: 35,
    shapeName: "Ogiva Avanzada",
    timestamp: "2026-07-16"
  },
  {
    id: "2",
    teamName: "Gravedad Cero",
    rocketName: "Atlas Kids",
    maxHeight: 29.80,
    escapeVelocity: 94.2,
    stages: 1,
    pressurePSI: 60,
    waterPercentage: 33,
    shapeName: "Cónica",
    timestamp: "2026-07-15"
  },
  {
    id: "3",
    teamName: "SpaceX Pioneers",
    rocketName: "Falcon Mini",
    maxHeight: 21.10,
    escapeVelocity: 81.6,
    stages: 1,
    pressurePSI: 45,
    waterPercentage: 30,
    shapeName: "Ogiva Avanzada",
    timestamp: "2026-07-14"
  }
];

interface ProjectPreset {
  id: string;
  name: string;
  config: RocketConfig;
}

const DEFAULT_PRESETS: ProjectPreset[] = [
  {
    id: "preset-basico",
    name: "🎒 Básico Escolar (1 Etapa, 1.25L)",
    config: {
      teamName: "Físicos Junior",
      rocketName: "Pionero I",
      circumference: 28.0,
      height: 24.5,
      stages: 1,
      waterPercentage: 35,
      pressurePSI: 45,
      shape: "conica" as AerodynamicShapeType,
      launchAngle: 45,
      nozzleDiameter1: 21
    }
  },
  {
    id: "preset-vertical",
    name: "🚀 Apogeo Vertical Máximo (2L)",
    config: {
      teamName: "Ingeniería de Vuelo",
      rocketName: "Stratosphere X",
      circumference: 32.5,
      height: 29.0,
      stages: 1,
      waterPercentage: 33,
      pressurePSI: 65,
      shape: "ogiva" as AerodynamicShapeType,
      launchAngle: 90,
      nozzleDiameter1: 21
    }
  },
  {
    id: "preset-multietapa",
    name: "🥞 Booster Bi-etapa Pesado (3L)",
    config: {
      teamName: "Cadetes del Espacio",
      rocketName: "Saturno-Water V",
      circumference: 36.5,
      height: 34.0,
      stages: 2,
      waterPercentage: 38,
      pressurePSI: 75,
      shape: "ogiva" as AerodynamicShapeType,
      launchAngle: 45,
      nozzleDiameter1: 21,
      nozzleDiameter2: 15
    }
  }
];

interface CommercialBottle {
  id: string;
  name: string;
  circumference: number;
  height: number;
  volumeLiters: number;
  imageUrl: string;
  description: string;
}

// Comentarios en español detallando las dimensiones reales de las botellas comerciales comunes
// para evitar que la aproximación cilíndrica infle el volumen
const COMMERCIAL_BOTTLES: CommercialBottle[] = [
  {
    id: "1.0L",
    name: "1.0 Litro",
    circumference: 26.5, // cm reales
    height: 22.0, // cm reales
    volumeLiters: 1.0, // Litros tope reales fijos
    imageUrl: envase1Img,
    description: "Compacta, de rápida presurización"
  },
  {
    id: "1.25L",
    name: "1.25 Litros",
    circumference: 28.0, // cm reales
    height: 24.5, // cm reales
    volumeLiters: 1.25, // Litros tope reales fijos
    imageUrl: envase2Img,
    description: "Botella escolar típica de refresco"
  },
  {
    id: "2.0L",
    name: "2.0 Litros",
    circumference: 32.5, // cm reales
    height: 29.0, // cm reales
    volumeLiters: 2.0, // Litros tope reales fijos
    imageUrl: envase3Img,
    description: "El estándar áureo para cohetería de agua"
  },
  {
    id: "3.0L",
    name: "3.0 Litros",
    circumference: 36.5, // cm reales
    height: 34.0, // cm reales
    volumeLiters: 3.0, // Litros tope reales fijos
    imageUrl: envase4Img,
    description: "Máximo volumen y empuje masivo"
  }
];

export default function App() {
  // Estado para la configuración del cohete actual
  const [config, setConfig] = useState<RocketConfig>({
    teamName: "Los Galácticos",
    rocketName: "Apolo 3L",
    circumference: 36.5, // cm (Corresponde al envase de 3.0 Litros por defecto)
    height: 34.0, // cm (Corresponde al envase de 3.0 Litros por defecto)
    stages: 1,
    waterPercentage: 33, // % del volumen (La proporción recomendada por defecto)
    pressurePSI: 45, // PSI
    shape: "ogiva" as AerodynamicShapeType,
    launchAngle: 45
  });

  // Estado del leaderboard persistido o por defecto
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => {
    try {
      const saved = localStorage.getItem('cohetes_leaderboard');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Error cargando leaderboard de localStorage", e);
    }
    return DEFAULT_LEADERBOARD;
  });

  // Guardar leaderboard en local storage ante cualquier cambio
  useEffect(() => {
    try {
      localStorage.setItem('cohetes_leaderboard', JSON.stringify(leaderboard));
    } catch (e) {
      console.error("Error guardando leaderboard en localStorage", e);
    }
  }, [leaderboard]);

  // Estado para la pestaña activa de la pantalla principal
  const [activeMainTab, setActiveMainTab] = useState<'telemetria' | 'vista3d' | 'estabilidad' | 'real_launch' | 'ciencia' | 'leaderboard' | 'manual' | 'profesor'>('telemetria');

  // Estado de los presets (proyectos)
  const [presets, setPresets] = useState<ProjectPreset[]>(() => {
    try {
      const saved = localStorage.getItem('cohetes_presets');
      return saved ? JSON.parse(saved) : DEFAULT_PRESETS;
    } catch {
      return DEFAULT_PRESETS;
    }
  });

  // Estado para nombre del nuevo preset
  const [newPresetName, setNewPresetName] = useState('');

  // Guardar presets en local storage ante cambios
  useEffect(() => {
    localStorage.setItem('cohetes_presets', JSON.stringify(presets));
  }, [presets]);

  const handleSavePreset = (name: string) => {
    if (!name.trim()) {
      alert("Por favor ingresa un nombre para guardar el proyecto.");
      return;
    }
    const newPreset: ProjectPreset = {
      id: Date.now().toString(),
      name: name.trim(),
      config: { ...config }
    };
    setPresets(prev => [...prev, newPreset]);
    setNewPresetName('');
  };

  const handleDeletePreset = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("¿Estás seguro de que quieres eliminar este proyecto guardado?")) {
      setPresets(prev => prev.filter(p => p.id !== id));
    }
  };

  // Estado para notificar el registro exitoso de un vuelo
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Estrellas estáticas en el fondo para evitar que se regeneren en cada render
  const bgStars = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5,
      animation: ['animate-twinkle-slow', 'animate-twinkle-normal', 'animate-twinkle-fast'][Math.floor(Math.random() * 3)],
      opacity: Math.random() * 0.7 + 0.3
    }));
  }, []);

  // Cálculos geométricos inmediatos
  const geometry = useMemo(() => {
    return calculateGeometry(config.circumference, config.height);
  }, [config.circumference, config.height]);

  // Ejecución del motor de simulación física en tiempo real
  const simulationData = useMemo(() => {
    try {
      return simulateRocket(config);
    } catch (e) {
      console.error("Falla en el simulador numérico", e);
      return [];
    }
  }, [config]);

  // Altura máxima del vuelo actual
  const maxAltitude = useMemo(() => {
    if (simulationData.length === 0) return 0;
    return Math.max(...simulationData.map(step => step.height));
  }, [simulationData]);

  // Tiempos de empuje reales por etapa integrados numéricamente (dt = 0.01s)
  const thrustTimeStage1 = useMemo(() => {
    const s1Steps = simulationData.filter(step => step.stage === 1 && step.thrust > 0);
    return s1Steps.length * 0.01;
  }, [simulationData]);

  const thrustTimeStage2 = useMemo(() => {
    const s2Steps = simulationData.filter(step => step.stage === 2 && step.thrust > 0);
    return s2Steps.length * 0.01;
  }, [simulationData]);

  // Fluidos y Bernoulli (Escape inicial y relación empuje/peso)
  const stats = useMemo(() => {
    const pInitialGaugePa = config.pressurePSI * 6894.757;
    const vEscapeMs = Math.sqrt((2 * pInitialGaugePa) / 1000); // v = sqrt(2P/rho)
    const vEscapeKmh = vEscapeMs * 3.6;

    const angleRad = ((config.launchAngle ?? 45) * Math.PI) / 180;
    const v_x = vEscapeMs * Math.cos(angleRad);
    const v_y = vEscapeMs * Math.sin(angleRad);
    const v_xKmh = v_x * 3.6;
    const v_yKmh = v_y * 3.6;

    // Fórmula de tiro parabólico real solicitada: Distancia = (v_escape^2 * sin(2 * ángulo)) / 9.81
    const alcanceTeorico = (Math.pow(vEscapeMs, 2) * Math.sin(2 * angleRad)) / 9.81;

    const d1_mm = config.nozzleDiameter1 ?? 21;
    const areaNozzle = Math.PI * Math.pow((d1_mm / 1000) / 2, 2); // boquilla dinámica Etapa 1
    const empujeInicialN = 2 * pInitialGaugePa * areaNozzle;

    const vWaterLiters = geometry.volumeLiters * (config.waterPercentage / 100);
    const mWaterKg = vWaterLiters;
    const mStructureKg = 0.05 * geometry.volumeLiters * config.stages; // 50g por litro de capacidad
    const mTotalKg = mStructureKg + mWaterKg;
    const pesoInicialN = mTotalKg * 9.81;

    const thrustToWeightRatio = empujeInicialN / pesoInicialN;

    return {
      vEscapeMs,
      vEscapeKmh,
      v_x,
      v_y,
      v_xKmh,
      v_yKmh,
      alcanceTeorico,
      empujeInicialN,
      mTotalKg,
      thrustToWeightRatio,
      mStructureKg,
      mWaterKg
    };
  }, [config, geometry]);

  // Registrar el lanzamiento en la tabla de clasificación
  const handleRegisterLaunch = () => {
    const newEntry: LeaderboardEntry = {
      id: Date.now().toString(),
      teamName: config.teamName.trim() || "Equipo sin Nombre",
      rocketName: config.rocketName.trim() || "Cohete Anónimo",
      maxHeight: parseFloat(maxAltitude.toFixed(2)),
      escapeVelocity: parseFloat(stats.vEscapeKmh.toFixed(1)),
      stages: config.stages,
      pressurePSI: config.pressurePSI,
      waterPercentage: config.waterPercentage,
      shapeName: getShapeLabel(config.shape),
      timestamp: new Date().toISOString().split('T')[0],
      circumference: config.circumference,
      height: config.height,
      shape: config.shape
    };

    setLeaderboard(prev => {
      const updated = [...prev, newEntry];
      // Ordenar de mayor a menor altura máxima
      return updated.sort((a, b) => b.maxHeight - a.maxHeight);
    });

    // Mostrar toast de éxito y activar la pestaña de clasificación
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 4000);
    setActiveMainTab('leaderboard');
  };

  // Limpiar toda la tabla de posiciones (retorna a defaults)
  const handleClearLeaderboard = () => {
    if (window.confirm("¿Estás seguro de que quieres borrar todos los intentos y reiniciar la tabla de posiciones?")) {
      setLeaderboard([]);
    }
  };

  // Remover una entrada específica
  const handleRemoveEntry = (id: string) => {
    setLeaderboard(prev => prev.filter(entry => entry.id !== id));
  };

  // Restaurar configuración inicial por defecto
  const handleResetConfig = () => {
    setConfig({
      teamName: "Los Galácticos",
      rocketName: "Apolo 3L",
      circumference: 28.0,
      height: 32.0,
      stages: 1,
      waterPercentage: 33,
      pressurePSI: 45,
      shape: "ogiva"
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#050b18] text-slate-200 font-sans selection:bg-blue-500/30 selection:text-blue-200 relative overflow-hidden">
      
      {/* Visual Flare */}
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] left-[10%] w-64 h-64 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* Cosmic Night Sky with Twinkling Stars, Shooting Stars, and Comet */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Twinkling Stars */}
        {bgStars.map(star => (
          <div
            key={star.id}
            className={`absolute rounded-full bg-white pointer-events-none ${star.animation}`}
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
            }}
          />
        ))}

        {/* Comet */}
        <div className="absolute top-0 left-0 w-2.5 h-2.5 bg-gradient-to-r from-blue-400 via-indigo-500 to-transparent rounded-full shadow-[0_0_15px_rgba(59,130,246,0.9)] animate-comet pointer-events-none">
          <div className="absolute right-2 top-1/2 -translate-y-1/2 w-28 h-[1.5px] bg-gradient-to-l from-transparent via-blue-500/40 to-indigo-500/10 origin-right rounded-full"></div>
        </div>

        {/* Shooting Stars */}
        <div className="absolute top-[20%] left-[80%] w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)] animate-shooting-1 pointer-events-none">
          <div className="absolute left-1/5 top-1/2 -translate-y-1/2 w-16 h-[1px] bg-gradient-to-r from-white to-transparent origin-left rounded-full"></div>
        </div>
        <div className="absolute top-[40%] left-[90%] w-1 h-1 bg-white rounded-full shadow-[0_0_6px_rgba(255,255,255,0.8)] animate-shooting-2 pointer-events-none">
          <div className="absolute left-1/5 top-1/2 -translate-y-1/2 w-12 h-[1px] bg-gradient-to-r from-white to-transparent origin-left rounded-full"></div>
        </div>
        <div className="absolute top-[10%] left-[60%] w-1 h-1 bg-white rounded-full shadow-[0_0_6px_rgba(255,255,255,0.8)] animate-shooting-3 pointer-events-none">
          <div className="absolute left-1/5 top-1/2 -translate-y-1/2 w-10 h-[1px] bg-gradient-to-r from-white to-transparent origin-left rounded-full"></div>
        </div>
      </div>

      {/* SUCCESS TOAST */}
      {showSuccessToast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-3 bg-blue-900/80 border border-blue-500 text-blue-100 px-4 py-3 rounded-xl shadow-[0_0_20px_rgba(59,130,246,0.5)] animate-bounce backdrop-blur-md">
          <Award className="w-5 h-5 text-blue-400" />
          <div>
            <p className="font-bold text-sm">¡Lanzamiento Registrado!</p>
            <p className="text-xs text-blue-300">Tu equipo ha sido añadido a la tabla de posiciones.</p>
          </div>
        </div>
      )}

      {/* HEADER DE MISION CONTROL */}
      <header className="border-b border-slate-800 bg-[#0a1120]/85 backdrop-blur-md sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.5)] shrink-0">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl md:text-2xl font-black font-display tracking-wider text-white uppercase italic">
                  CONTROL DE MISIÓN v2.4
                </h1>
              </div>
              <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider">
                Control de Misión Calculadora Científica para Cohetes de Agua de Alta Precisión
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Indicador de Eficiencia del Ángulo */}
            {(() => {
              const angle = config.launchAngle ?? 45;
              let colorClass = 'text-red-400 bg-red-500/10 border-red-500/20';
              let badgeColor = 'bg-red-400';
              let efficiencyLabel = 'Inclinación Extrema';
              let desc = 'Mala relación alcance/altura';
              if (angle === 45) {
                colorClass = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
                badgeColor = 'bg-emerald-400';
                efficiencyLabel = 'Ángulo Óptimo (100% Eficiencia)';
                desc = 'Máxima distancia horizontal';
              } else if (angle >= 40 && angle <= 50) {
                colorClass = 'text-green-400 bg-green-500/10 border-green-500/20';
                badgeColor = 'bg-green-400';
                efficiencyLabel = 'Alta Eficiencia';
                desc = 'Muy buen alcance balístico';
              } else if ((angle >= 35 && angle < 40) || (angle > 50 && angle <= 60)) {
                colorClass = 'text-amber-400 bg-amber-500/10 border-amber-500/20';
                badgeColor = 'bg-amber-400';
                efficiencyLabel = 'Eficiencia Media';
                desc = 'Alcance acortado por inclinación';
              } else if (angle === 90) {
                colorClass = 'text-rose-400 bg-rose-500/10 border-rose-500/20';
                badgeColor = 'bg-rose-400';
                efficiencyLabel = 'Tiro Vertical (0% Alcance)';
                desc = 'Apogeo máximo de altitud pura';
              }
              return (
                <div className={`hidden md:flex items-center gap-2.5 px-3 py-1.5 rounded-xl border text-left ${colorClass}`}>
                  <span className="relative flex h-2 w-2">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${badgeColor}`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${badgeColor}`}></span>
                  </span>
                  <div>
                    <div className="text-[9px] uppercase font-bold tracking-wider">{efficiencyLabel}</div>
                    <div className="text-[8px] text-slate-300 leading-none mt-0.5">{desc}</div>
                  </div>
                </div>
              );
            })()}

            <div className="text-right">
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Estatus Sistema</div>
              <div className="text-green-400 text-xs font-bold flex items-center gap-2 justify-end mt-0.5">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> LISTO PARA IGNICIÓN
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* CUERPO PRINCIPAL EN DOS COLUMNAS DE STREAMLIT */}
      <main className="max-w-7xl w-full mx-auto px-6 py-8 flex-grow z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* BARRA LATERAL (Sidebar en Streamlit) - COLUMNA DE 4/12 */}
          <section className="lg:col-span-4 bg-[#0a1120] border border-slate-800 rounded-xl p-6 shadow-xl sticky lg:top-24 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.5)]">
                  <Sliders className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold tracking-tight text-white uppercase font-display">Config Misión</h2>
              </div>
            </div>

            <div className="space-y-5">
              {/* SECCIÓN PRESET: Mis Proyectos */}
              <div className="p-3 rounded-xl border border-slate-800 bg-[#080d1a] space-y-3.5 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-sky-400 tracking-wide flex items-center gap-1.5">
                    <Folder className="w-3.5 h-3.5 text-sky-500" />
                    📁 Mis Proyectos Guardados
                  </span>
                  <span className="text-[8px] font-mono text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 font-bold">
                    PRESETS
                  </span>
                </div>

                {/* Lista de presets guardados */}
                <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin scrollbar-thumb-slate-800">
                  {presets.map((preset) => {
                    const isSelected = 
                      config.stages === preset.config.stages &&
                      config.waterPercentage === preset.config.waterPercentage &&
                      config.pressurePSI === preset.config.pressurePSI &&
                      config.launchAngle === preset.config.launchAngle &&
                      config.shape === preset.config.shape &&
                      config.circumference === preset.config.circumference &&
                      config.height === preset.config.height;

                    return (
                      <div
                        key={preset.id}
                        onClick={() => setConfig(preset.config)}
                        className={`group flex items-center justify-between p-2 rounded-lg border text-left cursor-pointer transition-all text-[11px] ${
                          isSelected
                            ? 'bg-sky-500/10 border-sky-500/30 text-white font-semibold'
                            : 'bg-[#0d1425]/40 border-slate-800/80 hover:border-slate-700 hover:bg-[#0d1425]/80 text-slate-300'
                        }`}
                      >
                        <span className="truncate max-w-[170px]">{preset.name}</span>
                        <div className="flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                          {/* Sólida etiqueta de etapas */}
                          <span className="px-1 py-0.5 rounded bg-slate-800 border border-slate-700 text-[8px] text-slate-400 font-bold font-mono">
                            {preset.config.stages}E
                          </span>
                          {!preset.id.startsWith('preset-') && (
                            <button
                              type="button"
                              onClick={(e) => handleDeletePreset(preset.id, e)}
                              className="p-1 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded"
                              title="Eliminar Proyecto"
                            >
                              <Trash className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Guardar Proyecto Actual */}
                <div className="pt-2 border-t border-slate-800/60 flex gap-2">
                  <input
                    type="text"
                    placeholder="Nuevo proyecto..."
                    value={newPresetName}
                    onChange={(e) => setNewPresetName(e.target.value)}
                    className="flex-grow bg-[#151f35] border border-slate-700 rounded p-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => handleSavePreset(newPresetName)}
                    className="p-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer active:scale-95"
                    title="Guardar diseño actual"
                  >
                    <Save className="w-4 h-4" />
                    <span className="hidden xl:inline text-[10px]">Guardar</span>
                  </button>
                </div>
              </div>

              {/* Sección 1: Identificación */}
              <div className="p-2.5 rounded-xl">
                <label className="text-[10px] uppercase font-bold text-slate-500 mb-2 block">Equipo & Cohete</label>
                <input
                  type="text"
                  value={config.teamName}
                  onChange={(e) => setConfig(prev => ({ ...prev, teamName: e.target.value }))}
                  className="w-full bg-[#151f35] border border-slate-700 rounded p-2 text-sm text-slate-200 mb-2 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Equipo"
                />
                <input
                  type="text"
                  value={config.rocketName}
                  onChange={(e) => setConfig(prev => ({ ...prev, rocketName: e.target.value }))}
                  className="w-full bg-[#151f35] border border-slate-700 rounded p-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Cohete"
                />
              </div>

              {/* Sección 2: Selección Visual de Envases Comerciales Estándar */}
              <div className="p-2.5 rounded-xl space-y-3.5">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block flex items-center gap-1.5">
                    <span className="text-blue-400">📐</span> Selección de Envase Comercial
                  </label>
                  <p className="text-[9px] text-slate-500 mb-2 leading-tight">
                    Elige una botella comercial estándar para precargar sus dimensiones reales exactas, o personaliza las dimensiones manualmente a continuación.
                  </p>
                  
                  {/* Grid de Envases Comerciales */}
                  <div className="grid grid-cols-2 gap-2">
                    {COMMERCIAL_BOTTLES.map((bottle) => {
                      // Comentario en español: Comparamos circunferencia y altura actuales para determinar cuál botella está seleccionada
                      const isSelected = 
                        Math.abs(config.circumference - bottle.circumference) < 0.1 &&
                        Math.abs(config.height - bottle.height) < 0.1;

                      return (
                        <button
                          key={bottle.id}
                          type="button"
                          onClick={() => {
                            // Comentario en español: Al seleccionar, precargamos las dimensiones físicas reales exactas
                            setConfig(prev => ({
                              ...prev,
                              circumference: bottle.circumference,
                              height: bottle.height
                            }));
                          }}
                          className={`relative p-2 rounded-lg border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between h-[105px] group ${
                            isSelected
                              ? 'bg-blue-600/15 border-blue-500 text-white shadow-[0_0_10px_rgba(59,130,246,0.25)]'
                              : 'bg-[#0d1425] border-slate-800 hover:border-slate-700 hover:bg-[#111a30] text-slate-300'
                          }`}
                        >
                          {/* Contenedor de Información del Botón */}
                          <div className="flex items-start justify-between gap-1 w-full">
                            <div className="flex flex-col">
                              <span className="text-[11px] font-bold leading-tight block">
                                {bottle.name}
                              </span>
                              <span className="text-[8px] text-slate-400 mt-0.5 leading-tight block truncate max-w-[65px]">
                                {bottle.id === "1.0L" ? "Compacta" : bottle.id === "1.25L" ? "Escolar" : bottle.id === "2.0L" ? "Estándar" : "Cohete Mega"}
                              </span>
                            </div>
                            
                            {/* Imagen del envase comercial */}
                            <div className={`relative w-11 h-14 rounded-lg border overflow-hidden flex items-center justify-center shrink-0 transition-all ${
                              isSelected
                                ? 'bg-sky-500/10 border-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.3)]'
                                : 'bg-slate-950/60 border-sky-400/20 group-hover:border-sky-400/50'
                            }`}>
                              <img 
                                src={bottle.imageUrl} 
                                alt={bottle.name} 
                                className="w-full h-full object-cover rounded-md transition-transform duration-200 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          </div>
                          
                          {/* Datos Físicos Reales */}
                          <div className="text-[8px] font-mono text-slate-400 space-y-0.5 mt-1.5 w-full">
                            <div className="flex justify-between border-b border-slate-800/50 pb-0.5">
                              <span>Circ:</span>
                              <span className="text-slate-200 font-bold">{bottle.circumference} cm</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Alt:</span>
                              <span className="text-slate-200 font-bold">{bottle.height} cm</span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Edición manual de circunferencia y altura del bote */}
                  <div className="mt-3 p-3 bg-[#080f1e]/60 border border-slate-800/80 rounded-xl space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wide">
                        ✏️ Calibración Manual de Medidas
                      </span>
                      <span className="text-[8px] font-mono text-sky-400 bg-sky-500/10 px-1.5 py-0.5 rounded border border-sky-500/20 font-bold">
                        {COMMERCIAL_BOTTLES.some(b => Math.abs(config.circumference - b.circumference) < 0.1 && Math.abs(config.height - b.height) < 0.1) 
                          ? "PRESTABLECIDO" 
                          : "PERSONALIZADO"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      {/* Circunferencia */}
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-400 font-medium block">Circunferencia (cm):</label>
                        <input
                          type="number"
                          step="0.1"
                          min="10"
                          max="60"
                          value={config.circumference}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value) || 0;
                            setConfig(prev => ({ ...prev, circumference: val }));
                          }}
                          className="w-full bg-[#151f35] border border-slate-700/80 rounded p-1.5 text-xs text-slate-200 font-mono text-center focus:outline-none focus:border-sky-500 transition-colors"
                        />
                      </div>

                      {/* Altura */}
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-400 font-medium block">Altura (cm):</label>
                        <input
                          type="number"
                          step="0.1"
                          min="10"
                          max="60"
                          value={config.height}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value) || 0;
                            setConfig(prev => ({ ...prev, height: val }));
                          }}
                          className="w-full bg-[#151f35] border border-slate-700/80 rounded p-1.5 text-xs text-slate-200 font-mono text-center focus:outline-none focus:border-sky-500 transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Detalle del Envase Seleccionado en Tiempo Real */}
                  <div className="mt-2.5 p-2 bg-slate-900/50 border border-slate-800/80 rounded-lg flex items-center justify-between text-[9px] text-slate-300">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Volumen de Referencia:</span>
                    </div>
                    <span className="font-mono font-bold text-emerald-400 text-[11px]">
                      {geometry.volumeLiters.toFixed(2)} Litros
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl">
                <label className="text-[10px] uppercase font-bold text-slate-500 mb-2 block">Número de Etapas</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="radio"
                      name="etapas"
                      checked={config.stages === 1}
                      onChange={() => setConfig(prev => ({ ...prev, stages: 1 }))}
                      className="accent-blue-500"
                    />
                    <span>1 Etapa</span>
                  </label>
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="radio"
                      name="etapas"
                      checked={config.stages === 2}
                      onChange={() => setConfig(prev => ({ ...prev, stages: 2 }))}
                      className="accent-blue-500"
                    />
                    <span>2 Etapas</span>
                  </label>
                </div>
              </div>

              {/* Control Dinámico de Boquillas (Nozzles) */}
              <div className="transition-all duration-300 p-3 rounded-xl border border-slate-800 bg-[#070d19]/40 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm">💨</span>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wide">
                    Control de Boquillas (Efecto Venturi)
                  </label>
                </div>
                
                {config.stages === 1 ? (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-300 font-medium">Diámetro Boquilla:</span>
                      <span className="text-xs font-mono font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                        {config.nozzleDiameter1 ?? 21} mm
                      </span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="22"
                      step="1"
                      value={config.nozzleDiameter1 ?? 21}
                      onChange={(e) => setConfig(prev => ({ ...prev, nozzleDiameter1: parseInt(e.target.value) }))}
                      className="w-full accent-sky-400 bg-slate-800 cursor-pointer h-1.5 rounded-lg"
                    />
                    <p className="text-[9px] text-slate-500 leading-tight">
                      Diámetro de salida de la boquilla estándar: <strong>21 mm</strong> (boca común). Cambiarlo altera la presión de escape y velocidad inicial.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Etapa 1 */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-slate-300 font-medium">Etapa 1 (Inferior):</span>
                        <span className="text-xs font-mono font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                          {config.nozzleDiameter1 ?? 21} mm
                        </span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="22"
                        step="1"
                        value={config.nozzleDiameter1 ?? 21}
                        onChange={(e) => setConfig(prev => ({ ...prev, nozzleDiameter1: parseInt(e.target.value) }))}
                        className="w-full accent-sky-400 bg-slate-800 cursor-pointer h-1.5 rounded-lg"
                      />
                      <p className="text-[9px] text-slate-500 leading-tight">
                        Por defecto <strong>21 mm</strong>. Se vacía rápido para un despegue explosivo y vencer la inercia.
                      </p>
                    </div>

                    {/* Etapa 2 */}
                    <div className="space-y-2 border-t border-slate-800 pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-slate-300 font-medium">Etapa 2 (Superior):</span>
                        <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                          {config.nozzleDiameter2 ?? 15} mm
                        </span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="22"
                        step="1"
                        value={config.nozzleDiameter2 ?? 15}
                        onChange={(e) => setConfig(prev => ({ ...prev, nozzleDiameter2: parseInt(e.target.value) }))}
                        className="w-full accent-amber-400 bg-slate-800 cursor-pointer h-1.5 rounded-lg"
                      />
                      <p className="text-[9px] text-slate-500 leading-tight">
                        Por defecto <strong>15 mm</strong>. Suele ser más estrecha para dosificar el agua y dar un empuje más prolongado en altura.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Sección 3: Propulsión */}
              <div className="p-2.5 rounded-xl">
                <label className="text-[10px] uppercase font-bold text-slate-500 mb-1 block">Carga de Agua ({config.waterPercentage}%)</label>
                <input
                  type="range"
                  min="10"
                  max="90"
                  step="1"
                  value={config.waterPercentage}
                  onChange={(e) => setConfig(prev => ({ ...prev, waterPercentage: parseInt(e.target.value) }))}
                  className="w-full accent-blue-500 bg-slate-800"
                />
                <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                  <span>10%</span>
                  <span className="text-emerald-400 font-mono font-bold">{(geometry.volumeLiters * (config.waterPercentage / 100) * 1000).toFixed(0)} ml</span>
                  <span>90%</span>
                </div>
                <p className="text-[8px] text-slate-500 mt-1 leading-tight">
                  Masa del combustible calculada con precisión: ({geometry.volumeLiters.toFixed(2)}L de tope × {config.waterPercentage}%) = <strong>{(geometry.volumeLiters * (config.waterPercentage / 100) * 1000).toFixed(0)} ml</strong> de agua real. ¡Sin errores de inflado cilíndrico!
                </p>
              </div>

              <div className="p-2.5 rounded-xl">
                <label className="text-[10px] uppercase font-bold text-slate-500 mb-1 block">Presión Inicial ({config.pressurePSI} PSI)</label>
                <input
                  type="range"
                  min="20"
                  max="80"
                  step="5"
                  value={config.pressurePSI}
                  onChange={(e) => setConfig(prev => ({ ...prev, pressurePSI: parseInt(e.target.value) }))}
                  className="w-full accent-blue-500 bg-slate-800"
                />
                <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                  <span>20 PSI</span>
                  <span>Rec: 40-50 PSI</span>
                  <span>80 PSI</span>
                </div>
              </div>

              {/* Sección 3.5: Ángulo de Inclinación */}
              <div
                className="transition-all duration-300 p-2.5 rounded-xl border border-slate-800 bg-[#0a0f1d]/50 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block flex items-center gap-1">
                    <span className="text-yellow-500">📐</span> Ángulo de inclinación del lanzamiento (°)
                  </label>
                  <span className="text-[11px] font-mono font-bold text-yellow-400 bg-yellow-500/10 px-1.5 py-0.5 rounded">
                    {config.launchAngle ?? 45}°
                  </span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="90"
                  step="5"
                  value={config.launchAngle ?? 45}
                  onChange={(e) => setConfig(prev => ({ ...prev, launchAngle: parseInt(e.target.value) }))}
                  className="w-full accent-yellow-500 bg-slate-800 cursor-pointer"
                />
                <div className="flex justify-between text-[8px] text-slate-500">
                  <span>30°</span>
                  <span>45° (Óptimo distancia)</span>
                  <span>90° (Vertical)</span>
                </div>
                <p className="text-[8.5px] text-slate-400 leading-tight">
                  90° es totalmente vertical y 45° es el óptimo para distancia horizontal máxima.
                </p>
              </div>

              {/* Sección 3.8: Entorno y Vectores Físicos Avanzados */}
              <div className="p-3 rounded-xl border border-blue-900/40 bg-[#080e1e]/80 space-y-3.5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-[10px] uppercase font-bold text-sky-400 tracking-wide flex items-center gap-1.5">
                    <Wind className="w-3.5 h-3.5 text-sky-400" />
                    💨 Vectores Ambientales & Altitud
                  </span>
                  <span className="text-[8px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 font-bold">
                    FISICA REAL
                  </span>
                </div>

                {/* Viento Cruzado */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-slate-300 font-medium">Viento Ambiental (Crosswind):</span>
                    <span className="font-mono font-bold text-sky-400">
                      {config.windSpeed ?? 0} km/h
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    step="2"
                    value={config.windSpeed ?? 0}
                    onChange={(e) => setConfig(prev => ({ ...prev, windSpeed: parseFloat(e.target.value) }))}
                    className="w-full accent-sky-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] text-slate-500 font-mono">
                    <span>Calma (0 km/h)</span>
                    <span>Brisa (15 km/h)</span>
                    <span>Fuerte (50 km/h)</span>
                  </div>
                </div>

                {/* Dirección del Viento */}
                {(config.windSpeed ?? 0) > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-slate-300 font-medium">Dirección del Viento respecto a Rampa:</span>
                      <span className="font-mono font-bold text-amber-400">
                        {config.windDirection ?? 90}° (Lateral)
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="180"
                      step="15"
                      value={config.windDirection ?? 90}
                      onChange={(e) => setConfig(prev => ({ ...prev, windDirection: parseFloat(e.target.value) }))}
                      className="w-full accent-amber-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[8px] text-slate-500 font-mono">
                      <span>0° (A Favor)</span>
                      <span>90° (Cruzado 3D)</span>
                      <span>180° (En Contra)</span>
                    </div>
                  </div>
                )}

                {/* Altitud Geográfica de la Escuela / Ciudad */}
                <div className="space-y-1.5 border-t border-slate-800 pt-2.5">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-slate-300 font-medium flex items-center gap-1">
                      <Mountain className="w-3 h-3 text-emerald-400" />
                      Altitud de la Ciudad/Escuela:
                    </span>
                    <span className="font-mono font-bold text-emerald-400">
                      {config.altitudeM ?? 0} m s.n.m.
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="3000"
                    step="100"
                    value={config.altitudeM ?? 0}
                    onChange={(e) => setConfig(prev => ({ ...prev, altitudeM: parseFloat(e.target.value) }))}
                    className="w-full accent-emerald-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                  />
                  <div className="flex gap-1.5 pt-1">
                    {[
                      { label: 'Costera (0m)', m: 0 },
                      { label: 'Guadalajara (1560m)', m: 1560 },
                      { label: 'CDMX (2240m)', m: 2240 },
                      { label: 'Bogotá (2600m)', m: 2600 }
                    ].map(city => (
                      <button
                        key={city.label}
                        type="button"
                        onClick={() => setConfig(prev => ({ ...prev, altitudeM: city.m }))}
                        className={`px-1.5 py-0.5 text-[8px] font-bold rounded border cursor-pointer ${
                          (config.altitudeM ?? 0) === city.m
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : 'bg-slate-950 text-slate-400 border-slate-800'
                        }`}
                      >
                        {city.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Coeficiente de Descarga Cd de Boquilla */}
                <div className="space-y-1.5 border-t border-slate-800 pt-2.5">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-slate-300 font-medium">Coef. Descarga Boquilla ($C_d$):</span>
                    <span className="font-mono font-bold text-sky-400">
                      {config.nozzleCd ?? 0.98}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.60"
                    max="1.00"
                    step="0.02"
                    value={config.nozzleCd ?? 0.98}
                    onChange={(e) => setConfig(prev => ({ ...prev, nozzleCd: parseFloat(e.target.value) }))}
                    className="w-full accent-sky-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] text-slate-500 font-mono">
                    <span>0.65 (Contracción)</span>
                    <span>0.82 (Boquilla Real)</span>
                    <span>0.98 (Boquilla Ideal)</span>
                  </div>
                </div>
              </div>

              {/* Sección 4: Aerodinámica */}
              <div className="p-2.5 rounded-xl">
                <label className="text-[10px] uppercase font-bold text-slate-500 mb-2 block">Aerodinámica (Punta)</label>
                <div className="space-y-3">
                  {/* CARD 1: OGIVA */}
                  <div 
                    onClick={() => setConfig(prev => ({ ...prev, shape: 'ogiva' }))}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-all duration-200 group relative overflow-hidden ${
                      config.shape === 'ogiva' 
                        ? 'border-blue-500 bg-blue-950/30 shadow-[0_0_15px_rgba(59,130,246,0.25)]' 
                        : 'border-slate-800 bg-[#0d1425]/40 hover:border-slate-700 hover:bg-[#0d1425]/70'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-lg bg-slate-950/80 overflow-hidden border border-slate-800 shrink-0 relative flex items-center justify-center">
                      <img 
                        src={ogivaNosecone} 
                        alt="Ogiva Avanzada" 
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200 block truncate">Ogiva Avanzada</span>
                        <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">Cd: 0.25</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 leading-tight">Máximo rendimiento y perfil aerodinámico de alta velocidad.</p>
                    </div>
                  </div>

                  {/* CARD 2: CÓNICA */}
                  <div 
                    onClick={() => setConfig(prev => ({ ...prev, shape: 'conica' }))}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-all duration-200 group relative overflow-hidden ${
                      config.shape === 'conica' 
                        ? 'border-blue-500 bg-blue-950/30 shadow-[0_0_15px_rgba(59,130,246,0.25)]' 
                        : 'border-slate-800 bg-[#0d1425]/40 hover:border-slate-700 hover:bg-[#0d1425]/70'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-lg bg-slate-950/80 overflow-hidden border border-slate-800 shrink-0 relative flex items-center justify-center">
                      <img 
                        src={conicaNosecone} 
                        alt="Cónica Estándar" 
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200 block truncate">Cónica Estándar</span>
                        <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">Cd: 0.30</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 leading-tight">Perfil tradicional. Mayor resistencia, fácil de construir.</p>
                    </div>
                  </div>

                  {/* CARD 3: SEMIESFÉRICA */}
                  <div 
                    onClick={() => setConfig(prev => ({ ...prev, shape: 'semiesferica' }))}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-all duration-200 group relative overflow-hidden ${
                      config.shape === 'semiesferica' 
                        ? 'border-blue-500 bg-blue-950/30 shadow-[0_0_15px_rgba(59,130,246,0.25)]' 
                        : 'border-slate-800 bg-[#0d1425]/40 hover:border-slate-700 hover:bg-[#0d1425]/70'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-lg bg-slate-950/80 overflow-hidden border border-slate-800 shrink-0 relative flex items-center justify-center">
                      <img 
                        src={esfericaNosecone} 
                        alt="Semiesférica Simple" 
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200 block truncate">Semiesférica Simple</span>
                        <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">Cd: 0.50</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 leading-tight">Punta de domo redondeado. Mayor arrastre, vuelo stable.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* BOTÓN REGISTRAR LANZAMIENTO */}
              <div className="p-1.5 rounded-xl">
                <button
                  type="button"
                  onClick={handleRegisterLaunch}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg shadow-lg shadow-blue-900/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
                >
                  <span>🚀 REGISTRAR VUELO</span>
                </button>
              </div>

              {/* RESTABLECER VALORES */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={handleResetConfig}
                  className="text-xs text-slate-500 hover:text-blue-400 transition-colors underline decoration-dotted"
                >
                  Restablecer parámetros por defecto
                </button>
              </div>
            </div>

            {/* VOLUMEN INDICATOR BOX AT BOTTOM */}
            <div className="mt-8 pt-4 border-t border-slate-800">
              <div className="p-3 bg-blue-900/20 border border-blue-500/30 rounded text-[11px] text-blue-300">
                📐 Volumen: {geometry.volumeLiters.toFixed(2)} Litros
              </div>
            </div>
          </section>

          {/* CUERPO PRINCIPAL CON PESTAÑAS (Streamlit Main Area) - COLUMNA DE 8/12 */}
          <section className="lg:col-span-8 space-y-6">
            
            {/* PANEL DE MÉTRICAS */}
            <MetricsPanel
              escapeVelocityMs={stats.vEscapeMs}
              escapeVelocityKmh={stats.vEscapeKmh}
              thrustToWeightRatio={stats.thrustToWeightRatio}
              maxAltitude={maxAltitude}
              alcanceTeorico={stats.alcanceTeorico}
              vyMs={stats.v_y}
              vxMs={stats.v_x}
              launchAngle={config.launchAngle ?? 45}
              stages={config.stages}
              thrustTimeStage1={thrustTimeStage1}
              thrustTimeStage2={thrustTimeStage2}
            />

            {/* SEMÁFORO PEDAGÓGICO DE ALERTAS */}
            <div className="transition-all duration-300">
              {config.waterPercentage > 50 ? (
                <div className="bg-red-950/20 border-l-4 border-red-500 p-4 rounded-r-lg text-red-200">
                  <div className="text-xs">
                    <p className="font-bold text-sm text-red-400">⚠️ Advertencia: ¡Sobrecarga de agua!</p>
                    <p className="mt-1 leading-relaxed text-slate-300">
                      Has llenado la botella con un <strong className="text-red-400">{config.waterPercentage}%</strong> de agua. 
                      Al haber demasiado líquido, queda muy poco volumen libre para bombear aire comprimido (energía elástica). 
                      Como consecuencia, la presión se agotará en milisegundos tras el despegue y el peso extremo del agua deprimirá la altura máxima.
                    </p>
                  </div>
                </div>
              ) : config.waterPercentage < 20 ? (
                <div className="bg-amber-950/20 border-l-4 border-amber-500 p-4 rounded-r-lg text-amber-200">
                  <div className="text-xs">
                    <p className="font-bold text-sm text-amber-400">⚠️ Advertencia: ¡Falta de masa propulsora!</p>
                    <p className="mt-1 leading-relaxed text-slate-300">
                      Cargaste únicamente un <strong className="text-amber-400">{config.waterPercentage}%</strong> de agua. 
                      Aunque el aire se expandirá con mucha fuerza, la masa de agua expelledora se acabará casi instantáneamente. 
                      Al no haber suficiente inercia ni masa que empujar, el cohete sufrirá un empuje extremadamente corto que limitará severamente el apogeo.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="bg-green-900/20 border-l-4 border-green-500 p-4 rounded-r-lg text-green-200">
                  <div className="text-xs">
                    <p className="font-bold text-sm text-green-400">🎯 ¡Equilibrio Óptimo Descubierto!</p>
                    <p className="mt-1 leading-relaxed text-slate-300">
                      ¡Excelente ingeniería! El nivel de agua del <strong className="text-green-400">{config.waterPercentage}%</strong> se encuentra en la <strong>proporción áurea de la masa-energía (30% - 40%)</strong>. 
                      Esto garantiza la armonía física perfecta: suficiente aire comprimido para mantener la duración del empuje y suficiente masa de agua pesada para maximizar la cantidad de movimiento (momentum) en el despegue.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* BARRA DE NAVEGACIÓN DE PESTAÑAS (Immersive Tabs) */}
            <div className="flex flex-wrap gap-1 border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider pb-2">
              <button
                type="button"
                onClick={() => setActiveMainTab('telemetria')}
                className={`px-3.5 py-2 border-b-2 transition-colors ${
                  activeMainTab === 'telemetria'
                    ? 'border-blue-500 text-blue-400 font-black'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                💥 Telemetría
              </button>

              <button
                type="button"
                onClick={() => setActiveMainTab('vista3d')}
                className={`px-3.5 py-2 border-b-2 transition-colors ${
                  activeMainTab === 'vista3d'
                    ? 'border-blue-500 text-blue-400 font-black'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                🌐 Vista 3D
              </button>

              <button
                type="button"
                onClick={() => setActiveMainTab('estabilidad')}
                className={`px-3.5 py-2 border-b-2 transition-colors ${
                  activeMainTab === 'estabilidad'
                    ? 'border-blue-500 text-amber-400 font-black'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                ⚖️ Estabilidad CoM/CoP
              </button>

              <button
                type="button"
                onClick={() => setActiveMainTab('real_launch')}
                className={`px-3.5 py-2 border-b-2 transition-colors ${
                  activeMainTab === 'real_launch'
                    ? 'border-blue-500 text-blue-400 font-black'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                📸 Lanzamiento Real
              </button>

              <button
                type="button"
                onClick={() => setActiveMainTab('ciencia')}
                className={`px-3.5 py-2 border-b-2 transition-colors ${
                  activeMainTab === 'ciencia'
                    ? 'border-blue-500 text-blue-400 font-black'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                📚 Tarjetas STEM
              </button>

              <button
                type="button"
                onClick={() => setActiveMainTab('leaderboard')}
                className={`px-3.5 py-2 border-b-2 transition-colors ${
                  activeMainTab === 'leaderboard'
                    ? 'border-blue-500 text-blue-400 font-black'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                🏆 Tabla Escolar
              </button>

              <button
                type="button"
                onClick={() => setActiveMainTab('manual')}
                className={`px-3.5 py-2 border-b-2 transition-colors ${
                  activeMainTab === 'manual'
                    ? 'border-blue-500 text-blue-400 font-black'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                🛠️ Manual
              </button>

              <button
                type="button"
                onClick={() => setActiveMainTab('profesor')}
                className={`px-3.5 py-2 border-b-2 transition-colors sm:ml-auto ${
                  activeMainTab === 'profesor'
                    ? 'border-red-500 text-red-400 font-black'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                🎓 Modo Profesor
              </button>
            </div>

            {/* CONTENIDOS DINÁMICOS DE PESTAÑAS */}
            <div className="mt-4">
              <AnimatePresence mode="wait">
                {activeMainTab === 'telemetria' && (
                  <motion.div
                    key="telemetria"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="animate-fade-in-up space-y-6"
                  >
                    <TelemetryCharts data={simulationData} config={config} />
                    <StabilityCalculatorWidget
                      config={config}
                      onChangeConfig={(updated) => setConfig(prev => ({ ...prev, ...updated }))}
                    />
                  </motion.div>
                )}

                {activeMainTab === 'vista3d' && (
                  <motion.div
                    key="vista3d"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="animate-fade-in-up"
                  >
                    <IsometricView3D data={simulationData} launchAngle={config.launchAngle ?? 45} />
                  </motion.div>
                )}

                {activeMainTab === 'estabilidad' && (
                  <motion.div
                    key="estabilidad"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="animate-fade-in-up"
                  >
                    <StabilityCalculatorWidget
                      config={config}
                      onChangeConfig={(updated) => setConfig(prev => ({ ...prev, ...updated }))}
                    />
                  </motion.div>
                )}

                {activeMainTab === 'real_launch' && (
                  <motion.div
                    key="real_launch"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="animate-fade-in-up"
                  >
                    <RealLaunchManager config={config} simData={simulationData} />
                  </motion.div>
                )}

                {activeMainTab === 'ciencia' && (
                  <motion.div
                    key="ciencia"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="animate-fade-in-up"
                  >
                    <ScienceCards
                      thrustN={stats.empujeInicialN}
                      gravityG={9.81}
                      cd={getCd(config.shape)}
                      velocityMs={stats.vEscapeMs}
                      waterPct={config.waterPercentage}
                      stages={config.stages}
                    />
                  </motion.div>
                )}

                {activeMainTab === 'leaderboard' && (
                  <motion.div
                    key="leaderboard"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="animate-fade-in-up"
                  >
                    <LeaderboardTable
                      entries={leaderboard}
                      onClearLeaderboard={handleClearLeaderboard}
                      onRemoveEntry={handleRemoveEntry}
                    />
                  </motion.div>
                )}

                {activeMainTab === 'manual' && (
                  <motion.div
                    key="manual"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="animate-fade-in-up"
                  >
                    <SteamManual />
                  </motion.div>
                )}

                {activeMainTab === 'profesor' && (
                  <motion.div
                    key="profesor"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="animate-fade-in-up"
                  >
                    <TeacherDashboard
                      leaderboardEntries={leaderboard}
                      onAddStudentEntry={(entry) => setLeaderboard(prev => [entry, ...prev].sort((a,b) => b.maxHeight - a.maxHeight))}
                      onRemoveStudentEntry={handleRemoveEntry}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </section>

        </div>

        {/* SECCIÓN PERMANENTE DE DESCARGAS ANTES DEL FOOTER */}
        <DownloadsSection config={config} data={simulationData} />
      </main>

      {/* FOOTER MANDATORIO DE Mora-Grafic's Studio */}
      <footer className="border-t border-slate-800 bg-[#060a12] py-8 px-6 text-center z-10">
        <div className="max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center justify-center p-3 bg-slate-900 border border-slate-800 rounded-2xl shadow-inner max-w-full">
            <span className="text-xs md:text-sm font-bold tracking-wide text-center text-slate-300 select-all font-display">
            <span className="text-blue-400">Mora-Grafic's Studio</span> Comprometidos con el desarrollo de la ciencia y la tecnología de los jóvenes estudiantes.
            </span>
          </div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">
            Copyright © 2026 Mora-Grafic's Studio • Todos los derechos reservados • Diseñado para la Excelencia Científica
          </p>
        </div>
      </footer>

    </div>
  );
}
