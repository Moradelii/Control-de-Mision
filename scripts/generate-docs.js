import fs from 'fs';
import path from 'path';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import PDFDocument from 'pdfkit';

const docsDir = path.join(process.cwd(), 'public', 'documents');
if (!fs.existsSync(docsDir)) {
  fs.mkdirSync(docsDir, { recursive: true });
}

// ============================================================================
// 1. GENERAR DOCUMENTO WORD: CONTROL DE MISIÓN PROGRAMA STEM (.docx)
// ============================================================================
async function generateDocx() {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: "CONTROL DE MISIÓN v2.4 - PROGRAMA STEM",
            heading: HeadingLevel.HEADING_1,
            spacing: { after: 200 }
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: "Documento Marco Curricular y Guía Didáctica para Docentes y Estudiantes",
                bold: true,
                size: 24,
                color: "2563EB"
              })
            ],
            spacing: { after: 300 }
          }),
          new Paragraph({
            text: "1. Introducción al Programa STEM de Cohetería de Agua",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 150 }
          }),
          new Paragraph({
            children: [
              new TextRun("El Programa STEM 'Control de Misión' está diseñado para integrar la Ciencia, Tecnología, Ingeniería y Matemáticas mediante la experimentación práctica con cohetes de agua presurizados. Los estudiantes aplican conceptos fundamentales de física clásica, termodinámica y aerodinámica en un entorno interactivo de simulación y pruebas reales de campo.")
            ],
            spacing: { after: 200 }
          }),
          new Paragraph({
            text: "2. Pilares Fundamentales STEM",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 150 }
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "• Ciencia (S): ", bold: true }),
              new TextRun("Leyes de Newton (Acción y Reacción), Principio de Bernoulli, conservación de la cantidad de movimiento, impulso y fricción aerodinámica (Drag).")
            ],
            spacing: { after: 100 }
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "• Tecnología (T): ", bold: true }),
              new TextRun("Uso del software 'Control de Misión v2.4' para simulación de telemetría en tiempo real, registro numérico de vuelos y análisis gráfico 2D/3D.")
            ],
            spacing: { after: 100 }
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "• Ingeniería (I): ", bold: true }),
              new TextRun("Diseño prototípico con envases comerciales (1.0L, 1.25L, 2.0L, 3.0L), calibración de masa de agua/aire, centro de masa (CoM) y centro de presión (CoP).")
            ],
            spacing: { after: 100 }
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "• Matemáticas (M): ", bold: true }),
              new TextRun("Cálculo de parábolas de vuelo, descomposición vectorial de velocidad (Vx, Vy), cálculo de proporciones áureas de agua (30%-40%) y conversión de unidades (PSI, Pascales, m/s, km/h).")
            ],
            spacing: { after: 200 }
          }),
          new Paragraph({
            text: "3. Guía de Prácticas de Campo y Seguridad Escolar",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 150 }
          }),
          new Paragraph({
            children: [
              new TextRun("Antes de realizar lanzamientos reales, todo equipo debe calibrar su prototipo en el simulador y verificar el semáforo de estabilidad. En el campo de lanzamiento, se deben respetar estrictamente los 5 metros de distancia de seguridad y usar protección ocular adecuada.")
            ],
            spacing: { after: 200 }
          }),
          new Paragraph({
            text: "Mora-Grafic's Studio • Comprometidos con el desarrollo de la ciencia y la tecnología de los jóvenes estudiantes.",
            alignment: AlignmentType.CENTER,
            spacing: { before: 400 }
          })
        ]
      }
    ]
  });

  const buffer = await Packer.toBuffer(doc);
  const filePath = path.join(docsDir, 'cm-pstem.docx');
  fs.writeFileSync(filePath, buffer);
  console.log(`Generated DOCX successfully: ${filePath}`);
}

