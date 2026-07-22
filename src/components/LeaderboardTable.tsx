import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Sparkles, 
  Trash2, 
  Rocket, 
  CheckSquare, 
  Square, 
  X, 
  GitCompare, 
  FileSpreadsheet, 
  FileText, 
  TrendingUp, 
  Info,
  Calendar
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { LeaderboardEntry, AerodynamicShapeType, RocketConfig } from '../types';
import { simulateRocket, calculateGeometry, getCd, getShapeLabel } from '../physics';
import { exportToCSV, exportToPDF } from '../utils/exportUtils';

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  onClearLeaderboard: () => void;
  onRemoveEntry: (id: string) => void;
}

// Mapeador de LeaderboardEntry a RocketConfig para re-simulación en tiempo real
const mapEntryToConfig = (entry: LeaderboardEntry): RocketConfig => {
  let shape: AerodynamicShapeType = 'conica';
  if (entry.shape) {
    shape = entry.shape;
  } else if (entry.shapeName) {
    const sName = entry.shapeName.toLowerCase();
    if (sName.includes('ogiva')) {
      shape = 'ogiva';
    } else if (sName.includes('esfér') || sName.includes('semies')) {
      shape = 'semiesferica';
    }
  }

  return {
    teamName: entry.teamName,
    rocketName: entry.rocketName,
    circumference: entry.circumference ?? 28.0,
    height: entry.height ?? 32.0,
    stages: (entry.stages === 2 ? 2 : 1) as 1 | 2,
    waterPercentage: entry.waterPercentage,
    pressurePSI: entry.pressurePSI,
    shape: shape
  };
};

