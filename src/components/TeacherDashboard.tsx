import React, { useState, useMemo } from 'react';
import { Shield, ShieldAlert, CheckCircle2, TrendingUp, Users, Award, Download, Trash2, Plus, Info, Sparkles } from 'lucide-react';
import { LeaderboardEntry } from '../types';

interface StudentGroup {
  id: string;
  groupName: string;
  rocketName: string;
  representative: string;
  simulatedHeight: number;
  pressurePSI: number;
  waterPercentage: number;
  stages: number;
  shapeName: string;
  score: number; // calculated grade/score out of 100 based on flight and design
}

interface TeacherDashboardProps {
  leaderboardEntries: LeaderboardEntry[];
  onAddStudentEntry: (entry: LeaderboardEntry) => void;
  onRemoveStudentEntry: (id: string) => void;
}

const DEFAULT_GROUPS: StudentGroup[] = [
  {
    id: "g1",
    groupName: "Equipo Alfa - Física",
    rocketName: "Titanium Alpha",
    representative: "Laura Martínez",
    simulatedHeight: 34.20,
    pressurePSI: 65,
    waterPercentage: 33,
    stages: 1,
    shapeName: "Ogiva Avanzada",
    score: 98
  },
  {
    id: "g2",
    groupName: "Los Newtonianos",
    rocketName: "Gravity Foe",
    representative: "Carlos Reyes",
    simulatedHeight: 21.40,
    pressurePSI: 45,
    waterPercentage: 45,
    stages: 1,
    shapeName: "Cónica",
    score: 88
  },
  {
    id: "g3",
    groupName: "Cazadores de Viento",
    rocketName: "Nimbus 2000",
    representative: "Sofía Vega",
    simulatedHeight: 38.90,
    pressurePSI: 75,
    waterPercentage: 35,
    stages: 2,
    shapeName: "Ogiva Avanzada",
    score: 100
  },
  {
    id: "g4",
    groupName: "Proyecto Apollo Kids",
    rocketName: "Water Eagle",
    representative: "Matías Peña",
    simulatedHeight: 14.80,
    pressurePSI: 30,
    waterPercentage: 15,
    stages: 1,
    shapeName: "Semiesférica",
    score: 75
  },
  {
    id: "g5",
    groupName: "AeroSTEM",
    rocketName: "AeroSpark 1",
    representative: "Valentina Ortiz",
    simulatedHeight: 28.10,
    pressurePSI: 55,
    waterPercentage: 30,
    stages: 1,
    shapeName: "Cónica",
    score: 92
  }
];

