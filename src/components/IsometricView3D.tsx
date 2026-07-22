import React, { useState, useEffect, useRef, MouseEvent } from 'react';
import { Play, Pause, RotateCcw, Rotate3d, Compass, Maximize2, Zap } from 'lucide-react';
import { SimulationStep } from '../types';

interface IsometricView3DProps {
  data: SimulationStep[];
  launchAngle: number;
}

export default function IsometricView3D({ data, launchAngle }: IsometricView3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 3D parameters
  const [yaw, setYaw] = useState<number>(35); // Degrees around Z axis
  const [pitch, setPitch] = useState<number>(25); // Degrees tilt down
  const [zoom, setZoom] = useState<number>(1);
  const [autoRotate, setAutoRotate] = useState<boolean>(false);

  // Animation player states
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1); // 0.5x, 1x, 2x

  const requestRef = useRef<number | null>(null);
  const previousTimeRef = useRef<number | null>(null);

  // Drag interaction states
  const isDragging = useRef<boolean>(false);
  const previousMousePosition = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const maxTime = data.length > 0 ? data[data.length - 1].time : 0;
  const maxDistanceX = data.length > 0 ? Math.max(...data.map(d => d.distanceX ?? 0)) : 10;
  const maxHeight = data.length > 0 ? Math.max(...data.map(d => d.height)) : 10;

  // Find Apogee step
  const apogeeStep = data.reduce(
    (max, step) => (step.height > max.height ? step : max),
    data[0] || ({ height: 0, time: 0, distanceX: 0, massWater: 0 } as SimulationStep)
  );

  useEffect(() => {
    // Reset player when simulation data changes
    setCurrentTime(0);
    setIsPlaying(false);
  }, [data]);

  // Handle play/pause loop
  useEffect(() => {
    const animate = (time: number) => {
      if (previousTimeRef.current !== null) {
        const delta = (time - previousTimeRef.current) / 1000; // in seconds
        
        if (isPlaying) {
          setCurrentTime(prev => {
            const next = prev + delta * playbackSpeed;
            if (next >= maxTime) {
              setIsPlaying(false);
              return maxTime;
            }
            return next;
          });
        }
      }

      if (autoRotate) {
        setYaw(prev => (prev + 0.15) % 360);
      }

      previousTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, playbackSpeed, maxTime, autoRotate]);

  // Handle Drag to Orbit
  const handleMouseDown = (e: MouseEvent) => {
    isDragging.current = true;
    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - previousMousePosition.current.x;
    const deltaY = e.clientY - previousMousePosition.current.y;

    setYaw(prev => (prev - deltaX * 0.4 + 360) % 360);
    setPitch(prev => Math.max(5, Math.min(85, prev - deltaY * 0.4)));

    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
  };

  // Canvas redraw trigger
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize canvas to fit container
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    ctx.clearRect(0, 0, width, height);

    // Coordinate conversion utilities
    // Simulation coordinates:
    // X axis (Distance): 0 to maxDistanceX * 1.1
    // Y axis (Height): 0 to maxHeight * 1.2
    // Z axis (Lateral drift / offset): -drift to +drift (centered at 0)
    
    const yawRad = (yaw * Math.PI) / 180;
    const pitchRad = (pitch * Math.PI) / 180;

    // 3D projection helper
    // 3D coordinates: x3d (along flight direction), y3d (altitude, pointing up), z3d (transverse)
    // We project these onto 2D viewport coordinates centered in the canvas
    const project = (x3d: number, y3d: number, z3d: number) => {
      // Scale coordinates to normalized box of size ~250px
      const scaleX = (width * 0.55) / (maxDistanceX || 1);
      const scaleY = (height * 0.55) / (maxHeight || 1);
      const scale = Math.min(scaleX, scaleY) * zoom * 0.85;

      // Center the origin in the lower part of the canvas
      const originX = width * 0.45;
      const originY = height * 0.72;

      // Translate simulation space coordinates (centered horizontally in simulation)
      const cx = (x3d - maxDistanceX / 2) * scale;
      const cy = -y3d * scale;
      const cz = z3d * scale;

      // Rotation around vertical (Y) axis (Yaw)
      const rotX = cx * Math.cos(yawRad) - cz * Math.sin(yawRad);
      const rotZ = cx * Math.sin(yawRad) + cz * Math.cos(yawRad);

      // Rotation around horizontal (X) axis (Pitch)
      const finalX = rotX;
      const finalY = cy * Math.cos(pitchRad) - rotZ * Math.sin(pitchRad);

      return {
        x: originX + finalX,
        y: originY + finalY
      };
    };

    // Draw coordinate grids
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.4)';
    ctx.lineWidth = 1;

    // Draw Floor Grid (Y=0 plane)
    const gridSize = 10;
    const stepSizeX = maxDistanceX / gridSize;
    const stepSizeZ = maxDistanceX / gridSize;

    // Grid lines parallel to Z axis (increasing X)
    for (let i = 0; i <= gridSize; i++) {
      const xVal = i * stepSizeX;
      ctx.beginPath();
      const pStart = project(xVal, 0, -maxDistanceX * 0.25);
      const pEnd = project(xVal, 0, maxDistanceX * 0.25);
      ctx.moveTo(pStart.x, pStart.y);
      ctx.lineTo(pEnd.x, pEnd.y);
      ctx.stroke();
    }

    // Grid lines parallel to X axis (increasing Z)
    const zSteps = 6;
    for (let j = 0; j <= zSteps; j++) {
      const zVal = (j - zSteps / 2) * (maxDistanceX * 0.5 / zSteps);
      ctx.beginPath();
      const pStart = project(0, 0, zVal);
      const pEnd = project(maxDistanceX * 1.05, 0, zVal);
      ctx.moveTo(pStart.x, pStart.y);
      ctx.lineTo(pEnd.x, pEnd.y);
      ctx.stroke();
    }

    // Draw 3D Axes
    const origin = project(0, 0, 0);
    const xAxis = project(maxDistanceX * 1.15, 0, 0);
    const yAxis = project(0, maxHeight * 1.25, 0);
    const zAxis = project(0, 0, maxDistanceX * 0.35);

    // X Axis - Distance (Sky)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(origin.x, origin.y);
    ctx.lineTo(xAxis.x, xAxis.y);
    ctx.stroke();

    // Y Axis - Altitude (Purple)
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(origin.x, origin.y);
    ctx.lineTo(yAxis.x, yAxis.y);
    ctx.stroke();

    // Z Axis - Lateral (Amber/Slate)
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(origin.x, origin.y);
    ctx.lineTo(zAxis.x, zAxis.y);
    ctx.stroke();

    // Axes Labels
    ctx.font = 'bold 9px monospace';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('Eje X (Alcance)', xAxis.x + 5, xAxis.y);
    ctx.fillStyle = '#c084fc';
    ctx.fillText('Eje Y (Altitud)', yAxis.x - 20, yAxis.y - 8);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('Eje Z (Viento)', zAxis.x + 5, zAxis.y + 5);

    // Get current simulation step based on timeline currentTime
    const currentStepIndex = data.findIndex(d => d.time >= currentTime);
    const activeStep = currentStepIndex !== -1 ? data[currentStepIndex] : data[data.length - 1];

    if (data.length > 0) {
      // 1. Draw Full Trajectory Path (In 3D)
      ctx.beginPath();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.4)'; // semi-transparent full trajectory
      
      data.forEach((step, idx) => {
        const xCoord = step.distanceX ?? 0;
        const yCoord = step.height;
        const zCoord = step.distanceZ ?? 0;

        const pt = project(xCoord, yCoord, zCoord);
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();

      // 2. Draw Active/Traveled Path (Solid Neon line)
      if (currentTime > 0) {
        ctx.beginPath();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#a855f7'; // purple solid
        
        const activeSteps = data.filter(d => d.time <= currentTime);
        activeSteps.forEach((step, idx) => {
          const xCoord = step.distanceX ?? 0;
          const yCoord = step.height;
          const zCoord = step.distanceZ ?? 0;
          const pt = project(xCoord, yCoord, zCoord);
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();
      }

      // 3. Draw Projected Shadow on the Ground (Y=0)
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.6)';
      ctx.setLineDash([4, 4]);
      data.forEach((step, idx) => {
        const xCoord = step.distanceX ?? 0;
        const zCoord = step.distanceZ ?? 0;
        const pt = project(xCoord, 0, zCoord);
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();
      ctx.setLineDash([]); // Reset line dash

      // 4. Draw Apogee Reference Dot and Indicator
      if (apogeeStep) {
        const zApogee = apogeeStep.distanceZ ?? 0;
        const ptApogee = project(apogeeStep.distanceX, apogeeStep.height, zApogee);
        const ptApogeeGround = project(apogeeStep.distanceX, 0, zApogee);

        // Vertical projection line from ground to apogee
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ptApogeeGround.x, ptApogeeGround.y);
        ctx.lineTo(ptApogee.x, ptApogee.y);
        ctx.stroke();

        // Marker dot
        ctx.fillStyle = '#c084fc';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(ptApogee.x, ptApogee.y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Label
        ctx.fillStyle = '#d8b4fe';
        ctx.font = '9px monospace';
        ctx.fillText(`Apogeo: ${apogeeStep.height.toFixed(1)}m`, ptApogee.x - 30, ptApogee.y - 10);
      }

      // 5. Draw Touchdown Marker
      const finalStep = data[data.length - 1];
      if (finalStep) {
        const zFinal = finalStep.distanceZ ?? 0;
        const ptFinal = project(finalStep.distanceX, 0, zFinal);

        ctx.fillStyle = '#f43f5e';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(ptFinal.x, ptFinal.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fda4af';
        ctx.fillText(`Caída: ${(finalStep.distanceX ?? 0).toFixed(1)}m`, ptFinal.x - 20, ptFinal.y + 14);
      }

      // 6. Draw Simulated 3D Rocket at Current step position
      if (activeStep) {
        const rX = activeStep.distanceX ?? 0;
        const rY = activeStep.height;
        const rZ = activeStep.distanceZ ?? 0;
        
        const ptRocket = project(rX, rY, rZ);
        const ptShadow = project(rX, 0, rZ);

        // Line connecting rocket to its ground shadow
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(ptShadow.x, ptShadow.y);
        ctx.lineTo(ptRocket.x, ptRocket.y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Ground shadow dot
        ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
        ctx.beginPath();
        ctx.arc(ptShadow.x, ptShadow.y, 5, 0, Math.PI * 2);
        ctx.fill();

        // Engine water expulsion particles (if activeStep has thrust)
        if (activeStep.thrust > 0) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
          ctx.lineWidth = 2;
          // Expulsion lines pointing backwards
          // We can calculate the direction of the rocket
          const angleRad = (launchAngle * Math.PI) / 180;
          const thrustDirX = -Math.cos(angleRad) * 12;
          const thrustDirY = -Math.sin(angleRad) * 12;

          for (let p = 0; p < 6; p++) {
            const rxRand = (Math.random() - 0.5) * 6;
            const ryRand = (Math.random() - 0.5) * 6;
            ctx.beginPath();
            ctx.moveTo(ptRocket.x, ptRocket.y);
            ctx.lineTo(
              ptRocket.x + thrustDirX + rxRand,
              ptRocket.y - thrustDirY + ryRand
            );
            ctx.stroke();
          }

          // Glow bubble around rocket
          const grad = ctx.createRadialGradient(ptRocket.x, ptRocket.y, 2, ptRocket.x, ptRocket.y, 14);
          grad.addColorStop(0, 'rgba(56, 189, 248, 0.5)');
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(ptRocket.x, ptRocket.y, 14, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw Custom 3D Rocket Body (Stylized micro SVG/Vector drawn in canvas)
        ctx.save();
        ctx.translate(ptRocket.x, ptRocket.y);

        // Rotate rocket body to face flight velocity vector
        // Calculate tangent vector
        let angleOfFlight = (launchAngle * Math.PI) / 180;
        const currentIdx = data.findIndex(d => d.time >= currentTime);
        if (currentIdx > 1 && currentIdx < data.length) {
          const sPrev = data[currentIdx - 1];
          const sCurr = data[currentIdx];
          const dx = (sCurr.distanceX ?? 0) - (sPrev.distanceX ?? 0);
          const dy = sCurr.height - sPrev.height;
          if (dx !== 0 || dy !== 0) {
            angleOfFlight = Math.atan2(dy, dx);
          }
        }
        
        // Canvas coordinate system is inverted in Y
        ctx.rotate(-angleOfFlight + Math.PI / 2);

        // Draw rocket shape
        // Nose Cone (Ogiva style)
        ctx.fillStyle = '#38bdf8'; // Sky blue nose
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.quadraticCurveTo(4, -4, 3, 0);
        ctx.lineTo(-3, 0);
        ctx.quadraticCurveTo(-4, -4, 0, -12);
        ctx.fill();

        // Rocket Tank (Glassy container representation)
        ctx.fillStyle = activeStep.massWater > 0 ? 'rgba(56, 189, 248, 0.8)' : 'rgba(255,255,255,0.15)';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.rect(-3, 0, 6, 12);
        ctx.fill();
        ctx.stroke();

        // Water level line inside rocket container
        if (activeStep.massWater > 0) {
          ctx.fillStyle = 'rgba(56, 189, 248, 0.9)';
          const waterPct = activeStep.massWater / (apogeeStep.massWater || 1);
          const waterHeight = Math.min(12, 12 * waterPct);
          ctx.beginPath();
          ctx.rect(-3, 12 - waterHeight, 6, waterHeight);
          ctx.fill();
        }

        // Rocket Fins / Nozzle
        ctx.fillStyle = '#ef4444'; // Red fins
        ctx.beginPath();
        ctx.moveTo(-3, 8);
        ctx.lineTo(-7, 13);
        ctx.lineTo(-3, 11);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(3, 8);
        ctx.lineTo(7, 13);
        ctx.lineTo(3, 11);
        ctx.fill();

        ctx.restore();
      }
    }
  }, [yaw, pitch, zoom, currentTime, data, launchAngle, autoRotate, apogeeStep, maxDistanceX, maxHeight]);

  return (
    <div className="bg-[#0c1425] border border-slate-800 rounded-xl p-5 shadow-xl flex flex-col h-full" id="flight-isometric-3d">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-4">
        <div>
          <h4 className="text-base font-bold font-display text-white flex items-center gap-2">
            <Rotate3d className="w-5 h-5 text-sky-400" />
            Vuelo en Espacio Tridimensional (Vista Isométrica)
          </h4>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Arrastra el canvas con el mouse para rotar en órbita y analizar el vuelo del cohete.
          </p>
        </div>

        {/* Auto Rotation control */}
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border transition-all ${
            autoRotate
              ? 'bg-sky-500/20 text-sky-400 border-sky-500/30'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
          title="Rota la cámara automáticamente alrededor del cohete"
        >
          <Compass className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
          <span>Giro Auto</span>
        </button>
      </div>

      {/* Render Canvas Container with 3D projection */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className="relative w-full h-[280px] bg-slate-950/70 border border-slate-800/80 rounded-xl overflow-hidden cursor-grab active:cursor-grabbing"
      >
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Floating Telemetry Box */}
        <div className="absolute top-3 left-3 bg-slate-900/90 border border-slate-800 p-2.5 rounded-lg text-[10px] font-mono text-slate-300 space-y-1 shadow-lg pointer-events-none min-w-[140px]">
          <span className="text-sky-400 font-bold uppercase block text-[9px] mb-1">Telemetría 3D</span>
          {currentTime > 0 ? (
            <>
              <div>Tiempo: <span className="text-white font-bold">{currentTime.toFixed(2)}s</span></div>
              {data.length > 0 && (
                <>
                  <div>Alcance X: <span className="text-sky-300 font-bold">{(data.find(d => d.time >= currentTime)?.distanceX ?? 0).toFixed(1)}m</span></div>
                  <div>Altitud Y: <span className="text-purple-300 font-bold">{(data.find(d => d.time >= currentTime)?.height ?? 0).toFixed(1)}m</span></div>
                  <div>Velocidad: <span className="text-emerald-400 font-bold">{((data.find(d => d.time >= currentTime)?.velocity ?? 0) * 3.6).toFixed(0)} km/h</span></div>
                  <div className="flex items-center gap-1 mt-1 text-[9px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span>Etapa {(data.find(d => d.time >= currentTime)?.stage ?? 1)}</span>
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="text-slate-400 italic">Listo para lanzamiento</div>
          )}
        </div>

        {/* Orbit Angles Indicators */}
        <div className="absolute bottom-3 right-3 bg-slate-950/80 border border-slate-800 px-2 py-1 rounded text-[9px] font-mono text-slate-400 pointer-events-none">
          Azimut: {yaw.toFixed(0)}° • Altitud: {pitch.toFixed(0)}°
        </div>
      </div>

      {/* Interactive Controls Bar */}
      <div className="mt-4 space-y-3">
        {/* Scrubber Timeline */}
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 w-8 text-right">0.00s</span>
          <input
            type="range"
            min="0"
            max={maxTime}
            step="0.01"
            value={currentTime}
            onChange={(e) => {
              setCurrentTime(parseFloat(e.target.value));
              setIsPlaying(false);
            }}
            className="flex-1 accent-sky-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
          <span className="text-[10px] font-mono font-bold text-sky-400 w-10">{currentTime.toFixed(2)}s</span>
        </div>

        {/* Playback Button Actions & Zoom Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/40 p-2.5 rounded-xl border border-slate-850">
          <div className="flex items-center gap-1.5">
            {/* Play/Pause Button */}
            <button
              onClick={() => {
                if (currentTime >= maxTime) {
                  setCurrentTime(0);
                }
                setIsPlaying(!isPlaying);
              }}
              className={`p-2.5 rounded-xl cursor-pointer transition-all ${
                isPlaying 
                  ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-[0_0_8px_rgba(245,158,11,0.2)]' 
                  : 'bg-sky-600 hover:bg-sky-500 text-white shadow-[0_0_8px_rgba(56,189,248,0.2)]'
              }`}
              title={isPlaying ? 'Pausar simulación' : 'Iniciar reproducción animada'}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            </button>

            {/* Restart Button */}
            <button
              onClick={() => {
                setCurrentTime(0);
                setIsPlaying(false);
              }}
              className="p-2.5 rounded-xl bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-800 cursor-pointer transition-colors"
              title="Reiniciar reproducción"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Playback speed selector */}
            <div className="flex rounded-lg overflow-hidden border border-slate-800 ml-1">
              {([0.5, 1, 2] as const).map((speed) => (
                <button
                  key={speed}
                  onClick={() => setPlaybackSpeed(speed)}
                  className={`px-2 py-1 text-[10px] font-mono font-bold transition-all cursor-pointer ${
                    playbackSpeed === speed
                      ? 'bg-sky-500/20 text-sky-400 font-bold border-r border-slate-800 last:border-0'
                      : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border-r border-slate-800 last:border-0'
                  }`}
                >
                  {speed}x
                </button>
              ))}
            </div>
          </div>

          {/* Zoom Orbit slider control */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-400 font-mono">Zoom:</span>
            <input
              type="range"
              min="0.5"
              max="2.0"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="w-20 accent-sky-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
            />
            <button
              onClick={() => {
                setYaw(35);
                setPitch(25);
                setZoom(1);
                setAutoRotate(false);
              }}
              className="p-1 rounded bg-slate-900 border border-slate-800 text-[9px] text-slate-400 hover:text-slate-200 cursor-pointer font-bold"
              title="Restablecer vista por defecto"
            >
              Resetear Cámara
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