export default function LeaderboardTable({
  entries,
  onClearLeaderboard,
  onRemoveEntry
}: LeaderboardTableProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showModal, setShowModal] = useState(false);

  // Manejar selección de registros (máximo 2)
  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      }
      if (prev.length >= 2) {
        // Deselecciona el primero y mete el nuevo
        return [prev[1], id];
      }
      return [...prev, id];
    });
  };

  const compEntry1 = useMemo(() => entries.find(e => e.id === selectedIds[0]), [entries, selectedIds]);
  const compEntry2 = useMemo(() => entries.find(e => e.id === selectedIds[1]), [entries, selectedIds]);

  // Ejecutar simulación combinada en tiempo real para el gráfico comparativo
  const comparisonData = useMemo(() => {
    if (!compEntry1 || !compEntry2) return [];

    const config1 = mapEntryToConfig(compEntry1);
    const config2 = mapEntryToConfig(compEntry2);

    const sim1 = simulateRocket(config1);
    const sim2 = simulateRocket(config2);

    const maxLen = Math.max(sim1.length, sim2.length);
    const combined = [];

    for (let i = 0; i < maxLen; i++) {
      const step1 = sim1[i];
      const step2 = sim2[i];
      const time = step1?.time ?? step2?.time ?? (i * 0.01);

      combined.push({
        time: parseFloat(time.toFixed(2)),
        // Usamos los nombres de los cohetes como llaves dinámicas para Recharts
        [compEntry1.rocketName]: step1 ? step1.height : 0,
        [compEntry2.rocketName]: step2 ? step2.height : 0
      });
    }

    return combined;
  }, [compEntry1, compEntry2]);

  // Análisis educativo sobre por qué un cohete superó al otro
  const analysisVerdict = useMemo(() => {
    if (!compEntry1 || !compEntry2) return null;

    const h1 = compEntry1.maxHeight;
    const h2 = compEntry2.maxHeight;
    const diff = Math.abs(h1 - h2);

    if (diff < 0.2) {
      return {
        winner: "Empate técnico",
        reason: "Ambos cohetes demostraron configuraciones extremadamente similares y eficientes. Sus apogeos se diferencian en menos de 20 centímetros, probando que ambos equipos calibraron sus prototipos de forma científica impecable."
      };
    }

    const w = h1 > h2 ? compEntry1 : compEntry2;
    const l = h1 > h2 ? compEntry2 : compEntry1;

    // Comparar variables para encontrar la causa
    const pDiff = w.pressurePSI - l.pressurePSI;
    const sDiff = w.stages - l.stages;
    const wOk_winner = w.waterPercentage >= 30 && w.waterPercentage <= 40;
    const wOk_loser = l.waterPercentage >= 30 && l.waterPercentage <= 40;

    let explanation = "";

    if (sDiff > 0) {
      explanation = `el uso de un sistema de ${w.stages} Etapas de Propulsión. La etapa booster le proporcionó un empuje extra en el despegue que aumentó drásticamente su velocidad de escape, acumulando suficiente momentum para ascender más alto.`;
    } else if (pDiff >= 15) {
      explanation = `una presión de aire inicial significativamente mayor (${w.pressurePSI} PSI vs ${l.pressurePSI} PSI). Al inyectar mayor volumen de aire comprimido, se almacenó más energía elástica en la cámara de combustión, manteniendo el empuje de agua durante más tiempo.`;
    } else if (wOk_winner && !wOk_loser) {
      explanation = `una óptima carga de agua del ${w.waterPercentage}%. Al mantenerse en el rango áureo del 30%-40%, logró la combinación ideal: suficiente agua pesada para la acción-reacción, y suficiente aire comprimido para mantener la presión de escape constante.`;
    } else if (!wOk_winner && l.waterPercentage > 50) {
      explanation = `haber evitado la sobrecarga de agua. El cohete de ${l.rocketName} se llenó con el ${l.waterPercentage}%, dejando muy poco aire libre para expandirse, lo que deprimió su empuje y le añadió un peso de agua inútil en el despegue.`;
    } else {
      // Comparar Cd aerodinámico
      const c1 = getCd(mapEntryToConfig(compEntry1).shape);
      const c2 = getCd(mapEntryToConfig(compEntry2).shape);
      if (c1 !== c2) {
        const shapeWinner = c1 < c2 ? compEntry1 : compEntry2;
        if (shapeWinner.id === w.id) {
          explanation = `su perfil aerodinámico de punta superior (${w.shapeName}). Su coeficiente de arrastre reducido minimiza el rozamiento con las moléculas de aire, lo que le permite cortar el viento con menor resistencia y sostener el planeo.`;
        }
      }
    }

    if (!explanation) {
      explanation = `una mejor combinación de sus factores balísticos y de volumen estructural, lo que le concedió una relación empuje-peso superior al momento de despegar de la rampa escolar.`;
    }

    return {
      winner: w.rocketName,
      winnerTeam: w.teamName,
      diff: diff.toFixed(1),
      reason: explanation
    };
  }, [compEntry1, compEntry2]);

  // Handler de descarga directa de un registro de la tabla
  const handleDownloadDirect = (entry: LeaderboardEntry, format: 'pdf' | 'csv') => {
    const config = mapEntryToConfig(entry);
    const data = simulateRocket(config);
    if (format === 'pdf') {
      exportToPDF(config, data);
    } else {
      exportToCSV(config, data);
    }
  };

  return (
    <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden font-sans">
      
      {/* Banner de Comparación si hay registros seleccionados */}
      <AnimatePresence>
        {selectedIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-6 p-4 bg-blue-950/40 border border-blue-500/30 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                <GitCompare className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Comparador de Cohetes</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {selectedIds.length === 1 
                    ? `Seleccionado: "${compEntry1?.rocketName}". Elige un segundo cohete para comparar sus trayectorias.`
                    : `¡Listo! Comparando "${compEntry1?.rocketName}" vs "${compEntry2?.rocketName}".`
                  }
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="px-3 py-1.5 text-xs font-semibold text-slate-400 hover:text-white rounded-lg transition-colors"
              >
                Limpiar selección
              </button>
              
              <button
                type="button"
                disabled={selectedIds.length !== 2}
                onClick={() => setShowModal(true)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  selectedIds.length === 2
                    ? 'bg-blue-600 hover:bg-blue-500 text-white cursor-pointer active:scale-95 shadow-lg shadow-blue-500/20'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <span>🆚 Comparar Telemetría</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            Tabla de Posiciones del Salón de Clases
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Los mejores lanzamientos registrados por los equipos de estudiantes. ¡Selecciona dos para comparar sus trayectorias!
          </p>
        </div>
        
        {entries.length > 0 && (
          <button
            onClick={onClearLeaderboard}
            className="px-3 py-1.5 text-xs font-semibold text-red-400 bg-red-500/10 hover:bg-red-500/20 rounded-lg border border-red-500/20 transition-all flex items-center gap-1 self-start sm:self-center cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reiniciar Tabla
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-slate-800 rounded-lg">
          <Rocket className="w-12 h-12 text-slate-600 mb-3 animate-bounce" />
          <p className="text-slate-400 font-medium">Aún no hay lanzamientos registrados en esta sesión.</p>
          <p className="text-xs text-slate-500 mt-1 max-w-sm">
            Configura tu cohete en la barra lateral y presiona el botón <strong>"🚀 REGISTRAR VUELO"</strong> para inaugurar la competencia.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[11px]">
            <thead className="bg-slate-800/50 text-slate-400 uppercase">
              <tr className="border-b border-slate-800">
                <th className="py-3 px-3 text-center w-12">Comparar</th>
                <th className="py-3 px-3 text-center">Rango</th>
                <th className="py-3 px-3">Equipo de Estudiantes</th>
                <th className="py-3 px-3">Cohete</th>
                <th className="py-3 px-3 text-center">Etapas</th>
                <th className="py-3 px-3 text-center">Presión (PSI)</th>
                <th className="py-3 px-3 text-center">Agua (%)</th>
                <th className="py-3 px-3">Forma de Punta</th>
                <th className="py-3 px-3 text-right">Vel. Escape</th>
                <th className="py-3 px-3 text-right font-bold text-yellow-400 bg-yellow-500/5">Altura Máx. (m)</th>
                <th className="py-3 px-3 text-center">Descargar</th>
                <th className="py-3 px-3 text-center">Eliminar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {entries.map((entry, index) => {
                const isFirst = index === 0;
                const isSecond = index === 1;
                const isThird = index === 2;
                const isSelected = selectedIds.includes(entry.id);

                return (
                  <tr
                    key={entry.id}
                    className={`transition-colors duration-150 hover:bg-slate-800/30 ${
                      isSelected ? 'bg-blue-500/10 text-white' : isFirst ? 'bg-blue-500/5 text-white' : ''
                    }`}
                  >
                    {/* CHECKBOX PARA COMPARAR */}
                    <td className="py-3 px-3 text-center">
                      <button
                        type="button"
                        onClick={() => handleToggleSelect(entry.id)}
                        className="p-1 rounded hover:bg-slate-800 transition-colors inline-flex items-center justify-center cursor-pointer"
                        title={isSelected ? "Quitar de comparación" : "Seleccionar para comparar"}
                      >
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-blue-400" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-600 hover:text-slate-400" />
                        )}
                      </button>
                    </td>

                    {/* RANK COLUMN */}
                    <td className="py-3 px-3 text-center">
                      <div className="flex items-center justify-center">
                        {isFirst ? (
                          <div className="flex items-center justify-center w-6 h-6 bg-yellow-500/20 text-yellow-400 rounded-full font-bold border border-yellow-500/30 relative">
                            1
                            <Sparkles className="w-2.5 h-2.5 text-yellow-300 absolute -top-0.5 -right-0.5 animate-ping" />
                          </div>
                        ) : isSecond ? (
                          <div className="flex items-center justify-center w-6 h-6 bg-slate-300/20 text-slate-300 rounded-full font-bold border border-slate-300/30">
                            2
                          </div>
                        ) : isThird ? (
                          <div className="flex items-center justify-center w-6 h-6 bg-amber-600/20 text-amber-500 rounded-full font-bold border border-amber-500/30">
                            3
                          </div>
                        ) : (
                          <span className="text-slate-500 font-mono font-bold">{index + 1}</span>
                        )}
                      </div>
                    </td>

                    {/* TEAM NAME */}
                    <td className="py-3 px-3">
                      <span className="font-bold text-slate-200 block">{entry.teamName}</span>
                    </td>

                    {/* ROCKET NAME */}
                    <td className="py-3 px-3 font-mono text-slate-300">
                      <div className="flex items-center gap-1">
                        <Rocket className="w-3.5 h-3.5 text-sky-400" />
                        {entry.rocketName}
                      </div>
                    </td>

                    {/* STAGES */}
                    <td className="py-3 px-3 text-center font-mono">
                      <span className={`px-1.5 py-0.5 text-[10px] font-semibold rounded ${
                        entry.stages === 2 
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' 
                          : 'bg-slate-800 text-slate-400 border border-slate-700/50'
                      }`}>
                        {entry.stages} Etapa{entry.stages > 1 ? 's' : ''}
                      </span>
                    </td>

                    {/* PRESSURE */}
                    <td className="py-3 px-3 text-center font-mono text-slate-300">
                      {entry.pressurePSI} PSI
                    </td>

                    {/* WATER % */}
                    <td className="py-3 px-3 text-center font-mono text-slate-300">
                      {entry.waterPercentage}%
                    </td>

                    {/* NOSE CONE */}
                    <td className="py-3 px-3 text-xs text-slate-400">
                      {entry.shapeName}
                    </td>

                    {/* ESCAPE SPEED */}
                    <td className="py-3 px-3 text-right font-mono text-xs text-slate-400">
                      {entry.escapeVelocity.toFixed(1)} km/h
                    </td>

                    {/* MAX HEIGHT */}
                    <td className="py-3 px-3 text-right font-mono font-bold text-slate-100 bg-yellow-500/5 border-l border-yellow-500/10">
                      <span className="text-sm text-yellow-400">{entry.maxHeight.toFixed(2)}</span> m
                    </td>

                    {/* DOWNLOAD ACTIONS */}
                    <td className="py-3 px-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => handleDownloadDirect(entry, 'pdf')}
                          className="p-1 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded transition-all cursor-pointer"
                          title="Descargar Reporte PDF"
                        >
                          <FileText className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDownloadDirect(entry, 'csv')}
                          className="p-1 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded transition-all cursor-pointer"
                          title="Descargar Telemetría CSV"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                    {/* ACTIONS */}
                    <td className="py-3 px-3 text-center">
                      <button
                        onClick={() => onRemoveEntry(entry.id)}
                        className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors cursor-pointer"
                        title="Eliminar este lanzamiento"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* MODAL DE COMPARACIÓN DE TELEMETRÍA */}
      <AnimatePresence>
        {showModal && compEntry1 && compEntry2 && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 pointer-events-none">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-[4px] pointer-events-auto"
              onClick={() => setShowModal(false)}
            />

            {/* Ventana Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="w-full max-w-4xl bg-[#090f1e] border border-blue-500/30 rounded-2xl shadow-[0_0_50px_rgba(59,130,246,0.3)] pointer-events-auto relative max-h-[90vh] overflow-y-auto flex flex-col z-10"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <GitCompare className="w-5 h-5 text-blue-400" />
                  <h3 className="text-base font-bold text-white uppercase tracking-wide">
                    Análisis Comparativo STEM de Telemetría
                  </h3>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Contenido */}
              <div className="p-6 space-y-6 flex-1">
                {/* Tabla de Parámetros de Comparación */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                  
                  {/* Perfil Cohete 1 */}
                  <div className="bg-purple-950/15 border border-purple-500/20 rounded-xl p-4 flex flex-col justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20 text-[9px] font-bold uppercase tracking-wider block w-max mb-2">
                        Cohete 1
                      </span>
                      <h4 className="text-lg font-extrabold text-white truncate">{compEntry1.rocketName}</h4>
                      <p className="text-xs text-purple-300 font-semibold">{compEntry1.teamName}</p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-purple-500/10 space-y-1.5 text-xs">
                      <div className="flex justify-between text-[11px]"><span className="text-slate-400">Apogeo:</span><span className="font-bold text-purple-400">{compEntry1.maxHeight.toFixed(2)} m</span></div>
                      <div className="flex justify-between text-[11px]"><span className="text-slate-400">Presión:</span><span className="font-bold text-slate-200">{compEntry1.pressurePSI} PSI</span></div>
                      <div className="flex justify-between text-[11px]"><span className="text-slate-400">Agua:</span><span className="font-bold text-slate-200">{compEntry1.waterPercentage}%</span></div>
                      <div className="flex justify-between text-[11px]"><span className="text-slate-400">Punta:</span><span className="font-bold text-slate-200 truncate max-w-[120px]">{compEntry1.shapeName}</span></div>
                    </div>
                  </div>

                  {/* Perfil Versus */}
                  <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-black text-slate-600 font-mono tracking-widest my-2 animate-pulse">VS</span>
                    {analysisVerdict && (
                      <div className="space-y-1 mt-2">
                        <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block">Ventaja</span>
                        <span className="text-xs text-yellow-400 font-bold block">
                          +{analysisVerdict.diff} metros
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono block">
                          para {analysisVerdict.winner}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Perfil Cohete 2 */}
                  <div className="bg-emerald-950/15 border border-emerald-500/20 rounded-xl p-4 flex flex-col justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-bold uppercase tracking-wider block w-max mb-2">
                        Cohete 2
                      </span>
                      <h4 className="text-lg font-extrabold text-white truncate">{compEntry2.rocketName}</h4>
                      <p className="text-xs text-emerald-300 font-semibold">{compEntry2.teamName}</p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-emerald-500/10 space-y-1.5 text-xs">
                      <div className="flex justify-between text-[11px]"><span className="text-slate-400">Apogeo:</span><span className="font-bold text-emerald-400">{compEntry2.maxHeight.toFixed(2)} m</span></div>
                      <div className="flex justify-between text-[11px]"><span className="text-slate-400">Presión:</span><span className="font-bold text-slate-200">{compEntry2.pressurePSI} PSI</span></div>
                      <div className="flex justify-between text-[11px]"><span className="text-slate-400">Agua:</span><span className="font-bold text-slate-200">{compEntry2.waterPercentage}%</span></div>
                      <div className="flex justify-between text-[11px]"><span className="text-slate-400">Punta:</span><span className="font-bold text-slate-200 truncate max-w-[120px]">{compEntry2.shapeName}</span></div>
                    </div>
                  </div>

                </div>

                {/* Gráfico Comparativo Recharts */}
                <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-5 shadow-inner">
                  <h4 className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-purple-400" />
                    Comparación de Trayectoria de Altura vs. Tiempo
                  </h4>
                  <div className="h-[280px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={comparisonData} margin={{ top: 10, right: 30, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis 
                          dataKey="time" 
                          stroke="#64748b" 
                          tickFormatter={(val) => `${val}s`}
                          fontSize={11}
                          tickLine={false}
                        />
                        <YAxis 
                          stroke="#64748b" 
                          tickFormatter={(val) => `${val}m`}
                          fontSize={11}
                          tickLine={false}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0f172a',
                            borderColor: '#334155',
                            borderRadius: '8px',
                            color: '#f8fafc',
                            fontFamily: 'monospace'
                          }}
                          labelFormatter={(label) => `Tiempo: ${label} s`}
                        />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey={compEntry1.rocketName}
                          stroke="#a855f7"
                          strokeWidth={3}
                          dot={false}
                          activeDot={{ r: 5 }}
                        />
                        <Line
                          type="monotone"
                          dataKey={compEntry2.rocketName}
                          stroke="#10b981"
                          strokeWidth={3}
                          dot={false}
                          activeDot={{ r: 5 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2 text-center italic font-mono">
                    * Ambas curvas muestran el vuelo completo incluyendo aceleración inicial, apogeo parabólico y descenso balístico.
                  </p>
                </div>

                {/* Veredicto Pedagógico STEM */}
                {analysisVerdict && (
                  <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl flex gap-3.5">
                    <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-500 shrink-0 h-10 w-10 flex items-center justify-center">
                      <Info className="w-6 h-6" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-yellow-400 uppercase tracking-widest">
                        Explicación Física y Veredicto Científico
                      </h5>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                        El cohete <strong className="text-white">"{analysisVerdict.winner}"</strong> del equipo <strong className="text-white">"{analysisVerdict.winnerTeam}"</strong> superó a su contraparte por <strong className="text-yellow-400">{analysisVerdict.diff} metros</strong> de altura debido a <span className="text-blue-300 font-medium">{analysisVerdict.reason}</span>
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* Footer */}
              <div className="p-4 border-t border-slate-800 bg-slate-900/30 flex justify-end">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg transition-all cursor-pointer shadow-lg shadow-blue-900/30 active:scale-95"
                >
                  Cerrar Comparación
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