export default function TeacherDashboard({
  leaderboardEntries,
  onAddStudentEntry,
  onRemoveStudentEntry
}: TeacherDashboardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [password, setPassword] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Classroom student groups list
  const [groups, setGroups] = useState<StudentGroup[]>(() => {
    try {
      const saved = localStorage.getItem('cohetes_teacher_groups');
      return saved ? JSON.parse(saved) : DEFAULT_GROUPS;
    } catch {
      return DEFAULT_GROUPS;
    }
  });

  // Inputs for adding new group manually
  const [newGroupName, setNewGroupName] = useState('');
  const [newRocketName, setNewRocketName] = useState('');
  const [newRep, setNewRep] = useState('');
  const [newHeight, setNewHeight] = useState('');
  const [newPressure, setNewPressure] = useState('');
  const [newWater, setNewWater] = useState('');
  const [newStages, setNewStages] = useState<'1' | '2'>('1');
  const [newShape, setNewShape] = useState('Ogiva Avanzada');

  // Sync to local storage
  const saveGroups = (updatedGroups: StudentGroup[]) => {
    setGroups(updatedGroups);
    localStorage.setItem('cohetes_teacher_groups', JSON.stringify(updatedGroups));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'steam2026') {
      setIsAuthenticated(true);
      setErrorMsg(null);
    } else {
      setErrorMsg('Contraseña incorrecta. Pista: la contraseña es "steam2026".');
    }
  };

  // Add a student group
  const handleAddGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName || !newRocketName || !newRep || !newHeight) {
      alert("Por favor completa los campos del formulario de grupo.");
      return;
    }

    const hVal = parseFloat(newHeight);
    const pVal = parseInt(newPressure) || 45;
    const wVal = parseInt(newWater) || 33;

    // Calculate score based on engineering quality
    let baseScore = 70;
    if (hVal > 30) baseScore += 15;
    else if (hVal > 20) baseScore += 10;

    // Golden water ratio rule 30-40%
    if (wVal >= 30 && wVal <= 40) baseScore += 10;
    else if (wVal > 50 || wVal < 20) baseScore -= 10;

    // Pressure check
    if (pVal >= 60) baseScore += 5;

    const finalScore = Math.max(50, Math.min(100, baseScore));

    const newGroup: StudentGroup = {
      id: Date.now().toString(),
      groupName: newGroupName,
      rocketName: newRocketName,
      representative: newRep,
      simulatedHeight: hVal,
      pressurePSI: pVal,
      waterPercentage: wVal,
      stages: parseInt(newStages),
      shapeName: newShape,
      score: finalScore
    };

    const updated = [newGroup, ...groups];
    saveGroups(updated);

    // Clear inputs
    setNewGroupName('');
    setNewRocketName('');
    setNewRep('');
    setNewHeight('');
    setNewPressure('');
    setNewWater('');
  };

  const handleRemoveGroup = (id: string) => {
    if (window.confirm("¿Deseas eliminar este grupo del registro escolar?")) {
      const updated = groups.filter(g => g.id !== id);
      saveGroups(updated);
    }
  };

  // Classroom metrics calculation
  const metrics = useMemo(() => {
    if (groups.length === 0) return { avgHeight: 0, topHeight: 0, avgScore: 0, totalGroups: 0 };
    const heights = groups.map(g => g.simulatedHeight);
    const avgHeight = heights.reduce((sum, val) => sum + val, 0) / groups.length;
    const topHeight = Math.max(...heights);
    const avgScore = groups.reduce((sum, g) => sum + g.score, 0) / groups.length;
    return {
      avgHeight,
      topHeight,
      avgScore,
      totalGroups: groups.length
    };
  }, [groups]);

  // Download Class report CSV helper
  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "ID,Grupo Escolar,Cohete,Representante,Apogeo (m),Presion (PSI),Agua (%),Etapas,Forma Punta,Nota/Calificacion\n";
    
    groups.forEach((g) => {
      csvContent += `${g.id},"${g.groupName}","${g.rocketName}","${g.representative}",${g.simulatedHeight},${g.pressurePSI},${g.waterPercentage},${g.stages},"${g.shapeName}",${g.score}\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Reporte_Aula_STEM_Cohetes_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-8 shadow-xl max-w-md mx-auto my-10 relative overflow-hidden">
        {/* Glow background decoration */}
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-red-500/10 rounded-full blur-xl pointer-events-none" />
        
        <div className="text-center space-y-4">
          <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-red-950/20">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white font-display uppercase tracking-wider">Modo Profesor Escolar</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              El panel de gestión docente está restringido para evitar alteraciones en las calificaciones e informes del aula de física.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-3 pt-4">
            <div className="space-y-1.5 text-left">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Contraseña Docente:</label>
              <input
                type="password"
                placeholder="Ingresa la contraseña..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#151f35] border border-slate-700 rounded-lg p-2.5 text-sm text-center text-slate-100 font-mono focus:outline-none focus:border-red-500 transition-colors"
              />
            </div>
            
            {errorMsg && (
              <p className="text-xs text-red-400 font-medium leading-tight">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-red-950/30 cursor-pointer active:scale-95"
            >
              Desbloquear Consola Profesor
            </button>
          </form>

          <p className="text-[10px] text-slate-500 italic">
            💡 Consejo del sistema: La contraseña para fines de evaluación es <strong className="text-slate-400 font-mono">steam2026</strong>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 1. SECCION DE METRICAS DEL GRUPO */}
      <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-5 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-3 mb-4">
          <div>
            <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
              <Users className="w-5 h-5 text-red-400" />
              Consola del Profesor Escolar (Aula Activa)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Administración de resultados, evaluación de diseño físico y descarga de reportes para el grupo.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="py-1.5 px-3 bg-red-600/10 hover:bg-red-600/20 text-red-400 hover:text-red-300 border border-red-500/20 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Exportar Reporte</span>
            </button>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg cursor-pointer"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>

        {/* METRICS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-center">
            <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Equipos Calificados</span>
            <span className="text-2xl font-bold text-white block font-mono mt-1">{metrics.totalGroups}</span>
          </div>

          <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-center">
            <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Promedio de Altura (Apogeo)</span>
            <span className="text-2xl font-bold text-sky-400 block font-mono mt-1">{metrics.avgHeight.toFixed(1)} m</span>
          </div>

          <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-center">
            <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Apogeo Máximo Escolar</span>
            <span className="text-2xl font-bold text-purple-400 block font-mono mt-1">{metrics.topHeight.toFixed(1)} m</span>
          </div>

          <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-center">
            <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Promedio de Notas Aula</span>
            <span className="text-2xl font-bold text-green-400 block font-mono mt-1">{metrics.avgScore.toFixed(0)}/100</span>
          </div>
        </div>
      </div>

      {/* 2. REGISTRO DE CALIFICACIONES DE ALUMNOS */}
      <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-5 shadow-xl">
        <h4 className="text-base font-bold font-display text-white mb-4 flex items-center justify-between">
          <span>📋 Tabla de Registro y Calificaciones del Aula</span>
          <span className="text-[9px] text-slate-500 font-mono">Pedagogía STEM v2.0</span>
        </h4>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[9px]">
                <th className="py-3 px-2">Grupo Científico</th>
                <th className="py-3 px-2">Cohete</th>
                <th className="py-3 px-2">Representante</th>
                <th className="py-3 px-2 text-center">Presión (PSI)</th>
                <th className="py-3 px-2 text-center">Agua %</th>
                <th className="py-3 px-2 text-center">Etapas</th>
                <th className="py-3 px-2 text-center font-mono">Apogeo (m)</th>
                <th className="py-3 px-2 text-center">Nota</th>
                <th className="py-3 px-2 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900 text-slate-300">
              {groups.map((g) => (
                <tr key={g.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-3 px-2 font-bold text-white">{g.groupName}</td>
                  <td className="py-3 px-2 text-sky-400 font-mono font-bold">{g.rocketName}</td>
                  <td className="py-3 px-2 text-slate-400">{g.representative}</td>
                  <td className="py-3 px-2 text-center font-mono">{g.pressurePSI} PSI</td>
                  <td className="py-3 px-2 text-center font-mono">{g.waterPercentage}%</td>
                  <td className="py-3 px-2 text-center">{g.stages}</td>
                  <td className="py-3 px-2 text-center font-bold font-mono text-purple-400">{g.simulatedHeight.toFixed(2)} m</td>
                  <td className="py-3 px-2 text-center">
                    <span className={`px-2 py-0.5 rounded-full font-mono font-bold text-[10px] ${
                      g.score >= 90 ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                      g.score >= 80 ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                      'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {g.score}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right">
                    <button
                      onClick={() => handleRemoveGroup(g.id)}
                      className="p-1.5 bg-red-500/5 hover:bg-red-500/15 text-red-500 rounded cursor-pointer transition-colors"
                      title="Eliminar grupo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. FORMULARIO PARA REGISTRAR NUEVO EQUIPO/ALUMNO */}
      <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-5 shadow-xl">
        <h4 className="text-base font-bold font-display text-white mb-3 flex items-center gap-1.5">
          <Plus className="w-4 h-4 text-sky-400" />
          Agregar Grupo Escolar al Sistema Escolar
        </h4>

        <form onSubmit={handleAddGroup} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end text-xs">
          <div className="space-y-1">
            <label className="text-slate-400 block font-medium">Nombre de Grupo/Equipo:</label>
            <input
              type="text"
              placeholder="Ej: Equipo Einstein"
              value={newGroupName}
              onChange={(e) => setNewGroupName(e.target.value)}
              className="w-full bg-[#151f35] border border-slate-700 rounded p-2 text-slate-100 focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 block font-medium">Nombre de Cohete de Agua:</label>
            <input
              type="text"
              placeholder="Ej: AquaJet 1"
              value={newRocketName}
              onChange={(e) => setNewRocketName(e.target.value)}
              className="w-full bg-[#151f35] border border-slate-700 rounded p-2 text-slate-100 focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 block font-medium">Representante/Líder de Equipo:</label>
            <input
              type="text"
              placeholder="Ej: Andrés Rosales"
              value={newRep}
              onChange={(e) => setNewRep(e.target.value)}
              className="w-full bg-[#151f35] border border-slate-700 rounded p-2 text-slate-100 focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 md:col-span-2">
            <div className="space-y-1">
              <label className="text-slate-400 block font-medium">Apogeo (m):</label>
              <input
                type="number"
                step="0.01"
                placeholder="Ej: 32.4"
                value={newHeight}
                onChange={(e) => setNewHeight(e.target.value)}
                className="w-full bg-[#151f35] border border-slate-700 rounded p-2 text-slate-100 focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 block font-medium">Presión (PSI):</label>
              <input
                type="number"
                placeholder="Ej: 50"
                value={newPressure}
                onChange={(e) => setNewPressure(e.target.value)}
                className="w-full bg-[#151f35] border border-slate-700 rounded p-2 text-slate-100 focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 block font-medium">Agua (%):</label>
              <input
                type="number"
                placeholder="Ej: 33"
                value={newWater}
                onChange={(e) => setNewWater(e.target.value)}
                className="w-full bg-[#151f35] border border-slate-700 rounded p-2 text-slate-100 focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-slate-400 block font-medium">Etapas:</label>
              <select
                value={newStages}
                onChange={(e) => setNewStages(e.target.value as '1' | '2')}
                className="w-full bg-[#151f35] border border-slate-700 rounded p-2 text-slate-100 focus:outline-none focus:border-sky-500 transition-colors"
              >
                <option value="1">1 Etapa</option>
                <option value="2">2 Etapas</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 block font-medium">Punta:</label>
              <select
                value={newShape}
                onChange={(e) => setNewShape(e.target.value)}
                className="w-full bg-[#151f35] border border-slate-700 rounded p-2 text-slate-100 focus:outline-none focus:border-sky-500 transition-colors"
              >
                <option value="Ogiva Avanzada">Ogiva Avanzada</option>
                <option value="Cónica">Cónica</option>
                <option value="Semiesférica">Semiesférica</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-sky-600 hover:bg-sky-500 text-white rounded font-bold cursor-pointer transition-all active:scale-95 text-center mt-2"
          >
            Agregar Registro
          </button>
        </form>
      </div>

      {/* 4. ANALISIS CIENTIFICO CURRICULAR */}
      <div className="bg-[#0b1425]/60 border border-slate-800 rounded-xl p-5 flex flex-col md:flex-row gap-4 items-center">
        <div className="w-12 h-12 bg-sky-500/10 border border-sky-500/20 text-sky-400 rounded-full flex items-center justify-center shrink-0">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <div className="space-y-1">
          <span className="text-[9px] uppercase font-bold tracking-wider text-sky-400 font-mono">Orientación STEM Pedagógica</span>
          <h5 className="text-sm font-bold text-white">Análisis Curricular del Desempeño</h5>
          <p className="text-xs text-slate-400 leading-relaxed">
            La mayoría de los estudiantes que consiguen apogeos de más de 30 metros están aplicando una relación de agua de entre 30% y 40% y la punta tipo Ogiva Avanzada (Cd = 0.25). Esto demuestra que han asimilado con éxito la relación empuje-arrastre de Newton. Las notas están ponderadas automáticamente según la cercanía a estos límites de diseño aerodinámico.
          </p>
        </div>
      </div>
    </div>
  );
}
