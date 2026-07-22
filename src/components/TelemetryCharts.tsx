import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ReferenceDot
} from 'recharts';
import { FileText, FileSpreadsheet, Download, BookOpen } from 'lucide-react';
import { SimulationStep, RocketConfig } from '../types';
import { exportToCSV, exportToPDF } from '../utils/exportUtils';

interface TelemetryChartsProps {
  data: SimulationStep[];
  config: RocketConfig;
}

export default function TelemetryCharts({ data, config }: TelemetryChartsProps) {
  // Encontrar el apogeo (altura máxima) y su tiempo/distancia correspondientes
  const apogeeStep = data.reduce(
    (max, step) => (step.height > max.height ? step : max),
    { height: 0, time: 0, distanceX: 0 }
  );

  const maxDistance = data.length > 0 ? Math.max(...data.map(step => step.distanceX ?? 0)) : 0;

  // Longitud de arco de la trayectoria (distancia real recorrida por el aire)
  const flightDistance = data.reduce((total, step, idx) => {
    if (idx === 0) return 0;
    const prev = data[idx - 1];
    const dx = (step.distanceX ?? 0) - (prev.distanceX ?? 0);
    const dy = step.height - prev.height;
    return total + Math.sqrt(dx * dx + dy * dy);
  }, 0);

  return (
    <div className="space-y-6">
      <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-6 shadow-xl">
        <h4 className="text-base font-bold font-display text-white mb-4 flex items-center justify-between flex-wrap gap-2">
          <span>📊 Gráfico 1: Trayectoria de Vuelo en 2D (Altura vs. Distancia)</span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
            Alcance Máximo: {maxDistance.toFixed(1)}m | Apogeo: {apogeeStep.height.toFixed(1)}m
          </span>
        </h4>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="heightGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c084fc" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#c084fc" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis
                type="number"
                dataKey="distanceX"
                stroke="#64748b"
                tickFormatter={(val) => `${Number(val).toFixed(1)}m`}
                fontSize={11}
                tickLine={false}
                domain={[0, 'auto']}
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
                labelFormatter={(label) => `Distancia Horizontal: ${Number(label).toFixed(2)} m`}
              />
              <Legend />
              
              {/* Líneas de referencia para Apogeo y Caída del Cohete */}
              <ReferenceLine
                x={apogeeStep.distanceX}
                stroke="#a855f7"
                strokeDasharray="3 3"
                strokeWidth={1.5}
                label={{
                  value: `Apogeo: ${apogeeStep.height.toFixed(1)}m`,
                  fill: '#d8b4fe',
                  position: 'top',
                  fontSize: 10,
                  fontFamily: 'monospace',
                  fontWeight: 'bold'
                }}
              />
              <ReferenceLine
                y={apogeeStep.height}
                stroke="#a855f7"
                strokeDasharray="3 3"
                strokeWidth={1}
              />
              <ReferenceDot
                x={apogeeStep.distanceX}
                y={apogeeStep.height}
                r={6}
                fill="#c084fc"
                stroke="#ffffff"
                strokeWidth={2}
              />
              <ReferenceLine
                x={maxDistance}
                stroke="#f43f5e"
                strokeDasharray="4 4"
                strokeWidth={2}
                label={{
                  value: `Caída: ${maxDistance.toFixed(1)}m`,
                  fill: '#fda4af',
                  position: 'top',
                  fontSize: 10,
                  fontFamily: 'monospace',
                  fontWeight: 'bold'
                }}
              />

              <Line
                name="Altura de Vuelo (Y) vs Distancia (X)"
                type="monotone"
                dataKey="height"
                stroke="#a855f7"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Tarjetas Científicas de Hitos de Vuelo */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
          <div className="bg-[#111c30]/50 border border-purple-500/20 p-3 rounded-xl">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              <span className="text-[9px] uppercase font-bold text-purple-400 tracking-wider">Altitud de Apogeo</span>
            </div>
            <div className="text-sm font-mono font-bold text-white">
              {apogeeStep.height.toFixed(2)} m
            </div>
            <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
              Altura máxima alcanzada a los {apogeeStep.distanceX.toFixed(1)} m del despegue.
            </p>
          </div>

          <div className="bg-[#111c30]/50 border border-rose-500/20 p-3 rounded-xl">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="text-[9px] uppercase font-bold text-rose-400 tracking-wider">Alcance Máximo</span>
            </div>
            <div className="text-sm font-mono font-bold text-white">
              {maxDistance.toFixed(2)} m
            </div>
            <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
              Distancia horizontal de caída respecto a la base de lanzamiento.
            </p>
          </div>

          <div className="bg-[#111c30]/50 border border-sky-500/20 p-3 rounded-xl">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              <span className="text-[9px] uppercase font-bold text-sky-400 tracking-wider">Distancia de Vuelo</span>
            </div>
            <div className="text-sm font-mono font-bold text-white">
              {flightDistance.toFixed(2)} m
            </div>
            <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
              Longitud total real del arco de la trayectoria recorrida por el cohete.
            </p>
          </div>
        </div>

        <p className="text-[11px] text-slate-500 mt-3.5 font-mono italic">
          * El gráfico muestra el perfil de vuelo parabólico real en 2D (Eje Y: Altura en metros, Eje X: Alcance en metros). Al variar el ángulo de lanzamiento, la parábola se ensancha, se estira o se deprime.
        </p>
      </div>

      <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-6 shadow-xl">
        <h4 className="text-base font-bold font-display text-white mb-4 flex items-center justify-between">
          <span>📊 Gráfico 2: Decaimiento de la Presión Interna vs. Tiempo (Termodinámica)</span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
            Expansión Adiabática (1.4 Gamma)
          </span>
        </h4>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis
                type="number"
                dataKey="time"
                stroke="#64748b"
                tickFormatter={(val) => `${Number(val).toFixed(2)}s`}
                fontSize={11}
                tickLine={false}
                domain={[0, 'auto']}
              />
              <YAxis
                stroke="#64748b"
                tickFormatter={(val) => `${val} PSI`}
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
                labelFormatter={(label) => `Tiempo: ${Number(label).toFixed(2)} s`}
              />
              <Legend />
              <Line
                name="Presión de Aire Interna (PSI)"
                type="monotone"
                dataKey="pressurePSI"
                stroke="#0284c7"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[11px] text-slate-500 mt-2 font-mono italic">
          * Observa cómo decae bruscamente la presión a medida que el aire se expande empujando el agua hacia afuera, desplomándose a 0 en el momento en que el agua se vacía por completo de la botella.
        </p>
      </div>

      {/* SECCIÓN DE DESCARGA DE REPORTES Y DOCUMENTOS PEDAGÓGICOS */}
      <div className="bg-[#0c1425] border border-blue-500/20 rounded-xl p-5 shadow-xl bg-gradient-to-r from-blue-950/20 to-indigo-950/10 space-y-4">
        {/* DESCARGA DE REPORTE CIENTÍFICO DE VUELO */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div>
            <h5 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Download className="w-4 h-4 text-blue-400 animate-bounce" />
              Descarga de Reporte Científico del Vuelo
            </h5>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Guarda la configuración y la telemetría del cohete actual "{config.rocketName}" para tus tareas o exposiciones escolares.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={() => exportToPDF(config, data)}
              className="flex-1 sm:flex-none py-2 px-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:shadow-lg hover:shadow-blue-500/20 active:scale-95"
              title="Genera un PDF científico imprimible"
            >
              <FileText className="w-4 h-4" />
              <span>Descargar PDF</span>
            </button>
            
            <button
              onClick={() => exportToCSV(config, data)}
              className="flex-1 sm:flex-none py-2 px-3.5 bg-slate-800 hover:bg-slate-700 hover:text-white border border-slate-700 text-slate-200 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
              title="Descarga la telemetría detallada en formato CSV para Excel/Sheets"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              <span>Descargar CSV</span>
            </button>
          </div>
        </div>

        {/* DOCUMENTOS Y MANUALES OFICIALES STEM */}
        <div className="pt-1">
          <h6 className="text-xs font-bold text-slate-300 mb-2.5 flex items-center gap-1.5 uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-sky-400" />
            Documentos y Guías Oficiales del Programa STEM
          </h6>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="/documents/cm-pstem.docx"
              download="Control_de_Mision_Programa_STEM.docx"
              onClick={(e) => {
                e.preventDefault();
                fetch('/documents/cm-pstem.docx')
                  .then(res => res.blob())
                  .then(blob => {
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'Control_de_Mision_Programa_STEM.docx';
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    window.URL.revokeObjectURL(url);
                  })
                  .catch(() => {
                    window.location.href = '/documents/cm-pstem.docx';
                  });
              }}
              className="p-3 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-sky-500/50 rounded-lg transition-all flex items-center justify-between group cursor-pointer shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white group-hover:text-sky-300 transition-colors">
                    Control de Misión Programa STEM
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">Documento Word (.docx)</div>
                </div>
              </div>
              <Download className="w-4 h-4 text-slate-400 group-hover:text-sky-400 transition-colors" />
            </a>

            <a
              href="/documents/manual-control-de-mision-v2.4.pdf"
              download="Manual_Control_de_Mision_v2.4.pdf"
              onClick={(e) => {
                e.preventDefault();
                fetch('/documents/manual-control-de-mision-v2.4.pdf')
                  .then(res => res.blob())
                  .then(blob => {
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'Manual_Control_de_Mision_v2.4.pdf';
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    window.URL.revokeObjectURL(url);
                  })
                  .catch(() => {
                    window.location.href = '/documents/manual-control-de-mision-v2.4.pdf';
                  });
              }}
              className="p-3 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-purple-500/50 rounded-lg transition-all flex items-center justify-between group cursor-pointer shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-md bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white group-hover:text-purple-300 transition-colors">
                    Manual CONTROL DE MISIÓN v2.4
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">Manual Oficial PDF (.pdf)</div>
                </div>
              </div>
              <Download className="w-4 h-4 text-slate-400 group-hover:text-purple-400 transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
