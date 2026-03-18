/**
 * Dashboard mock data — single source of truth for the home page.
 * All data the dashboard needs lives here. The page just imports and renders.
 */

// ── User ──
export const user = {
  name: "Federico",
  initials: "FG",
  fullName: "Federico Garcia",
  plan: "Personal",
};

// ── Protection Dimensions ──
// Each dimension represents an area of the user's life that can be insured.
// - "covered" / "partial": user uploaded a policy → we calculated residual risk
// - "empty": no policy uploaded → total estimated risk

export interface Dimension {
  id: string;
  label: string;
  icon: string;
  /** 0–1 coverage fill for the tepee visual */
  fill: number;
  status: "empty" | "partial" | "covered";
  /** Risk exposure in CLP */
  riskAmount: number;
  riskType: "total" | "residual";
  /** User-facing description — impact-oriented, not technical */
  description: string;
  /** If has policy: insurer name */
  company?: string;
  /** If has policy: monthly premium */
  premium?: number;
  /** If has policy: link to policy detail */
  policyId?: string;
  /** If no policy: link to quote flow */
  gapId?: string;
  /** CTA label for evaluated dimensions */
  ctaLabel: string;
  /** Active offer found by Tribu (only for evaluated dimensions) */
  offer?: {
    savings: number;
    company: string;
    savingsPercent: number;
  };
}

export const dimensions: Dimension[] = [
  {
    id: "auto",
    label: "Auto",
    icon: "car",
    fill: 0.85,
    status: "covered",
    riskAmount: 2700000,
    riskType: "residual",
    description: "Un choque o granizo saldria de tu bolsillo",
    company: "Mapfre",
    premium: 45000,
    policyId: "1",
    ctaLabel: "Ver poliza",
    offer: { savings: 6800, company: "HDI", savingsPercent: 15 },
  },
  {
    id: "hogar",
    label: "Hogar",
    icon: "home",
    fill: 0.7,
    status: "partial",
    riskAmount: 4200000,
    riskType: "residual",
    description: "Un robo de equipos o joyas no estaria cubierto",
    company: "Sura",
    premium: 32000,
    policyId: "2",
    ctaLabel: "Ver poliza",
  },
  {
    id: "vida",
    label: "Vida",
    icon: "heart-pulse",
    fill: 0.9,
    status: "covered",
    riskAmount: 1800000,
    riskType: "residual",
    description: "Tu familia no tendria renta si no puedes trabajar",
    company: "MetLife",
    premium: 28000,
    policyId: "3",
    ctaLabel: "Ver poliza",
  },
  {
    id: "salud",
    label: "Salud",
    icon: "stethoscope",
    fill: 0,
    status: "empty",
    riskAmount: 15000000,
    riskType: "total",
    description: "Una urgencia medica podria costarte millones",
    gapId: "g1",
    ctaLabel: "Protegerme",
  },
  {
    id: "resp",
    label: "Resp. Civil",
    icon: "shield-alert",
    fill: 0,
    status: "empty",
    riskAmount: 8500000,
    riskType: "total",
    description: "Una demanda de terceros te afectaria directo",
    gapId: "g2",
    ctaLabel: "Protegerme",
  },
  {
    id: "viaje",
    label: "Viaje",
    icon: "plane",
    fill: 0,
    status: "empty",
    riskAmount: 3200000,
    riskType: "total",
    description: "Un imprevisto en el exterior sale de tu bolsillo",
    gapId: "g4",
    ctaLabel: "Protegerme",
  },
];

// ── Computed from dimensions ──
export const evaluatedDimensions = dimensions.filter((d) => d.status !== "empty");
export const unevaluatedDimensions = dimensions.filter((d) => d.status === "empty");
export const totalExposure = dimensions.reduce((s, d) => s + d.riskAmount, 0);
export const coveredCount = evaluatedDimensions.length;
export const totalDimensions = dimensions.length;

// ── Policies (Tus Seguros cards) ──
// source: "uploaded" = user uploaded PDF from external insurer
// source: "tribu" = purchased through Tribu platform

export interface Policy {
  id: string;
  type: string;
  company: string;
  icon: string;
  expiresAt: string;
  monthlyPremium: number;
  sumAssured: number;
  status: "active" | "expiring-soon";
  source: "uploaded" | "tribu";
  /** If Tribu found a cheaper option */
  offer?: {
    savings: number;
    savingsPercent: number;
    company: string;
  };
}

export const policies: Policy[] = [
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
    offer: { savings: 6800, savingsPercent: 15, company: "HDI Seguros" },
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
];
