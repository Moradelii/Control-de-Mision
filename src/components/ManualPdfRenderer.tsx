import React from 'react';
import { 
  BookOpen, AlertTriangle, Hammer, Compass, Wrench, Shield, Rocket, Target, 
  Wind, Snowflake, Flame, Activity, BarChart3, ChevronRight, CheckCircle2, 
  HelpCircle, Award, FileSpreadsheet, Check, Cpu, Zap, Eye, Gauge
} from 'lucide-react';

export const TOTAL_MANUAL_PAGES = 24;

interface ManualPdfRendererProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export default function ManualPdfRenderer({ containerRef }: ManualPdfRendererProps) {
  const pageStyle: React.CSSProperties = {
    width: '794px',
    height: '1123px',
    boxSizing: 'border-box',
    position: 'relative',
    backgroundColor: '#0a101d',
    color: '#f1f5f9',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: '32px 36px 48px 36px',
    display: 'flex',
    flexDirection: 'column',
    justify: 'space-between',
    overflow: 'hidden',
  };

  const pageHeader = (pageNum: number, title: string) => (
    <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-4 text-xs">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-sky-400"></div>
        <span className="font-bold text-sky-400 tracking-wider uppercase font-mono">CONTROL DE MISIÓN v2.4</span>
        <span className="text-slate-500">•</span>
        <span className="text-slate-300 font-medium">{title}</span>
      </div>
      <span className="text-slate-400 font-mono text-[10px] bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
        EDICIÓN STEM 2026
      </span>
    </div>
  );

  const pageFooter = (pageNum: number) => (
    <div className="mt-auto border-t border-slate-800/80 pt-2.5 flex items-center justify-between text-[10px] text-slate-400 font-mono">
      <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
      <div className="flex items-center gap-2">
        <span className="text-sky-400 font-bold">Página {pageNum} de {TOTAL_MANUAL_PAGES}</span>
      </div>
    </div>
  );

