import React, { useState } from 'react';
import { RocketConfig } from '../types';
import { calculateStabilityMetrics, calculateGeometry } from '../physics';
import { Scale, Compass, AlertTriangle, CheckCircle2, Info, Sparkles, ShieldCheck } from 'lucide-react';

interface StabilityCalculatorWidgetProps {
  config: RocketConfig;
  onChangeConfig: (updated: Partial<RocketConfig>) => void;
}

export default function StabilityCalculatorWidget({
  config,
  onChangeConfig
}: StabilityCalculatorWidgetProps) {
  const [simulatedWaterPct, setSimulatedWaterPct] = useState<number>(config.waterPercentage);

  const { radiusCm } = calculateGeometry(config.circumference, config.height);
  const totalHeightCm = config.height;
  const diameterCm = radiusCm * 2;

  // Masa de agua simulación de tanque lleno a vacío
  const { volumeLiters } = calculateGeometry(config.circumference, config.height);
  const maxWaterKg = (volumeLiters * (simulatedWaterPct / 100));

  const stability = calculateStabilityMetrics(
    config,
    maxWaterKg,
    totalHeightCm,
    radiusCm
  );

  const comPercent = Math.min(95, Math.max(5, (stability.comCm / totalHeightCm) * 100));
  const copPercent = Math.min(95, Math.max(5, (stability.copCm / totalHeightCm) * 100));

  const calibers = stability.calibers;

  let stabilityStatus = {
    label: 'Margen Óptimo',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10 border-emerald-500/30',
    icon: CheckCircle2,
    desc: 'El Centro de Masa (CoM) está adecuadamente por delante del Centro de Presión (CoP). El vuelo será recto y parabólico.'
  };

  if (calibers < 0.5) {
    stabilityStatus = {
      label: '¡Peligro! Inestable',
      color: 'text-rose-400',
      bgColor: 'bg-rose-500/10 border-rose-500/30',
      icon: AlertTriangle,
      desc: 'El CoM está demasiado cerca o detrás del CoP. El cohete cabeceará y dará vueltas en el aire al salir de la rampa.'
    };
  } else if (calibers < 1.0) {
    stabilityStatus = {
      label: 'Marginal',
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10 border-amber-500/30',
      icon: Info,
      desc: 'Estabilidad aceptable pero vulnerable a ráfagas de viento. Añade un poco de peso en la ojiva para mejorar.'
    };
  } else if (calibers > 2.5) {
    stabilityStatus = {
      label: 'Sobre-Estable',
      color: 'text-sky-400',
      bgColor: 'bg-sky-500/10 border-sky-500/30',
      icon: ShieldCheck,
      desc: 'Margen muy alto. El cohete es muy estable pero tenderá a girar agresivamente hacia la dirección del viento (weathercocking).'
    };
  }

  const StatusIcon = stabilityStatus.icon;

  return (
    <div className="bg-[#0c1425] border border-blue-500/30 rounded-2xl p-5 md:p-6 shadow-2xl relative overflow-hidden space-y-6" id="widget-estabilidad-dinamica">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-wider">
              Widget Interactivo STEM
            </span>
            <span className="text-xs text-slate-400 font-mono">Barrowman Method</span>
          </div>
          <h3 className="text-lg font-bold font-display text-white mt-1 flex items-center gap-2">
            <Scale className="w-5 h-5 text-amber-400" />
            Calculadora de Margen de Estabilidad Dinámica (CoM / CoP)
          </h3>
        </div>

        {/* Status Badge */}
        <div className={`px-3.5 py-1.5 rounded-xl border flex items-center gap-2 ${stabilityStatus.bgColor}`}>
          <StatusIcon className={`w-4 h-4 ${stabilityStatus.color}`} />
          <div>
            <div className={`text-xs font-bold ${stabilityStatus.color}`}>{stabilityStatus.label}</div>
            <div className="text-[10px] font-mono text-slate-300">{calibers.toFixed(2)} Calibres</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Controls Column */}
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs text-slate-300 leading-relaxed">
            Ajusta los componentes físicos para ver cómo se desplazan el <span className="text-amber-400 font-bold">Centro de Masa (CoM)</span> y el <span className="text-sky-400 font-bold">Centro de Presión (CoP)</span> en tiempo real:
          </p>

          {/* CONTROL 1: Masa en la Ojiva */}
          <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-200 flex items-center gap-1.5">
                <span>🎾 Masa en Ojiva (Payload/Pelota):</span>
              </label>
              <span className="font-mono font-bold text-amber-400">{config.payloadMassGrams ?? 30} g</span>
            </div>
            <input
              type="range"
              min="0"
              max="150"
              step="5"
              value={config.payloadMassGrams ?? 30}
              onChange={(e) => onChangeConfig({ payloadMassGrams: parseFloat(e.target.value) })}
              className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex gap-2 pt-1">
              {[
                { label: 'Sin Carga (0g)', val: 0 },
                { label: 'Plastilina (25g)', val: 25 },
                { label: 'Pelota Tenis (58g)', val: 58 },
                { label: 'Carga Pesada (100g)', val: 100 }
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onChangeConfig({ payloadMassGrams: preset.val })}
                  className={`px-2 py-1 text-[9px] font-bold rounded border transition-all cursor-pointer ${
                    (config.payloadMassGrams ?? 30) === preset.val
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* CONTROL 2: Posición de Aletas */}
          <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-200 flex items-center gap-1.5">
                <span>📐 Posición de Aletas (desde la base):</span>
              </label>
              <span className="font-mono font-bold text-sky-400">{config.finPositionCm ?? 4} cm</span>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              step="1"
              value={config.finPositionCm ?? 4}
              onChange={(e) => onChangeConfig({ finPositionCm: parseFloat(e.target.value) })}
              className="w-full accent-sky-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
            <p className="text-[10px] text-slate-400">
              Colocar las aletas lo más abajo posible (cerca de la boquilla) retrasa el CoP hacia la cola, aumentando la estabilidad.
            </p>
          </div>

          {/* CONTROL 3: Simulación de Desplazamiento de Agua */}
          <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-xl space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-200 flex items-center gap-1.5">
                <span>💧 Agua en Tanque (Simula vaciado en vuelo):</span>
              </label>
              <span className="font-mono font-bold text-blue-400">{simulatedWaterPct}% ({maxWaterKg.toFixed(2)} kg)</span>
            </div>
            <input
              type="range"
              min="0"
              max={config.waterPercentage}
              step="5"
              value={simulatedWaterPct}
              onChange={(e) => setSimulatedWaterPct(parseFloat(e.target.value))}
              className="w-full accent-blue-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>0% (Vaciado/Apogeo)</span>
              <span className="text-amber-300 font-bold">¡Observa cómo el CoM sube al vaciarse!</span>
              <span>{config.waterPercentage}% (Despegue)</span>
            </div>
          </div>
        </div>

        {/* Right Interactive Diagram & Gauge */}
        <div className="lg:col-span-6 bg-slate-950/90 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-between min-h-[340px]">
          {/* Rocket Visual Diagram */}
          <div className="relative w-full max-w-[240px] h-[220px] bg-slate-900/50 rounded-lg border border-slate-850 flex items-center justify-center p-2">
            {/* Rocket Silhouette Container */}
            <div className="relative w-16 h-[180px] border-x-2 border-slate-700 bg-slate-800/40 rounded-b-xl flex flex-col items-center justify-between">
              {/* Nose Cone */}
              <div className="absolute -top-10 w-16 h-10 border-t-2 border-x-2 border-slate-600 rounded-t-full bg-slate-800/80 flex items-center justify-center">
                {/* Nose Payload ball */}
                {(config.payloadMassGrams ?? 30) > 0 && (
                  <div className="w-5 h-5 rounded-full bg-amber-500/80 border border-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.5)] flex items-center justify-center text-[8px] font-bold text-slate-950">
                    {config.payloadMassGrams}g
                  </div>
                )}
              </div>

              {/* Water Volume level */}
              {simulatedWaterPct > 0 && (
                <div
                  style={{ height: `${(simulatedWaterPct / 100) * 110}px` }}
                  className="absolute bottom-0 w-full bg-sky-500/40 border-t border-sky-400 rounded-b-xl transition-all duration-300 flex items-center justify-center"
                >
                  <span className="text-[9px] font-mono font-bold text-sky-200">H₂O</span>
                </div>
              )}

              {/* Fins */}
              <div className="absolute -bottom-1 -left-5 w-5 h-8 bg-rose-500/70 clip-fin-left border-l border-rose-300" />
              <div className="absolute -bottom-1 -right-5 w-5 h-8 bg-rose-500/70 clip-fin-right border-r border-rose-300" />

              {/* CENTER OF MASS (CoM) INDICATOR DOT */}
              <div
                style={{ top: `${comPercent}%` }}
                className="absolute -left-12 right-0 flex items-center gap-1 transition-all duration-300 z-10"
              >
                <div className="w-4 h-4 rounded-full bg-amber-400 border-2 border-slate-950 shadow-[0_0_10px_rgba(251,191,36,0.8)] flex items-center justify-center shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
                </div>
                <div className="h-[2px] w-8 bg-amber-400" />
                <span className="text-[10px] font-mono font-bold text-amber-300 bg-slate-950/90 px-1.5 py-0.5 rounded border border-amber-500/30 whitespace-nowrap">
                  CoM: {stability.comCm} cm
                </span>
              </div>

              {/* CENTER OF PRESSURE (CoP) INDICATOR DOT */}
              <div
                style={{ top: `${copPercent}%` }}
                className="absolute -right-12 left-0 flex items-center justify-end gap-1 transition-all duration-300 z-10"
              >
                <span className="text-[10px] font-mono font-bold text-sky-300 bg-slate-950/90 px-1.5 py-0.5 rounded border border-sky-500/30 whitespace-nowrap">
                  CoP: {stability.copCm} cm
                </span>
                <div className="h-[2px] w-8 bg-sky-400" />
                <div className="w-4 h-4 rounded-full bg-sky-400 border-2 border-slate-950 shadow-[0_0_10px_rgba(56,189,248,0.8)] flex items-center justify-center shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
                </div>
              </div>
            </div>
          </div>

          {/* Stability Metric Readings & Explanation */}
          <div className="w-full space-y-2 mt-3 pt-3 border-t border-slate-800">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                <span className="text-[9px] font-bold text-slate-400 uppercase block">CoM desde Ojiva</span>
                <span className="text-xs font-mono font-bold text-amber-400">{stability.comCm} cm</span>
              </div>
              <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                <span className="text-[9px] font-bold text-slate-400 uppercase block">CoP desde Ojiva</span>
                <span className="text-xs font-mono font-bold text-sky-400">{stability.copCm} cm</span>
              </div>
              <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                <span className="text-[9px] font-bold text-slate-400 uppercase block">Margen Calibres</span>
                <span className={`text-xs font-mono font-bold ${stabilityStatus.color}`}>{calibers.toFixed(2)} C</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-300 leading-snug font-sans bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
              💡 <span className="font-bold text-white">Explicación Física STEM:</span> {stabilityStatus.desc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
