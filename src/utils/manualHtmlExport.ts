/**
 * Genera y abre una ventana imprimible estructurada con las 24 páginas numeradas del
 * Manual Control de Misión v2.4, optimizada en FONDO BLANCO para "Guardar como PDF" e impresión de alta calidad.
 */
export function openManual24PagesHTML() {
  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    alert("Por favor habilita las ventanas emergentes (popups) en tu navegador para abrir el Manual de 24 Páginas.");
    return;
  }

  const pagesContent = [
    // PÁGINA 1: PORTADA
    `
    <div class="page" id="page-1">
      <div class="header-strip">
        <span class="badge-stem">PROGRAMA CIENTÍFICO Y DIDÁCTICO STEM 2026</span>
        <span class="doc-id">DOC-REF: CM-2026-v2.4</span>
      </div>

      <div class="hero-section">
        <div class="sub-badge">🚀 MANUAL OFICIAL DE USUARIO Y GUÍA METODOLÓGICA</div>
        <h1 class="main-title">CONTROL DE MISIÓN <span class="highlight">v2.4</span></h1>
        <p class="subtitle">Calculadora Científica y Simulador Físico-Matemático de Cohetes de Agua de Alta Precisión. Guía completa de experimentación, telemetría y prácticas de campo escolares.</p>
      </div>

      <div class="card-box shadow-box">
        <div class="card-header">
          <span>📊 PANEL PRINCIPAL DE TELEMETRÍA Y SIMULACIÓN DE VUELO</span>
          <span class="status-online">ESTADO: NOMINAL</span>
        </div>
        <div class="metrics-3col">
          <div class="m-card bg-sky-light">
            <div class="m-label">APOGEO MÁXIMO</div>
            <div class="m-val sky">98.6 m</div>
            <div class="m-sub">↑ +14% vs Teórico</div>
          </div>
          <div class="m-card bg-purple-light">
            <div class="m-label">VELOCIDAD ESCAPE</div>
            <div class="m-val purple">310.4 km/h</div>
            <div class="m-sub">86.2 m/s</div>
          </div>
          <div class="m-card bg-amber-light">
            <div class="m-label">EMPUJE MÁXIMO</div>
            <div class="m-val amber">324.8 N</div>
            <div class="m-sub">Etapa 1 Hidrodinámica</div>
          </div>
        </div>

        <div class="svg-container">
          <svg viewBox="0 0 500 120" style="width:100%; height:110px;">
            <defs>
              <linearGradient id="gradPath1" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#0284c7"/>
                <stop offset="50%" stop-color="#7e22ce"/>
                <stop offset="100%" stop-color="#0284c7"/>
              </linearGradient>
              <linearGradient id="gradFill1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0284c7" stop-opacity="0.2"/>
                <stop offset="100%" stop-color="#0284c7" stop-opacity="0.0"/>
              </linearGradient>
            </defs>
            <path d="M 10,110 Q 180,10 320,30 T 490,110" fill="none" stroke="url(#gradPath1)" stroke-width="3"/>
            <path d="M 10,110 Q 180,10 320,30 T 490,110 L 490,120 L 10,120 Z" fill="url(#gradFill1)"/>
            <circle cx="180" cy="10" r="5" fill="#7e22ce"/>
            <text x="190" y="15" fill="#0f172a" font-size="11" font-family="sans-serif" font-weight="bold">Apogeo Máximo (t=3.8s, y=98.6m)</text>
          </svg>
        </div>
      </div>

      <div class="tech-sheet">
        <div class="sheet-title">FICHA TÉCNICA DEL SOFTWARE Y MATERIAL DIDÁCTICO</div>
        <div class="sheet-grid">
          <div><strong>Software:</strong> Control de Misión (Simulador Aeroespacial)</div>
          <div><strong>Versión:</strong> v2.4 (Edición Especial STEM 2026)</div>
          <div><strong>Editorial & Edición:</strong> Mora-Grafic's Studio</div>
          <div><strong>Destinatarios:</strong> Escuelas, Semilleros y Clubes STEM</div>
        </div>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 1 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 2: ÍNDICE GENERAL Y RESUMEN
    `
    <div class="page" id="page-2">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">ÍNDICE GENERAL Y ESTRUCTURA DEL MANUAL</span>
      </div>

      <h2 class="sec-title">📖 Índice Temático Estructurado (24 Páginas)</h2>
      <p class="p-text-sm" style="margin-bottom: 12px; color: #0284c7; font-weight: 600;">👉 Haz clic en cualquier tema para navegar interactivamente a la página correspondiente:</p>

      <div class="index-grid">
        <a href="#page-1" class="index-item"><span class="idx-num">1</span><span>Portada de Control de Misión v2.4 y Ficha Técnica</span></a>
        <a href="#page-2" class="index-item"><span class="idx-num">2</span><span>Índice General y Resumen Ejecutivo del Programa</span></a>
        <a href="#page-3" class="index-item"><span class="idx-num">3</span><span>Marco Pedagógico STEM (Ciencia, Tecnología, Ing., Mat.)</span></a>
        <a href="#page-4" class="index-item"><span class="idx-num">4</span><span>Física del Vuelo: Leyes de Newton y Propulsión</span></a>
        <a href="#page-5" class="index-item"><span class="idx-num">5</span><span>Mecánica de Fluidos: Ecuación de Bernoulli y Caudal</span></a>
        <a href="#page-6" class="index-item"><span class="idx-num">6</span><span>Resistencia Aerodinámica: Coeficiente de Arrastre (Cd)</span></a>
        <a href="#page-7" class="index-item"><span class="idx-num">7</span><span>Criterios de Estabilidad Aerodinámica (CoM vs CoP)</span></a>
        <a href="#page-8" class="index-item"><span class="idx-num">8</span><span>Guía del Panel de Configuración de Misión</span></a>
        <a href="#page-9" class="index-item"><span class="idx-num">9</span><span>Módulo de Selección de Envases Comercial PET (1L - 3L)</span></a>
        <a href="#page-10" class="index-item"><span class="idx-num">10</span><span>Protocolo Estricto de Seguridad Escolar en Campo</span></a>
        <a href="#page-11" class="index-item"><span class="idx-num">11</span><span>Guía de Construcción - Fase 1: Materiales</span></a>
        <a href="#page-12" class="index-item"><span class="idx-num">12</span><span>Guía de Construcción - Fase 2: Ojiva y Aletas (Fins)</span></a>
        <a href="#page-13" class="index-item"><span class="idx-num">13</span><span>Guía de Construcción - Fase 3: Válvula y Estanqueidad</span></a>
        <a href="#page-14" class="index-item"><span class="idx-num">14</span><span>Telemetría en Tiempo Real y Semáforo de Estado</span></a>
        <a href="#page-15" class="index-item"><span class="idx-num">15</span><span>Análisis de Gráficos: Trayectoria 2D Parabólica</span></a>
        <a href="#page-16" class="index-item"><span class="idx-num">16</span><span>Análisis de Gráficos: Presión y Empuje (TSi)</span></a>
        <a href="#page-17" class="index-item"><span class="idx-num">17</span><span>Análisis de Gráficos: Masa y Decaimiento Térmico</span></a>
        <a href="#page-18" class="index-item"><span class="idx-num">18</span><span>Simulador 3D Interactivo y Entorno de Vuelo</span></a>
        <a href="#page-19" class="index-item"><span class="idx-num">19</span><span>Práctica de Campo #1: Ángulo vs. Alcance Horizontal</span></a>
        <a href="#page-20" class="index-item"><span class="idx-num">20</span><span>Práctica de Campo #2: Fracción de Agua vs. Apogeo</span></a>
        <a href="#page-21" class="index-item"><span class="idx-num">21</span><span>Módulo Docente y Rúbrica de Evaluación STEM</span></a>
        <a href="#page-22" class="index-item"><span class="idx-num">22</span><span>Cálculo de Error Porcentual (Modelo vs. Realidad)</span></a>
        <a href="#page-23" class="index-item"><span class="idx-num">23</span><span>Solución de Problemas Frecuentes (FAQ)</span></a>
        <a href="#page-24" class="index-item"><span class="idx-num">24</span><span>Glosario Aeroespacial, Licencia y Certificado STEM</span></a>
      </div>

      <div class="card-box mt-20">
        <div class="card-title text-sky">💡 RESUMEN EJECUTIVO</div>
        <p class="p-text">
          Este manual de 24 páginas proporciona a docentes y estudiantes un marco conceptual y práctico para llevar el experimento clásico de cohetes de agua a un nivel de ingeniería avanzado. Integra simulaciones matemáticas en tiempo real con pruebas físicas en campo.
        </p>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 2 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 3: MARCO PEDAGÓGICO STEM
    `
    <div class="page" id="page-3">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">MARCO PEDAGÓGICO STEM INTEGRADO</span>
      </div>

      <h2 class="sec-title">🔬 1. Fundamentos Pedagógicos STEM</h2>
      <p class="p-text">El proyecto Control de Misión convierte la física de cohetes de agua en un laboratorio multidisciplinario que conecta cuatro pilares fundamentales del aprendizaje:</p>

      <div class="grid-2col">
        <div class="stem-card border-sky">
          <div class="stem-head sky">🔬 CIENCIA (PHYSICS)</div>
          <p>Mecánica de fluidos, expansión adiabática de gases ideales, termodinámica de toberas, fuerzas aerodinámicas y leyes de conservación de energía y momentum.</p>
        </div>
        <div class="stem-card border-purple">
          <div class="stem-head purple">💻 TECNOLOGÍA</div>
          <p>Uso de acelerómetros, sensores barométricos, simulación numérica con integración por pasos de tiempo e interfaces de usuario tipo NASA/SpaceX.</p>
        </div>
        <div class="stem-card border-amber">
          <div class="stem-head amber">🛠️ INGENIERÍA</div>
          <p>Diseño CAD/CAM, prototipado de ojivas aerodinámicas, optimización del centro de gravedad vs centro de presión y pruebas de presión segura.</p>
        </div>
        <div class="stem-card border-emerald">
          <div class="stem-head emerald">📐 MATEMÁTICAS</div>
          <p>Descomposición vectorial, ecuaciones diferenciales de segundo orden, cálculo trigonométrico del alcance y análisis de error porcentual relativo.</p>
        </div>
      </div>

      <div class="card-box mt-20">
        <div class="card-title text-emerald">🎯 COMPETENCIAS BÁSICAS A EVALUAR</div>
        <ul class="bullet-list">
          <li>Formulación y contraste de hipótesis físicas mediante recolección de datos de campo.</li>
          <li>Comprensión intuitiva y cuantitativa del empuje reactivo hidrodinámico vs neumático.</li>
          <li>Aplicación de medidas de seguridad industrial en experiencias científicas grupales.</li>
        </ul>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 3 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 4: FÍSICA - LEYES DE NEWTON
    `
    <div class="page" id="page-4">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">FÍSICA DEL VUELO: LEYES DE NEWTON</span>
      </div>

      <h2 class="sec-title">🚀 2. Tercera Ley de Newton (Acción y Reacción)</h2>
      <p class="p-text">La aceleración inicial de un cohete de agua es la demostración directa del Principio de Conservación de la Cantidad de Movimiento y la Tercera Ley de Newton.</p>

      <div class="formula-box">
        <div class="f-label text-sky">ECUACIÓN FUNDAMENTAL DE EMPUJE (TSi)</div>
        <div class="f-math">F<sub>empuje</sub> = (dm / dt) · V<sub>escape</sub> + (P<sub>cámara</sub> - P<sub>atm</sub>) · A<sub>boquilla</sub></div>
        <p class="f-desc">Donde <strong>dm/dt</strong> es la tasa de cambio de masa expulsada por segundo, <strong>V<sub>escape</sub></strong> es la velocidad del flujo de agua y <strong>A<sub>boquilla</sub></strong> es el área transversal de la salida.</p>
      </div>

      <div class="diagram-box">
        <svg viewBox="0 0 400 180" style="width:100%; height:160px;">
          <!-- Rocket Body -->
          <path d="M 200,20 Q 225,50 225,120 L 175,120 Q 175,50 200,20 Z" fill="#f8fafc" stroke="#0284c7" stroke-width="2"/>
          <!-- Fins -->
          <path d="M 175,90 L 140,130 L 175,120 Z" fill="#0284c7"/>
          <path d="M 225,90 L 260,130 L 225,120 Z" fill="#0284c7"/>
          <!-- Water Jet -->
          <path d="M 188,120 L 180,170 L 220,170 L 212,120 Z" fill="url(#waterGradPrint)"/>
          <defs>
            <linearGradient id="waterGradPrint" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#0284c7" stop-opacity="0.2"/>
            </linearGradient>
          </defs>
          <!-- Arrows -->
          <line x1="200" y1="60" x2="200" y2="10" stroke="#b91c1c" stroke-width="3" marker-end="url(#arrowRed)"/>
          <text x="210" y="30" fill="#b91c1c" font-size="11" font-weight="bold">↑ Fuerza de Reacción (Empuje F_e)</text>

          <line x1="200" y1="125" x2="200" y2="168" stroke="#0284c7" stroke-width="3"/>
          <text x="215" y="150" fill="#0284c7" font-size="11" font-weight="bold">↓ Fuerza de Acción (Chorro de Agua)</text>
        </svg>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 4 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 5: BERNOULLI Y FLUIDOS
    `
    <div class="page" id="page-5">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">MECÁNICA DE FLUIDOS Y ECUACIÓN DE BERNOULLI</span>
      </div>

      <h2 class="sec-title">💧 3. Ecuación de Bernoulli y Caudal de Escape</h2>
      <p class="p-text">Aplicando el teorema de Torricelli derivado de la ecuación de Bernoulli para fluidos incompresibles, la velocidad teórica de salida del líquido por la boquilla es:</p>

      <div class="formula-box">
        <div class="f-label text-purple">VELOCIDAD DE ESCAPE DE FLUIDO</div>
        <div class="f-math">V<sub>escape</sub> = √ [ (2 · (P<sub>cámara</sub> - P<sub>atm</sub>)) / ρ<sub>agua</sub> ]</div>
        <p class="f-desc">Con <strong>P<sub>cámara</sub></strong> en Pascales (1 PSI = 6894.76 Pa) y la densidad del agua <strong>ρ<sub>agua</sub> = 1000 kg/m³</strong>.</p>
      </div>

      <div class="diagram-box">
        <svg viewBox="0 0 400 130" style="width:100%; height:120px;">
          <rect x="120" y="10" width="160" height="70" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <path d="M 180,80 L 190,110 L 210,110 L 220,80 Z" fill="#0284c7"/>
          <text x="140" y="35" fill="#0369a1" font-size="10" font-weight="bold">Aire Comprimido (P_cámara)</text>
          <text x="140" y="55" fill="#0284c7" font-size="10">Agua Propulsora (ρ = 1000 kg/m³)</text>
          <text x="230" y="100" fill="#7e22ce" font-size="10" font-weight="bold">Boquilla (A_boquilla)</text>
        </svg>
      </div>

      <div class="grid-2col mt-10">
        <div class="card-box">
          <div class="card-title text-amber">⚙️ Influencia de la Boquilla</div>
          <p class="p-text-sm">Un diámetro de boquilla estándar de 21 mm genera mayor aceleración súbita pero consume la masa reactiva en menos de 0.2 segundos.</p>
        </div>
        <div class="card-box">
          <div class="card-title text-emerald">⚖️ Volumen Óptimo de Agua</div>
          <p class="p-text-sm">Un volumen del 33% (1/3 de la botella) maximiza el producto entre la masa impulsora y la energía latente del aire comprimido.</p>
        </div>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 5 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 6: AERODINÁMICA Y CD
    `
    <div class="page" id="page-6">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">RESISTENCIA AERODINÁMICA Y COEFICIENTE DE ARRASTRE</span>
      </div>

      <h2 class="sec-title">🛩️ 4. Fuerza de Arrastre Aerodinámico (Drag)</h2>
      <p class="p-text">El aire ejerce una resistencia opuesta al movimiento que frena el ascenso del cohete, proporcional al cuadrado de la velocidad:</p>

      <div class="formula-box">
        <div class="f-label text-sky">ECUACIÓN DEL ARRASTRE AERODINÁMICO</div>
        <div class="f-math">F<sub>d</sub> = ½ · ρ<sub>aire</sub> · V² · A<sub>transversal</sub> · C<sub>d</sub></div>
      </div>

      <div class="diagram-box">
        <svg viewBox="0 0 400 100" style="width:100%; height:90px;">
          <!-- 4 Nose shapes -->
          <!-- Plana -->
          <rect x="20" y="30" width="50" height="50" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
          <text x="25" y="95" fill="#b91c1c" font-size="9" font-weight="bold">Cd = 0.90</text>
          <!-- Conica -->
          <path d="M 120,30 L 145,80 L 95,80 Z" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <text x="100" y="95" fill="#b45309" font-size="9" font-weight="bold">Cd = 0.50</text>
          <!-- Elíptica -->
          <path d="M 200,80 Q 200,30 225,30 Q 250,30 250,80 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="205" y="95" fill="#0284c7" font-size="9" font-weight="bold">Cd = 0.32</text>
          <!-- Parabólica -->
          <path d="M 300,80 Q 325,20 350,80 Z" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
          <text x="305" y="95" fill="#15803d" font-size="9" font-weight="bold">Cd = 0.22</text>
        </svg>
      </div>

      <table class="data-table mt-10">
        <thead>
          <tr>
            <th>PERFIL DE OJIVA</th>
            <th>COEFICIENTE DE ARRASTRE (Cd)</th>
            <th>EFICIENCIA EN APOGEO</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Botella Plana / Sin Ojiva</td>
            <td class="font-mono text-red font-bold">Cd = 0.80 - 1.00</td>
            <td>Pobre (-40% altitud)</td>
          </tr>
          <tr>
            <td>Ojiva Cónica Simple</td>
            <td class="font-mono text-amber font-bold">Cd = 0.45 - 0.55</td>
            <td>Aceptable (+15%)</td>
          </tr>
          <tr>
            <td>Ojiva Elíptica Estándar</td>
            <td class="font-mono text-sky font-bold">Cd = 0.30 - 0.35</td>
            <td>Excelente (+30%)</td>
          </tr>
          <tr>
            <td>Ojiva Parabólica Avanzada</td>
            <td class="font-mono text-emerald font-bold">Cd = 0.20 - 0.25</td>
            <td>Óptima (Máximo Apogeo)</td>
          </tr>
        </tbody>
      </table>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 6 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 7: ESTABILIDAD COM VS COP
    `
    <div class="page" id="page-7">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">CRITERIOS DE ESTABILIDAD: CoM vs CoP</span>
      </div>

      <h2 class="sec-title">🎯 5. Centro de Masa (CoM) y Centro de Presión (CoP)</h2>
      
      <div class="alert-box red-alert">
        <strong>⚠️ REGLA CRÍTICA DE ESTABILIDAD AEROESPACIAL:</strong><br/>
        El Centro de Masa (CoM) DEBE situarse siempre por <strong>ENCIMA</strong> del Centro de Presión (CoP) a una distancia mínima equivalente a 1 Calibre (1 diámetro del cuerpo).
      </div>

      <div class="diagram-box mt-10">
        <svg viewBox="0 0 400 130" style="width:100%; height:120px;">
          <!-- Vertical Rocket schematic -->
          <rect x="180" y="10" width="40" height="100" rx="5" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
          <!-- CoM dot -->
          <circle cx="200" cy="40" r="7" fill="#0284c7"/>
          <text x="215" y="44" fill="#0284c7" font-size="10" font-weight="bold">🔵 CoM (Centro de Masa)</text>
          <!-- CoP dot -->
          <circle cx="200" cy="85" r="7" fill="#7e22ce"/>
          <text x="215" y="89" fill="#7e22ce" font-size="10" font-weight="bold">🟣 CoP (Centro de Presión)</text>
          <!-- Distance margin line -->
          <line x1="165" y1="40" x2="165" y2="85" stroke="#15803d" stroke-width="2" stroke-dasharray="3,3"/>
          <text x="100" y="67" fill="#15803d" font-size="9" font-weight="bold">Margen ≥ 1 Calibre</text>
        </svg>
      </div>

      <div class="grid-2col mt-10">
        <div class="card-box border-sky">
          <div class="card-title text-sky">🔵 Centro de Masa (CoM)</div>
          <p class="p-text-sm">Punto donde se concentra la resultante del peso. Para subir el CoM, se añade masa en la punta (pelota de tenis en la ojiva).</p>
        </div>
        <div class="card-box border-purple">
          <div class="card-title text-purple">🟣 Centro de Presión (CoP)</div>
          <p class="p-text-sm">Punto donde actúan las fuerzas aerodinámicas. Para bajar el CoP, se colocan aletas de mayor superficie en la parte inferior.</p>
        </div>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 7 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 8: GUÍA DEL PANEL DE CONFIGURACIÓN
    `
    <div class="page" id="page-8">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">GUÍA DEL PANEL DE CONFIGURACIÓN DE MISIÓN</span>
      </div>

      <h2 class="sec-title">🎛️ 6. Parámetros de Control de Entrada</h2>
      <p class="p-text">El simulador permite calibrar cuatro variables principales antes del lanzamiento computacional:</p>

      <div class="grid-2col mt-10">
        <div class="card-box">
          <div class="card-title text-sky">1. Presión de Aire Comprimido (PSI)</div>
          <p class="p-text-sm">Rango funcional: 20 PSI a 100 PSI. Valor recomendado para nivel educativo: 40 a 60 PSI.</p>
        </div>

        <div class="card-box">
          <div class="card-title text-purple">2. Volumen de Agua Propulsora (ml / %)</div>
          <p class="p-text-sm">Carga útil del propelente líquido. Ajustable por porcentaje de llenado (óptimo 30% - 40%).</p>
        </div>

        <div class="card-box">
          <div class="card-title text-amber">3. Masa Seca del Cohete (Gramos)</div>
          <p class="p-text-sm">Masa de la estructura en vacío (botella + aletas + ojiva). Rango estándar: 80g a 150g.</p>
        </div>

        <div class="card-box">
          <div class="card-title text-emerald">4. Ángulo de Lanzamiento (Grados °)</div>
          <p class="p-text-sm">Ángulo de la rampa de despegue (90° para apogeo máximo vertical, 45° para máximo alcance horizontal).</p>
        </div>
      </div>

      <div class="diagram-box mt-10">
        <svg viewBox="0 0 400 110" style="width:100%; height:100px;">
          <!-- Dial representations -->
          <circle cx="60" cy="50" r="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="60" y="55" text-anchor="middle" fill="#0284c7" font-size="11" font-weight="bold">60 PSI</text>
          
          <circle cx="160" cy="50" r="30" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2"/>
          <text x="160" y="55" text-anchor="middle" fill="#7e22ce" font-size="11" font-weight="bold">33% H₂O</text>

          <circle cx="260" cy="50" r="30" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <text x="260" y="55" text-anchor="middle" fill="#b45309" font-size="11" font-weight="bold">120 g</text>

          <circle cx="360" cy="50" r="30" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
          <text x="360" y="55" text-anchor="middle" fill="#15803d" font-size="11" font-weight="bold">45°</text>
        </svg>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 8 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 9: SELECCIÓN DE ENVASES PET
    `
    <div class="page" id="page-9">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">SELECCIÓN DE ENVASES COMERCIALES PET</span>
      </div>

      <h2 class="sec-title">🍾 7. Geometría de Envases PET Estándar</h2>

      <div class="grid-2col">
        <div class="card-box">
          <div class="card-title text-sky">1.0 Litro PET</div>
          <ul class="bullet-list">
            <li>Diámetro: 82 mm</li>
            <li>Altura: 270 mm</li>
            <li>Masa vacía: 42 g</li>
            <li>Aceleración: Muy rápida</li>
          </ul>
        </div>
        <div class="card-box">
          <div class="card-title text-purple">1.25 Litros PET</div>
          <ul class="bullet-list">
            <li>Diámetro: 88 mm</li>
            <li>Altura: 290 mm</li>
            <li>Masa vacía: 48 g</li>
            <li>Balance: Excelente</li>
          </ul>
        </div>
        <div class="card-box">
          <div class="card-title text-amber">2.0 Litros PET (Estándar)</div>
          <ul class="bullet-list">
            <li>Diámetro: 105 mm</li>
            <li>Altura: 330 mm</li>
            <li>Masa vacía: 55 g</li>
            <li>Versatilidad: Máxima</li>
          </ul>
        </div>
        <div class="card-box">
          <div class="card-title text-emerald">3.0 Litros PET (Mega Pro)</div>
          <ul class="bullet-list">
            <li>Diámetro: 125 mm</li>
            <li>Altura: 380 mm</li>
            <li>Masa vacía: 75 g</li>
            <li>Apogeo: Máxima energía</li>
          </ul>
        </div>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 9 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 10: PROTOCOLO DE SEGURIDAD
    `
    <div class="page" id="page-10">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">NORMATIVA ESTRICTA DE SEGURIDAD EN CAMPO</span>
      </div>

      <h2 class="sec-title">🛡️ 8. Protocolo de Seguridad Escolar</h2>

      <div class="alert-box red-alert">
        <strong>🚨 ADVERTENCIA INDUSTRIAL DE CAMPO:</strong><br/>
        Una botella PET presurizada a 60 PSI contiene energía suficiente para provocar impacto severo. Cumplir estrictamente la normativa:
      </div>

      <div class="card-box mt-10">
        <div class="card-title text-red">1. Perímetro de Exclusión (5 Metros)</div>
        <p class="p-text-sm">Ningún estudiante o espectador debe permanecer a menos de 5 metros de la rampa de lanzamiento durante el proceso de presurización.</p>
      </div>

      <div class="card-box mt-10">
        <div class="card-title text-red">2. Protección Ocular Obligatoria</div>
        <p class="p-text-sm">El operador de la bomba y el encargado del gatillo deben llevar gafas de seguridad de policarbonato transparente.</p>
      </div>

      <div class="card-box mt-10">
        <div class="card-title text-red">3. Prohibición de Puntas Rígidas Metálicas</div>
        <p class="p-text-sm">Queda prohibido colocar elementos de metal, piedra o madera dura en la punta. Utilizar únicamente espuma, cartón o pelota de tenis.</p>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 10 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 11: CONSTRUCCIÓN FASE 1
    `
    <div class="page" id="page-11">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">GUÍA DE CONSTRUCCIÓN - FASE 1</span>
      </div>

      <h2 class="sec-title">📦 9. Recolección y Verificación de Materiales</h2>

      <div class="card-box">
        <div class="card-title text-sky">Materiales Principales Requeridos:</div>
        <ul class="bullet-list">
          <li><strong>2 Botellas PET idénticas</strong> de bebida carbonatada (paredes resistentes).</li>
          <li><strong>Cartón pluma o plástico corrugado (Polyboard)</strong> de 3mm a 4mm para aletas.</li>
          <li><strong>1 Pelota de tenis</strong> limpia (sirve como peso amortiguado en la ojiva).</li>
          <li><strong>Cinta de embalaje de alta adherencia</strong> o cinta americana reforzada.</li>
          <li><strong>Válvula de bicicleta / auto</strong> montada sobre corcho de goma hermético.</li>
        </ul>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 11 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 12: CONSTRUCCIÓN FASE 2
    `
    <div class="page" id="page-12">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">GUÍA DE CONSTRUCCIÓN - FASE 2</span>
      </div>

      <h2 class="sec-title">✂️ 10. Fabricación de Ojiva y Aletas</h2>

      <div class="card-box">
        <div class="card-title text-purple">Pasos de Ensamblaje:</div>
        <ol class="bullet-list" style="list-style-type: decimal;">
          <li>Corta la parte superior de la segunda botella PET para formar la sección cónica de la ojiva.</li>
          <li>Inserta la pelota de tenis en la punta interior y asegúrala firmemente con cinta.</li>
          <li>Recorta 3 o 4 aletas trapezoidales o triangulares de cartón pluma.</li>
          <li>Pegar las aletas separadas a 120° (para 3 aletas) o 90° (para 4 aletas) con alineación perfectamente vertical.</li>
        </ol>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 12 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 13: CONSTRUCCIÓN FASE 3
    `
    <div class="page" id="page-13">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">GUÍA DE CONSTRUCCIÓN - FASE 3</span>
      </div>

      <h2 class="sec-title">🔧 11. Válvula de Lanzamiento y Prueba de Fugas</h2>

      <div class="card-box">
        <div class="card-title text-emerald">Prueba de Estanqueidad en Frío:</div>
        <p class="p-text">Antes del primer lanzamiento espacial, realiza la prueba hidráulica llenando la botella al 100% con agua y presurizando a 30 PSI para certificar que no existen fugas en la junta del corcho ni microfisuras estructurales.</p>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 13 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 14: TELEMETRÍA EN TIEMPO REAL
    `
    <div class="page" id="page-14">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">TELEMETRÍA Y SEMÁFORO EN TIEMPO REAL</span>
      </div>

      <h2 class="sec-title">📡 12. Módulo de Lectura e Indicadores</h2>

      <div class="grid-2col">
        <div class="card-box">
          <div class="card-title text-sky">Altímetro Máximo (Y)</div>
          <p class="p-text-sm">Registra la altura máxima de apogeo expresada en metros por encima del nivel de la rampa.</p>
        </div>
        <div class="card-box">
          <div class="card-title text-purple">Velocímetro de Escape</div>
          <p class="p-text-sm">Muestra la velocidad instantánea en m/s y km/h durante la fase de aceleración hídrica.</p>
        </div>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 14 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 15: ANÁLISIS TRAYECTORIA 2D
    `
    <div class="page" id="page-15">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">ANÁLISIS DE GRÁFICOS: TRAYECTORIA 2D</span>
      </div>

      <h2 class="sec-title">📈 13. Curva de Trayectoria Parabólica Real vs Teórica</h2>
      <p class="p-text">El gráfico de trayectoria muestra la desviación causada por la resistencia aerodinámica en comparación con la parábola de vuelo libre en el vacío:</p>

      <div class="svg-container mt-20">
        <svg viewBox="0 0 500 180" style="width:100%; height:160px;">
          <!-- Theoretical path -->
          <path d="M 20,160 Q 250,10 480,160" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,4"/>
          <text x="250" y="25" fill="#64748b" font-size="10">Parábola Teórica sin Arrastre</text>

          <!-- Real Path -->
          <path d="M 20,160 Q 210,35 410,160" fill="none" stroke="#0284c7" stroke-width="3"/>
          <text x="210" y="50" fill="#0284c7" font-size="10" font-weight="bold">Trayectoria Real con Drag (Cd=0.25)</text>
        </svg>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 15 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 16: ANÁLISIS PRESIÓN Y EMPUJE
    `
    <div class="page" id="page-16">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">ANÁLISIS DE GRÁFICOS: PRESIÓN Y EMPUJE</span>
      </div>

      <h2 class="sec-title">💥 14. Descarga Hidrodinámica y Curva de Empuje</h2>

      <div class="svg-container mt-20">
        <svg viewBox="0 0 500 180" style="width:100%; height:160px;">
          <path d="M 20,20 L 120,150 L 480,170" fill="none" stroke="#b45309" stroke-width="3"/>
          <text x="130" y="130" fill="#b45309" font-size="11" font-weight="bold">Agotamiento de Agua (t=0.18s)</text>
        </svg>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 16 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 17: ANÁLISIS MASA Y DECAIMIENTO TÉRMICO
    `
    <div class="page" id="page-17">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">ANÁLISIS DE GRÁFICOS: MASA Y TERMODINÁMICA</span>
      </div>

      <h2 class="sec-title">❄️ 15. Expansión Adiabática y Caída de Temperatura</h2>

      <div class="svg-container mt-20">
        <svg viewBox="0 0 500 180" style="width:100%; height:160px;">
          <path d="M 20,30 L 140,160 L 480,160" fill="none" stroke="#0d9488" stroke-width="3"/>
          <text x="150" y="140" fill="#0d9488" font-size="11" font-weight="bold">Enfriamiento Adiabático (-12°C)</text>
        </svg>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 17 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 18: SIMULADOR 3D INTERACTIVO
    `
    <div class="page" id="page-18">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">SIMULADOR 3D INTERACTIVO</span>
      </div>

      <h2 class="sec-title">🌐 16. Entorno de Visualización Tridimensional</h2>
      <p class="p-text">El motor de renderizado 3D muestra la trayectoria espacial con representación de viento cruzado, estabilidad giroscópica y vectores de orientación en tiempo real.</p>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 18 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 19: PRÁCTICA DE CAMPO #1
    `
    <div class="page" id="page-19">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">PRÁCTICA DE CAMPO - EXPERIMENTO #1</span>
      </div>

      <h2 class="sec-title">📝 17. Formulario: Ángulo vs Alcance Horizontal</h2>

      <table class="data-table mt-20">
        <thead>
          <tr>
            <th>ÁNGULO (°)</th>
            <th>PRESIÓN (PSI)</th>
            <th>ALCANCE MEDIDO (m)</th>
            <th>ALCANCE SIMULADO (m)</th>
            <th>ERROR (%)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>30°</td><td>50 PSI</td><td>_______ m</td><td>_______ m</td><td>_______ %</td></tr>
          <tr><td>40°</td><td>50 PSI</td><td>_______ m</td><td>_______ m</td><td>_______ %</td></tr>
          <tr><td>45° (Óptimo)</td><td>50 PSI</td><td>_______ m</td><td>_______ m</td><td>_______ %</td></tr>
          <tr><td>55°</td><td>50 PSI</td><td>_______ m</td><td>_______ m</td><td>_______ %</td></tr>
          <tr><td>60°</td><td>50 PSI</td><td>_______ m</td><td>_______ m</td><td>_______ %</td></tr>
        </tbody>
      </table>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 19 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 20: PRÁCTICA DE CAMPO #2
    `
    <div class="page" id="page-20">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">PRÁCTICA DE CAMPO - EXPERIMENTO #2</span>
      </div>

      <h2 class="sec-title">📝 18. Formulario: Fracción de Agua vs Apogeo</h2>

      <table class="data-table mt-20">
        <thead>
          <tr>
            <th>AGUA (%)</th>
            <th>PRESIÓN (PSI)</th>
            <th>ALTITUD MEDIDA (m)</th>
            <th>ALTITUD SIMULADA (m)</th>
            <th>ERROR (%)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>15 %</td><td>50 PSI</td><td>_______ m</td><td>_______ m</td><td>_______ %</td></tr>
          <tr><td>25 %</td><td>50 PSI</td><td>_______ m</td><td>_______ m</td><td>_______ %</td></tr>
          <tr><td>33 % (Óptimo)</td><td>50 PSI</td><td>_______ m</td><td>_______ m</td><td>_______ %</td></tr>
          <tr><td>45 %</td><td>50 PSI</td><td>_______ m</td><td>_______ m</td><td>_______ %</td></tr>
          <tr><td>60 %</td><td>50 PSI</td><td>_______ m</td><td>_______ m</td><td>_______ %</td></tr>
        </tbody>
      </table>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 20 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 21: MÓDULO DOCENTE Y RÚBRICA
    `
    <div class="page" id="page-21">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">MÓDULO DOCENTE Y RÚBRICA STEM</span>
      </div>

      <h2 class="sec-title">📊 19. Criterios de Evaluación por Desempeño</h2>

      <table class="data-table mt-20">
        <thead>
          <tr>
            <th>CRITERIO</th>
            <th>INICIAL (1)</th>
            <th>COMPETENTE (3)</th>
            <th>EXCELENTE (5)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fundamentación Física</td>
            <td>Confunde Newton y Bernoulli</td>
            <td>Explica empuje y presión</td>
            <td>Calcula caudal y error relativo</td>
          </tr>
          <tr>
            <td>Diseño del Cohete</td>
            <td>Sin ojiva ni estabilidad</td>
            <td>Aletas alineadas y peso en punta</td>
            <td>Margen CoM-CoP de 1.5 calibres</td>
          </tr>
          <tr>
            <td>Seguridad y Trabajo</td>
            <td>Incumple distancia de 5m</td>
            <td>Aplica protocolo de campo</td>
            <td>Lidera la zona de despegue</td>
          </tr>
        </tbody>
      </table>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 21 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 22: CÁLCULO DE ERROR PORCENTUAL
    `
    <div class="page" id="page-22">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">CÁLCULO DE ERROR PORCENTUAL (MODELO VS REALIDAD)</span>
      </div>

      <h2 class="sec-title">🧮 20. Análisis Estadístico de Desviación</h2>

      <div class="formula-box">
        <div class="f-label text-sky">FÓRMULA DE ERROR PORCENTUAL RELATIVO</div>
        <div class="f-math">% Error = [ | Valor_Real - Valor_Simulado | / Valor_Simulado ] · 100%</div>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 22 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 23: SOLUCIÓN DE PROBLEMAS (FAQ)
    `
    <div class="page" id="page-23">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">GUÍA DE SOLUCIÓN DE PROBLEMAS EN CAMPO</span>
      </div>

      <h2 class="sec-title">❓ 21. Preguntas Frecuentes y Diagnóstico</h2>

      <div class="card-box mt-10">
        <div class="card-title text-amber">P: ¿Por qué el cohete hace giros bruscos al despegar?</div>
        <p class="p-text-sm">R: Falta de estabilidad aerodinámica. Eleva el Centro de Masa añadiendo peso en la ojiva o incrementa la superficie de las aletas en la base.</p>
      </div>

      <div class="card-box mt-10">
        <div class="card-title text-sky">P: ¿Por qué no alcanza la altura simulada?</div>
        <p class="p-text-sm">R: Revisa microfugas de aire en el corcho o un coeficiente de arrastre excesivo por mal acabado en la ojiva.</p>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 23 de 24</span>
      </div>
    </div>
    `,

    // PÁGINA 24: GLOSARIO Y CERTIFICADO
    `
    <div class="page" id="page-24">
      <div class="page-header">
        <span class="ph-title">CONTROL DE MISIÓN v2.4</span>
        <span class="ph-sub">GLOSARIO, LICENCIA Y CERTIFICADO STEM</span>
      </div>

      <h2 class="sec-title">📜 22. Certificación Científica Módulo STEM</h2>

      <div class="cert-box mt-20">
        <div class="cert-header">CERTIFICADO OFICIAL DE APROBACIÓN STEM</div>
        <p class="cert-body">
          Se otorga el presente reconocimiento al equipo estudiantil por haber completado exitosamente las 24 fases de diseño, simulación físico-matemática y pruebas de campo del programa aeroespacial <strong>Control de Misión v2.4</strong>.
        </p>
        <div class="cert-signatures">
          <div>_______________________<br/>Firma Docente Guía</div>
          <div>_______________________<br/>Mora-Grafic's Studio</div>
        </div>
      </div>

      <div class="page-footer">
        <span>Mora-Grafic's Studio • Programa Científico STEM de Cohetes de Agua</span>
        <span class="p-num">Página 24 de 24</span>
      </div>
    </div>
    `
  ];

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Manual Control de Misión v2.4 - Documento Virtual 24 Páginas</title>
      <style>
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          background-color: #f1f5f9;
          color: #0f172a;
          line-height: 1.4;
          padding-top: 60px;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }

        /* BARRA SUPERIOR FIJA PARA NAVEGACIÓN E IMPRESIÓN */
        .sticky-bar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 56px;
          background-color: #ffffff;
          border-bottom: 1px solid #cbd5e1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          z-index: 9999;
          box-shadow: 0 2px 10px rgba(0,0,0,0.08);
        }

        .bar-title {
          font-size: 14px;
          font-weight: 800;
          color: #0284c7;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .btn-print {
          background: linear-gradient(135deg, #0284c7, #7e22ce);
          color: #ffffff;
          border: none;
          padding: 9px 20px;
          font-size: 13px;
          font-weight: 700;
          border-radius: 8px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(2, 132, 199, 0.3);
        }

        .btn-print:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(2, 132, 199, 0.5);
        }

        /* ESTRUCTURA DE PÁGINA A4 EN PANTALLA (FONDO BLANCO) */
        .page {
          width: 210mm;
          min-height: 297mm;
          height: 297mm;
          margin: 20px auto;
          background-color: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 12mm 14mm 16mm 14mm;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(0,0,0,0.06);
          page-break-after: always;
          break-after: page;
        }

        /* ESTILOS INTERNOS EN FONDO BLANCO PARA IMPRESIÓN LIMPIA Y ALTO CONTRASTE */
        .header-strip {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid #0284c7;
          padding-bottom: 8px;
          margin-bottom: 16px;
        }

        .badge-stem {
          background-color: #e0f2fe;
          color: #0284c7;
          border: 1px solid #0284c7;
          padding: 4px 10px;
          border-radius: 99px;
          font-size: 10px;
          font-weight: 800;
          font-family: monospace;
        }

        .doc-id {
          font-size: 10px;
          font-family: monospace;
          color: #64748b;
          font-weight: bold;
        }

        .hero-section {
          margin: 10px 0 20px 0;
        }

        .sub-badge {
          display: inline-block;
          background-color: #f3e8ff;
          color: #7e22ce;
          border: 1px solid #7e22ce;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 10px;
          font-family: monospace;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .main-title {
          font-size: 28px;
          font-weight: 900;
          color: #0f172a;
          letter-spacing: -0.5px;
          line-height: 1.1;
        }

        .highlight {
          color: #0284c7;
        }

        .subtitle {
          font-size: 12px;
          color: #334155;
          margin-top: 8px;
          line-height: 1.5;
        }

        .card-box {
          background-color: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          padding: 14px;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          font-size: 10px;
          font-family: monospace;
          font-weight: bold;
          border-bottom: 1px solid #cbd5e1;
          padding-bottom: 8px;
          margin-bottom: 12px;
          color: #0f172a;
        }

        .status-online {
          color: #15803d;
          font-weight: bold;
        }

        .metrics-3col {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .m-card {
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 10px;
        }

        .bg-sky-light { background-color: #f0f9ff; border-color: #bae6fd; }
        .bg-purple-light { background-color: #faf5ff; border-color: #e9d5ff; }
        .bg-amber-light { background-color: #fffbeb; border-color: #fde68a; }

        .m-label {
          font-size: 9px;
          color: #64748b;
          font-family: monospace;
          font-weight: bold;
        }

        .m-val {
          font-size: 17px;
          font-weight: 900;
          font-family: monospace;
        }

        .m-sub {
          font-size: 8px;
          color: #475569;
          margin-top: 2px;
          font-weight: bold;
        }

        .sky { color: #0284c7; }
        .purple { color: #7e22ce; }
        .amber { color: #b45309; }
        .emerald { color: #15803d; }
        .red { color: #b91c1c; }

        .svg-container {
          margin-top: 10px;
          background-color: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 8px;
        }

        .tech-sheet {
          background-color: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          padding: 12px;
          font-size: 10px;
          margin-top: 14px;
        }

        .sheet-title {
          font-weight: 800;
          color: #0284c7;
          font-family: monospace;
          margin-bottom: 6px;
        }

        .sheet-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
          color: #1e293b;
        }

        .page-header {
          border-bottom: 1.5px solid #0284c7;
          padding-bottom: 6px;
          margin-bottom: 14px;
          display: flex;
          justify-content: space-between;
          font-size: 10px;
          font-family: monospace;
        }

        .ph-title { color: #0284c7; font-weight: bold; }
        .ph-sub { color: #64748b; font-weight: bold; }

        .sec-title {
          font-size: 16px;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 10px;
        }

        .p-text {
          font-size: 11px;
          color: #334155;
          margin-bottom: 10px;
          line-height: 1.5;
        }

        .p-text-sm {
          font-size: 10px;
          color: #475569;
          line-height: 1.4;
        }

        .grid-2col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        /* ÍNDICE TEMÁTICO INTERACTIVO */
        .index-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
        }

        .index-item {
          background-color: #f8fafc;
          border: 1px solid #e2e8f0;
          padding: 6px 10px;
          border-radius: 6px;
          font-size: 10px;
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: #1e293b;
          transition: all 0.15s ease;
        }

        .index-item:hover {
          background-color: #e0f2fe;
          border-color: #0284c7;
          transform: translateX(2px);
          color: #0284c7;
        }

        .idx-num {
          background-color: #0284c7;
          color: #ffffff;
          font-weight: bold;
          font-family: monospace;
          width: 20px;
          height: 20px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 9px;
          flex-shrink: 0;
        }

        .stem-card {
          background-color: #f8fafc;
          border-radius: 8px;
          padding: 10px;
          font-size: 10px;
        }

        .border-sky { border: 1px solid #38bdf8; }
        .border-purple { border: 1px solid #c084fc; }
        .border-amber { border: 1px solid #fcd34d; }
        .border-emerald { border: 1px solid #6ee7b7; }
        .border-red { border: 1px solid #fca5a5; }

        .stem-head {
          font-weight: 800;
          font-family: monospace;
          margin-bottom: 4px;
        }

        .formula-box {
          background-color: #f0f9ff;
          border: 1.5px solid #0284c7;
          border-radius: 8px;
          padding: 12px;
          margin: 12px 0;
          text-align: center;
        }

        .f-label {
          font-size: 9px;
          font-family: monospace;
          font-weight: bold;
          margin-bottom: 6px;
        }

        .f-math {
          font-size: 13px;
          font-family: monospace;
          font-weight: bold;
          color: #0f172a;
        }

        .f-desc {
          font-size: 9px;
          color: #475569;
          margin-top: 6px;
        }

        .diagram-box {
          background-color: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 10px;
          margin-top: 10px;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 10px;
        }

        .data-table th, .data-table td {
          border: 1px solid #cbd5e1;
          padding: 6px 8px;
          text-align: left;
        }

        .data-table th {
          background-color: #f1f5f9;
          color: #0284c7;
          font-family: monospace;
          font-size: 9px;
          font-weight: bold;
        }

        .alert-box {
          border-radius: 8px;
          padding: 10px 12px;
          font-size: 10px;
          margin-bottom: 12px;
          line-height: 1.4;
        }

        .red-alert {
          background-color: #fef2f2;
          border: 1.5px solid #b91c1c;
          color: #7f1d1d;
        }

        .bullet-list {
          padding-left: 18px;
          font-size: 10px;
          color: #334155;
          line-height: 1.5;
        }

        .cert-box {
          border: 2px dashed #0284c7;
          border-radius: 12px;
          padding: 20px;
          text-align: center;
          background-color: #f0f9ff;
        }

        .cert-header {
          font-size: 18px;
          font-weight: 900;
          color: #0284c7;
          font-family: monospace;
          margin-bottom: 12px;
        }

        .cert-body {
          font-size: 11px;
          color: #334155;
          margin-bottom: 24px;
          line-height: 1.6;
        }

        .cert-signatures {
          display: flex;
          justify-content: space-around;
          font-size: 10px;
          color: #64748b;
          font-weight: bold;
        }

        .page-footer {
          border-top: 1px solid #cbd5e1;
          padding-top: 8px;
          display: flex;
          justify-content: space-between;
          font-size: 9px;
          color: #64748b;
          font-family: monospace;
        }

        .p-num {
          font-weight: bold;
          color: #0284c7;
        }

        .mt-10 { margin-top: 10px; }
        .mt-20 { margin-top: 20px; }

        /* IMPRESIÓN OFICIAL (AJUSTES A4 Y OCULTAR BARRAS) */
        @media print {
          body {
            background-color: #ffffff !important;
            padding-top: 0 !important;
          }

          .sticky-bar {
            display: none !important;
          }

          .page {
            margin: 0 !important;
            border: none !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            width: 100% !important;
            height: 297mm !important;
            padding: 10mm 12mm 12mm 12mm !important;
          }

          .index-item {
            border-color: #cbd5e1 !important;
          }
        }
      </style>
    </head>
    <body>

      <div class="sticky-bar">
        <div class="bar-title">
          <span>🚀 CONTROL DE MISIÓN v2.4</span>
          <span style="font-size: 11px; font-weight: normal; color: #64748b;">(Documento Virtual 24 Páginas • Optimizado Fondo Blanco)</span>
        </div>
        <button class="btn-print" onclick="window.print()">
          🖨️ Imprimir / Guardar como PDF
        </button>
      </div>

      ${pagesContent.join('')}

    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
}