  return (
    <div 
      ref={containerRef} 
      style={{ 
        position: 'absolute', 
        left: '-9999px', 
        top: '-9999px',
        width: '794px',
        zIndex: -1 
      }}
    >
      {/* ------------------- PÁGINA 1: PORTADA ------------------- */}
      <div id="manual-pdf-page-1" style={pageStyle}>
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
              PROGRAMA CIENTÍFICO Y DIDÁCTICO STEM
            </span>
            <span className="text-xs font-mono text-slate-400">DOC-REF: CM-2026-v2.4</span>
          </div>

          <div className="my-auto py-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono">
              <Rocket className="w-3.5 h-3.5" />
              <span>MANUAL OFICIAL DE USUARIO Y GUÍA METODOLÓGICA</span>
            </div>

            <h1 className="text-4xl font-extrabold text-white leading-tight tracking-tight font-display">
              CONTROL DE MISIÓN <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-purple-400">v2.4</span>
            </h1>

            <p className="text-base text-slate-300 font-medium leading-relaxed max-w-xl">
              Calculadora Científica y Simulador Físico-Matemático de Cohetes de Agua de Alta Precisión. Guía completa de experimentación, telemetría y prácticas de campo.
            </p>

            {/* DASHBOARD MOCKUP BOX */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3 shadow-2xl">
              <div className="flex justify-between items-center text-xs border-b border-slate-800 pb-2">
                <span className="text-slate-300 font-bold flex items-center gap-1.5 font-mono">
                  <Activity className="w-4 h-4 text-sky-400" />
                  PANEL PRINCIPAL DE TELEMETRÍA Y SIMULACIÓN
                </span>
                <span className="text-emerald-400 font-mono text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  ESTADO: NOMINAL
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block font-mono">APOGEO MÁXIMO</span>
                  <span className="text-lg font-bold font-mono text-sky-400">98.6 m</span>
                  <span className="text-[9px] text-emerald-400 block mt-0.5">↑ +14% vs Teórico</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block font-mono">VELOCIDAD ESCAPE</span>
                  <span className="text-lg font-bold font-mono text-purple-400">310.4 km/h</span>
                  <span className="text-[9px] text-purple-300 block mt-0.5">86.2 m/s</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block font-mono">EMPUJE MÁXIMO</span>
                  <span className="text-lg font-bold font-mono text-amber-400">324.8 N</span>
                  <span className="text-[9px] text-slate-400 block mt-0.5">Etapa 1 Hidro</span>
                </div>
              </div>

              {/* GRAPH MOCKUP SVG */}
              <div className="h-28 bg-slate-950 rounded-lg border border-slate-800/60 relative overflow-hidden flex items-end p-2">
                <svg className="w-full h-full text-sky-500/80" viewBox="0 0 300 80">
                  <path d="M 0,75 Q 60,5 120,15 T 240,65 T 300,75" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  <path d="M 0,75 Q 60,5 120,15 T 240,65 T 300,75 L 300,80 L 0,80 Z" fill="rgba(14, 165, 233, 0.15)" />
                  <circle cx="120" cy="15" r="4" fill="#a855f7" />
                  <text x="128" y="18" fill="#e2e8f0" fontSize="9" fontFamily="monospace">Apogeo (t=3.8s)</text>
                </svg>
              </div>
            </div>

            {/* FICHA TÉCNICA */}
            <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-3.5 space-y-1.5 text-xs">
              <span className="text-slate-400 uppercase font-mono text-[10px] tracking-wider font-bold block text-sky-400">
                FICHA TÉCNICA DEL SOFTWARE Y MATERIAL DIDÁCTICO
              </span>
              <p className="text-slate-300"><strong className="text-white">Software:</strong> Control de Misión (Simulador Físico-Matemático Aeroespacial)</p>
              <p className="text-slate-300"><strong className="text-white">Versión:</strong> v2.4 (Edición Escolar Especial STEM - 24 Páginas)</p>
              <p className="text-slate-300"><strong className="text-white">Autoría y Edición:</strong> Mora-Grafic's Studio</p>
              <p className="text-slate-300"><strong className="text-white">Destinatarios:</strong> Estudiantes, Docentes, Semilleros de Investigación y Clubes STEM</p>
            </div>
          </div>

          {pageFooter(1)}
        </div>
      </div>

      {/* ------------------- PÁGINA 2: ÍNDICE GENERAL ------------------- */}
      <div id="manual-pdf-page-2" style={pageStyle}>
        <div>
          {pageHeader(2, "ÍNDICE GENERAL DEL MANUAL (24 PÁGINAS)")}
          
          <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2 font-display">
            <BookOpen className="w-5 h-5 text-sky-400" />
            Estructura y Contenido Detallado
          </h2>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              { p: 1, t: "Portada Principal y Ficha Técnica" },
              { p: 2, t: "Índice General y Estructura del Documento" },
              { p: 3, t: "Introducción y Marco Pedagógico STEM" },
              { p: 4, t: "Física del Vuelo - Leyes de Newton y Propulsión" },
              { p: 5, t: "Física del Vuelo - Mecánica de Fluidos y Bernoulli" },
              { p: 6, t: "Física del Vuelo - Aerodinámica y Coeficiente Cd" },
              { p: 7, t: "Criterios de Estabilidad (CoM vs CoP)" },
              { p: 8, t: "Guía del Panel de Configuración de Misión" },
              { p: 9, t: "Módulo de Selección de Envases PET (1L a 3L)" },
              { p: 10, t: "Protocolo Estricto de Seguridad Escolar" },
              { p: 11, t: "Guía de Construcción - Fase 1: Materiales" },
              { p: 12, t: "Guía de Construcción - Fase 2: Ojiva y Aletas" },
              { p: 13, t: "Guía de Construcción - Fase 3: Válvula y Pruebas" },
              { p: 14, t: "Telemetría en Tiempo Real y Semáforo" },
              { p: 15, t: "Análisis de Gráficos - Trayectoria 2D y Altitud" },
              { p: 16, t: "Análisis de Gráficos - Presión y Empuje TSi" },
              { p: 17, t: "Análisis de Gráficos - Masa y Decaimiento Térmico" },
              { p: 18, t: "Simulador 3D Interactivo y Renderizado" },
              { p: 19, t: "Prácticas de Campo - Exp #1: Ángulo vs Alcance" },
              { p: 20, t: "Prácticas de Campo - Exp #2: Agua vs Apogeo" },
              { p: 21, t: "Módulo Docente y Rúbrica de Evaluación" },
              { p: 22, t: "Tabla de Líderes y Error Porcentual" },
              { p: 23, t: "Guía de Solución de Problemas (FAQ)" },
              { p: 24, t: "Glosario, Licencia y Certificación STEM" },
            ].map((item) => (
              <div key={item.p} className="bg-slate-900/60 p-2 rounded-lg border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-sky-500/20 text-sky-400 font-mono text-[10px] font-bold flex items-center justify-center border border-sky-500/30">
                    {item.p}
                  </span>
                  <span className="text-slate-200 font-medium text-[11px] truncate max-w-[280px]">{item.t}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              </div>
            ))}
          </div>

          <div className="mt-4 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1.5">
            <span className="text-sky-400 font-bold font-mono text-[11px]">RESUMEN EJECUTIVO</span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Este manual de 24 páginas proporciona a docentes y alumnos un marco conceptual riguroso combinando simulaciones digitales en tiempo real con experimentación física en el campo escolar.
            </p>
          </div>
        </div>
        {pageFooter(2)}
      </div>

