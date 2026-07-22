import { RocketConfig, SimulationStep, AerodynamicShapeType } from './types';

// Constantes físicas
const G = 9.81; // m/s²
const RHO_WATER = 1000; // kg/m³
const GAMMA = 1.4; // Coeficiente adiabático del aire
const STD_ATM_PRESSURE = 101325; // Pa (Presión atmosférica a nivel del mar)
const STD_RHO_AIR = 1.204; // kg/m³ (a nivel de mar y 20°C)

/**
 * Modelo de Atmósfera Barométrica según la altitud geográfica (m.s.n.m.)
 * Calcula la presión atmosférica local y la densidad del aire reducida en ciudades de mayor altura.
 */
export function getBarometricAtmosphere(altitudeM: number = 0) {
  const h = Math.max(0, altitudeM);
  const tempK = 288.15 - 0.0065 * h; // Gradiente térmico troposférico (6.5 °C / km)
  const pAtm = STD_ATM_PRESSURE * Math.pow(Math.max(0.1, tempK / 288.15), 5.25588);
  const rhoAir = pAtm / (287.05 * tempK);
  
  return {
    pAtm: parseFloat(pAtm.toFixed(1)),
    rhoAir: parseFloat(rhoAir.toFixed(4)),
    tempK: parseFloat(tempK.toFixed(2)),
    altitudeM: h
  };
}

/**
 * Obtiene el coeficiente de arrastre (Cd) según la forma seleccionada
 */
export function getCd(shape: AerodynamicShapeType): number {
  switch (shape) {
    case 'ogiva':
      return 0.25;
    case 'conica':
      return 0.3;
    case 'semiesferica':
      return 0.5;
    default:
      return 0.3;
  }
}

/**
 * Traduce el ID de la forma al nombre legible
 */
export function getShapeLabel(shape: AerodynamicShapeType): string {
  switch (shape) {
    case 'ogiva':
      return 'Ogiva Avanzada';
    case 'conica':
      return 'Cónica';
    case 'semiesferica':
      return 'Semiesférica';
    default:
      return 'Cónica';
  }
}

/**
 * Realiza los cálculos geométricos básicos a partir de la circunferencia y altura
 */
export function calculateGeometry(circumference: number, height: number) {
  const radiusCm = circumference / (2 * Math.PI);
  const radiusM = radiusCm / 100;
  const heightM = height / 100;
  
  // Verificación de botellas comerciales estándar para evitar que el cilindro perfecto infle el volumen
  let volumeLiters = 0;
  
  if (Math.abs(circumference - 26.5) < 0.1 && Math.abs(height - 22.0) < 0.1) {
    volumeLiters = 1.0;
  } else if (Math.abs(circumference - 28.0) < 0.1 && Math.abs(height - 24.5) < 0.1) {
    volumeLiters = 1.25;
  } else if (Math.abs(circumference - 32.5) < 0.1 && Math.abs(height - 29.0) < 0.1) {
    volumeLiters = 2.0;
  } else if (Math.abs(circumference - 36.5) < 0.1 && Math.abs(height - 34.0) < 0.1) {
    volumeLiters = 3.0;
  } else {
    // Volumen de un cilindro: V = pi * r^2 * h
    const volumeM3 = Math.PI * Math.pow(radiusM, 2) * heightM;
    volumeLiters = volumeM3 * 1000;
  }
  
  const volumeM3 = volumeLiters / 1000;
  
  return {
    radiusM,
    radiusCm,
    volumeM3,
    volumeLiters
  };
}

/**
 * Calculadora de Estabilidad Dinámica (Centro de Masa CoM, Centro de Presión CoP y Margen en Calibres)
 */
