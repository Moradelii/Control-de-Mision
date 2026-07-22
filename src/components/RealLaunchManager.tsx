import React, { useState, useRef, useEffect } from 'react';
import { Camera, RefreshCw, CheckCircle2, Trash2, ShieldAlert, Award, FileSpreadsheet, Eye, HelpCircle } from 'lucide-react';
import { RocketConfig, SimulationStep } from '../types';

interface RealLaunchRecord {
  id: string;
  teamName: string;
  rocketName: string;
  simulatedHeight: number;
  simulatedDistance: number;
  realHeight: number;
  realDistance: number;
  photoUrl: string;
  timestamp: string;
  notes: string;
}

interface RealLaunchManagerProps {
  config: RocketConfig;
  simData: SimulationStep[];
}

export default function RealLaunchManager({ config, simData }: RealLaunchManagerProps) {
  // Input fields
  const [realHeight, setRealHeight] = useState<string>('');
  const [realDistance, setRealDistance] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [records, setRecords] = useState<RealLaunchRecord[]>(() => {
    try {
      const saved = localStorage.getItem('cohetes_real_launches');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Camera states
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const simHeight = simData.length > 0 ? Math.max(...simData.map(d => d.height)) : 0;
  const simDistance = simData.length > 0 ? Math.max(...simData.map(d => d.distanceX ?? 0)) : 0;

  // Persist records
  useEffect(() => {
    localStorage.setItem('cohetes_real_launches', JSON.stringify(records));
  }, [records]);

  // Cleanup camera stream
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  // Start Camera
  const startCamera = async () => {
    setCameraError(null);
    setCapturedPhoto(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraActive(true);
    } catch (err: any) {
      console.error("Camera access failed:", err);
      setCameraError("No se pudo acceder a la cámara. Asegúrate de dar los permisos necesarios o de que ningún otro programa la esté usando.");
      setCameraActive(false);
    }
  };

  // Capture Photo
  const capturePhoto = () => {
    if (!videoRef.current) return;
    try {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Draw the current video frame on the canvas
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        
        // Add watermarks for scientific fidelity
        ctx.font = 'bold 16px monospace';
        ctx.fillStyle = '#0284c7';
        ctx.fillText(`MISION: ${config.rocketName.toUpperCase()}`, 20, canvas.height - 70);
        ctx.font = '12px monospace';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(`Sim Apogeo: ${simHeight.toFixed(1)}m • Alcance: ${simDistance.toFixed(1)}m`, 20, canvas.height - 45);
        ctx.fillText(`Fecha: ${new Date().toLocaleDateString()}`, 20, canvas.height - 25);
        
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setCapturedPhoto(dataUrl);
        stopCamera();
      }
    } catch (err) {
      console.error("Error capturing photo:", err);
    }
  };

  // Save full Launch record
  const handleSaveRecord = () => {
    const hVal = parseFloat(realHeight);
    const dVal = parseFloat(realDistance);

    if (isNaN(hVal) || isNaN(dVal)) {
      alert("Por favor ingresa valores válidos de altura y distancia real.");
      return;
    }

    const newRecord: RealLaunchRecord = {
      id: Date.now().toString(),
      teamName: config.teamName || "Equipo Científico",
      rocketName: config.rocketName || "Cohete de Agua",
      simulatedHeight: parseFloat(simHeight.toFixed(2)),
      simulatedDistance: parseFloat(simDistance.toFixed(2)),
      realHeight: hVal,
      realDistance: dVal,
      photoUrl: capturedPhoto || "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=350&q=80",
      notes: notes.trim(),
      timestamp: new Date().toLocaleString()
    };

    setRecords(prev => [newRecord, ...prev]);
    
    // Clear inputs
    setRealHeight('');
    setRealDistance('');
    setNotes('');
    setCapturedPhoto(null);
  };

  const handleRemoveRecord = (id: string) => {
    if (window.confirm("¿Seguro de que deseas eliminar este registro de lanzamiento real?")) {
      setRecords(prev => prev.filter(r => r.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. SECCION DE REGISTRO */}
      <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-6 shadow-xl">
        <h3 className="text-xl font-bold font-display text-white mb-2 flex items-center gap-2">
          🚀 Registrar Lanzamiento Real de Campo
        </h3>
        <p className="text-xs text-slate-400 mb-6 leading-relaxed">
          Usa esta herramienta cuando lances tu cohete de agua real en el patio escolar. Captura una foto, mide las distancias reales y compáralas con los cálculos de la simulación teórica de Bernoulli.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* CAMERA CONTROL & CAPTURE */}
          <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between min-h-[300px]">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-2">📸 Evidencia de Campo</span>
              
              {/* Live Video Frame */}
              {cameraActive && (
                <div className="relative rounded-lg overflow-hidden border border-sky-500/30 bg-slate-900 aspect-video mb-3">
                  <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
                  <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-400 text-[9px] font-mono font-bold animate-pulse">
                    CAMARA ACTIVA
                  </div>
                </div>
              )}

              {/* Captured Image Preview */}
              {capturedPhoto && (
                <div className="relative rounded-lg overflow-hidden border border-green-500/30 aspect-video mb-3">
                  <img src={capturedPhoto} className="w-full h-full object-cover" alt="Captured rocket launch" />
                  <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-green-500/20 text-green-400 text-[9px] font-mono font-bold">
                    IMAGEN CAPTURADA
                  </div>
                </div>
              )}

              {/* No Camera State */}
              {!cameraActive && !capturedPhoto && (
                <div className="rounded-lg border-2 border-dashed border-slate-800 aspect-video flex flex-col items-center justify-center text-slate-500 p-4 mb-3 bg-slate-950/20">
                  <Camera className="w-10 h-10 text-slate-600 mb-2" />
                  <p className="text-xs text-center font-medium max-w-[240px]">
                    Activa la cámara del dispositivo para capturar el instante del despegue real.
                  </p>
                </div>
              )}

              {cameraError && (
                <p className="text-[10px] text-red-400 font-mono bg-red-500/5 p-2 rounded border border-red-500/10 mb-3">
                  {cameraError}
                </p>
              )}
            </div>

            <div className="flex gap-2">
              {!cameraActive ? (
                <button
                  type="button"
                  onClick={startCamera}
                  className="flex-1 py-2 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 text-slate-300"
                >
                  <Camera className="w-4 h-4 text-sky-400" />
                  <span>{capturedPhoto ? "Tomar Otra Foto" : "Activar Cámara"}</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={capturePhoto}
                    className="flex-1 py-2.5 px-3 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 animate-pulse"
                  >
                    <span>📸 Capturar Lanzamiento</span>
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="py-2.5 px-3 bg-slate-800 text-slate-400 rounded-lg text-xs font-bold hover:bg-slate-700 cursor-pointer"
                  >
                    Cancelar
                  </button>
                </>
              )}
            </div>
          </div>

          {/* REAL TELEMETRY FORM */}
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">📐 Telemetría y Notas de Campo</span>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] text-slate-300 font-medium block">
                  Altura Real de Apogeo (m):
                </label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="Ej: 35.5"
                  value={realHeight}
                  onChange={(e) => setRealHeight(e.target.value)}
                  className="w-full bg-[#151f35] border border-slate-700 rounded-lg p-2.5 text-sm text-slate-200 font-mono focus:outline-none focus:border-sky-500 transition-colors"
                />
                <span className="text-[9px] text-slate-500 block">Simulada: {simHeight.toFixed(1)} m</span>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-300 font-medium block">
                  Alcance Horizontal Real (m):
                </label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="Ej: 42.1"
                  value={realDistance}
                  onChange={(e) => setRealDistance(e.target.value)}
                  className="w-full bg-[#151f35] border border-slate-700 rounded-lg p-2.5 text-sm text-slate-200 font-mono focus:outline-none focus:border-sky-500 transition-colors"
                />
                <span className="text-[9px] text-slate-500 block">Simulada: {simDistance.toFixed(1)} m</span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-300 font-medium block">
                Notas y observaciones del lanzamiento:
              </label>
              <textarea
                rows={3}
                placeholder="Ej: Hubo una brisa ligera hacia el oeste. El despegue fue estable y la eyección del agua duró muy poco..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-[#151f35] border border-slate-700 rounded-lg p-2.5 text-sm text-slate-200 focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>

            <button
              type="button"
              onClick={handleSaveRecord}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer active:scale-98 shadow-lg shadow-blue-900/30 flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Guardar Registro Científico de Campo</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. TABLA DE COMPARACIONES Y RECOPIACIONES */}
      <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-6 shadow-xl">
        <h4 className="text-base font-bold font-display text-white mb-4">
          📈 Bitácora de Campo y Análisis Simulación vs. Realidad
        </h4>

        {records.length === 0 ? (
          <div className="text-center p-8 bg-slate-950/20 border border-dashed border-slate-800 rounded-xl text-slate-500 text-xs">
            Aún no has registrado ningún lanzamiento real de campo. Ingresa los datos simulados arriba y guárdalos.
          </div>
        ) : (
          <div className="space-y-4">
            {records.map((record) => {
              // Calculate deviation percentages
              const heightDev = ((record.realHeight - record.simulatedHeight) / record.simulatedHeight) * 100;
              const distDev = ((record.realDistance - record.simulatedDistance) / record.simulatedDistance) * 100;

              return (
                <div key={record.id} className="bg-slate-950/40 p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row gap-5 items-start justify-between">
                  
                  {/* Photo Thumbnail */}
                  <div className="w-full md:w-32 shrink-0 aspect-video rounded-lg overflow-hidden border border-slate-800 relative bg-slate-900 group">
                    <img src={record.photoUrl} className="w-full h-full object-cover transition-transform group-hover:scale-105" alt="Launch thumbnail" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                      <Eye className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* Record Details */}
                  <div className="flex-grow space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-white uppercase tracking-wider">{record.teamName}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-[11px] font-semibold text-sky-400">{record.rocketName}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-[10px] font-mono text-slate-500">{record.timestamp}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 max-w-lg">
                      {/* Height Comparison */}
                      <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-850">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">Altitud (Apogeo)</span>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-xs text-slate-300">Real: <strong className="text-white text-sm font-mono">{record.realHeight.toFixed(1)}m</strong></span>
                          <span className="text-[10px] text-slate-500">Sim: {record.simulatedHeight.toFixed(1)}m</span>
                        </div>
                        <span className={`text-[9px] font-mono font-bold block mt-0.5 ${heightDev > 0 ? 'text-green-400' : 'text-amber-400'}`}>
                          Desviación: {heightDev > 0 ? '+' : ''}{heightDev.toFixed(1)}%
                        </span>
                      </div>

                      {/* Distance Comparison */}
                      <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-850">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">Alcance Horizontal</span>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-xs text-slate-300">Real: <strong className="text-white text-sm font-mono">{record.realDistance.toFixed(1)}m</strong></span>
                          <span className="text-[10px] text-slate-500">Sim: {record.simulatedDistance.toFixed(1)}m</span>
                        </div>
                        <span className={`text-[9px] font-mono font-bold block mt-0.5 ${distDev > 0 ? 'text-green-400' : 'text-amber-400'}`}>
                          Desviación: {distDev > 0 ? '+' : ''}{distDev.toFixed(1)}%
                        </span>
                      </div>
                    </div>

                    {record.notes && (
                      <p className="text-[11px] text-slate-400 italic bg-[#111827]/40 p-2 rounded border border-slate-800">
                        ✍️ {record.notes}
                      </p>
                    )}

                    {/* Educational Deviation Explanation */}
                    {(() => {
                      const avgDev = (Math.abs(heightDev) + Math.abs(distDev)) / 2;
                      let feedback = "";
                      if (avgDev < 8) {
                        feedback = "🏆 ¡Simulación de Alta Fidelidad! La simulación numérica de Bernoulli se acopló con altísima precisión a los resultados de campo. ¡Ingeniería excepcional!";
                      } else if (Math.abs(heightDev) > 15 || Math.abs(distDev) > 15) {
                        feedback = "💡 Análisis STEM: Las variaciones notables se deben principalmente a ráfagas de viento laterales, desalineación en el riel de rampa o fugas menores de presión en el acople de la boquilla al despegar.";
                      } else {
                        feedback = "📊 Comparación Satisfactoria: Desviaciones moderadas dentro de los rangos tolerables de rozamiento aerodinámico real y pérdidas mecánicas en la salida de fluidos.";
                      }
                      return (
                        <p className="text-[10px] text-sky-300 font-medium">
                          {feedback}
                        </p>
                      );
                    })()}
                  </div>

                  {/* Actions */}
                  <button
                    onClick={() => handleRemoveRecord(record.id)}
                    className="p-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 hover:text-red-300 rounded-lg cursor-pointer transition-all shrink-0 self-end md:self-auto"
                    title="Eliminar registro"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
