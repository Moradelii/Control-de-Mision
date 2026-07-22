import React from 'react';
import { RocketConfig, SimulationStep } from '../types';
import { exportToCSV, exportToPDF } from '../utils/exportUtils';
import { Download, FileText, FileSpreadsheet, BookOpen, ShieldCheck, Sparkles } from 'lucide-react';

interface DownloadsSectionProps {
  config: RocketConfig;
  data: SimulationStep[];
}

export default function DownloadsSection({ config, data }: DownloadsSectionProps) {
  const handleDownloadDocx = (e: React.MouseEvent) => {
    e.preventDefault();
    fetch('/documents/cm-pstem.docx')
      .then(res => {
        if (!res.ok) throw new Error('File not found');
        return res.blob();
      })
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
  };

  const handleDownloadPdf = (e: React.MouseEvent) => {
    e.preventDefault();
    fetch('/documents/manual-control-de-mision-v2.4.pdf')
      .then(res => {
        if (!res.ok) throw new Error('File not found');
        return res.blob();
      })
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
  };

  return (
    <section className="mt-12 pt-8 border-t border-slate-800/80 bg-[#070d19] rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden" id="seccion-descargas">
      {/* Background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
              <Download className="w-3.5 h-3.5 text-blue-400 animate-bounce" />
              <span>Centro Oficial de Descargas y Documentación STEM</span>
            </div>
            <h3 className="text-xl font-extrabold font-display text-white tracking-tight flex items-center gap-2 mt-1">
              <span>📥 Descargas de Telemetría, Reportes y Guías</span>
            </h3>
            <p className="text-xs text-slate-400 max-w-2xl">
              Exporta los datos de vuelo de tu cohete <strong className="text-blue-300">"{config.rocketName}"</strong> en formatos científicos o descarga la documentación oficial para el aula de clase.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900/80 px-3 py-2 rounded-xl border border-slate-800 shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Mora-Grafic's Studio Verified</span>
          </div>
        </div>

        {/* Downloads Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Reporte PDF de Telemetría */}
          <div className="bg-slate-900/90 border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between group shadow-lg">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                  PDF Imprimible
                </span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                  Reporte Científico de Vuelo
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                  Informe estructurado con apogeo ({Math.max(...data.map(d => d.height), 0).toFixed(1)}m), velocidad, presiones y ecuaciones físicas.
                </p>
              </div>
            </div>

            <button
              onClick={() => exportToPDF(config, data)}
              className="mt-4 w-full py-2.5 px-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-900/30 active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Descargar PDF</span>
            </button>
          </div>

          {/* Card 2: Telemetría CSV (Excel) */}
          <div className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between group shadow-lg">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  CSV / Excel
                </span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                  Telemetría Segundo a Segundo
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                  Tabla de datos crudos (tiempo, posición X/Y, velocidad, empuje, masa) compatible con Excel y Google Sheets.
                </p>
              </div>
            </div>

            <button
              onClick={() => exportToCSV(config, data)}
              className="mt-4 w-full py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold text-xs rounded-lg border border-slate-700 hover:border-emerald-500/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Descargar CSV</span>
            </button>
          </div>

          {/* Card 3: Documento Word STEM */}
          <div className="bg-slate-900/90 border border-slate-800 hover:border-sky-500/50 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between group shadow-lg">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                  Manual Oficial / 57 pag.
                </span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                  Control de Misión STEM
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-snug">
								  Manual completo Oficial con instrucciones de armado, de lanzamiento, fórmulas y de seguridad.
                </p>
              </div>
            </div>

            <a
              href="/documents/cm-pstem.docx"
              download="Control_de_Mision_Programa_STEM.docx"
              onClick={handleDownloadDocx}
              className="mt-4 w-full py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-sky-300 font-bold text-xs rounded-lg border border-slate-700 hover:border-sky-500/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 text-center"
            >
              <Download className="w-4 h-4" />
              <span>Descargar DOCX</span>
            </a>
          </div>

          {/* Card 4: Manual Oficial PDF v2.4 */}
          <div className="bg-slate-900/90 border border-slate-800 hover:border-purple-500/50 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between group shadow-lg">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                  Manual Corto / 8 pag.
                </span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                  Manual de Misión v2.4
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                  Guía didáctica corta para proyectos escolares de física, aerodinámica y diseño.
                </p>
              </div>
            </div>

            <a
              href="/documents/manual-control-de-mision-v2.4.pdf"
              download="Manual_Control_de_Mision_v2.4.pdf"
              onClick={handleDownloadPdf}
              className="mt-4 w-full py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-purple-300 font-bold text-xs rounded-lg border border-slate-700 hover:border-purple-500/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 text-center"
            >
              <Download className="w-4 h-4" />
              <span>Descargar PDF v2.4</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