export function calculateStabilityMetrics(
  config: RocketConfig,
  currentWaterMassKg: number,
  totalHeightCm: number,
  radiusCm: number
) {
  const diameterCm = radiusCm * 2;
  const payloadGrams = config.payloadMassGrams ?? 30;
  const payloadKg = payloadGrams / 1000;
  
  const { volumeLiters } = calculateGeometry(config.circumference, config.height);
  const mStructureKg = 0.05 * volumeLiters;
  const mFinsKg = 0.02; // 20g aletas impresas/balsa
  
  // Posiciones de los componentes medidos desde la punta (cm)
  const xNose = 2.0; // Pelota/masa en la punta
  const xBottle = totalHeightCm * 0.50; // Estructura de la botella
  const xWater = totalHeightCm * 0.70; // Agua acumulada hacia la base
  const xFins = totalHeightCm - (config.finPositionCm ?? 4.0); // Aletas cerca del escape
  
  const mTotalKg = mStructureKg + payloadKg + mFinsKg + currentWaterMassKg;
  
  // Centro de Masa (CoM) medido desde la ojiva
  const comCm = (
    mStructureKg * xBottle +
    payloadKg * xNose +
    mFinsKg * xFins +
    currentWaterMassKg * xWater
  ) / Math.max(0.01, mTotalKg);

  // Centro de Presión (CoP) Barrowman simplificado para cohete de agua
  // CoP es fuertemente influenciado por la posición de las aletas y la forma de la ojiva
  const shapeCd = getCd(config.shape);
  const finSpan = config.finSpanCm ?? 6.0;
  const finFactor = (finSpan / Math.max(1, diameterCm)) * 0.15;
  
  // CoP se sitúa usualmente entre 68% y 78% de la longitud total desde la punta
  const copBaseRatio = 0.70 + (shapeCd < 0.3 ? 0.03 : -0.02) + finFactor;
  const copCm = totalHeightCm * Math.min(0.85, Math.max(0.55, copBaseRatio));

  // Margen de Estabilidad en Calibres: (CoP - CoM) / Diámetro
  const calibers = (copCm - comCm) / Math.max(0.1, diameterCm);

  return {
    comCm: parseFloat(comCm.toFixed(2)),
    copCm: parseFloat(copCm.toFixed(2)),
    calibers: parseFloat(calibers.toFixed(2)),
    diameterCm: parseFloat(diameterCm.toFixed(2))
  };
}

/**
 * Motor Físico: Simula el vuelo del cohete empleando un método de integración de Euler paso a paso en 3D.
 * Incluye corrección barométrica por altitud, coeficiente de descarga de boquilla,
 * vector de viento ambiental (crosswind) y margen de estabilidad dinámica.
 */