// ============================================================================
// 2. GENERAR MANUAL COMPLETO PDF: CONTROL DE MISIÓN v2.4 (.pdf)
// ============================================================================
function generatePdfManual() {
  // Envolver en una Promise para controlar el flujo asíncrono del stream
  return new Promise((resolve, reject) => {
    const filePath = path.join(docsDir, 'manual-control-de-mision-v2.4.pdf');
    const doc = new PDFDocument({
      autoFirstPage: false,
      margin: 0,
      size: 'A4'
    });

    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // Colores del Manual
    const primaryColor = '#0f172a'; // Slate 900
    const accentBlue = '#2563eb';   // Blue 600
    const skyColor = '#0284c7';     // Sky 600
    const textDark = '#1e293b';     // Slate 800
    const textMuted = '#475569';    // Slate 600
    const lightBg = '#f8fafc';      // Slate 50
    const borderLine = '#e2e8f0';   // Slate 200

    // Función Helper para agregar Encabezado y Pie de página
    function addHeaderFooter(pageNumber, totalPages = 8) {
      doc.save();
      doc.rect(0, 0, 595.28, 28).fill(primaryColor);
      doc.fillColor('#ffffff').fontSize(9).font('Helvetica-Bold')
         .text('CONTROL DE MISIÓN v2.4 — MANUAL OFICIAL DE USUARIO', 40, 10, { width: 515, align: 'left' });
      doc.fillColor('#38bdf8').fontSize(8).font('Helvetica')
         .text('PROGRAMA CIENTÍFICO STEM', 40, 10, { width: 515, align: 'right' });

      doc.moveTo(40, 800).lineTo(555, 800).strokeColor(borderLine).lineWidth(1).stroke();
      doc.fillColor(textMuted).fontSize(8).font('Helvetica')
         .text('Mora-Grafic\'s Studio • Comprometidos con el desarrollo de la ciencia y la tecnología de los jóvenes estudiantes.', 40, 808, { width: 420, align: 'left' });
      doc.fillColor(accentBlue).fontSize(8).font('Helvetica-Bold')
         .text(`Página ${pageNumber} de ${totalPages}`, 460, 808, { width: 95, align: 'right' });
      doc.restore();
    }

    // Helper para agregar nueva página de 841.89pt de alto sin margen que active auto-page-breaks
    function newPage() {
      doc.addPage({ size: 'A4', margin: 0 });
    }

    // --------------------------------------------------------------------------
    // PAGINA 1: PORTADA Y PRESENTACIÓN GENERAL
    // --------------------------------------------------------------------------
    newPage();
    
    const heroImgPath = path.join(process.cwd(), 'public', 'images', 'manual_hero.jpg');
    if (fs.existsSync(heroImgPath)) {
      doc.image(heroImgPath, 0, 0, { width: 595.28, height: 220 });
    } else {
      doc.rect(0, 0, 595.28, 220).fill(primaryColor);
    }

    doc.rect(0, 180, 595.28, 120).fill('#0f172a');
    
    doc.fillColor('#ffffff').fontSize(26).font('Helvetica-Bold')
       .text('CONTROL DE MISIÓN v2.4', 40, 195);
    doc.fillColor('#38bdf8').fontSize(13).font('Helvetica-Bold')
       .text('Calculadora Científica para Cohetes de Agua de Alta Precisión', 40, 228);
    doc.fillColor('#94a3b8').fontSize(10).font('Helvetica')
       .text('Manual de Usuario, Guía Metodológica de Simulación y Prácticas de Campo STEM', 40, 248);

    doc.rect(40, 315, 515, 85).fillAndStroke(lightBg, borderLine);
    doc.fillColor(primaryColor).fontSize(11).font('Helvetica-Bold').text('FICHA TÉCNICA DEL SOFTWARE', 55, 325);
    doc.fillColor(textDark).fontSize(9.5).font('Helvetica');
    doc.text('• Software: Control de Misión (Simulador Físico-Matemático)', 55, 342);
    doc.text('• Versión: v2.4 (Edición Escolar Especial STEM)', 55, 356);
    doc.text('• Autoría y Edición: Mora-Grafic\'s Studio', 55, 370);
    doc.text('• Dirigido a: Estudiantes, Docentes, Clubes de Ciencia y Semilleros de Investigación', 55, 384);

    doc.fillColor(primaryColor).fontSize(14).font('Helvetica-Bold').text('1. Introducción y Propósito del Sistema', 40, 420);
    doc.fillColor(textDark).fontSize(10).font('Helvetica').lineGap(3);
    doc.text(
      'Control de Misión v2.4 es un entorno interactivo de simulación científica de alta precisión diseñado para explorar, calcular y visualizar la física fundamental detrás de los cohetes de agua presurizados.\n\n' +
      'A través de algoritmos basados en la mecánica de fluidos, la termodinámica de gases ideales y la aerodinámica de proyectiles, la aplicación permite predecir el comportamiento real de vuelo con altísima fidelidad. Estudiantes y docentes pueden ajustar parámetros estructurales, seleccionar envases comerciales, monitorear telemetría en tiempo real y exportar reportes científicos oficiales.',
      40, 440, { width: 515, align: 'justify' }
    );

    doc.rect(40, 560, 515, 220).fillAndStroke('#eff6ff', '#bfdbfe');
    doc.fillColor(accentBlue).fontSize(12).font('Helvetica-Bold').text('ESTRUCTURA Y CONTENIDOS DEL MANUAL', 55, 572);
    
    const contents = [
      'Sección 1: Visión General y Fundamentos Físicos del Software',
      'Sección 2: Guía Detallada del Panel Lateral de Configuración (Config Misión)',
      'Sección 3: Módulo de Selección de Envase Comercial PET (1.0L, 1.25L, 2.0L, 3.0L)',
      'Sección 4: Telemetría en Tiempo Real, Semáforo de Estabilidad y Simulador 3D',
      'Sección 5: Interpretación Científica de Gráficos (Trayectoria 2D y Decaimiento Térmico)',
      'Sección 6: Sección de Descarga de Reportes (PDF, CSV, Docx STEM y Manual PDF)',
      'Sección 7: Gestor de Prácticas de Campo, Tabla de Líderes y Módulo Docente'
    ];

    let cY = 595;
    contents.forEach((item, idx) => {
      doc.fillColor(textDark).fontSize(9.5).font('Helvetica-Bold').text(`${idx + 1}. `, 55, cY);
      doc.font('Helvetica').text(item.replace(`Sección ${idx + 1}: `, ''), 70, cY, { width: 470 });
      cY += 24;
    });

    addHeaderFooter(1);

    // --------------------------------------------------------------------------
    // PAGINA 2: VISIÓN GENERAL Y FUNDAMENTOS FÍSICOS STEM
    // --------------------------------------------------------------------------
    newPage();
    addHeaderFooter(2);

    doc.fillColor(primaryColor).fontSize(15).font('Helvetica-Bold').text('2. Fundamentos Físicos y Leyes Científicas Aplicadas', 40, 45);
    doc.fillColor(textMuted).fontSize(10).font('Helvetica')
       .text('Ecuaciones y principios integrados en el motor de cálculo de Control de Misión v2.4.', 40, 62);

    let y = 85;
    const physicsBlocks = [
      {
        title: 'A. Tercera Ley de Newton (Principio de Acción y Reacción)',
        text: 'El cohete despega gracias a la expulsión violenta del agua propulsada por el aire comprimido. La fuerza de reacción (empuje) es igual al caudal de masa expulsado multiplicado por la velocidad de salida de la boquilla:\n\n' +
              '                                  Empuje (F) = (dm / dt) · V_escape\n\n' +
              'Donde dm/dt representa la masa de agua que abandona el envase por cada fracción de segundo.'
      },
      {
        title: 'B. Teorema de Bernoulli y Velocidad de Escape',
        text: 'La velocidad con la que el agua sale por la boquilla depende directamente de la presión interna del aire comprimido (P_gauge) y de la densidad de la masa líquida (rho = 1000 kg/m³):\n\n' +
              '                                  V_escape = sqrt( 2 · P_gauge / rho )\n\n' +
              'A mayor presión de presurización (PSI/kPa), mayor será la velocidad inicial de salida del agua.'
      },
      {
        title: 'C. Expansión Adiabática y Ley de Boyle-Mariotte',
        text: 'Debido a que el vaciado del agua ocurre en fracciones de segundo (0.1s - 0.4s), el aire comprimido se expande sin intercambiar calor con el entorno (proceso adiabático P · V^gamma = Cte). Esto provoca una drástica caída de la temperatura interna y el rápido decaimiento de la presión impulsora.'
      },
      {
        title: 'D. Resistencia Aerodinámica y Balística (Drag)',
        text: 'Una vez agotada el agua, el cohete entra en fase inercial sujeto al rozamiento del aire. La fuerza de arrastre aerodinámico depende de la densidad del aire, el área frontal, el coeficiente de forma de la ojiva (Cd) y el cuadrado de la velocidad:\n\n' +
              '                                  F_drag = 0.5 · rho_aire · Cd · A_frontal · v²'
      }
    ];

    physicsBlocks.forEach((block) => {
      doc.rect(40, y, 515, 125).fillAndStroke(lightBg, borderLine);
      doc.fillColor(accentBlue).fontSize(11).font('Helvetica-Bold').text(block.title, 55, y + 10);
      doc.fillColor(textDark).fontSize(9).font('Helvetica').lineGap(2).text(block.text, 55, y + 28, { width: 485, align: 'left' });
      y += 140;
    });

    // --------------------------------------------------------------------------
    // PAGINA 3: GUÍA DEL PANEL DE CONFIGURACIÓN (CONFIG MISIÓN)
    // --------------------------------------------------------------------------
    newPage();
    addHeaderFooter(3);

    doc.fillColor(primaryColor).fontSize(15).font('Helvetica-Bold').text('3. Guía del Panel de Configuración (Config Misión)', 40, 45);
    doc.fillColor(textMuted).fontSize(10).font('Helvetica')
       .text('Calibración precisa de las 9 variables de entrada del cohete.', 40, 62);

    y = 85;
    const params = [
      { name: '1. Nombre del Cohete y Equipo', detail: 'Permite personalizar la telemetría, el encabezado del reporte impreso en PDF y la tabla de clasificación escolar.' },
      { name: '2. Masa Estructural en Vacío (g)', detail: 'Masa del plástico PET, alerones y ojiva. Influye en la aceleración inicial y en la inercia durante el apogeo.' },
      { name: '3. Número de Etapas', detail: 'Permite alternar entre configuración Mono-etapa o Sistema Doble Etapa (Booster de despegue + Sustainer de altitud).' },
      { name: '4. Nivel de Agua (% Volumen)', detail: '¡Regla de Oro STEM! El rango óptimo es 30% - 40%. Valores inferiores agotan la masa reactiva; valores superiores recargan peso estático.' },
      { name: '5. Presión del Aire (PSI / kPa / Bar)', detail: 'Presión neumática introducida con la bomba. Determina la energía elástica almacenada en el tanque (Recomendado: 40 - 80 PSI).' },
      { name: '6. Diámetro de Boquilla (mm)', detail: 'Área de la garganta de salida. Boquillas anchas (21mm) dan empuje masivo instantáneo; boquillas angostas (12mm) sostienen el empuje.' },
      { name: '7. Ángulo de Inclinación (°)', detail: 'Ángulo de la rampa de lanzamiento respecto al suelo. 90° para altitud máxima (Apogeo); 45° para alcance horizontal máximo.' },
      { name: '8. Geometría de la Ojiva (Cd)', detail: 'Perfil del cono de cabeza: Cónica (Cd = 0.50), Esférica (Cd = 0.42) u Ogiva Avanzada (Cd = 0.25 para mínima fricción).' },
      { name: '9. Configuración de Aletas', detail: 'Superficie y número de alerones estabilizadores. Mantiene la alineación del Centro de Presión (CoP) detrás del Centro de Masa (CoM).' }
    ];

    params.forEach((p) => {
      doc.rect(40, y, 515, 62).fillAndStroke(lightBg, borderLine);
      doc.fillColor(skyColor).fontSize(10.5).font('Helvetica-Bold').text(p.name, 52, y + 8);
      doc.fillColor(textDark).fontSize(9).font('Helvetica').text(p.detail, 52, y + 24, { width: 490 });
      y += 72;
    });

    // --------------------------------------------------------------------------
    // PAGINA 4: SELECCIÓN DE ENVASE COMERCIAL PET
    // --------------------------------------------------------------------------
    newPage();
    addHeaderFooter(4);

    doc.fillColor(primaryColor).fontSize(15).font('Helvetica-Bold').text('4. Selección de Envase Comercial PET', 40, 45);
    doc.fillColor(textMuted).fontSize(10).font('Helvetica')
       .text('Modelado dimensional de botellas comerciales reutilizadas para cohetería escolar.', 40, 62);

    const envasesImgPath = path.join(process.cwd(), 'public', 'images', 'manual_envases.jpg');
    if (fs.existsSync(envasesImgPath)) {
      doc.image(envasesImgPath, 40, 85, { width: 515, height: 210 });
    } else {
      doc.rect(40, 85, 515, 210).fill(lightBg);
    }

    y = 310;
    doc.fillColor(primaryColor).fontSize(12).font('Helvetica-Bold').text('Especificaciones Técnicas de los Envases Precargados:', 40, y);
    y += 20;

    const bottles = [
      { title: '• Envase 1.0 Litro (Compacta):', desc: 'Circunferencia: 26.5 cm | Altura: 22.0 cm | Masa base: 38 g\nIdeal para presurización rápida y lanzamientos de alta frecuencia en espacios reducidos.' },
      { title: '• Envase 1.25 Litros (Estándar Escolar):', desc: 'Circunferencia: 28.0 cm | Altura: 24.5 cm | Masa base: 45 g\nExcelente balance para proyectos iniciales de física en secundaria.' },
      { title: '• Envase 2.0 Litros (El Estándar Áureo):', desc: 'Circunferencia: 32.5 cm | Altura: 29.0 cm | Masa base: 62 g\nLa botella predilecta en competencias internacionales. Permite la relación volumen-presión perfecta.' },
      { title: '• Envase 3.0 Litros (Empuje Masivo):', desc: 'Circunferencia: 36.5 cm | Altura: 34.0 cm | Masa base: 88 g\nGran capacidad de volumen para maquetas avanzadas y sistemas multietapa.' }
    ];

    bottles.forEach((b) => {
      doc.rect(40, y, 515, 78).fillAndStroke(lightBg, borderLine);
      doc.fillColor(accentBlue).fontSize(10.5).font('Helvetica-Bold').text(b.title, 55, y + 10);
      doc.fillColor(textDark).fontSize(9).font('Helvetica').lineGap(2).text(b.desc, 55, y + 26, { width: 485 });
      y += 90;
    });

    // --------------------------------------------------------------------------
    // PAGINA 5: TELEMETRÍA, SEMÁFORO Y SIMULADOR 3D
    // --------------------------------------------------------------------------
    newPage();
    addHeaderFooter(5);

    doc.fillColor(primaryColor).fontSize(15).font('Helvetica-Bold').text('5. Telemetría, Semáforo de Estabilidad y Simulador 3D', 40, 45);
    doc.fillColor(textMuted).fontSize(10).font('Helvetica')
       .text('Monitoreo en tiempo real de los vectores de vuelo y diagnóstico aerodinámico.', 40, 62);

    y = 85;
    doc.rect(40, y, 515, 190).fillAndStroke(lightBg, borderLine);
    doc.fillColor(accentBlue).fontSize(12).font('Helvetica-Bold').text('A. Indicadores Principales de Telemetría Numérica', 55, y + 12);
    
    const telemetryItems = [
      { label: '• Apogeo Máximo (m):', txt: 'Altura máxima alcanzada en el vértice de la parábola antes de iniciar el descenso.' },
      { label: '• Alcance Horizontal (m):', txt: 'Distancia recorrida desde la rampa de despegue hasta el punto de contacto con el suelo.' },
      { label: '• Velocidad de Escape (Ve):', txt: 'Velocidad del fluido al salir por la boquilla, expresada en m/s y km/h.' },
      { label: '• Relación Empuje / Peso (T/W):', txt: 'Proporción entre el empuje inicial y el peso total del cohete. Si T/W < 1.2, el despegue es inviable.' },
      { label: '• Tiempo Total de Vuelo (s):', txt: 'Duración cronometrada de la fase propulsada más la fase inercial de caída libre.' }
    ];

    let tY = y + 32;
    telemetryItems.forEach((ti) => {
      doc.fillColor(skyColor).fontSize(9.5).font('Helvetica-Bold').text(ti.label, 55, tY);
      doc.fillColor(textDark).fontSize(9).font('Helvetica').text(ti.txt, 190, tY, { width: 350 });
      tY += 30;
    });

    y += 210;
    doc.rect(40, y, 515, 140).fillAndStroke(lightBg, borderLine);
    doc.fillColor(accentBlue).fontSize(12).font('Helvetica-Bold').text('B. Diagnóstico del Semáforo de Estabilidad', 55, y + 12);
    
    const semaforoItems = [
      { color: '• VERDE (Vuelo Estable / Configuración Óptima):', desc: 'La relación T/W supera 2.0, la masa de agua está en el rango 30%-40% y el CoM está correctamente adelantado. ¡Listo para el lanzamiento!' },
      { color: '• AMARILLO (Advertencia / Eficiencia Reducida):', desc: 'El cohete despegará pero perderá altitud debido a exceso de agua (>50%), insuficiente presión (<30 PSI) o elevada fricción de ojiva.' },
      { color: '• ROJO (Aborto de Misión / Despegue Fallido):', desc: 'Relación T/W insuficiente. El cohete es demasiado pesado para el empuje generado. Se debe reducir masa en vacío o incrementar la presión de presurización.' }
    ];

    let sY = y + 32;
    semaforoItems.forEach((si) => {
      doc.fillColor(primaryColor).fontSize(9.5).font('Helvetica-Bold').text(si.color, 55, sY);
      doc.fillColor(textDark).fontSize(9).font('Helvetica').text(si.desc, 55, sY + 14, { width: 485 });
      sY += 36;
    });

    y += 155;
    doc.rect(40, y, 515, 160).fillAndStroke('#f0fdf4', '#86efac');
    doc.fillColor('#166534').fontSize(12).font('Helvetica-Bold').text('C. Animador 3D de Vuelo y Controles de Reproducción', 55, y + 12);
    doc.fillColor(textDark).fontSize(9.5).font('Helvetica').lineGap(3).text(
      'El canvas interactivo reproduce cuadro por cuadro el ascenso y descenso del cohete en un entorno tridimensional.\n\n' +
      '• Botón Play / Pausa: Inicia o detiene la reproducción del modelo físico en tiempo real.\n' +
      '• Selector de Velocidad: Permite analizar la telemetría en cámara lenta (0.5x) o velocidad acelerada (2x).\n' +
      '• Perspectivas de Cámara: Alterna entre cámara fija de rampa, cámara cenital de apogeo y seguimiento del cohete.',
      55, y + 35, { width: 485 }
    );

    // --------------------------------------------------------------------------
    // PAGINA 6: ANÁLISIS CIENTÍFICO DE GRÁFICOS
    // --------------------------------------------------------------------------
    newPage();
    addHeaderFooter(6);

    doc.fillColor(primaryColor).fontSize(15).font('Helvetica-Bold').text('6. Interpretación Científica de los Gráficos de Telemetría', 40, 45);
    doc.fillColor(textMuted).fontSize(10).font('Helvetica')
       .text('Análisis gráfico de la trayectoria parabólica y la termodinámica de expansión.', 40, 62);

    const chartsImgPath = path.join(process.cwd(), 'public', 'images', 'manual_charts.jpg');
    if (fs.existsSync(chartsImgPath)) {
      doc.image(chartsImgPath, 40, 85, { width: 515, height: 210 });
    } else {
      doc.rect(40, 85, 515, 210).fill(lightBg);
    }

    y = 310;
    doc.rect(40, y, 515, 210).fillAndStroke(lightBg, borderLine);
    doc.fillColor(accentBlue).fontSize(12).font('Helvetica-Bold').text('Gráfico 1: Trayectoria de Vuelo en 2D (Altura vs. Distancia)', 55, y + 12);
    doc.fillColor(textDark).fontSize(9.5).font('Helvetica').lineGap(3).text(
      'Muestra la curva parabólica descrita por el cohete desde la rampa hasta el punto de caída. Permite identificar:\n\n' +
      '1. Fase Propulsada (Línea Continua Azul): Corresponde a los primeros milisegundos donde el cohete acelera intensamente expulsando agua.\n' +
      '2. Punto de Apogeo (Marcador Dorado 🎯): Indica la máxima altura sobre el nivel del suelo.\n' +
      '3. Fase Inercial de Caída Libres (Línea Punteada): Descenso bajo la acción de la gravedad y el rozamiento del aire.\n' +
      '4. Punto de Impacto: Muestra el alcance total en metros según el ángulo de inclinación de la rampa.',
      55, y + 32, { width: 485 }
    );

    y += 225;
    doc.rect(40, y, 515, 200).fillAndStroke(lightBg, borderLine);
    doc.fillColor(accentBlue).fontSize(12).font('Helvetica-Bold').text('Gráfico 2: Decaimiento de la Presión Interna vs. Tiempo (Termodinámica)', 55, y + 12);
    doc.fillColor(textDark).fontSize(9.5).font('Helvetica').lineGap(3).text(
      'Representa la curva de despresurización del aire comprimido dentro de la botella durante la expansión adiabática:\n\n' +
      '• Presión Inicial P0 (t = 0s): Corresponde al valor seleccionado en el manómetro del software (e.g. 60 PSI).\n' +
      '• Caída Abrupta: A medida que el volumen ocupado por el agua disminuye, el espacio de aire se expande y la presión cae rápidamente.\n' +
      '• Presión Cero (t_vaciado): El instante exacto en que toda la masa de agua es expulsada y la presión interna se iguala a la presión atmosférica.',
      55, y + 32, { width: 485 }
    );

    // --------------------------------------------------------------------------
    // PAGINA 7: SECCIÓN DE DESCARGAS Y RECURSOS
    // --------------------------------------------------------------------------
    newPage();
    addHeaderFooter(7);

    doc.fillColor(primaryColor).fontSize(15).font('Helvetica-Bold').text('7. Sección de Descarga de Reportes y Recursos STEM', 40, 45);
    doc.fillColor(textMuted).fontSize(10).font('Helvetica')
       .text('Ubicada justo debajo del Gráfico 2 de Termodinámica.', 40, 62);

    y = 85;
    doc.rect(40, y, 515, 145).fillAndStroke('#eff6ff', '#bfdbfe');
    doc.fillColor(accentBlue).fontSize(12).font('Helvetica-Bold').text('A. Descarga del Reporte Científico del Vuelo Actual', 55, y + 12);
    doc.fillColor(textDark).fontSize(9.5).font('Helvetica').lineGap(3).text(
      'Permite a los estudiantes generar documentación oficial de sus pruebas:\n\n' +
      '• Botón "Descargar PDF": Genera una ficha técnica limpia lista para imprimir, con el nombre del equipo, tabla de parámetros de diseño, apogeo, velocidad de escape y la gráfica de trayectoria.\n\n' +
      '• Botón "Descargar CSV": Exporta la tabla de datos numéricos (paso a paso t, x, y, v, P) para realizar gráficos avanzados en Microsoft Excel o Google Sheets.',
      55, y + 32, { width: 485 }
    );

    y += 165;
    doc.rect(40, y, 515, 230).fillAndStroke('#faf5ff', '#e9d5ff');
    doc.fillColor('#7e22ce').fontSize(12).font('Helvetica-Bold').text('B. Botones de Documentos y Guías Oficiales del Programa STEM', 55, y + 12);
    doc.fillColor(textDark).fontSize(9.5).font('Helvetica').lineGap(3).text(
      'En la misma sección de descargas se encuentran integrados los botones directos para los documentos institucionales:\n\n' +
      '1. Botón "Control de Misión Programa STEM" (.docx):\n' +
      'Descarga el documento de Word ubicado en /documents/cm-pstem.docx que contiene la guía curricular, alineación con competencias educativas e instrucciones de seguridad.\n\n' +
      '2. Botón "Manual CONTROL DE MISIÓN v2.4" (.pdf):\n' +
      'Descarga directamente este Manual Oficial en formato PDF en alta resolución para consulta offline o guía impresa en el laboratorio.',
      55, y + 35, { width: 485 }
    );

    // --------------------------------------------------------------------------
    // PAGINA 8: PRUEBAS DE CAMPO, LÍDERES, MÓDULO DOCENTE Y FIRMA
    // --------------------------------------------------------------------------
    newPage();
    addHeaderFooter(8);

    doc.fillColor(primaryColor).fontSize(15).font('Helvetica-Bold').text('8. Gestor de Campo, Tabla de Líderes y Módulo Docente', 40, 45);
    doc.fillColor(textMuted).fontSize(10).font('Helvetica')
       .text('Integración práctica de la simulación con los lanzamientos reales.', 40, 62);

    y = 85;
    doc.rect(40, y, 515, 120).fillAndStroke(lightBg, borderLine);
    doc.fillColor(accentBlue).fontSize(11).font('Helvetica-Bold').text('Gestor de Lanzamientos Reales (Pruebas de Campo)', 55, y + 10);
    doc.fillColor(textDark).fontSize(9).font('Helvetica').lineGap(2).text(
      'Herramienta equipada con cronómetro de campo. Permite ingresar la altitud y distancia medida manualmente con altímetro o clinómetro para calcular el Porcentaje de Eficiencia Aerodinámica comparado contra la simulación teórica.',
      55, y + 26, { width: 485 }
    );

    y += 132;
    doc.rect(40, y, 515, 120).fillAndStroke(lightBg, borderLine);
    doc.fillColor(accentBlue).fontSize(11).font('Helvetica-Bold').text('Tabla de Líderes (Leaderboard) y Comparativa', 55, y + 10);
    doc.fillColor(textDark).fontSize(9).font('Helvetica').lineGap(2).text(
      'Almacena los mejores vuelos registrados durante la sesión escolar. Permite seleccionar dos cohetes para desplegar un análisis comparativo de telemetría y veredictos pedagógicos.',
      55, y + 26, { width: 485 }
    );

    y += 132;
    doc.rect(40, y, 515, 120).fillAndStroke(lightBg, borderLine);
    doc.fillColor(accentBlue).fontSize(11).font('Helvetica-Bold').text('Módulo Pedagógico Docente (Clave de Acceso)', 55, y + 10);
    doc.fillColor(textDark).fontSize(9).font('Helvetica').lineGap(2).text(
      'Área restringida para el profesor mediante la contraseña "stem2026". Permite calificar automáticamente el desempeño del grupo, exportar consolidados de notas del aula en CSV y visualizar la orientación pedagógica curricular.',
      55, y + 26, { width: 485 }
    );

    y += 145;
    doc.rect(40, y, 515, 140).fillAndStroke('#0f172a', '#1e293b');
    doc.fillColor('#ffffff').fontSize(12).font('Helvetica-Bold').text('FIRMA EDITORIAL Y COMPROMISO EDUCATIVO', 55, y + 15, { align: 'center' });
    doc.fillColor('#38bdf8').fontSize(11).font('Helvetica-Bold').text('Mora-Grafic\'s Studio', 55, y + 35, { align: 'center' });
    doc.fillColor('#94a3b8').fontSize(9.5).font('Helvetica').lineGap(3).text(
      'Comprometidos con el desarrollo de la ciencia y la tecnología de los jóvenes estudiantes.\n\n' +
      '© 2026 CONTROL DE MISIÓN v2.4 • Todos los derechos reservados.\n' +
      'Plataforma Escolar para la Enseñanza de las Ciencias Exactas y la Cohetería Experimental.',
      55, y + 55, { width: 485, align: 'center' }
    );

    // Finalizar el documento
    doc.end();

    // La clave: esperar a que el stream termine de escribir en el disco
    stream.on('finish', () => {
      console.log(`Generated PDF successfully: ${filePath}`);
      resolve(filePath);
    });

    stream.on('error', (err) => {
      console.error(`Error generating PDF: ${err}`);
      reject(err);
    });
  });
}

// ============================================================================
// 3. EJECUCIÓN PRINCIPAL
// ============================================================================
async function run() {
  try {
    console.log('Iniciando generación de documentos...');
    await generateDocx();
    await generatePdfManual(); // <-- AHORA SÍ SE ESPERA A QUE TERMINE CORRECTAMENTE
    console.log('✅ Todos los documentos se generaron y guardaron correctamente.');
  } catch (error) {
    console.error('❌ Error durante la generación de documentos:', error);
  }
}

run();