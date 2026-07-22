import { useState } from 'react';
import { Flame, Target, Wind, Snowflake, Rocket, CheckCircle2, ChevronRight } from 'lucide-react';

interface ScienceCardsProps {
  thrustN: number;
  gravityG: number;
  cd: number;
  velocityMs: number;
  waterPct: number;
  stages: number;
}

export default function ScienceCards({
  thrustN,
  gravityG,
  cd,
  velocityMs,
  waterPct,
  stages
}: ScienceCardsProps) {
  const [activeTab, setActiveTab] = useState<number>(0);

  const tabs = [
    {
      id: 0,
      title: "💥 Acción y Reacción",
      short: "Leyes de Newton",
      icon: Flame,
      color: "text-red-400 bg-red-500/10 border-red-500/20",
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">Física de Propulsión</span>
            <span className="text-xs text-slate-500">Tercera Ley de Newton</span>
          </div>
          <h4 className="text-lg font-bold text-white font-display">La Tercera Ley de Newton en Acción</h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            Tu cohete de agua genera una espectacular fuerza de empuje inicial de <strong className="text-red-400 font-mono">{thrustN.toFixed(1)} Newtons</strong>. Al liberar la boquilla de lanzamiento, la alta presión acumulada del aire comprimido expulsa violentamente la masa de agua hacia el suelo con una fuerza extrema de acción.
          </p>
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Fórmula Fundamental</span>
              <p className="text-base font-bold font-mono text-white">
                F<sub>reacción</sub> = - F<sub>acción</sub> {"\u2192"} Empuje = (dm/dt) · V<sub>e</sub>
              </p>
              <p className="text-xs text-slate-400">
                El empuje es igual al caudal de masa expulsado (dm/dt) multiplicado por la velocidad de salida (V<sub>e</sub>).
              </p>
            </div>
            <div className="text-center p-3 bg-red-500/5 rounded-lg border border-red-500/10 min-w-[150px]">
              <span className="text-xs text-slate-400 block">Tu Empuje Máx</span>
              <span className="text-xl font-bold font-mono text-red-400">{thrustN.toFixed(1)} N</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 italic">
            💡 En el espacio, donde no hay aire para "apoyarse", los cohetes reales de la NASA y SpaceX viajan gracias a esta misma ley: lanzan gas caliente hacia atrás a velocidades hipersónicas para acelerar el cohete hacia adelante.
          </p>
        </div>
      )
    },
    {
      id: 1,
      title: "🎯 Balística",
      short: "Ángulo y Gravedad",
      icon: Target,
      color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">Dinámica</span>
            <span className="text-xs text-slate-500">Cinemática de Proyectiles</span>
          </div>
          <h4 className="text-lg font-bold text-white font-display">Descomposición Vectorial del Lanzamiento</h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            Una vez que tu cohete abandona la rampa con un ángulo determinado, la velocidad de escape de Bernoulli (v<sub>escape</sub> = <strong className="text-blue-400 font-mono">{(velocityMs).toFixed(1)} m/s</strong>) se descompone en sus vectores horizontal y vertical usando funciones trigonométricas básicas:
          </p>
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Fórmulas de Componentes de Velocidad</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm font-bold font-mono text-white">
              <div className="p-2 bg-blue-950/20 rounded border border-blue-900/50">
                <p className="text-blue-400">Horizontal (Eje X):</p>
                <p className="text-base">v<sub>x</sub> = v<sub>escape</sub> · cos(θ)</p>
              </div>
              <div className="p-2 bg-purple-950/20 rounded border border-purple-900/50">
                <p className="text-purple-400">Vertical (Eje Y):</p>
                <p className="text-base">v<sub>y</sub> = v<sub>escape</sub> · sin(θ)</p>
              </div>
            </div>
            <p className="text-xs text-slate-400">
              La <strong>Altura Máxima (Apogeo)</strong> depende exclusivamente de la velocidad vertical inicial v<sub>y</sub>, mientras que el <strong>Alcance Horizontal Máximo (Distancia)</strong> depende del producto de ambas componentes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono mb-2">Alcance Teórico del Tiro Parabólico</h5>
              <p className="text-xs text-slate-400 leading-relaxed">
                Sin resistencia del aire, la distancia de vuelo máxima se calcula con:
                <span className="block font-mono font-bold text-white text-center py-1 text-sm">
                  Distancia = (v<sub>escape</sub><sup>2</sup> · sen(2θ)) / 9.81
                </span>
                El ángulo óptimo para distancia horizontal máxima es exactamente <strong className="text-white">45 grados</strong>.
              </p>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono mb-2">Efecto del Coeficiente C<sub>d</sub> = {cd}</h5>
              <p className="text-xs text-slate-400 leading-relaxed">
                Cuanto menor sea el coeficiente de arrastre aerodinámico (como la Ogiva avanzada de 0.25), menor será el frenado de fricción horizontal y vertical, permitiendo que las trayectorias reales se asemejen más al límite teórico matemático.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "💨 Efecto Boquilla",
      short: "Mecánica de Fluidos",
      icon: Wind,
      color: "text-sky-400 bg-sky-500/10 border-sky-500/20",
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">Dinámica de Fluidos</span>
            <span className="text-xs text-slate-500">Efecto Venturi y Bernoulli</span>
          </div>
          <h4 className="text-lg font-bold text-white font-display">El Diámetro de Boquilla y el Caudal de Escape</h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            La boquilla actúa como la válvula restrictora que dosifica la masa propulsora. Según el <strong>Teorema de Bernoulli</strong>, la velocidad del agua al escapar depende únicamente de la presión interior (V<sub>escape</sub> = <strong className="text-sky-400 font-mono">{(velocityMs).toFixed(1)} m/s</strong>). Sin embargo, la <strong>fuerza de empuje inicial</strong> y el <strong>caudal de agua (masa por segundo)</strong> son proporcionales al <strong>área</strong> de la boquilla (π · r<sup>2</sup>):
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-1">
              <span className="text-sky-400 font-bold font-mono">Boquilla Ancha (e.g., 21 mm)</span>
              <p className="text-slate-300">
                Produce un <strong>empuje instantáneo masivo</strong> (F = 2 · P · A). Expulsa gran cantidad de agua por segundo (alto caudal), lo que vacía el tanque en décimas de segundo. Ideal para la Etapa 1 (vence el peso inicial estático).
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-1">
              <span className="text-amber-400 font-bold font-mono">Boquilla Estrecha (e.g., 12-15 mm)</span>
              <p className="text-slate-300">
                Dosifica la descarga de agua. La fuerza de empuje es menor, pero <strong>la propulsión se prolonga mucho más tiempo</strong>. Ideal para la Etapa 2 (Sustainer), que ya viaja a alta velocidad y necesita aceleración sostenida.
              </p>
            </div>
          </div>

          <div className="bg-[#0c1e30]/40 p-4 rounded-xl border border-sky-500/20">
            <span className="text-xs text-sky-300 uppercase tracking-wider font-mono font-bold block mb-1">Ecuación Físico-Matemática</span>
            <p className="text-xs text-slate-300 font-mono">
              Empuje Inicial: <strong className="text-white">F = 2 · P<sub>gauge</sub> · A<sub>boquilla</sub></strong>
            </p>
            <p className="text-xs text-slate-300 font-mono mt-1">
              Flujo de Masa: <strong className="text-white">dm/dt = A<sub>boquilla</sub> · sqrt( 2 · rho · P<sub>gauge</sub> )</strong>
            </p>
            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
              Al alterar el diámetro en milímetros, cambias el área cuadráticamente. ¡Un pequeño ajuste en el diámetro produce grandes cambios en la aceleración y en la duración total del vuelo!
            </p>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "❄️ Mini Nube",
      short: "Termodinámica",
      icon: Snowflake,
      color: "text-teal-400 bg-teal-500/10 border-teal-500/20",
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 border border-teal-500/20">Termodinámica</span>
            <span className="text-xs text-slate-500">Expansión Adiabática</span>
          </div>
          <h4 className="text-lg font-bold text-white font-display">La Nube Instantánea (Expansión Adiabática)</h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            ¿Has notado que al salir el tapón de un cohete de agua se forma instantáneamente una pequeña niebla blanca y fría en el interior de la botella? ¡Eso es termodinámica pura! El aire comprimido se expande tan sumamente rápido en fracciones de segundo que no tiene tiempo de intercambiar calor con el exterior. Esto se conoce como un <strong>proceso adiabático</strong>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono mb-1">Caída Extrema de Temperatura</h5>
              <p className="text-xs text-slate-400 leading-relaxed">
                Al expandirse el aire, realiza un trabajo mecánico inmediato sobre el agua. Esta pérdida repentina de energía interna provoca que la temperatura del aire baje en picada en milisegundos.
              </p>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono mb-1">Condensación del Vapor</h5>
              <p className="text-xs text-slate-400 leading-relaxed">
                El frío repentino congela instantáneamente la humedad relativa de la botella, provocando que el vapor invisible de agua se condense en microgotas líquidas visibles, formando tu propia nube artificial de aula.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "🚀 Casos Reales",
      short: "SpaceX Starship Abort",
      icon: Rocket,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">Ingeniería Aeroespacial Real</span>
            <span className="text-xs text-slate-500">Sistemas de Control Automático</span>
          </div>
          <h4 className="text-lg font-bold text-white font-display">Casos Reales: El Aborto de Motores del Starship de SpaceX</h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            En la astronáutica del mundo real, las agencias como SpaceX y la NASA nunca dejan los lanzamientos al azar. Los vehículos espaciales modernos, como el gigantesco cohete <strong>Starship</strong> o los reutilizables <strong>Falcon 9</strong>, están repletos de sensores inteligentes.
          </p>
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 border-l-4 border-l-purple-500">
            <h5 className="text-sm font-semibold text-white flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-purple-400" />
              ¿Cómo funciona un aborto en la rampa?
            </h5>
            <p className="text-xs text-slate-400 leading-relaxed">
              Durante la fase de encendido previo al despegue (los últimos 3 segundos antes del despegue real), las computadoras de a bordo evalúan en tiempo real la presión en las cámaras de combustión y el empuje de cada motor Raptor. Si la relación de <strong>Empuje-Peso (T/W)</strong> o el flujo de propelentes se desvía en la más mínima milésima de segundo de lo planificado (por ejemplo, si la relación es inferior al mínimo seguro para despegar), los sistemas automáticos de seguridad ejecutan un <strong>"Launch Abort"</strong> inmediato, apagando los motores en la rampa para proteger el cohete, tal como te avisa el indicador rojo en este software.
            </p>
          </div>
        </div>
      )
    }
  ];

  const ActiveIcon = tabs[activeTab].icon;

  return (
    <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-6 shadow-xl">
      <h3 className="text-xl font-bold font-display text-white mb-6">
        📚 Tarjetas Científicas de Aprendizaje STEM
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* TAB LIST */}
        <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-3 lg:pb-0 lg:border-r lg:border-slate-800 lg:pr-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            const cleanTitle = tab.title.substring(tab.title.indexOf(' ') + 1);
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left border transition-all shrink-0 lg:shrink ${
                  isSelected
                    ? 'bg-slate-800 text-white border-slate-700 shadow-md font-medium'
                    : 'bg-transparent text-slate-400 border-transparent hover:bg-slate-800/20 hover:text-slate-200'
                }`}
              >
                <div className={`p-2 rounded-lg border ${
                  isSelected ? 'bg-slate-900 text-white border-slate-700' : 'bg-slate-900/40 border-slate-800/60'
                }`}>
                  <Icon className="w-4 h-4 text-sky-400" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm leading-tight font-bold font-display">{cleanTitle}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{tab.short}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* TAB PANEL */}
        <div 
          key={activeTab}
          className="lg:col-span-3 bg-slate-950/40 border border-slate-800 rounded-xl p-6 min-h-[300px] flex flex-col justify-between animate-fade-in-up"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2.5 rounded-xl border ${tabs[activeTab].color}`}>
                <ActiveIcon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold font-display text-white">{tabs[activeTab].title}</h4>
                <p className="text-xs text-slate-500">Módulo de Física Aplicada para el Aula</p>
              </div>
            </div>
            
            <div className="border-t border-slate-900 pt-4">
              {tabs[activeTab].content}
            </div>
          </div>

          <div className="border-t border-slate-900/60 pt-4 mt-6 flex justify-between items-center text-xs text-slate-500">
            <span>Pedagogía de Ciencias Espaciales • Mora-Grafic's Studio</span>
            <button 
              onClick={() => setActiveTab((prev) => (prev + 1) % tabs.length)}
              className="flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium font-display"
            >
              Siguiente tarjeta
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
