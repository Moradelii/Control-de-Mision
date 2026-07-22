import { useState, useRef } from 'react';
import { BookOpen, AlertTriangle, Hammer, Compass, Wrench, FileText, Download, Loader2, Sparkles, Printer } from 'lucide-react';
import ManualPdfRenderer, { TOTAL_MANUAL_PAGES } from './ManualPdfRenderer';
import { openManual24PagesHTML } from '../utils/manualHtmlExport';

export default function SteamManual() {
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleOpenPdfPrintView = () => {
    openManual24PagesHTML();
  };

  const steps = [
    {
      num: "01",
      title: "Recolección de Materiales",
      desc: "Consigue dos botellas plásticas de PET lisas de refresco de 1.5 o 2 litros (no uses botellas de agua delgada, ya que se rompen con la presión). Necesitarás cinta adhesiva fuerte, cartón pluma grueso para las aletas, una pelota de tenis pequeña para peso en la punta, y una boquilla o válvula de inflado de neumáticos de bicicleta instalada en un corcho de goma estándar.",
      icon: Hammer
    },
    {
      num: "02",
      title: "Diseño Aerodinámico (Ojiva y Fins)",
      desc: "Corta la parte superior de la segunda botella para que actúe como la punta u ojiva del cohete. Introduce la pelota de tenis en la punta para avanzar el Centro de Masa (CoM). Corta 3 o 4 aletas triangulares de cartón pluma y pégalas simétricamente en la parte inferior de la botella principal. Esto desplaza el Centro de Presión (CoP) hacia atrás, garantizando un vuelo estable y recto.",
      icon: Compass
    },
    {
      num: "03",
      title: "Carga de Propulsor y Presión",
      desc: "Vierte agua hasta llenar aproximadamente un tercio de la botella (entre el 30% y 40% según calculaste en el simulador). Introduce firmemente el corcho con la válvula en la boquilla. Coloca el cohete en la base de lanzamiento apuntando al cielo. Usa un inflador manual de bicicleta con manómetro para bombear aire comprimido de forma controlada hasta la presión deseada (máximo 60-70 PSI por seguridad escolar).",
      icon: Wrench
    }
  ];

  return (
    <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-6 shadow-xl relative">
      {/* RENDERIZADOR OCULTO DE PÁGINAS PDF PARA HTML2CANVAS */}
      <ManualPdfRenderer containerRef={containerRef} />

      {/* MODAL / INDICADOR DE PROGRESO DE GENERACIÓN DE PDF */}
      {isGeneratingPdf && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl">
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20 inline-flex">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white font-display">
                Generando Manual PDF HD (24 Páginas)
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Renderizando elementos visuales, gráficos de telemetría y tarjetas con html2canvas y jsPDF...
              </p>
            </div>
            
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">Procesando página</span>
                <span className="text-purple-400 font-bold">{pdfProgress} / {TOTAL_MANUAL_PAGES}</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                <div 
                  className="bg-gradient-to-r from-sky-500 to-purple-500 h-full transition-all duration-300 rounded-full"
                  style={{ width: `${(pdfProgress / TOTAL_MANUAL_PAGES) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-sky-500/10 text-sky-400 rounded-xl border border-sky-500/20">
          <BookOpen className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold font-display text-white">
            🛠️ Manual de Ingeniería STEM de Cohetes de Agua
          </h3>
          <p className="text-sm text-slate-400">Instrucciones prácticas de construcción y lanzamiento seguro en el aula de clases.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div key={idx} className="bg-slate-900/40 border border-slate-850 p-5 rounded-xl flex flex-col justify-between hover:border-sky-500/20 transition-all group">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-3xl font-black font-display text-sky-500/10 group-hover:text-sky-500/20 transition-colors font-mono">{step.num}</span>
                  <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                    <Icon className="w-4 h-4 text-sky-400" />
                  </div>
                </div>
                <h4 className="text-base font-bold text-white font-display mb-2">{step.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ESTABILIDAD SECCIÓN */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-950/60 p-5 rounded-xl border border-slate-900">
          <h4 className="text-sm font-bold uppercase tracking-wider text-sky-400 font-display mb-3">
            ⚖️ La Regla de Oro de la Estabilidad
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            Para que tu cohete vuele en línea recta y no gire descontrolado por el aire, debes entender la relación entre dos puntos geométricos abstractos:
          </p>
          <ul className="space-y-2 text-xs text-slate-400 list-disc list-inside">
            <li>
              <strong className="text-slate-200">Centro de Masa (CoM):</strong> Es el punto de equilibrio donde se concentra el peso del cohete. Debe estar lo más arriba posible (por eso añadimos peso en la ojiva).
            </li>
            <li>
              <strong className="text-slate-200">Centro de Presión (CoP):</strong> Es el punto de equilibrio de las fuerzas aerodinámicas del aire. Debe estar lo más abajo posible (por eso diseñamos y pegamos aletas en la base).
            </li>
          </ul>
          <p className="text-xs text-sky-400/90 font-medium font-mono mt-3">
            ⚠️ El CoM siempre debe ubicarse al menos un diámetro de botella por encima del CoP para un vuelo estable.
          </p>
        </div>

        {/* PROTOCOLO DE SEGURIDAD */}
        <div className="bg-red-500/5 p-5 rounded-xl border border-red-500/10">
          <h4 className="text-sm font-bold uppercase tracking-wider text-red-400 font-display flex items-center gap-1.5 mb-3">
            <AlertTriangle className="w-4.5 h-4.5 text-red-400" />
            ⚠️ Protocolo Estricto de Seguridad Escolar
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed mb-4">
            Los cohetes de agua acumulan una cantidad gigantesca de energía elástica y cinética. Sigue siempre estas normas de seguridad bajo la supervisión de un adulto:
          </p>
          <div className="space-y-2.5 text-xs text-slate-400">
            <div className="flex gap-2">
              <span className="text-red-500 font-bold">1.</span>
              <span><strong>Distancia Mínima:</strong> Nadie debe estar a menos de 5 metros del cohete durante la fase de bombeo y liberación de presión.</span>
            </div>
            <div className="flex gap-2">
              <span className="text-red-500 font-bold">2.</span>
              <span><strong>Sin Metales:</strong> Está estrictamente prohibido usar puntas duras de metal, clavos o madera. Utiliza materiales suaves como esponjas, pelotas de tenis o vasos plásticos blandos.</span>
            </div>
            <div className="flex gap-2">
              <span className="text-red-500 font-bold">3.</span>
              <span><strong>Protección Ocular:</strong> Quien accione el gatillo de lanzamiento debe usar gafas de protección.</span>
            </div>
            <div className="flex gap-2">
              <span className="text-red-500 font-bold">4.</span>
              <span><strong>Área Libre:</strong> Lanza únicamente en espacios abiertos muy amplios (campos de fútbol, parques deportivos) alejados de ventanas, cables eléctricos y automóviles.</span>
            </div>
          </div>
        </div>
      </div>

      {/* DESCARGA DE MANUALES Y DOCUMENTOS */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-sky-400" />
            Descarga la Guía Curricular y el Manual Completo
          </h4>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Consigue el documento oficial del Programa STEM (.docx) y el Manual de Usuario en PDF (.pdf).
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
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
            className="flex-1 sm:flex-none py-2 px-3 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Programa STEM (.docx)</span>
          </a>

          <button
            onClick={handleOpenPdfPrintView}
            className="flex-1 sm:flex-none py-2 px-3.5 bg-gradient-to-r from-purple-600/30 to-sky-600/30 hover:from-purple-600/40 hover:to-sky-600/40 text-purple-200 border border-purple-500/40 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
          >
            <Printer className="w-3.5 h-3.5 text-purple-300" />
            <span>Abrir e Imprimir Manual PDF (24 Págs)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
