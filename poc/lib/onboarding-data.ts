// ── State encoding ──
export function encodeState(state: Record<string, unknown>): string {
  return encodeURIComponent(btoa(JSON.stringify(state)));
}
export function decodeState(encoded: string): Record<string, unknown> {
  try {
    return JSON.parse(atob(decodeURIComponent(encoded)));
  } catch {
    return {};
  }
}

// ── Persona questions ──
export interface PersonaQuestion {
  id: string;
  question: string;
  subtitle: string;
  icon: string;
  /** If "no", this is the risk exposure in CLP */
  riskAmount: number;
  /** Risk description for persona (emotional/family) */
  riskCopy: string;
  /** Risk copy when user has kids */
  riskCopyWithKids?: string;
  /** Insurance type label */
  insuranceType: string;
  /** Suggested UF/month price */
  ufPrice: number;
}

export const personaQuestions: PersonaQuestion[] = [
  {
    id: "hijos",
    question: "¿Tenés hijos?",
    subtitle: "Esto nos ayuda a personalizar tu análisis de riesgo",
    icon: "baby",
    riskAmount: 0,
    riskCopy: "",
    insuranceType: "",
    ufPrice: 0,
  },
  {
    id: "auto",
    question: "¿Tenés auto o vehículo?",
    subtitle: "Incluye auto, moto, camioneta u otro vehículo",
    icon: "car",
    riskAmount: 18000000,
    riskCopy: "Un accidente sin seguro puede costarte años de ahorro",
    riskCopyWithKids: "Un accidente sin seguro puede costarte años de ahorro — con hijos, no te podés dar ese lujo",
    insuranceType: "Seguro Automotriz",
    ufPrice: 1.2,
  },
  {
    id: "propiedad",
    question: "¿Tenés una propiedad?",
    subtitle: "Incluye propiedad propia con o sin hipoteca",
    icon: "home",
    riskAmount: 85000000,
    riskCopy: "Un incendio o terremoto podría dejarte sin tu hogar",
    riskCopyWithKids: "Un incendio o terremoto podría dejar a tu familia en la calle",
    insuranceType: "Seguro de Hogar",
    ufPrice: 0.8,
  },
  {
    id: "salud",
    question: "¿Tenés seguro de salud complementario?",
    subtitle: "Adicional a tu plan de salud obligatorio",
    icon: "stethoscope",
    riskAmount: 15000000,
    riskCopy: "Una urgencia médica podría costarte millones de tu bolsillo",
    riskCopyWithKids: "Una urgencia médica de tus hijos podría costarte millones",
    insuranceType: "Seguro de Salud",
    ufPrice: 1.1,
  },
  {
    id: "vida",
    question: "¿Tenés seguro de vida?",
    subtitle: "Cobertura por fallecimiento o invalidez",
    icon: "heart-pulse",
    riskAmount: 120000000,
    riskCopy: "Si te pasa algo, ¿quién cubre tus deudas y gastos?",
    riskCopyWithKids: "Si te pasa algo, tu familia queda sin ingresos — tus hijos dependen de vos",
    insuranceType: "Seguro de Vida",
    ufPrice: 0.7,
  },
  {
    id: "rc",
    question: "¿Tenés seguro de responsabilidad civil?",
    subtitle: "Protección ante demandas de terceros",
    icon: "shield-alert",
    riskAmount: 8500000,
    riskCopy: "Una demanda de un tercero sale directo de tu bolsillo",
    insuranceType: "Seguro de Resp. Civil",
    ufPrice: 0.5,
  },
  {
    id: "viaje",
    question: "¿Viajás al exterior con frecuencia?",
    subtitle: "Para cobertura médica y equipaje en el exterior",
    icon: "plane",
    riskAmount: 3200000,
    riskCopy: "Un imprevisto en el exterior puede arruinarte el viaje y el bolsillo",
    insuranceType: "Seguro de Viaje",
    ufPrice: 0.2,
  },
];

// ── Empresa industries ──
export interface Industry {
  id: string;
  name: string;
  subtitle: string;
  icon: string;
}