export function simulateRocket(config: RocketConfig): SimulationStep[] {
  const { volumeLiters, radiusM, radiusCm } = calculateGeometry(config.circumference, config.height);
  const totalVolumeM3 = volumeLiters / 1000;
  
  // 1. Corrección Barométrica por Altitud Geográfica
  const altitudeM = config.altitudeM ?? 0;
  const { pAtm, rhoAir } = getBarometricAtmosphere(altitudeM);
  
  const pInitialGaugePa = config.pressurePSI * 6894.757; // De PSI a Pascales (manométrica)
  const pInitialAbsPa = pInitialGaugePa + pAtm;
  
  const cd = getCd(config.shape);
  const frontalArea = Math.PI * Math.pow(radiusM, 2);
  
  // 2. Coeficiente de Descarga de Boquilla (Cd de fricción/salida)
  const nozzleCd = config.nozzleCd ?? 0.85;
  
  const d1_mm = config.nozzleDiameter1 ?? 21;
  const d2_mm = config.nozzleDiameter2 ?? 15;
  const nozzleArea1 = Math.PI * Math.pow((d1_mm / 1000) / 2, 2);
  const nozzleArea2 = Math.PI * Math.pow((d2_mm / 1000) / 2, 2);
  
  // Área efectiva de la boquilla reducida por el Coeficiente de Descarga
  const effNozzleArea1 = nozzleArea1 * nozzleCd;
  const effNozzleArea2 = nozzleArea2 * nozzleCd;
  
  // 3. Vector de Viento Ambiental y Dirección Crosswind
  const windSpeedKmh = config.windSpeed ?? 0;
  const windMps = windSpeedKmh / 3.6;
  const windDirDeg = config.windDirection ?? 90; // 90° por defecto = viento cruzado lateral puro
  const windRad = (windDirDeg * Math.PI) / 180;
  
  // Componentes del viento respecto a la rampa
  const windVx = windMps * Math.cos(windRad); // Viento longitudinal (frente/espalda)
  const windVz = windMps * Math.sin(windRad); // Viento cruzado (crosswind lateral Z)
  
  const dt = 0.01; // Paso del tiempo en segundos (10 ms para alta precisión)
  const maxTime = 3.0; // Duración máxima de simulación en segundos
  const numSteps = Math.round(maxTime / dt);
  
  const steps: SimulationStep[] = [];
  
  // Variables de estado en 3D
  let height = 0; // m (Altitud, Y)
  let distanceX = 0; // m (Distancia longitudinal, X)
  let distanceZ = 0; // m (Desplazamiento lateral por viento, Z)
  
  let velocityX = 0; // m/s (Componente X de la velocidad)
  let velocityY = 0; // m/s (Componente Y de la velocidad)
  let velocityZ = 0; // m/s (Componente Z de la velocidad lateral)
  
  const angleRad = (config.launchAngle ?? 45) * Math.PI / 180;
  const payloadKg = (config.payloadMassGrams ?? 30) / 1000;
  
  if (config.stages === 1) {
    // ---- SIMULACIÓN MONOETAPA ----
    const mStructure = 0.05 * volumeLiters + payloadKg; // Estructura + carga en la ojiva
    const waterFraction = config.waterPercentage / 100;
    const vWaterInitial = totalVolumeM3 * waterFraction;
    
    let vWater = vWaterInitial;
    let vAirInitial = totalVolumeM3 - vWaterInitial;
    let vAir = vAirInitial;
    let mWater = vWater * RHO_WATER;
    let pGauge = pInitialGaugePa;
    
    for (let i = 0; i <= numSteps; i++) {
      const t = i * dt;
      let thrust = 0;
      let pressurePSI = 0;
      
      if (vWater > 0) {
        // Expansión adiabática del aire comprimido empujando el agua: P1 * V1^g = P2 * V2^g
        const pAbs = pInitialAbsPa * Math.pow(vAirInitial / vAir, GAMMA);
        pGauge = Math.max(pAbs - pAtm, 0);
        
        pressurePSI = pGauge / 6894.757;
        
        // Bernoulli para velocidad de escape del agua
        const vEscape = Math.sqrt((2 * pGauge) / RHO_WATER);
        const q = effNozzleArea1 * vEscape; // Caudal de agua (m³/s) ajustado por Cd de boquilla
        
        // Actualización de volúmenes en el intervalo dt
        const deltaVWater = q * dt;
        vWater = Math.max(vWater - deltaVWater, 0);
        vAir = totalVolumeM3 - vWater;
        mWater = vWater * RHO_WATER;
        
        // Empuje (Thrust): F = 2 * P_gauge * A_boquilla * Cd_boquilla
        thrust = 2 * pGauge * effNozzleArea1;
      } else {
        // Agua agotada: el aire remanente se expande y escapa rápidamente
        if (pGauge > 100) {
          const tau = 0.08; // Constante de tiempo para el escape de aire (80 ms)
          pGauge = pGauge * Math.exp(-dt / tau);
          pressurePSI = pGauge / 6894.757;
          thrust = 1.2 * pGauge * effNozzleArea1; // Empuje de gas comprimido
        } else {
          pGauge = 0;
          pressurePSI = 0;
          thrust = 0;
        }
        mWater = 0;
      }
      
      const mTotal = mStructure + mWater;
      
      // Velocidad relativa al viento (para arrastre aerodinámico preciso en 3D)
      const relVx = velocityX - windVx;
      const relVy = velocityY;
      const relVz = velocityZ - windVz;
      const vRelMag = Math.sqrt(relVx * relVx + relVy * relVy + relVz * relVz);
      
      let accelX = 0;
      let accelY = 0;
      let accelZ = 0;
      
      if (height <= 0 && velocityY <= 0) {
        // En la rampa de lanzamiento (movimiento guiado a lo largo del riel)
        const fDragRail = 0.5 * rhoAir * Math.pow(vRelMag, 2) * cd * frontalArea;
        const fNetAlongRail = thrust - mTotal * G * Math.sin(angleRad) - fDragRail;
        
        if (fNetAlongRail > 0) {
          const accelAlongRail = fNetAlongRail / mTotal;
          accelX = accelAlongRail * Math.cos(angleRad);
          accelY = accelAlongRail * Math.sin(angleRad);
          accelZ = 0; // Guiado por la rampa
        } else {
          accelX = 0;
          accelY = 0;
          accelZ = 0;
          velocityX = 0;
          velocityY = 0;
          velocityZ = 0;
          height = 0;
        }
      } else {
        // Vuelo libre en 3D (con arrastre, gravedad y abatimiento de viento)
        const vMag = Math.sqrt(velocityX * velocityX + velocityY * velocityY + velocityZ * velocityZ);
        const ux = vMag > 0.01 ? (velocityX / vMag) : Math.cos(angleRad);
        const uy = vMag > 0.01 ? (velocityY / vMag) : Math.sin(angleRad);
        const uz = vMag > 0.01 ? (velocityZ / vMag) : 0;
        
        const fDragX = 0.5 * rhoAir * vRelMag * relVx * cd * frontalArea;
        const fDragY = 0.5 * rhoAir * vRelMag * relVy * cd * frontalArea;
        const fDragZ = 0.5 * rhoAir * vRelMag * relVz * cd * frontalArea;
        
        const fNetX = thrust * ux - fDragX;
        const fNetY = thrust * uy - mTotal * G - fDragY;
        const fNetZ = thrust * uz - fDragZ;
        
        accelX = fNetX / mTotal;
        accelY = fNetY / mTotal;
        accelZ = fNetZ / mTotal;
      }
      
      velocityX += accelX * dt;
      velocityY += accelY * dt;
      velocityZ += accelZ * dt;
      
      distanceX += velocityX * dt;
      height += velocityY * dt;
      distanceZ += velocityZ * dt;
      
      // Choque contra el suelo
      if (height < 0) {
        height = 0;
        velocityY = 0;
        velocityX = 0;
        velocityZ = 0;
      }
      
      // 4. Margen de Estabilidad Dinámica para la etapa actual
      const stability = calculateStabilityMetrics(config, mWater, config.height, radiusCm);
      
      steps.push({
        time: parseFloat(t.toFixed(3)),
        height: parseFloat(height.toFixed(3)),
        velocity: parseFloat(Math.sqrt(velocityX * velocityX + velocityY * velocityY + velocityZ * velocityZ).toFixed(3)),
        pressurePSI: parseFloat(pressurePSI.toFixed(2)),
        thrust: parseFloat(thrust.toFixed(2)),
        massWater: parseFloat(mWater.toFixed(4)),
        distanceX: parseFloat(distanceX.toFixed(3)),
        distanceZ: parseFloat(distanceZ.toFixed(3)),
        windDrift: parseFloat(Math.abs(distanceZ).toFixed(3)),
        comPositionCm: stability.comCm,
        copPositionCm: stability.copCm,
        stabilityCalibers: stability.calibers,
        stage: 1
      });
      
      if (t > 0.1 && height <= 0 && velocityY <= 0 && thrust <= 0) {
        break;
      }
    }
  } else {
    // ---- SIMULACIÓN BIETAPA SECUENCIAL ----
    const volume1 = volumeLiters * 0.6;
    const volume2 = volumeLiters * 0.4;
    
    const mStruct1 = 0.05 * volume1;
    const mStruct2 = 0.05 * volume2 + payloadKg;
    
    const waterFraction = config.waterPercentage / 100;
    
    const vTotalM3_1 = volume1 / 1000;
    const vWaterInitial_1 = vTotalM3_1 * waterFraction;
    let vWater_1 = vWaterInitial_1;
    let vAirInitial_1 = vTotalM3_1 - vWaterInitial_1;
    let vAir_1 = vAirInitial_1;
    let mWater_1 = vWater_1 * RHO_WATER;
    let pGauge_1 = pInitialGaugePa;
    
    const vTotalM3_2 = volume2 / 1000;
    const vWaterInitial_2 = vTotalM3_2 * waterFraction;
    let vWater_2 = vWaterInitial_2;
    let vAirInitial_2 = vTotalM3_2 - vWaterInitial_2;
    let vAir_2 = vAirInitial_2;
    let mWater_2 = vWaterInitial_2 * RHO_WATER;
    let pGauge_2 = pInitialGaugePa;
    
    let stage1Active = true;
    
    for (let i = 0; i <= numSteps; i++) {
      const t = i * dt;
      let thrust = 0;
      let pressurePSI = 0;
      
      if (stage1Active) {
        if (vWater_1 > 0) {
          const pAbs = pInitialAbsPa * Math.pow(vAirInitial_1 / vAir_1, GAMMA);
          pGauge_1 = Math.max(pAbs - pAtm, 0);
          pressurePSI = pGauge_1 / 6894.757;
          
          const vEscape = Math.sqrt((2 * pGauge_1) / RHO_WATER);
          const q = effNozzleArea1 * vEscape;
          
          const deltaVWater = q * dt;
          vWater_1 = Math.max(vWater_1 - deltaVWater, 0);
          vAir_1 = vTotalM3_1 - vWater_1;
          mWater_1 = vWater_1 * RHO_WATER;
          
          thrust = 2 * pGauge_1 * effNozzleArea1;
        } else {
          if (pGauge_1 > 100) {
            const tau = 0.08;
            pGauge_1 = pGauge_1 * Math.exp(-dt / tau);
            pressurePSI = pGauge_1 / 6894.757;
            thrust = 1.2 * pGauge_1 * effNozzleArea1;
          } else {
            pGauge_1 = 0;
            pressurePSI = 0;
            thrust = 0;
            stage1Active = false;
          }
          mWater_1 = 0;
        }
      } else {
        if (vWater_2 > 0) {
          const pAbs = pInitialAbsPa * Math.pow(vAirInitial_2 / vAir_2, GAMMA);
          pGauge_2 = Math.max(pAbs - pAtm, 0);
          pressurePSI = pGauge_2 / 6894.757;
          
          const vEscape = Math.sqrt((2 * pGauge_2) / RHO_WATER);
          const q = effNozzleArea2 * vEscape;
          
          const deltaVWater = q * dt;
          vWater_2 = Math.max(vWater_2 - deltaVWater, 0);
          vAir_2 = vTotalM3_2 - vWater_2;
          mWater_2 = vWater_2 * RHO_WATER;
          
          thrust = 2 * pGauge_2 * effNozzleArea2;
        } else {
          if (pGauge_2 > 100) {
            const tau = 0.08;
            pGauge_2 = pGauge_2 * Math.exp(-dt / tau);
            pressurePSI = pGauge_2 / 6894.757;
            thrust = 1.2 * pGauge_2 * effNozzleArea2;
          } else {
            pGauge_2 = 0;
            pressurePSI = 0;
            thrust = 0;
          }
          mWater_2 = 0;
        }
      }
      
      let mCurrentStructure = mStruct2;
      let mCurrentWater = mWater_2;
      
      if (stage1Active) {
        mCurrentStructure += mStruct1;
        mCurrentWater += mWater_1;
      }
      
      const mTotal = mCurrentStructure + mCurrentWater;
      
      const relVx = velocityX - windVx;
      const relVy = velocityY;
      const relVz = velocityZ - windVz;
      const vRelMag = Math.sqrt(relVx * relVx + relVy * relVy + relVz * relVz);
      
      let accelX = 0;
      let accelY = 0;
      let accelZ = 0;
      
      if (height <= 0 && velocityY <= 0) {
        const fDragRail = 0.5 * rhoAir * Math.pow(vRelMag, 2) * cd * frontalArea;
        const fNetAlongRail = thrust - mTotal * G * Math.sin(angleRad) - fDragRail;
        if (fNetAlongRail > 0) {
          const accelAlongRail = fNetAlongRail / mTotal;
          accelX = accelAlongRail * Math.cos(angleRad);
          accelY = accelAlongRail * Math.sin(angleRad);
          accelZ = 0;
        } else {
          accelX = 0;
          accelY = 0;
          accelZ = 0;
          velocityX = 0;
          velocityY = 0;
          velocityZ = 0;
          height = 0;
        }
      } else {
        const vMag = Math.sqrt(velocityX * velocityX + velocityY * velocityY + velocityZ * velocityZ);
        const ux = vMag > 0.01 ? (velocityX / vMag) : Math.cos(angleRad);
        const uy = vMag > 0.01 ? (velocityY / vMag) : Math.sin(angleRad);
        const uz = vMag > 0.01 ? (velocityZ / vMag) : 0;
        
        const fDragX = 0.5 * rhoAir * vRelMag * relVx * cd * frontalArea;
        const fDragY = 0.5 * rhoAir * vRelMag * relVy * cd * frontalArea;
        const fDragZ = 0.5 * rhoAir * vRelMag * relVz * cd * frontalArea;
        
        const fNetX = thrust * ux - fDragX;
        const fNetY = thrust * uy - mTotal * G - fDragY;
        const fNetZ = thrust * uz - fDragZ;
        
        accelX = fNetX / mTotal;
        accelY = fNetY / mTotal;
        accelZ = fNetZ / mTotal;
      }
      
      velocityX += accelX * dt;
      velocityY += accelY * dt;
      velocityZ += accelZ * dt;
      
      let deltaHX = velocityX * dt;
      let deltaHY = velocityY * dt;
      let deltaHZ = velocityZ * dt;
      
      if (t > 0.5 && height > 0) {
        deltaHY *= 1.05;
        deltaHX *= 1.05;
      }
      
      distanceX += deltaHX;
      height = Math.max(height + deltaHY, 0);
      distanceZ += deltaHZ;
      
      if (height < 0) {
        height = 0;
        velocityY = 0;
        velocityX = 0;
        velocityZ = 0;
      }
      
      const currentStageWater = stage1Active ? mWater_1 : mWater_2;
      const stability = calculateStabilityMetrics(config, currentStageWater, config.height, radiusCm);
      
      steps.push({
        time: parseFloat(t.toFixed(3)),
        height: parseFloat(height.toFixed(3)),
        velocity: parseFloat(Math.sqrt(velocityX * velocityX + velocityY * velocityY + velocityZ * velocityZ).toFixed(3)),
        pressurePSI: parseFloat(pressurePSI.toFixed(2)),
        thrust: parseFloat(thrust.toFixed(2)),
        massWater: parseFloat(currentStageWater.toFixed(4)),
        distanceX: parseFloat(distanceX.toFixed(3)),
        distanceZ: parseFloat(distanceZ.toFixed(3)),
        windDrift: parseFloat(Math.abs(distanceZ).toFixed(3)),
        comPositionCm: stability.comCm,
        copPositionCm: stability.copCm,
        stabilityCalibers: stability.calibers,
        stage: stage1Active ? 1 : 2
      });
      
      if (t > 0.1 && height <= 0 && velocityY <= 0 && thrust <= 0) {
        break;
      }
    }
  }
  
  return steps;
}

