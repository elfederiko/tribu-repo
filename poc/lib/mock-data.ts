export interface ActiveInsurance {
  id: string;
  type: string;
  company: string;
  icon: string;
  expiresAt: string;
  monthlyPremium: number;
  sumAssured: number;
  status: "active" | "expiring-soon";
  source: "uploaded" | "tribu";
}

export interface CoverageGap {
  id: string;
  type: string;
  icon: string;
  riskAmount: number;
  description: string;
  severity: "high" | "medium" | "low";
}

export const activeInsurances: ActiveInsurance[] = [
  {
    id: "1",
    type: "Seguro Automotriz",
    company: "Mapfre Seguros",
    icon: "car",
    expiresAt: "2026-08-15",
    monthlyPremium: 45000,
    sumAssured: 18000000,
    status: "active",
    source: "uploaded",
  },
  {
    id: "2",
    type: "Seguro de Hogar",
    company: "Sura Chile",
    icon: "home",
    expiresAt: "2026-04-20",
    monthlyPremium: 32000,
    sumAssured: 85000000,
    status: "expiring-soon",
    source: "uploaded",
  },
  {
    id: "3",
    type: "Seguro de Vida",
    company: "MetLife",
    icon: "heart-pulse",
    expiresAt: "2027-01-10",
    monthlyPremium: 28000,
    sumAssured: 120000000,
    status: "active",
    source: "tribu",
  },
];

export const coverageGaps: CoverageGap[] = [
  {
    id: "g1",
    type: "Seguro de Salud Complementario",
    icon: "stethoscope",
    riskAmount: 15000000,
    description: "Sin cobertura para gastos médicos mayores",
    severity: "high",
  },
  {
    id: "g2",
    type: "Seguro de Responsabilidad Civil",
    icon: "shield-alert",
    riskAmount: 8500000,
    description: "Sin protección ante demandas de terceros",
    severity: "medium",
  },
  {
    id: "g3",
    type: "Seguro de Accidentes Personales",
    icon: "activity",
    riskAmount: 5000000,
    description: "Sin cobertura por accidentes fuera del trabajo",
    severity: "medium",
  },
  {
    id: "g4",
    type: "Seguro de Viaje",
    icon: "plane",
    riskAmount: 3200000,
    description: "Sin cobertura para viajes internacionales",
    severity: "low",
  },
];

export const totalRiskAmount = coverageGaps.reduce(
  (sum, gap) => sum + gap.riskAmount,
  0
);

export const coverageScore = 62; // percentage

export interface PolicyDetail {
  id: string;
  type: string;
  company: string;
  policyNumber: string;
  icon: string;
  status: "active" | "expiring-soon";
  source: "uploaded" | "tribu";
  startDate: string;
  endDate: string;
  monthlyPremium: number;
  sumAssured: number;
  deductible: number;
  coverages: { name: string; included: boolean; riskNote?: string; riskAmount?: number; stat?: string }[];
  assetInfo?: { label: string; title: string; subtitle: string };
  payment?: {
    method: "tarjeta" | "debito" | "transferencia";
    detail: string;
    nextPayment: string;
    frequency: "mensual" | "trimestral" | "anual";
  };
  marketComparison: {
    currentPrice: number;
    bestPrice: number;
    bestCompany: string;
    savings: number;
    savingsPercent: number;
  };
}