export const industries: Industry[] = [
  { id: "tech", name: "Tecnología", subtitle: "Software, SaaS, startups", icon: "monitor" },
  { id: "gastro", name: "Gastronomía", subtitle: "Restaurantes, bares, catering", icon: "utensils" },
  { id: "construccion", name: "Construcción", subtitle: "Obras, contratistas, inmobiliarias", icon: "hard-hat" },
  { id: "retail", name: "Comercio / Retail", subtitle: "Tiendas, e-commerce, distribución", icon: "store" },
  { id: "servicios", name: "Servicios Profesionales", subtitle: "Consultoría, legal, contable", icon: "briefcase" },
  { id: "transporte", name: "Transporte / Logística", subtitle: "Fletes, courier, almacenaje", icon: "truck" },
  { id: "salud", name: "Salud / Clínicas", subtitle: "Consultorios, centros médicos, farmacias", icon: "heart-pulse" },
  { id: "manufactura", name: "Manufactura", subtitle: "Fábricas, producción, procesamiento", icon: "factory" },
];

// ── Empresa questions by category ──
export type EmpresaCategory = "negocio" | "empleados" | "activos";

export interface EmpresaQuestion {
  id: string;
  question: string;
  subtitle: string;
  icon: string;
  category: EmpresaCategory;
  /** Which industries see this question */
  industries: string[];
  riskAmount: number;
  /** Risk copy — PYME/operational tone */
  riskCopy: string;
  insuranceType: string;
  ufPrice: number;
}

export const categoryLabels: Record<EmpresaCategory, { title: string; intro: string }> = {
  negocio: {
    title: "Protección del negocio",
    intro: "Hablemos de cómo proteger lo que construiste",
  },
  empleados: {
    title: "Protección de tu equipo",
    intro: "Ahora hablemos de tu equipo",
  },
  activos: {
    title: "Activos y operación",
    intro: "Veamos tus activos y operación",
  },
};

const ALL = ["tech", "gastro", "construccion", "retail", "servicios", "transporte", "salud", "manufactura"];