      {/* ------------------- PÁGINA 3: INTRODUCCIÓN Y MARCO STEM ------------------- */}
      <div id="manual-pdf-page-3" style={pageStyle}>
        <div>
          {pageHeader(3, "INTRODUCCIÓN Y MARCO PEDAGÓGICO STEM")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">1. Propósito Didáctico y Filosofía STEM</h2>
          
          <p className="text-xs text-slate-300 leading-relaxed mb-4">
            El proyecto Control de Misión v2.4 transforma el clásico experimento de cohetes de agua en una plataforma científica de simulación y telemetría avanzada. Permite integrar cuatro áreas fundamentales del conocimiento:
          </p>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-500/20">
              <h3 className="text-xs font-bold text-sky-400 uppercase font-mono mb-1">🔬 CIENCIA (PHYSICS)</h3>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Estudio de la mecánica de fluidos, expansión adiabática de gases ideales, dinámica de proyectiles y leyes de movimiento de Newton.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-purple-500/20">
              <h3 className="text-xs font-bold text-purple-400 uppercase font-mono mb-1">💻 TECNOLOGÍA</h3>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Uso de sensores de presión, algoritmos de cálculo numérico en tiempo real, renderizado 3D e interfaces de control tipo NASA/SpaceX.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-amber-500/20">
              <h3 className="text-xs font-bold text-amber-400 uppercase font-mono mb-1">🛠️ INGENIERÍA</h3>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Diseño aerodinámico, optimización de ojivas y aletas, balance del Centro de Masa (CoM) y Centro de Presión (CoP), estanqueidad.
              </p>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-500/20">
              <h3 className="text-xs font-bold text-emerald-400 uppercase font-mono mb-1">📐 MATEMÁTICAS</h3>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Ecuaciones diferenciales cinemáticas, descomposición de vectores trigonométricos, cálculo de caudal y análisis estadístico de errores.
              </p>
            </div>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs space-y-2">
            <h4 className="font-bold text-white flex items-center gap-1.5 font-mono text-[11px]">
              <Target className="w-4 h-4 text-sky-400" />
              COMPETENCIAS CLAVE A DESARROLLAR
            </h4>
            <ul className="list-disc list-inside space-y-1 text-slate-300 text-[11px]">
              <li>Formulación y validación de hipótesis científicas mediante comparación modelo-realidad.</li>
              <li>Comprensión intuitiva y analítica del empuje hidrodinámico vs empuje neumático.</li>
              <li>Cultura de seguridad industrial e ingeniería responsable en prácticas de laboratorio.</li>
            </ul>
          </div>
        </div>
        {pageFooter(3)}
      </div>

      {/* ------------------- PÁGINA 4: FÍSICA - LEYES DE NEWTON ------------------- */}
      <div id="manual-pdf-page-4" style={pageStyle}>
        <div>
          {pageHeader(4, "FÍSICA DEL VUELO - LEYES DE NEWTON")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">2. Principio de Acción y Reacción (3ª Ley)</h2>

          <p className="text-xs text-slate-300 leading-relaxed mb-4">
            La propulsión de un cohete de agua es la demostración física directa de la Tercera Ley de Newton: <em>"Para toda fuerza de acción existe una fuerza de reacción de igual magnitud pero en sentido opuesto"</em>.
          </p>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 mb-4 space-y-2">
            <span className="text-[10px] font-mono uppercase text-sky-400 font-bold block">ECUACIÓN FUNDAMENTAL DEL EMPUJE (TSi)</span>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center font-mono font-bold text-sky-300 text-sm">
              F<sub>empuje</sub> = (dm / dt) · V<sub>escape</sub> + (P<sub>cámara</sub> - P<sub>atm</sub>) · A<sub>boquilla</sub>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Donde <strong>dm/dt</strong> representa el flujo de masa de agua expulsada por segundo, <strong>V<sub>escape</sub></strong> es la velocidad de salida del agua y <strong>A<sub>boquilla</sub></strong> es el área de la garganta de escape.
            </p>
          </div>

          {/* VECTOR ROCKET SVG DIAGRAM */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-center gap-6 mb-4">
            <div className="w-32 h-44 relative flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 100 160">
                {/* Rocket body */}
                <path d="M 50,10 Q 70,40 70,110 L 30,110 Q 30,40 50,10 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                {/* Fins */}
                <path d="M 30,80 L 10,120 L 30,110 Z" fill="#0ea5e9" />
                <path d="M 70,80 L 90,120 L 70,110 Z" fill="#0ea5e9" />
                {/* Nozzle water jet */}
                <path d="M 40,110 L 35,150 L 65,150 L 60,110 Z" fill="url(#waterGrad)" />
                <defs>
                  <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Thrust Vector Up */}
                <line x1="50" y1="50" x2="50" y2="15" stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrow)" />
                {/* Water jet vector Down */}
                <line x1="50" y1="115" x2="50" y2="145" stroke="#38bdf8" strokeWidth="3" />
              </svg>
            </div>

            <div className="space-y-2 text-xs max-w-xs">
              <div className="p-2 bg-red-500/10 border border-red-500/20 rounded-lg">
                <span className="text-red-400 font-bold font-mono text-[11px]">↑ Reacción (Empuje)</span>
                <p className="text-slate-300 text-[10px]">Acelera el cohete hacia arriba en dirección opuesta a la gravedad.</p>
              </div>
              <div className="p-2 bg-sky-500/10 border border-sky-500/20 rounded-lg">
                <span className="text-sky-400 font-bold font-mono text-[11px]">↓ Acción (Masa expulsada)</span>
                <p className="text-slate-300 text-[10px]">El agua a alta presión sale por la boquilla a alta velocidad.</p>
              </div>
            </div>
          </div>
        </div>
        {pageFooter(4)}
      </div>

      {/* ------------------- PÁGINA 5: FÍSICA - BERNOULLI Y FLUIDOS ------------------- */}
      <div id="manual-pdf-page-5" style={pageStyle}>
        <div>
          {pageHeader(5, "FÍSICA DEL VUELO - MECÁNICA DE FLUIDOS")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">3. Ecuación de Bernoulli y Caudal de Escape</h2>

          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            Para calcular la velocidad exacta a la que el agua abandona la boquilla del cohete, aplicamos el Principio de Conservación de la Energía para fluidos incompresibles (Bernoulli):
          </p>

          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 mb-3 space-y-2">
            <span className="text-[10px] font-mono text-purple-400 font-bold uppercase block">VELOCIDAD DE ESCAPE DE BERNOULLI</span>
            <div className="bg-slate-950 p-2.5 rounded-lg text-center font-mono font-bold text-purple-300 text-sm border border-slate-800">
              V<sub>escape</sub> = √ [ (2 · (P<sub>cámara</sub> - P<sub>atm</sub>)) / ρ<sub>agua</sub> ]
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Donde <strong>P<sub>cámara</sub></strong> es la presión del aire dentro de la botella (convertida a Pascales: 1 PSI = 6894.76 Pa) y <strong>ρ<sub>agua</sub></strong> es la densidad del agua (1000 kg/m³).
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-xs font-bold text-amber-400 font-mono block mb-1">Efecto del Diámetro de Boquilla</span>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Un diámetro mayor (e.g. 21 mm) incrementa el empuje inicial masivamente pero vacía el agua en menos de 0.2 segundos.
              </p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-xs font-bold text-emerald-400 font-mono block mb-1">Efecto de la Fracción de Agua</span>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                El óptimo matemático suele estar entre el <strong>30% y el 40%</strong> del volumen total de la botella para equilibrar la masa de propelente y el volumen de aire comprimido.
              </p>
            </div>
          </div>
        </div>
        {pageFooter(5)}
      </div>

      {/* ------------------- PÁGINA 6: FÍSICA - AERODINÁMICA ------------------- */}
      <div id="manual-pdf-page-6" style={pageStyle}>
        <div>
          {pageHeader(6, "FÍSICA DEL VUELO - AERODINÁMICA Y C_d")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">4. Resistencia Aerodinámica (Drag)</h2>

          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            El aire ejerce una fuerza opuesta al movimiento del cohete llamada Arrastre Aerodinámico (<em>Drag Force</em>), la cual se opone a la aceleración durante todo el trayecto:
          </p>

          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 mb-4 space-y-1.5">
            <span className="text-[10px] font-mono text-sky-400 font-bold uppercase block">ECUACIÓN DEL ARRASTRE (DRAG)</span>
            <div className="bg-slate-950 p-2.5 rounded-lg text-center font-mono font-bold text-sky-300 text-sm border border-slate-800">
              F<sub>d</sub> = ½ · ρ<sub>aire</sub> · V² · A<sub>transversal</sub> · C<sub>d</sub>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              La fuerza de arrastre aumenta de forma cuadrática con la velocidad (<strong>V²</strong>).
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 mb-3">
            <span className="text-xs font-bold text-white font-mono block">COMPARATIVA DE COEFICIENTES DE ARRASTRE (C_d)</span>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center p-2 bg-slate-900/80 rounded border border-slate-800">
                <span className="text-slate-300 font-medium">Ojiva Cónica Básica (Flat)</span>
                <span className="text-amber-400 font-mono font-bold">C_d = 0.50 - 0.70</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-slate-900/80 rounded border border-slate-800">
                <span className="text-slate-300 font-medium">Ojiva Elíptica Estándar</span>
                <span className="text-sky-400 font-mono font-bold">C_d = 0.35 - 0.40</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-slate-900/80 rounded border border-slate-800">
                <span className="text-slate-300 font-medium">Ojiva Parabólica Avanzada</span>
                <span className="text-emerald-400 font-mono font-bold">C_d = 0.22 - 0.25</span>
              </div>
            </div>
          </div>
        </div>
        {pageFooter(6)}
      </div>

      {/* ------------------- PÁGINA 7: ESTABILIDAD COM VS COP ------------------- */}
      <div id="manual-pdf-page-7" style={pageStyle}>
        <div>
          {pageHeader(7, "CRITERIOS DE ESTABILIDAD AERODINÁMICA")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">5. Centro de Masa (CoM) vs Centro de Presión (CoP)</h2>

          <div className="bg-amber-500/10 border border-amber-500/20 p-3.5 rounded-xl mb-4 text-xs space-y-1">
            <span className="text-amber-400 font-bold uppercase font-mono block">⚠️ LA REGLA DE ORO DEL CALIBRE DE ESTABILIDAD</span>
            <p className="text-slate-200 leading-relaxed text-[11px]">
              El Centro de Masa (CoM) debe ubicarse obligatoriamente por <strong>encima</strong> del Centro de Presión (CoP) por una distancia mínima igual a <strong>1 Calibre</strong> (1 diámetro de la botella).
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-xs font-bold text-sky-400 uppercase font-mono">🔵 Centro de Masa (CoM)</span>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Punto donde se concentra el peso total del cohete. Para elevar el CoM se añade contrapeso en la ojiva (pelota de tenis o plastilina).
              </p>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-xs font-bold text-purple-400 uppercase font-mono">🟣 Centro de Presión (CoP)</span>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Punto donde se concentran las fuerzas aerodinámicas de sustentación y arrastre. Para bajar el CoP se instalan aletas de superficie adecuada en la base.
              </p>
            </div>
          </div>

          {/* DIAGRAMA INTERACTIVO COM COP */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-xs space-y-2 text-center">
            <span className="font-mono text-slate-400 text-[10px] uppercase font-bold block">SEMÁFORO DE ESTABILIDAD SEGÚN MARGEN DE CALIBRE</span>
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 bg-red-500/10 border border-red-500/20 rounded-lg">
                <span className="text-red-400 font-bold font-mono block">&lt; 0.5 Calibres</span>
                <span className="text-slate-300 text-[10px]">INESTABLE (Vuelco)</span>
              </div>
              <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                <span className="text-amber-400 font-bold font-mono block">0.5 - 1.0 Calibres</span>
                <span className="text-slate-300 text-[10px]">MARGINAL</span>
              </div>
              <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                <span className="text-emerald-400 font-bold font-mono block">1.0 - 2.5 Calibres</span>
                <span className="text-slate-300 text-[10px]">ÓPTIMO (Vuelo recto)</span>
              </div>
            </div>
          </div>
        </div>
        {pageFooter(7)}
      </div>

      {/* ------------------- PÁGINA 8: GUÍA PANEL DE CONFIGURACIÓN ------------------- */}
      <div id="manual-pdf-page-8" style={pageStyle}>
        <div>
          {pageHeader(8, "GUÍA DEL PANEL DE CONFIGURACIÓN")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">6. Panel de Parámetros de Misión (Config Misión)</h2>

          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            El panel lateral de configuración permite calibrar los parámetros físico-matemáticos antes de ejecutar la simulación o lanzamiento real:
          </p>

          <div className="space-y-2 text-xs">
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-sky-400 font-bold font-mono text-[11px] block">1. Presión de Aire Comprimido (PSI)</span>
              <p className="text-slate-300 text-[11px]">Rango permitido: 20 a 100 PSI. Recomendación escolar segura: 40 - 60 PSI.</p>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-purple-400 font-bold font-mono text-[11px] block">2. Volumen de Agua Propulsora (ml / %)</span>
              <p className="text-slate-300 text-[11px]">Volumen de agua en mililitros o porcentaje. Óptimo recomendado: 33% del volumen total.</p>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-amber-400 font-bold font-mono text-[11px] block">3. Masa Seca del Cohete (Gramos)</span>
              <p className="text-slate-300 text-[11px]">Peso de la estructura vacía (botella + ojiva + aletas). Valor típico: 90g - 150g.</p>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-emerald-400 font-bold font-mono text-[11px] block">4. Ángulo de Lanzamiento (Grados °)</span>
              <p className="text-slate-300 text-[11px]">Ángulo de la rampa. 90° para apogeo vertical máximo; 45° para máximo alcance horizontal.</p>
            </div>
          </div>
        </div>
        {pageFooter(8)}
      </div>

      {/* ------------------- PÁGINA 9: SELECCIÓN DE ENVASE PET ------------------- */}
      <div id="manual-pdf-page-9" style={pageStyle}>
        <div>
          {pageHeader(9, "SELECCIÓN DE ENVASE COMERCIAL PET")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">7. Módulo de Selección de Envase PET</h2>

          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            El simulador incluye especificaciones precalibradas para botellas de refresco estándar comerciales:
          </p>

          <div className="grid grid-cols-2 gap-3 text-xs mb-3">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-sky-400 font-bold font-mono block">Botella 1.0 Litro PET</span>
              <p className="text-[11px] text-slate-300 mt-1">
                • Diámetro: 82 mm<br/>
                • Altura: 270 mm<br/>
                • Masa vacía: 42 g<br/>
                • Agilidad: Alta aceleración inicial
              </p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-purple-400 font-bold font-mono block">Botella 1.25 Litros PET</span>
              <p className="text-[11px] text-slate-300 mt-1">
                • Diámetro: 88 mm<br/>
                • Altura: 290 mm<br/>
                • Masa vacía: 48 g<br/>
                • Balance perfecto impulso/peso
              </p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-amber-400 font-bold font-mono block">Botella 2.0 Litros PET (Estándar)</span>
              <p className="text-[11px] text-slate-300 mt-1">
                • Diámetro: 105 mm<br/>
                • Altura: 330 mm<br/>
                • Masa vacía: 55 g<br/>
                • Máxima capacidad de trabajo
              </p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-emerald-400 font-bold font-mono block">Botella 3.0 Litros PET (Mega)</span>
              <p className="text-[11px] text-slate-300 mt-1">
                • Diámetro: 125 mm<br/>
                • Altura: 380 mm<br/>
                • Masa vacía: 75 g<br/>
                • Requiere mayor presión y base firme
              </p>
            </div>
          </div>
        </div>
        {pageFooter(9)}
      </div>

      {/* ------------------- PÁGINA 10: PROTOCOLO DE SEGURIDAD ------------------- */}
      <div id="manual-pdf-page-10" style={pageStyle}>
        <div>
          {pageHeader(10, "PROTOCOLO DE SEGURIDAD ESCOLAR")}

          <h2 className="text-lg font-bold text-red-400 mb-3 font-display flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            8. Normativa Estricta de Campo y Seguridad
          </h2>

          <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl mb-4 space-y-2 text-xs">
            <span className="text-red-400 font-bold font-mono uppercase block text-[11px]">
              ⚠️ PRECAUCIÓN: ENERGÍA ACUMULADA A ALTA PRESIÓN
            </span>
            <p className="text-slate-200 leading-relaxed text-[11px]">
              Un cohete de agua presurizado a 60 PSI acumula suficiente energía cinética para provocar lesiones si no se maneja correctamente.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block font-mono">1. Perímetro de Exclusión (5 Metros)</strong>
                <p className="text-slate-300 text-[11px]">Nadie debe situarse dentro del radio de 5 metros durante el bombeo de aire.</p>
              </div>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block font-mono">2. Prohibición de Materiales Rígidos en la Ojiva</strong>
                <p className="text-slate-300 text-[11px]">Prohibido usar componentes metálicos o madera dura. Usar pelota de tenis o espuma.</p>
              </div>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block font-mono">3. Protección Ocular Obligatoria</strong>
                <p className="text-slate-300 text-[11px]">El operador del disparador debe portar gafas de protección transparentes.</p>
              </div>
            </div>
          </div>
        </div>
        {pageFooter(10)}
      </div>

      {/* ------------------- PÁGINA 11: GUÍA DE CONSTRUCCIÓN FASE 1 ------------------- */}
      <div id="manual-pdf-page-11" style={pageStyle}>
        <div>
          {pageHeader(11, "GUÍA DE CONSTRUCCIÓN - FASE 1")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">9. Recolección y Verificación de Materiales</h2>

          <div className="grid grid-cols-2 gap-3 text-xs mb-4">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
              <span className="text-sky-400 font-bold font-mono">1. Botellas PET Lote Parejo</span>
              <p className="text-slate-300 text-[11px]">Dos botellas iguales de gaseosa con paredes gruesas. No usar botellas delgadas de agua mineral.</p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
              <span className="text-purple-400 font-bold font-mono">2. Cartón Pluma para Aletas</span>
              <p className="text-slate-300 text-[11px]">3 o 4 aletas triangulares de cartón pluma de 3mm a 5mm de grosor.</p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
              <span className="text-amber-400 font-bold font-mono">3. Pelota de Tenis (Contrapeso)</span>
              <p className="text-slate-300 text-[11px]">Sirve como contrapeso blando y seguro para elevar el Centro de Masa (CoM).</p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
              <span className="text-emerald-400 font-bold font-mono">4. Corcho con Válvula de Aire</span>
              <p className="text-slate-300 text-[11px]">Corcho de goma sintética con válvula de bicicleta o automóvil insertada herméticamente.</p>
            </div>
          </div>
        </div>
        {pageFooter(11)}
      </div>

      {/* ------------------- PÁGINA 12: GUÍA DE CONSTRUCCIÓN FASE 2 ------------------- */}
      <div id="manual-pdf-page-12" style={pageStyle}>
        <div>
          {pageHeader(12, "GUÍA DE CONSTRUCCIÓN - FASE 2")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">10. Fabricación de la Ojiva y Aletas</h2>

          <div className="space-y-3 text-xs">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
              <span className="text-sky-400 font-bold font-mono text-[11px]">Corte de la Segunda Botella (Punta Aerodinámica)</span>
              <p className="text-slate-300 text-[11px]">
                Corta el tercio superior de la segunda botella. Introduce la pelota de tenis en el ápice y asegúrala con cinta o espuma. Acopla la ojiva sobre la base superior de la botella principal.
              </p>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
              <span className="text-purple-400 font-bold font-mono text-[11px]">Alineación Simétrica de Aletas (Fins)</span>
              <p className="text-slate-300 text-[11px]">
                Pega 3 aletas separadas a 120° o 4 aletas a 90°. La simetría precisa es vital para prevenir giros parásitos durante el vuelo.
              </p>
            </div>
          </div>
        </div>
        {pageFooter(12)}
      </div>

      {/* ------------------- PÁGINA 13: GUÍA DE CONSTRUCCIÓN FASE 3 ------------------- */}
      <div id="manual-pdf-page-13" style={pageStyle}>
        <div>
          {pageHeader(13, "GUÍA DE CONSTRUCCIÓN - FASE 3")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">11. Instalación de Válvula y Prueba de Estanqueidad</h2>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs mb-3">
            <span className="text-amber-400 font-mono font-bold text-[11px]">PRUEBA DE ESTANQUEIDAD HIDRÁULICA EN FRÍO</span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Llena la botella completamente con agua y bombea hasta 30 PSI para verificar que no existan microfugas ni fisuras en el material antes de realizar lanzamientos reales.
            </p>
          </div>
        </div>
        {pageFooter(13)}
      </div>

      {/* ------------------- PÁGINA 14: TELEMETRÍA EN TIEMPO REAL ------------------- */}
      <div id="manual-pdf-page-14" style={pageStyle}>
        <div>
          {pageHeader(14, "TELEMETRÍA Y SEMÁFORO EN TIEMPO REAL")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">12. Módulo de Lectura de Indicadores</h2>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-sky-400 font-mono font-bold block">Velocímetro de Escape</span>
              <p className="text-slate-300 text-[11px] mt-1">Muestra la velocidad máxima de salida en m/s y km/h durante la aceleración.</p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-purple-400 font-mono font-bold block">Altímetro de Apogeo</span>
              <p className="text-slate-300 text-[11px] mt-1">Mide la altura vertical máxima alcanzada por encima del punto de lanzamiento.</p>
            </div>
          </div>
        </div>
        {pageFooter(14)}
      </div>

      {/* ------------------- PÁGINA 15: ANÁLISIS DE GRÁFICOS - TRAYECTORIA ------------------- */}
      <div id="manual-pdf-page-15" style={pageStyle}>
        <div>
          {pageHeader(15, "ANÁLISIS DE GRÁFICOS - TRAYECTORIA 2D")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">13. Interpretación del Gráfico de Trayectoria 2D</h2>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 mb-3">
            <div className="h-32 bg-slate-900 rounded-lg border border-slate-800 flex items-end p-2 relative">
              <svg className="w-full h-full text-sky-400" viewBox="0 0 300 100">
                <path d="M 10,90 Q 150,10 290,90" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
                <circle cx="150" cy="10" r="4" fill="#a855f7" />
                <text x="155" y="15" fill="#e2e8f0" fontSize="10" fontFamily="monospace">Apogeo (Maximum Altitude)</text>
              </svg>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Muestra la parábola de vuelo con el impacto de la resistencia aerodinámica en comparación con la curva teórica ideal.
          </p>
        </div>
        {pageFooter(15)}
      </div>

      {/* ------------------- PÁGINA 16: ANÁLISIS DE GRÁFICOS - PRESIÓN Y EMPUJE ------------------- */}
      <div id="manual-pdf-page-16" style={pageStyle}>
        <div>
          {pageHeader(16, "ANÁLISIS DE GRÁFICOS - PRESIÓN Y EMPUJE")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">14. Curvas de Presión de Cámara y Empuje (TSi)</h2>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 mb-3">
            <div className="h-32 bg-slate-900 rounded-lg border border-slate-800 flex items-end p-2 relative">
              <svg className="w-full h-full text-amber-400" viewBox="0 0 300 100">
                <path d="M 10,10 L 60,80 L 290,95" fill="none" stroke="currentColor" strokeWidth="2" />
                <text x="65" y="70" fill="#e2e8f0" fontSize="10" fontFamily="monospace">Fin de Fase Agua (t=0.18s)</text>
              </svg>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Muestra la rápida caída de presión durante la expulsión del agua seguida del impulso secundario de expansión de aire sobrante.
          </p>
        </div>
        {pageFooter(16)}
      </div>

      {/* ------------------- PÁGINA 17: ANÁLISIS DE GRÁFICOS - MASA Y TEMPERATURA ------------------- */}
      <div id="manual-pdf-page-17" style={pageStyle}>
        <div>
          {pageHeader(17, "ANÁLISIS DE GRÁFICOS - MASA Y TEMPERATURA")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">15. Consumo de Masa y Decaimiento Térmico Adiabático</h2>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 mb-3">
            <div className="h-32 bg-slate-900 rounded-lg border border-slate-800 flex items-end p-2 relative">
              <svg className="w-full h-full text-teal-400" viewBox="0 0 300 100">
                <path d="M 10,20 L 70,85 L 290,85" fill="none" stroke="currentColor" strokeWidth="2" />
                <text x="80" y="75" fill="#e2e8f0" fontSize="10" fontFamily="monospace">Caída Adiabática (-12°C)</text>
              </svg>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Representa la pérdida repentina de masa de agua y el enfriamiento instantáneo del gas comprimido.
          </p>
        </div>
        {pageFooter(17)}
      </div>

      {/* ------------------- PÁGINA 18: SIMULADOR 3D INTERACTIVO ------------------- */}
      <div id="manual-pdf-page-18" style={pageStyle}>
        <div>
          {pageHeader(18, "SIMULADOR 3D INTERACTIVO")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">16. Renderizado de Vuelo 3D</h2>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs space-y-2">
            <span className="text-sky-400 font-bold font-mono">Entorno de Visualización Tridimensional</span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              El motor 3D interactivo permite simular la trayectoria del cohete en espacio tridimensional con control de cámara, partículas de agua y vectores de fuerza dinámicos.
            </p>
          </div>
        </div>
        {pageFooter(18)}
      </div>

      {/* ------------------- PÁGINA 19: PRÁCTICA DE CAMPO EXP 1 ------------------- */}
      <div id="manual-pdf-page-19" style={pageStyle}>
        <div>
          {pageHeader(19, "PRÁCTICA DE CAMPO - EXPERIMENTO #1")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">17. Experimento #1: Ángulo vs Alcance Horizontal</h2>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
            <span className="text-sky-400 font-bold font-mono">Registro de Datos de Campo</span>
            <div className="border border-slate-800 rounded-lg overflow-hidden text-[10px]">
              <div className="grid grid-cols-4 bg-slate-900 p-2 font-bold font-mono text-slate-300 border-b border-slate-800">
                <span>ÁNGULO (°)</span>
                <span>PRESIÓN (PSI)</span>
                <span>DIST. MEDIDA (m)</span>
                <span>ERROR %</span>
              </div>
              {[30, 40, 45, 55, 60].map((a) => (
                <div key={a} className="grid grid-cols-4 p-2 border-b border-slate-800/60 text-slate-400 font-mono">
                  <span>{a}°</span>
                  <span>50 PSI</span>
                  <span>____ m</span>
                  <span>____ %</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {pageFooter(19)}
      </div>

      {/* ------------------- PÁGINA 20: PRÁCTICA DE CAMPO EXP 2 ------------------- */}
      <div id="manual-pdf-page-20" style={pageStyle}>
        <div>
          {pageHeader(20, "PRÁCTICA DE CAMPO - EXPERIMENTO #2")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">18. Experimento #2: Fracción de Agua vs Apogeo</h2>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
            <span className="text-purple-400 font-bold font-mono">Registro de Datos de Apogeo</span>
            <div className="border border-slate-800 rounded-lg overflow-hidden text-[10px]">
              <div className="grid grid-cols-4 bg-slate-900 p-2 font-bold font-mono text-slate-300 border-b border-slate-800">
                <span>AGUA (%)</span>
                <span>PRESIÓN (PSI)</span>
                <span>ALTITUD (m)</span>
                <span>ERROR %</span>
              </div>
              {[15, 25, 33, 45, 60].map((pct) => (
                <div key={pct} className="grid grid-cols-4 p-2 border-b border-slate-800/60 text-slate-400 font-mono">
                  <span>{pct}%</span>
                  <span>50 PSI</span>
                  <span>____ m</span>
                  <span>____ %</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {pageFooter(20)}
      </div>

      {/* ------------------- PÁGINA 21: MÓDULO DOCENTE Y RÚBRICA ------------------- */}
      <div id="manual-pdf-page-21" style={pageStyle}>
        <div>
          {pageHeader(21, "MÓDULO DOCENTE Y RÚBRICA DE EVALUACIÓN")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">19. Rúbrica de Evaluación STEM</h2>

          <div className="space-y-2 text-xs">
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-sky-400 font-bold font-mono">1. Rigor Científico y Modelado (25%)</span>
              <p className="text-slate-300 text-[11px]">Comprensión de Bernoulli, Newton y cálculo de error porcentual.</p>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-purple-400 font-bold font-mono">2. Calidad del Diseño y Estabilidad (25%)</span>
              <p className="text-slate-300 text-[11px]">Alineación de aletas, posición del CoM y acabado aerodinámico.</p>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-amber-400 font-bold font-mono">3. Trabajo en Equipo y Seguridad (25%)</span>
              <p className="text-slate-300 text-[11px]">Cumplimiento estricto del protocolo de campo de 5m.</p>
            </div>
          </div>
        </div>
        {pageFooter(21)}
      </div>

      {/* ------------------- PÁGINA 22: TABLA DE LÍDERES Y ERRORES ------------------- */}
      <div id="manual-pdf-page-22" style={pageStyle}>
        <div>
          {pageHeader(22, "TABLA DE LÍDERES Y ERROR PORCENTUAL")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">20. Cálculo del Error Porcentual Modelo vs Real</h2>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
            <span className="text-sky-400 font-mono font-bold">FÓRMULA DEL ERROR PORCENTUAL DE MISIÓN</span>
            <div className="bg-slate-900 p-2.5 rounded-lg font-mono font-bold text-sky-300 text-center text-sm border border-slate-800">
              Error % = | (Valor<sub>real</sub> - Valor<sub>simulado</sub>) / Valor<sub>simulado</sub> | · 100%
            </div>
          </div>
        </div>
        {pageFooter(22)}
      </div>

      {/* ------------------- PÁGINA 23: SOLUCIÓN DE PROBLEMAS FAQ ------------------- */}
      <div id="manual-pdf-page-23" style={pageStyle}>
        <div>
          {pageHeader(23, "SOLUCIÓN DE PROBLEMAS Y FAQ")}

          <h2 className="text-lg font-bold text-white mb-3 font-display">21. Guía de Resolución de Fallas en Campo</h2>

          <div className="space-y-2 text-xs">
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-amber-400 font-bold font-mono">❓ El cohete tambalea o gira en círculos</span>
              <p className="text-slate-300 text-[11px]">Causa: CoM demasiado bajo o aletas desalineadas. Solución: Añadir contrapeso en la ojiva.</p>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-amber-400 font-bold font-mono">❓ Pérdida de agua por la boquilla antes del despegue</span>
              <p className="text-slate-300 text-[11px]">Causa: Ajuste holgado del corcho. Solución: Utilizar corcho de mayor densidad o sellador.</p>
            </div>
          </div>
        </div>
        {pageFooter(23)}
      </div>

      {/* ------------------- PÁGINA 24: GLOSARIO Y CERTIFICACIÓN ------------------- */}
      <div id="manual-pdf-page-24" style={pageStyle}>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            {pageHeader(24, "GLOSARIO Y CERTIFICACIÓN STEM")}

            <h2 className="text-lg font-bold text-white mb-3 font-display">22. Glosario y Certificación Oficial</h2>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5 text-xs mb-4">
              <span className="text-sky-400 font-mono font-bold text-[11px]">GLOSARIO RÁPIDO DE TÉRMINOS AEROESPACIALES</span>
              <p className="text-slate-300 text-[11px]"><strong>Apogeo:</strong> Punto más alto de la trayectoria de vuelo.</p>
              <p className="text-slate-300 text-[11px]"><strong>Apoapsis:</strong> Distancia máxima desde el centro de atracción orbital.</p>
              <p className="text-slate-300 text-[11px]"><strong>Calibre:</strong> Unidad de medida de estabilidad basada en el diámetro del cuerpo.</p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-center space-y-3">
              <Award className="w-8 h-8 text-amber-400 mx-auto" />
              <h3 className="text-base font-bold text-white font-display">CERTIFICADO DE APROBACIÓN STEM</h3>
              <p className="text-xs text-slate-300 max-w-sm mx-auto">
                Se certifica que el estudiante ha completado el módulo de simulación físico-matemática y prácticas de campo en Control de Misión v2.4.
              </p>
              <div className="pt-4 flex justify-around text-xs font-mono text-slate-400 border-t border-slate-800">
                <div className="border-t border-slate-700 pt-1 w-32">Firma del Docente</div>
                <div className="border-t border-slate-700 pt-1 w-32">Fecha y Sello</div>
              </div>
            </div>
          </div>

          {pageFooter(24)}
        </div>
      </div>

    </div>
  );
}