export const policiesById: Record<string, PolicyDetail> = {
  "1": {
    id: "1",
    type: "Seguro Automotriz",
    company: "Mapfre Seguros",
    policyNumber: "POL-2024-087432",
    icon: "car",
    status: "active",
    source: "uploaded",
    startDate: "2025-08-15",
    endDate: "2026-08-15",
    monthlyPremium: 45000,
    sumAssured: 18000000,
    deductible: 350000,
    coverages: [
      { name: "Daños a terceros", included: true },
      { name: "Robo total", included: true },
      { name: "Daños propios por colisión", included: true },
      { name: "Asistencia en ruta 24/7", included: true },
      { name: "Cristales y lunas", included: false, riskNote: "Un piedrazo en el parabrisas sale de tu bolsillo", riskAmount: 800000, stat: "1 de cada 5 autos sufre daño en cristales al año" },
      { name: "Daños por fenómenos naturales", included: false, riskNote: "Granizo o inundación no están cubiertos", riskAmount: 1900000, stat: "En 2025 hubo 3 tormentas de granizo severas en Santiago" },
    ],
    assetInfo: {
      label: "Vehículo asegurado",
      title: "Toyota Corolla Cross 2024",
      subtitle: "Patente: GHKL-42",
    },
    marketComparison: {
      currentPrice: 45000,
      bestPrice: 38200,
      bestCompany: "HDI Seguros",
      savings: 6800,
      savingsPercent: 15,
    },
  },
  "2": {
    id: "2",
    type: "Seguro de Hogar",
    company: "Sura Chile",
    policyNumber: "POL-2024-051298",
    icon: "home",
    status: "expiring-soon",
    source: "uploaded",
    startDate: "2025-04-20",
    endDate: "2026-04-20",
    monthlyPremium: 32000,
    sumAssured: 85000000,
    deductible: 500000,
    coverages: [
      { name: "Incendio y explosión", included: true },
      { name: "Terremoto", included: true },
      { name: "Robo con fuerza", included: true },
      { name: "Daños por agua", included: true },
      { name: "Responsabilidad civil del hogar", included: true },
      { name: "Equipos electrónicos", included: false, riskNote: "Tu notebook o TV no tienen cobertura ante robo o daño", riskAmount: 2500000, stat: "El 12% de los hogares reporta robo de equipos al año" },
      { name: "Joyas y objetos de valor", included: false, riskNote: "Objetos de alto valor no están protegidos", riskAmount: 1700000, stat: "Perdida promedio en siniestros de hogar: $1.4M en objetos" },
    ],
    assetInfo: {
      label: "Propiedad asegurada",
      title: "Departamento 85m² — Providencia",
      subtitle: "Rol: 1234-5678",
    },
    marketComparison: {
      currentPrice: 32000,
      bestPrice: 27500,
      bestCompany: "BCI Seguros",
      savings: 4500,
      savingsPercent: 14,
    },
  },
  "3": {
    id: "3",
    type: "Seguro de Vida",
    company: "MetLife",
    policyNumber: "POL-2025-003871",
    icon: "heart-pulse",
    status: "active",
    source: "tribu",
    startDate: "2025-01-10",
    endDate: "2027-01-10",
    monthlyPremium: 28000,
    sumAssured: 120000000,
    deductible: 0,
    coverages: [
      { name: "Fallecimiento por cualquier causa", included: true },
      { name: "Invalidez total y permanente", included: true },
      { name: "Enfermedades graves (6 cubiertas)", included: true },
      { name: "Doble indemnización por accidente", included: true },
      { name: "Renta mensual por incapacidad", included: false, riskNote: "Si no podés trabajar, no tendrías renta mensual", riskAmount: 1200000, stat: "El 8% de los trabajadores sufre incapacidad temporal al año" },
      { name: "Cobertura para cónyuge", included: false, riskNote: "Tu pareja no queda protegida con esta póliza", riskAmount: 600000, stat: "El 40% de las familias depende de dos ingresos" },
    ],
    assetInfo: {
      label: "Asegurado",
      title: "Federico García — 34 años",
      subtitle: "Beneficiarios: María García (cónyuge), Tomás García (hijo)",
    },
    payment: {
      method: "tarjeta",
      detail: "Mastercard ····3201",
      nextPayment: "2026-04-10",
      frequency: "mensual",
    },
    marketComparison: {
      currentPrice: 28000,
      bestPrice: 25200,
      bestCompany: "Chilena Consolidada",
      savings: 2800,
      savingsPercent: 10,
    },
  },
};

// Keep backward compat
export const policyDetail = policiesById["1"];

export const onboardingQuestions = [
  { id: "car", question: "¿Tenés auto o vehículo?", icon: "car" },
  {
    id: "home",
    question: "¿Tenés una propiedad o hipoteca?",
    icon: "home",
  },
  {
    id: "health",
    question: "¿Tenés seguro de salud complementario?",
    icon: "stethoscope",
  },
  { id: "life", question: "¿Tenés seguro de vida?", icon: "heart-pulse" },
  {
    id: "liability",
    question: "¿Tenés seguro de responsabilidad civil?",
    icon: "shield-alert",
  },
  {
    id: "travel",
    question: "¿Viajás al exterior con frecuencia?",
    icon: "plane",
  },
];