export const empresaQuestions: EmpresaQuestion[] = [
  // ── Categoría 1: Protección del negocio ──
  {
    id: "rc",
    question: "¿Tenés seguro de responsabilidad civil?",
    subtitle: "Protección ante demandas de clientes o terceros",
    icon: "shield-alert",
    category: "negocio",
    industries: ALL,
    riskAmount: 25000000,
    riskCopy: "Sin RC, una demanda de un cliente sale de tu bolsillo",
    insuranceType: "RC Empresarial",
    ufPrice: 3.5,
  },
  {
    id: "incendio",
    question: "¿Tenés seguro de incendio?",
    subtitle: "Cobertura para tu local, oficina o instalaciones",
    icon: "flame",
    category: "negocio",
    industries: ALL,
    riskAmount: 120000000,
    riskCopy: "Un incendio puede hacerte perder todo lo que armaste",
    insuranceType: "Seguro de Incendio",
    ufPrice: 2.8,
  },
  {
    id: "cyber",
    question: "¿Tenés seguro de cyber o protección de datos?",
    subtitle: "Cobertura ante hackeos, filtraciones y ransomware",
    icon: "shield",
    category: "negocio",
    industries: ["tech", "retail", "servicios", "salud"],
    riskAmount: 35000000,
    riskCopy: "Una filtración de datos puede costarte multas millonarias y perder clientes",
    insuranceType: "Seguro Cyber",
    ufPrice: 4.2,
  },
  {
    id: "rc-profesional",
    question: "¿Tenés seguro de RC profesional?",
    subtitle: "Errores y omisiones en tu servicio profesional",
    icon: "briefcase",
    category: "negocio",
    industries: ["tech", "servicios", "salud"],
    riskAmount: 18000000,
    riskCopy: "Un error profesional puede terminar en demanda — respondés con tu patrimonio",
    insuranceType: "RC Profesional",
    ufPrice: 2.5,
  },
  {
    id: "caucion",
    question: "¿Tenés seguro de garantía o caución?",
    subtitle: "Garantías para licitaciones y contratos",
    icon: "file-check",
    category: "negocio",
    industries: ["construccion", "transporte", "manufactura"],
    riskAmount: 30000000,
    riskCopy: "Sin caución no podés licitar — y si incumplís un contrato, respondés vos",
    insuranceType: "Seguro de Caución",
    ufPrice: 1.8,
  },

  // ── Categoría 2: Protección de empleados ──
  {
    id: "vida-colectivo",
    question: "¿Tenés seguro de vida colectivo para tu equipo?",
    subtitle: "Cobertura de vida para tus empleados",
    icon: "heart-pulse",
    category: "empleados",
    industries: ALL,
    riskAmount: 50000000,
    riskCopy: "Tus empleados no tienen cobertura de vida — si pasa algo, respondés vos",
    insuranceType: "Vida Colectivo",
    ufPrice: 0.3,
  },
  {
    id: "salud-colectivo",
    question: "¿Tenés seguro de salud colectivo?",
    subtitle: "Cobertura médica complementaria para tu equipo",
    icon: "stethoscope",
    category: "empleados",
    industries: ALL,
    riskAmount: 25000000,
    riskCopy: "Sin salud colectivo, tus empleados van a buscar trabajo donde sí lo tengan",
    insuranceType: "Salud Colectivo",
    ufPrice: 0.8,
  },
  {
    id: "accidentes-laborales",
    question: "¿Tenés seguro de accidentes laborales adicional?",
    subtitle: "Cobertura adicional a la mutual obligatoria",
    icon: "hard-hat",
    category: "empleados",
    industries: ALL,
    riskAmount: 15000000,
    riskCopy: "La mutual cubre lo mínimo — un accidente grave puede costarte mucho más",
    insuranceType: "Accidentes Laborales",
    ufPrice: 0.2,
  },

  // ── Categoría 3: Activos y operación ──
  {
    id: "flota",
    question: "¿Tenés seguro de flota vehicular?",
    subtitle: "Cobertura para los vehículos de tu empresa",
    icon: "car",
    category: "activos",
    industries: ALL,
    riskAmount: 45000000,
    riskCopy: "Un accidente con un vehículo de la empresa puede salir carísimo",
    insuranceType: "Seguro de Flota",
    ufPrice: 1.5,
  },
  {
    id: "maquinaria",
    question: "¿Tenés seguro de maquinaria o equipos?",
    subtitle: "Cobertura para equipos, maquinaria y herramientas",
    icon: "wrench",
    category: "activos",
    industries: ["gastro", "construccion", "salud", "manufactura"],
    riskAmount: 60000000,
    riskCopy: "Si se te rompe una máquina clave, tu operación se frena",
    insuranceType: "Seguro de Maquinaria",
    ufPrice: 2.0,
  },
  {
    id: "mercaderia",
    question: "¿Tenés seguro de mercadería o stock?",
    subtitle: "Cobertura para inventario, insumos y productos",
    icon: "package",
    category: "activos",
    industries: ["gastro", "retail", "transporte", "manufactura"],
    riskAmount: 40000000,
    riskCopy: "Un robo o incendio puede hacerte perder todo tu stock",
    insuranceType: "Seguro de Mercadería",
    ufPrice: 1.2,
  },
  {
    id: "transporte-carga",
    question: "¿Tenés seguro de transporte de carga?",
    subtitle: "Cobertura para mercadería en tránsito",
    icon: "truck",
    category: "activos",
    industries: ["retail", "transporte", "manufactura"],
    riskAmount: 20000000,
    riskCopy: "Si se pierde un envío, lo pagás vos",
    insuranceType: "Transporte de Carga",
    ufPrice: 0.9,
  },
];

/** Get questions for a specific industry */
export function getEmpresaQuestions(industryId: string): EmpresaQuestion[] {
  return empresaQuestions.filter((q) => q.industries.includes(industryId));
}

/** Get questions for a specific industry grouped by category */
export function getEmpresaQuestionsByCategory(industryId: string) {
  const qs = getEmpresaQuestions(industryId);
  return {
    negocio: qs.filter((q) => q.category === "negocio"),
    empleados: qs.filter((q) => q.category === "empleados"),
    activos: qs.filter((q) => q.category === "activos"),
  };
}

// ── Employee ranges ──
export const employeeRanges = [
  { id: "1-5", label: "1 a 5" },
  { id: "6-20", label: "6 a 20" },
  { id: "21-50", label: "21 a 50" },
  { id: "51-200", label: "51 a 200" },
  { id: "200+", label: "Más de 200" },
];
