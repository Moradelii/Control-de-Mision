import { RocketConfig, SimulationStep } from '../types';
import { calculateGeometry, getCd, getShapeLabel } from '../physics';

/**
 * Exporta los datos de simulación y parámetros del cohete a formato CSV
 */
export function exportToCSV(config: RocketConfig, data: SimulationStep[]) {
  const geometry = calculateGeometry(config.circumference, config.height);
  
  const pInitialGaugePa = config.pressurePSI * 6894.757;
  const vEscapeMs = Math.sqrt((2 * pInitialGaugePa) / 1000);
  const vEscapeKmh = vEscapeMs * 3.6;

  const areaNozzle = Math.PI * Math.pow(0.0105, 2);
  const empujeInicialN = 2 * pInitialGaugePa * areaNozzle;

  const vWaterLiters = geometry.volumeLiters * (config.waterPercentage / 100);
  const mWaterKg = vWaterLiters;
  const mStructureKg = 0.05 * geometry.volumeLiters * config.stages;
  const mTotalKg = mStructureKg + mWaterKg;
  const pesoInicialN = mTotalKg * 9.81;
  const thrustToWeightRatio = empujeInicialN / pesoInicialN;

  const angleRad = ((config.launchAngle ?? 45) * Math.PI) / 180;
  const alcanceTeorico = (Math.pow(vEscapeMs, 2) * Math.sin(2 * angleRad)) / 9.81;

  // Construir contenido CSV
  let csvContent = "\uFEFF"; // BOM para soportar acentos en Excel
  csvContent += "=== CONFIGURACIÓN DE LA MISIÓN ===\n";
  csvContent += `Equipo Científico,${config.teamName}\n`;
  csvContent += `Nombre del Cohete,${config.rocketName}\n`;
  csvContent += `Circunferencia Botella (cm),${config.circumference}\n`;
  csvContent += `Altura Botella (cm),${config.height}\n`;
  csvContent += `Volumen Total Botella (L),${geometry.volumeLiters.toFixed(3)}\n`;
  csvContent += `Número de Etapas,${config.stages}\n`;
  csvContent += `Porcentaje de Agua (%),${config.waterPercentage}%\n`;
  csvContent += `Volumen de Agua (ml),${(vWaterLiters * 1000).toFixed(0)}\n`;
  csvContent += `Presión de Aire Inicial (PSI),${config.pressurePSI}\n`;
  csvContent += `Ángulo de Lanzamiento (°),${config.launchAngle ?? 45}°\n`;
  csvContent += `Aerodinámica Punta,${getShapeLabel(config.shape)}\n`;
  csvContent += `Coeficiente de Arrastre (Cd),${getCd(config.shape)}\n\n`;

  csvContent += "=== RESULTADOS DE SIMULACIÓN ===\n";
  const maxH = Math.max(...data.map(d => d.height));
  const maxHTime = data.find(d => d.height === maxH)?.time || 0;
  csvContent += `Apogeo Máximo (Y) (m),${maxH.toFixed(2)}\n`;
  csvContent += `Alcance Horizontal Máximo (X) (Teórico) (m),${alcanceTeorico.toFixed(2)}\n`;
  csvContent += `Tiempo al Apogeo (s),${maxHTime.toFixed(2)}\n`;
  csvContent += `Velocidad de Escape Inicial (km/h),${vEscapeKmh.toFixed(1)}\n`;
  csvContent += `Empuje Inicial Máximo (N),${empujeInicialN.toFixed(1)}\n`;
  csvContent += `Relación Empuje/Peso,${thrustToWeightRatio.toFixed(2)}\n\n`;

  csvContent += "=== DATOS DE TELEMETRÍA SEGUNDO A SEGUNDO ===\n";
  csvContent += "Tiempo (s),Altura (m),Alcance Horizontal (m),Velocidad (m/s),Velocidad (km/h),Presion (PSI),Empuje (N),Masa Agua (kg)\n";
  
  data.forEach(step => {
    csvContent += `${step.time},${step.height},${step.distanceX ?? 0},${step.velocity},${(step.velocity * 3.6).toFixed(2)},${step.pressurePSI},${step.thrust},${step.massWater}\n`;
  });

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `reporte_vuelo_${config.rocketName.trim().replace(/\s+/g, '_')}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Abre una ventana imprimible estructurada como Reporte Científico listo para guardarse como PDF
 */
export function exportToPDF(config: RocketConfig, data: SimulationStep[]) {
  const geometry = calculateGeometry(config.circumference, config.height);
  
  const pInitialGaugePa = config.pressurePSI * 6894.757;
  const vEscapeMs = Math.sqrt((2 * pInitialGaugePa) / 1000);
  const vEscapeKmh = vEscapeMs * 3.6;

  const areaNozzle = Math.PI * Math.pow(0.0105, 2);
  const empujeInicialN = 2 * pInitialGaugePa * areaNozzle;

  const vWaterLiters = geometry.volumeLiters * (config.waterPercentage / 100);
  const mWaterKg = vWaterLiters;
  const mStructureKg = 0.05 * geometry.volumeLiters * config.stages;
  const mTotalKg = mStructureKg + mWaterKg;
  const pesoInicialN = mTotalKg * 9.81;
  const thrustToWeightRatio = empujeInicialN / pesoInicialN;

  const angleRad = ((config.launchAngle ?? 45) * Math.PI) / 180;
  const alcanceTeorico = (Math.pow(vEscapeMs, 2) * Math.sin(2 * angleRad)) / 9.81;

  const maxH = Math.max(...data.map(d => d.height));
  const maxHStep = data.find(d => d.height === maxH) || { time: 0 };

  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Por favor habilita las ventanas emergentes (popups) para descargar el reporte en PDF.");
    return;
  }

  const html = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Reporte Científico de Vuelo - ${config.rocketName}</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          color: #0f172a;
          line-height: 1.5;
          margin: 40px;
          background-color: #ffffff;
        }
        .header {
          border-bottom: 3px solid #2563eb;
          padding-bottom: 16px;
          margin-bottom: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .header h1 {
          margin: 0;
          color: #1e3a8a;
          font-size: 24px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .header .badge {
          background-color: #dbeafe;
          color: #1e40af;
          padding: 6px 14px;
          border-radius: 99px;
          font-weight: bold;
          font-size: 13px;
        }
        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 24px;
        }
        .card {
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 18px;
          background-color: #f8fafc;
        }
        .card h3 {
          margin-top: 0;
          margin-bottom: 12px;
          color: #1e3a8a;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 6px;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .card-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          font-size: 13px;
        }
        .card-row span:first-child {
          color: #475569;
          font-weight: 500;
        }
        .card-row span:last-child {
          font-weight: bold;
          color: #0f172a;
        }
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }
        .metric-box {
          background-color: #2563eb;
          color: white;
          padding: 16px;
          border-radius: 12px;
          text-align: center;
        }
        .metric-box .val {
          font-size: 22px;
          font-weight: 800;
          margin-bottom: 2px;
        }
        .metric-box .label {
          font-size: 10px;
          text-transform: uppercase;
          opacity: 0.9;
          letter-spacing: 0.5px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 16px;
          font-size: 11px;
        }
        th, td {
          border: 1px solid #cbd5e1;
          padding: 6px 10px;
          text-align: left;
        }
        th {
          background-color: #f1f5f9;
          color: #1e293b;
          font-weight: bold;
          text-transform: uppercase;
        }
        tr:nth-child(even) {
          background-color: #f8fafc;
        }
        .formulas {
          margin-top: 24px;
          font-size: 12px;
          color: #475569;
          border-top: 1px solid #e2e8f0;
          padding-top: 12px;
        }
        .formulas h3 {
          margin-top: 0;
          color: #1e3a8a;
          font-size: 14px;
          text-transform: uppercase;
        }
        .footer {
          text-align: center;
          margin-top: 40px;
          font-size: 11px;
          color: #64748b;
          border-top: 1px solid #e2e8f0;
          padding-top: 12px;
        }
        @media print {
          body { margin: 15px; }
          .no-print { display: none; }
          .page-break { page-break-before: always; }
        }
        .btn-print {
          background-color: #2563eb;
          color: white;
          border: none;
          padding: 8px 16px;
          font-size: 13px;
          font-weight: bold;
          border-radius: 6px;
          cursor: pointer;
          margin-bottom: 16px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .btn-print:hover {
          background-color: #1d4ed8;
        }
      </style>
    </head>
    <body>
      <div class="no-print" style="text-align: right;">
        <button class="btn-print" onclick="window.print()">🖨️ Imprimir / Guardar PDF</button>
      </div>

      <div class="header">
        <div>
          <h1>Reporte Científico de Lanzamiento</h1>
          <div style="color: #64748b; font-size: 13px; margin-top: 2px;">Simulador de Cohetes de Agua de Alta Precisión STEM</div>
        </div>
        <div class="badge">Equipo: ${config.teamName}</div>
      </div>

      <div class="metrics-grid">
        <div class="metric-box">
          <div class="val">${maxH.toFixed(2)} m</div>
          <div class="label">Apogeo Máximo (Y)</div>
        </div>
        <div class="metric-box" style="background-color: #eab308;">
          <div class="val">${alcanceTeorico.toFixed(2)} m</div>
          <div class="label">Alcance Horizontal (X)</div>
        </div>
        <div class="metric-box" style="background-color: #7c3aed;">
          <div class="val">${vEscapeKmh.toFixed(1)} km/h</div>
          <div class="label">Velocidad de Escape</div>
        </div>
        <div class="metric-box" style="background-color: #059669;">
          <div class="val">${thrustToWeightRatio.toFixed(2)}</div>
          <div class="label">Relación Empuje/Peso</div>
        </div>
      </div>

      <div class="grid">
        <div class="card">
          <h3>Configuración del Prototipo (${config.rocketName})</h3>
          <div class="card-row"><span>Etapas de Propulsión</span><span>${config.stages} etapa${config.stages > 1 ? 's' : ''}</span></div>
          <div class="card-row"><span>Circunferencia Botella</span><span>${config.circumference} cm</span></div>
          <div class="card-row"><span>Altura Botella</span><span>${config.height} cm</span></div>
          <div class="card-row"><span>Volumen Útil Botella</span><span>${geometry.volumeLiters.toFixed(2)} Litros</span></div>
          <div class="card-row"><span>Carga de Agua</span><span>${config.waterPercentage}% (${(vWaterLiters * 1000).toFixed(0)} ml)</span></div>
          <div class="card-row"><span>Presión de Inflado</span><span>${config.pressurePSI} PSI</span></div>
          <div class="card-row"><span>Ángulo de Lanzamiento</span><span>${config.launchAngle ?? 45}°</span></div>
          <div class="card-row"><span>Perfil Aerodinámico (Punta)</span><span>${getShapeLabel(config.shape)}</span></div>
          <div class="card-row"><span>Coeficiente de Arrastre (Cd)</span><span>${getCd(config.shape)}</span></div>
        </div>

        <div class="card">
          <h3>Física y Balística Estimada</h3>
          <div class="card-row"><span>Masa Seca (Estructura)</span><span>${mStructureKg.toFixed(3)} kg</span></div>
          <div class="card-row"><span>Masa Húmeda (Agua inicial)</span><span>${mWaterKg.toFixed(3)} kg</span></div>
          <div class="card-row"><span>Masa Total Despegue</span><span>${mTotalKg.toFixed(3)} kg</span></div>
          <div class="card-row"><span>Fuerza de Empuje Inicial</span><span>${empujeInicialN.toFixed(1)} N</span></div>
          <div class="card-row"><span>Tiempo de Apogeo</span><span>${maxHStep.time.toFixed(2)} s</span></div>
          <div class="card-row"><span>Calibración de Agua</span><span>${config.waterPercentage >= 30 && config.waterPercentage <= 40 ? '¡Óptima! (Relación perfecta)' : 'Subóptima (Ver semáforo de alertas)'}</span></div>
        </div>
      </div>

      <div class="formulas">
        <h3>Leyes Científicas del Vuelo</h3>
        <p><strong>1. Acción y Reacción (Newton):</strong> El aire comprimido expulsa el agua hacia el suelo (Acción), generando una fuerza ascendente igual y opuesta (Empuje) sobre el cohete (Reacción).</p>
        <p><strong>2. Conservación de la Energía (Bernoulli) y Balística Vectorial:</strong> La velocidad inicial del agua eyectada depende de la presión de aire manométrica: <em style="font-family: serif;">v = &radic;(2P / &rho;)</em>. Esta velocidad se descompone en <em style="font-family: serif;">v<sub>x</sub> = v &middot; cos(&theta;)</em> y <em style="font-family: serif;">v<sub>y</sub> = v &middot; sin(&theta;)</em> según el ángulo de inclinación <em style="font-family: serif;">&theta;</em>.</p>
        <p><strong>3. Termodinámica Adiabática:</strong> A medida que el agua sale, el aire atrapado se expande rápidamente sin intercambiar calor con el entorno, siguiendo la ley adiabática: <em style="font-family: serif;">P<sub>1</sub>V<sub>1</sub><sup>&gamma;</sup> = P<sub>2</sub>V<sub>2</sub><sup>&gamma;</sup></em> (con &gamma; = 1.4).</p>
        <p><strong>4. Resistencia Aerodinámica (Drag):</strong> La fuerza de rozamiento que frena el ascenso es <em style="font-family: serif;">F<sub>D</sub> = 0.5 &middot; &rho;<sub>aire</sub> &middot; v<sup>2</sup> &middot; C<sub>d</sub> &middot; A</em>, donde <em style="font-family: serif;">C<sub>d</sub></em> es el coeficiente de rozamiento de la punta.</p>
      </div>

      <div class="page-break"></div>

      <h3 style="color: #1e3a8a; border-bottom: 2px solid #2563eb; padding-bottom: 6px; margin-top: 20px;">Muestras de Telemetría Registradas</h3>
      <p style="font-size: 12px; color: #475569;">Puntos tomados a intervalos de 0.1 segundos durante el vuelo del prototipo:</p>
      <table>
        <thead>
          <tr>
            <th>Tiempo (s)</th>
            <th>Altura Y (m)</th>
            <th>Alcance X (m)</th>
            <th>Velocidad (m/s)</th>
            <th>Velocidad (km/h)</th>
            <th>Presión (PSI)</th>
            <th>Empuje (N)</th>
            <th>Masa Agua (kg)</th>
          </tr>
        </thead>
        <tbody>
          ${data.filter((_, idx) => idx % 10 === 0 && idx <= 250).map(step => `
            <tr>
              <td>${step.time.toFixed(2)}s</td>
              <td>${step.height.toFixed(2)}m</td>
              <td>${(step.distanceX ?? 0).toFixed(2)}m</td>
              <td>${step.velocity.toFixed(2)} m/s</td>
              <td>${(step.velocity * 3.6).toFixed(1)} km/h</td>
              <td>${step.pressurePSI.toFixed(1)} PSI</td>
              <td>${step.thrust.toFixed(1)} N</td>
              <td>${step.massWater.toFixed(3)} kg</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="footer">
        © 2026 Plataforma Escolar de Cohetes de Agua STEM • Control de Misión • Reporte impreso el ${new Date().toLocaleDateString()}
      </div>
    </body>
    </html>
  `;
  printWindow.document.write(html);
  printWindow.document.close();
}
