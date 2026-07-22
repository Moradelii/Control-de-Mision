import { ArrowUp, Gauge, AlertTriangle, ShieldCheck, Milestone } from 'lucide-react';

interface MetricsPanelProps {
  escapeVelocityMs: number;
  escapeVelocityKmh: number;
  thrustToWeightRatio: number;
  maxAltitude: number;
  alcanceTeorico: number;
  vyMs: number;
  vxMs: number;
  launchAngle: number;
  stages: number;
  thrustTimeStage1: number;
  thrustTimeStage2: number;
}

export default function MetricsPanel({
  escapeVelocityMs,
  escapeVelocityKmh,
  thrustToWeightRatio,
  maxAltitude,
  alcanceTeorico,
  vyMs,
  vxMs,
  launchAngle,
  stages,
  thrustTimeStage1,
  thrustTimeStage2
}: MetricsPanelProps) {
  const isSafeTakeoff = thrustToWeightRatio >= 1.2;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* CARD 1: VELOCIDAD DE ESCAPE INICIAL */}
        <div className="bg-[#10192c] border border-slate-700/80 p-4 rounded-xl shadow-inner relative overflow-hidden transition-all duration-300 hover:border-blue-500/50 group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full blur-xl group-hover:bg-blue-500/10 transition-all duration-300"></div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Velocidad Escape (Bernoulli)
            </span>
            <div className="p-1 bg-blue-500/10 text-blue-400 rounded-lg">
              <Gauge className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl font-mono text-blue-400 font-bold leading-tight">
            {escapeVelocityKmh.toFixed(1)} <span className="text-xs font-sans font-normal text-slate-400">km/h</span>
          </div>
          <div className="text-[9px] text-slate-400 mt-1 flex flex-col gap-0.5 font-mono">
            <span>H: {vxMs.toFixed(1)} m/s (cos θ)</span>
            <span>V: {vyMs.toFixed(1)} m/s (sin θ)</span>
          </div>
        </div>

        {/* CARD 2: RELACIÓN EMPUJE / PESO */}
        <div className={`bg-[#10192c] p-4 rounded-xl transition-all duration-300 group relative overflow-hidden ${
          isSafeTakeoff 
            ? 'border border-blue-500/40 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
            : 'border border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.1)] animate-pulse'
        }`}>
          <div className={`absolute top-0 right-0 w-20 h-20 rounded-full blur-xl transition-all duration-300 ${
            isSafeTakeoff ? 'bg-blue-500/5' : 'bg-red-500/5'
          }`}></div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Empuje / Peso
            </span>
            <div className={`p-1 rounded-lg ${
              isSafeTakeoff ? 'bg-blue-500/10 text-blue-400' : 'bg-red-500/10 text-red-400'
            }`}>
              {isSafeTakeoff ? <ShieldCheck className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
            </div>
          </div>
          <div className="text-xl font-mono text-white font-bold leading-tight">
            {thrustToWeightRatio.toFixed(2)}
          </div>
          <div className="text-[9px] font-bold mt-1.5 italic tracking-wider uppercase flex items-center gap-1">
            <span className={`inline-block w-1.5 h-1.5 rounded-full ${isSafeTakeoff ? 'bg-green-400' : 'bg-red-500'}`}></span>
            <span className={isSafeTakeoff ? 'text-green-400' : 'text-red-400'}>
              {isSafeTakeoff ? 'DESPEGUE SEGURO' : 'RELACIÓN CRÍTICA'}
            </span>
          </div>
        </div>

        {/* CARD 3: ALTURA MÁXIMA ESTIMADA */}
        <div className="bg-[#10192c] border border-slate-700/80 p-4 rounded-xl shadow-inner relative overflow-hidden transition-all duration-300 hover:border-purple-500/50 group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/5 rounded-full blur-xl group-hover:bg-purple-500/10 transition-all duration-300"></div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Altura Máxima (Y)
            </span>
            <div className="p-1 bg-purple-500/10 text-purple-400 rounded-lg">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl font-mono text-emerald-400 font-bold leading-tight">
            {maxAltitude.toFixed(1)} <span className="text-xs font-sans font-normal text-slate-400">m</span>
          </div>
          <div className="text-[9px] text-purple-300 mt-1.5 leading-tight font-medium">
            Depende de <span className="font-bold font-mono">v_y = {vyMs.toFixed(1)} m/s</span>
          </div>
        </div>

        {/* CARD 4: ALCANCE HORIZONTAL MÁXIMO */}
        <div className="bg-[#10192c] border border-slate-700/80 p-4 rounded-xl shadow-inner relative overflow-hidden transition-all duration-300 hover:border-yellow-500/50 group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-500/5 rounded-full blur-xl group-hover:bg-yellow-500/10 transition-all duration-300"></div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Alcance Horizontal
            </span>
            <div className="p-1 bg-yellow-500/10 text-yellow-400 rounded-lg">
              <Milestone className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl font-mono text-yellow-400 font-bold leading-tight">
            {alcanceTeorico.toFixed(1)} <span className="text-xs font-sans font-normal text-slate-400">m</span>
          </div>
          <div className="text-[9px] text-yellow-300 mt-1.5 leading-tight font-medium">
            Fórmula Balística en {launchAngle}°
          </div>
        </div>
      </div>

      {/* BANNER DE TIEMPOS DE EMPUJE */}
      <div className="bg-[#0b1222] border border-sky-500/30 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_0_15px_rgba(14,165,233,0.1)]">
        <div className="flex items-center gap-3">
          <span className="text-2xl">⏱️</span>
          <div>
            <h5 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Duración del Empuje Hidráulico</h5>
            <p className="text-[10px] text-slate-400 leading-normal">
              Tiempo en que el agua es expelida a presión por la boquilla. ¡A boquilla más ancha, el vaciado es más veloz y explosivo!
            </p>
          </div>
        </div>
        <div className="flex gap-4 items-center shrink-0 w-full sm:w-auto justify-end">
          <div className="bg-slate-900/60 border border-slate-800 px-3 py-1.5 rounded-lg text-center min-w-[125px]">
            <span className="text-[9px] uppercase font-bold text-slate-500 block">
              {stages === 2 ? "Etapa 1 (Inferior)" : "Etapa Única"}
            </span>
            <span className="text-sm font-mono font-black text-sky-400">{thrustTimeStage1.toFixed(3)} s</span>
          </div>
          {stages === 2 && (
            <div className="bg-slate-900/60 border border-slate-800 px-3 py-1.5 rounded-lg text-center min-w-[125px]">
              <span className="text-[9px] uppercase font-bold text-slate-500 block">Etapa 2 (Superior)</span>
              <span className="text-sm font-mono font-black text-amber-400">{thrustTimeStage2.toFixed(3)} s</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
