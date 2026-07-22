export type AerodynamicShapeType = 'conica' | 'semiesferica' | 'ogiva';

export interface AerodynamicShape {
  id: AerodynamicShapeType;
  name: string;
  cd: number; // Coeficiente de arrastre (Cd)
  description: string;
}

export interface RocketConfig {
  teamName: string;
  rocketName: string;
  circumference: number; // cm
  height: number; // cm
  stages: 1 | 2;
  waterPercentage: number; // 10% - 90%
  pressurePSI: number; // 20 - 80 PSI
  shape: AerodynamicShapeType;
  launchAngle?: number; // ángulo en grados (30 - 90)
  nozzleDiameter1?: number; // mm
  nozzleDiameter2?: number; // mm

  // VECTORES Y FACTORES FÍSICO-MATEMÁTICOS AVANZADOS
  windSpeed?: number; // km/h (0 - 50 km/h)
  windDirection?: number; // grados (0 - 360°, e.g. 90° = viento cruzado / crosswind)
  altitudeM?: number; // m.s.n.m. (0 - 4000 m)
  nozzleCd?: number; // Coeficiente de descarga de boquilla (0.60 - 1.00)
  payloadMassGrams?: number; // Masa en la ojiva / pelota de tenis en gramos (0 - 150 g)
  finPositionCm?: number; // Posición de las aletas desde la base en cm
  finSpanCm?: number; // Envergadura de aletas en cm
}

export interface SimulationStep {
  time: number; // s
  height: number; // m
  velocity: number; // m/s
  pressurePSI: number; // PSI
  thrust: number; // N
  massWater: number; // kg
  distanceX?: number; // m (Distancia longitudinal)
  distanceZ?: number; // m (Desplazamiento lateral por viento crosswind)
  windDrift?: number; // m
  comPositionCm?: number; // Centro de Masa desde la punta en cm
  copPositionCm?: number; // Centro de Presión desde la punta en cm
  stabilityCalibers?: number; // Margen de estabilidad en calibres
  stage?: number; // Etapa actual (1 o 2)
}

export interface LeaderboardEntry {
  id: string;
  teamName: string;
  rocketName: string;
  maxHeight: number; // m
  escapeVelocity: number; // km/h
  stages: number;
  pressurePSI: number;
  waterPercentage: number;
  shapeName: string;
  timestamp: string;
  circumference?: number;
  height?: number;
  shape?: AerodynamicShapeType;
}