export const uploadItems = [
  {
    id: "car",
    type: "Seguro Automotriz",
    icon: "car",
    instruction:
      "Subí el PDF de tu póliza de auto o reenviá el mail de la aseguradora",
  },
  {
    id: "home",
    type: "Seguro de Hogar",
    icon: "home",
    instruction:
      "Subí el PDF de tu póliza de hogar o hipotecaria",
  },
  {
    id: "life",
    type: "Seguro de Vida",
    icon: "heart-pulse",
    instruction:
      "Subí el PDF de tu póliza de vida o el certificado de cobertura",
  },
];

export interface InsuranceQuote {
  company: string;
  monthlyPremium: number;
  sumAssured: number;
  deductible: number;
  rating: number;
  highlights: string[];
  recommended?: boolean;
}

export const quotesByGapId: Record<string, { type: string; icon: string; riskAmount: number; description: string; quotes: InsuranceQuote[] }> = {
  g1: {
    type: "Seguro de Salud Complementario",
    icon: "stethoscope",
    riskAmount: 15000000,
    description: "Cobertura para gastos médicos mayores, hospitalización y consultas especialistas",
    quotes: [
      { company: "Bupa Chile", monthlyPremium: 42000, sumAssured: 20000000, deductible: 200000, rating: 5, highlights: ["Red médica amplia", "Cobertura dental incluida", "Sin copago en urgencias"], recommended: true },
      { company: "Colmena Golden Cross", monthlyPremium: 38500, sumAssured: 18000000, deductible: 250000, rating: 4, highlights: ["Precio competitivo", "Telemedicina incluida", "Reembolso rápido"] },
      { company: "Cruz Blanca", monthlyPremium: 35000, sumAssured: 15000000, deductible: 300000, rating: 4, highlights: ["Menor costo mensual", "Buena red de clínicas", "App para gestión"] },
    ],
  },
  g2: {
    type: "Seguro de Responsabilidad Civil",
    icon: "shield-alert",
    riskAmount: 8500000,
    description: "Protección ante demandas y reclamos de terceros por daños materiales o personales",
    quotes: [
      { company: "Sura Chile", monthlyPremium: 18500, sumAssured: 10000000, deductible: 150000, rating: 5, highlights: ["Cobertura integral", "Asistencia legal incluida", "Sin límite de eventos"], recommended: true },
      { company: "HDI Seguros", monthlyPremium: 15800, sumAssured: 8500000, deductible: 200000, rating: 4, highlights: ["Buen precio", "Cobertura profesional", "Proceso de siniestro ágil"] },
      { company: "Mapfre Seguros", monthlyPremium: 16200, sumAssured: 9000000, deductible: 180000, rating: 4, highlights: ["Marca reconocida", "Cobertura internacional", "Descuento por bundle"] },
    ],
  },
  g3: {
    type: "Seguro de Accidentes Personales",
    icon: "activity",
    riskAmount: 5000000,
    description: "Cobertura por accidentes fuera del ámbito laboral, incluyendo deportes y actividades recreativas",
    quotes: [
      { company: "MetLife", monthlyPremium: 12000, sumAssured: 8000000, deductible: 100000, rating: 5, highlights: ["Cobertura deportiva", "Indemnización rápida", "Sin carencia"], recommended: true },
      { company: "Chilena Consolidada", monthlyPremium: 9800, sumAssured: 6000000, deductible: 150000, rating: 4, highlights: ["Económico", "Cobertura 24/7", "Incluye gastos médicos"] },
    ],
  },
  g4: {
    type: "Seguro de Viaje",
    icon: "plane",
    riskAmount: 3200000,
    description: "Cobertura médica, de equipaje y cancelación para viajes internacionales",
    quotes: [
      { company: "Assist Card", monthlyPremium: 8500, sumAssured: 5000000, deductible: 50000, rating: 5, highlights: ["Cobertura global", "App 24/7", "COVID incluido"], recommended: true },
      { company: "Universal Assistance", monthlyPremium: 7200, sumAssured: 4000000, deductible: 80000, rating: 4, highlights: ["Multi-viaje anual", "Equipaje incluido", "Precio accesible"] },
    ],
  },
};
