"use client";

import { useEffect, useState } from "react";
import {
  Car,
  Home,
  HeartPulse,
  Calendar,
  DollarSign,
  Shield,
  FileText,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Sparkles,
  TrendingDown,
  Download,
  ArrowRight,
  Clock,
  FileCheck,
  CreditCard,
  Phone,
  CircleAlert,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { cn, formatCurrency } from "@/lib/utils";
import { policiesById } from "@/lib/mock-data";
import { colors, alpha, gradients, shadows } from "@/lib/theme";

const iconMap: Record<string, LucideIcon> = {
  car: Car,
  home: Home,
  "heart-pulse": HeartPulse,
};

export default function PolicyDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const p = policiesById[id];

  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 60);
    return () => clearTimeout(t);
  }, []);

  if (!p) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="text-center">
          <Shield className="h-12 w-12 mx-auto mb-4" style={{ color: colors.textSecondary, opacity: 0.3 }} />
          <h1 className="text-xl font-semibold mb-2" style={{ color: colors.text }}>
            Poliza no encontrada
          </h1>
          <p className="text-sm mb-6" style={{ color: colors.textSecondary }}>
            No encontramos una poliza con ese identificador.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all hover:shadow-lg"
            style={{
              background: gradients.cta,
              boxShadow: shadows.cta,
              color: colors.primary,
            }}
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  const Icon = iconMap[p.icon] || Shield;
  const isExpiring = p.status === "expiring-soon";
  const isTribu = p.source === "tribu";
  const includedCoverages = p.coverages.filter((c) => c.included);
  const excludedCoverages = p.coverages.filter((c) => !c.included);
  const hasOffer = p.marketComparison.savings > 0;

  return (
    <div
      className={cn(
        "px-10 py-8 max-w-[1200px] mx-auto transition-all duration-700",
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      )}
    >
      {/* Back link + header row */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[.15em] transition-colors hover:opacity-70 mb-6"
        style={{ color: colors.accent }}
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Volver al inicio
      </Link>

      {/* Policy identity — compact header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl"
            style={{ backgroundColor: alpha(colors.ice, 0.5) }}
          >
            <Icon className="h-5 w-5" style={{ color: colors.text }} strokeWidth={1.6} />
          </div>
          <div>
            <h1 className="text-[20px] font-semibold tracking-tight" style={{ color: colors.text }}>
              {p.type}
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[12px]" style={{ color: colors.textSecondary }}>{p.company}</span>
              <span className="text-[10px]" style={{ color: colors.textSecondary, opacity: 0.5 }}>·</span>
              <span className="text-[10px]" style={{ color: colors.textSecondary, opacity: 0.7 }}>N° {p.policyNumber}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Source tag */}
          {isTribu ? (
            <span
              className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
              style={{ backgroundColor: alpha(colors.accent, 0.08), color: colors.accent }}
            >
              <Shield className="h-2.5 w-2.5" />
              Poliza Tribu
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1 text-[9px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full"
              style={{ backgroundColor: alpha(colors.border, 0.3), color: colors.textTertiary }}
            >
              <FileCheck className="h-2.5 w-2.5" />
              Poliza subida
            </span>
          )}
          {/* Status badge */}
          <div
            className="flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
            style={
              isExpiring
                ? { backgroundColor: alpha(colors.cta, 0.1), color: colors.accent }
                : { backgroundColor: alpha(colors.safe, 0.1), color: colors.safe }
            }
          >
            {isExpiring ? <Clock className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
            {isExpiring ? "Por vencer" : "Activo"}
          </div>
        </div>
      </div>

      {/* ═══ SECTION 1: Oferta — only if savings exist ═══ */}
      {hasOffer && (
        <div
          className={cn(
            "rounded-2xl border mb-5 overflow-hidden transition-all duration-700 delay-100",
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
          style={{
            borderColor: alpha(colors.safe, 0.2),
            background: gradients.safeFade,
          }}
        >
          {/* Section header */}
          <div className="px-5 pt-4 pb-2 flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5" style={{ color: colors.safe }} strokeWidth={1.8} />
            <span className="text-[10px] font-bold uppercase tracking-[.15em]" style={{ color: colors.safe }}>
              Encontramos una mejor opcion
            </span>
            <div className="flex-1 h-px" style={{ backgroundColor: alpha(colors.safe, 0.15) }} />
          </div>

          <div className="px-5 pb-5">
            {/* Main savings callout */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[18px] font-bold" style={{ color: colors.safe }}>
                  Ahorras {formatCurrency(p.marketComparison.savings)}/mes
                </p>
                <p className="text-[12px] mt-0.5" style={{ color: colors.textSecondary }}>
                  Misma cobertura, {p.marketComparison.savingsPercent}% menos con {p.marketComparison.bestCompany}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: colors.textSecondary }}>Ahorro anual</p>
                <p className="text-[16px] font-bold tabular-nums" style={{ color: colors.safe }}>
                  {formatCurrency(p.marketComparison.savings * 12)}
                </p>
              </div>
            </div>

            {/* Price comparison row */}
            <div className="flex gap-3 mb-4">
              <div
                className="flex-1 rounded-xl p-3"
                style={{ backgroundColor: alpha(colors.primary, 0.03), border: `1px solid ${alpha(colors.border, 0.5)}` }}
              >
                <p className="text-[10px] font-medium uppercase tracking-wider mb-1" style={{ color: colors.textSecondary }}>
                  Tu poliza actual
                </p>
                <p className="text-[14px] font-semibold tabular-nums" style={{ color: colors.text }}>
                  {formatCurrency(p.marketComparison.currentPrice)}
                  <span className="text-[10px] font-normal" style={{ color: colors.textSecondary }}>/mes</span>
                </p>
              </div>
              <div
                className="flex-1 rounded-xl p-3"
                style={{ backgroundColor: alpha(colors.safe, 0.05), border: `1px solid ${alpha(colors.safe, 0.15)}` }}
              >
                <p className="text-[10px] font-medium uppercase tracking-wider mb-1" style={{ color: colors.safe }}>
                  {p.marketComparison.bestCompany}
                </p>
                <p className="text-[14px] font-bold tabular-nums" style={{ color: colors.safe }}>
                  {formatCurrency(p.marketComparison.bestPrice)}
                  <span className="text-[10px] font-normal" style={{ color: colors.textSecondary }}>/mes</span>
                </p>
              </div>
            </div>

            {/* CTA */}
            <button
              className="group w-full flex items-center justify-center gap-2 rounded-xl py-3 text-[12px] font-bold transition-all hover:shadow-lg"
              style={{
                background: gradients.cta,
                boxShadow: shadows.cta,
                color: colors.primary,
              }}
            >
              Quiero ahorrar {formatCurrency(p.marketComparison.savings)}/mes
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      )}

      {/* ═══ SECTION 2: Datos de tu poliza ═══ */}
      <div
        className={cn(
          "rounded-2xl border bg-card mb-5 overflow-hidden transition-all duration-700 delay-200",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
        style={{ borderColor: alpha(colors.border, 0.5) }}
      >
        {/* Section header */}
        <div className="px-5 pt-4 pb-2 flex items-center gap-2">
          <FileText className="h-3.5 w-3.5" style={{ color: colors.text }} strokeWidth={1.8} />
          <span className="text-[10px] font-bold uppercase tracking-[.15em]" style={{ color: colors.text }}>
            Tu poliza
          </span>
          <div className="flex-1 h-px" style={{ backgroundColor: alpha(colors.border, 0.5) }} />
        </div>

        {/* Asset info */}
        {p.assetInfo && (
          <div className="mx-5 mt-2 mb-4 rounded-xl p-3.5" style={{ backgroundColor: alpha(colors.ice, 0.25), border: `1px solid ${alpha(colors.border, 0.4)}` }}>
            <p className="text-[10px] font-bold uppercase tracking-[.15em] mb-1" style={{ color: colors.accent }}>
              {p.assetInfo.label}
            </p>
            <p className="text-[13px] font-semibold" style={{ color: colors.text }}>
              {p.assetInfo.title}
            </p>
            <p className="text-[11px] mt-0.5" style={{ color: colors.textSecondary }}>
              {p.assetInfo.subtitle}
            </p>
          </div>
        )}

        {/* Stats row */}
        <div className="px-5 grid grid-cols-4 gap-3 mb-4">
          {[
            { label: "Prima mensual", value: formatCurrency(p.monthlyPremium), sub: "/mes", icon: DollarSign, color: colors.text },
            { label: "Suma asegurada", value: formatCurrency(p.sumAssured), sub: null, icon: Shield, color: colors.safe },
            { label: "Deducible", value: p.deductible > 0 ? formatCurrency(p.deductible) : "Sin deducible", sub: null, icon: FileText, color: colors.accent },
            {
              label: "Vigencia",
              value: `${new Date(p.startDate).toLocaleDateString("es-CL", { month: "short", year: "numeric" })} — ${new Date(p.endDate).toLocaleDateString("es-CL", { month: "short", year: "numeric" })}`,
              sub: null, icon: Calendar, color: colors.accent,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl p-3"
              style={{ backgroundColor: alpha(colors.primary, 0.02), border: `1px solid ${alpha(colors.border, 0.4)}` }}
            >
              <div className="flex items-center gap-1.5 mb-1.5">
                <stat.icon className="h-3 w-3" style={{ color: stat.color }} strokeWidth={1.6} />
                <p className="text-[10px] font-bold uppercase tracking-[.12em]" style={{ color: colors.textSecondary }}>
                  {stat.label}
                </p>
              </div>
              <p className="text-[13px] font-semibold tabular-nums" style={{ color: colors.text }}>
                {stat.value}
                {stat.sub && <span className="text-[10px] font-normal" style={{ color: colors.textSecondary }}>{stat.sub}</span>}
              </p>
            </div>
          ))}
        </div>

        {/* Included coverages */}
        <div className="px-5 pb-1 flex items-center gap-2">
          <CheckCircle2 className="h-3 w-3" style={{ color: colors.safe }} />
          <span className="text-[10px] font-bold uppercase tracking-[.15em]" style={{ color: colors.safe }}>
            Lo que cubre
          </span>
          <div className="flex-1 h-px" style={{ backgroundColor: alpha(colors.safe, 0.15) }} />
        </div>

        <div className="px-5 pb-4">
          <div className="divide-y" style={{ borderColor: alpha(colors.border, 0.3) }}>
            {includedCoverages.map((cov, i) => (
              <div
                key={cov.name}
                className={cn(
                  "flex items-center gap-3 py-2.5 transition-all duration-500",
                  show ? "opacity-100" : "opacity-0"
                )}
                style={{ transitionDelay: `${400 + i * 50}ms` }}
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: colors.safe }} />
                <span className="text-[12px] font-medium" style={{ color: colors.text }}>{cov.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* PDF button */}
        <div className="px-5 pb-4">
          <button
            className="flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-[11px] font-semibold transition-all hover:shadow-sm"
            style={{
              backgroundColor: alpha(colors.primary, 0.03),
              color: colors.textSecondary,
              border: `1px solid ${alpha(colors.border, 0.5)}`,
            }}
          >
            <Download className="h-3.5 w-3.5" />
            Ver poliza completa (PDF)
          </button>
        </div>

        {/* Payment & management section */}
        <div className="px-5 pb-1 flex items-center gap-2">
          <CreditCard className="h-3 w-3" style={{ color: colors.accent }} />
          <span className="text-[10px] font-bold uppercase tracking-[.15em]" style={{ color: colors.accent }}>
            Pago y gestion
          </span>
          <div className="flex-1 h-px" style={{ backgroundColor: alpha(colors.accent, 0.12) }} />
        </div>

        {isTribu ? (
          /* ── Tribu policy: full payment info + active buttons ── */
          <div className="px-5 pb-5 mt-2">
            <div
              className="rounded-xl p-3.5 flex items-center gap-4 mb-3"
              style={{ backgroundColor: alpha(colors.accent, 0.03), border: `1px solid ${alpha(colors.accent, 0.1)}` }}
            >
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold" style={{ color: colors.text }}>
                  {p.payment?.detail}
                </p>
                <p className="text-[10px] mt-0.5" style={{ color: colors.textSecondary }}>
                  Cobro {p.payment?.frequency} · Proximo: {p.payment ? new Date(p.payment.nextPayment).toLocaleDateString("es-CL", { day: "numeric", month: "short", year: "numeric" }) : ""}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[14px] font-bold tabular-nums" style={{ color: colors.text }}>
                  {formatCurrency(p.monthlyPremium)}
                </p>
                <p className="text-[9px] uppercase tracking-wider font-medium" style={{ color: colors.textSecondary }}>/mes</p>
              </div>
            </div>
            <p className="text-[10px] mb-4 px-1" style={{ color: colors.accent }}>
              Tribu gestiona tus pagos automaticamente
            </p>

            <div className="flex gap-3">
              <button
                className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 text-[12px] font-semibold transition-all hover:shadow-md"
                style={{
                  backgroundColor: alpha(colors.risk, 0.06),
                  color: colors.risk,
                  border: `1px solid ${alpha(colors.risk, 0.15)}`,
                }}
              >
                <CircleAlert className="h-4 w-4" />
                Denunciar siniestro
              </button>
              <button
                className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 text-[12px] font-semibold transition-all hover:shadow-md"
                style={{
                  backgroundColor: alpha(colors.accent, 0.06),
                  color: colors.accent,
                  border: `1px solid ${alpha(colors.accent, 0.15)}`,
                }}
              >
                <Phone className="h-4 w-4" />
                Recibir asistencia
              </button>
            </div>
          </div>
        ) : (
          /* ── Uploaded policy: disabled state + Tribu upsell ── */
          <div className="px-5 pb-5 mt-2">
            <div
              className="rounded-xl p-3.5 mb-3"
              style={{ backgroundColor: alpha(colors.primary, 0.02), border: `1px dashed ${alpha(colors.border, 0.6)}` }}
            >
              <p className="text-[11px] font-medium" style={{ color: colors.textSecondary, opacity: 0.6 }}>
                No tenemos informacion de pago para esta poliza
              </p>
            </div>

            <div className="flex gap-3 mb-4">
              <button
                disabled
                className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 text-[12px] font-semibold cursor-not-allowed opacity-30"
                style={{
                  backgroundColor: alpha(colors.border, 0.15),
                  color: colors.textSecondary,
                  border: `1px solid ${alpha(colors.border, 0.4)}`,
                }}
              >
                <CircleAlert className="h-4 w-4" />
                Denunciar siniestro
              </button>
              <button
                disabled
                className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 text-[12px] font-semibold cursor-not-allowed opacity-30"
                style={{
                  backgroundColor: alpha(colors.border, 0.15),
                  color: colors.textSecondary,
                  border: `1px solid ${alpha(colors.border, 0.4)}`,
                }}
              >
                <Phone className="h-4 w-4" />
                Recibir asistencia
              </button>
            </div>

            <div
              className="rounded-xl p-3.5 flex items-center gap-3"
              style={{
                background: `linear-gradient(135deg, ${alpha(colors.accent, 0.04)} 0%, ${alpha(colors.ice, 0.2)} 100%)`,
                border: `1px solid ${alpha(colors.accent, 0.12)}`,
              }}
            >
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                style={{ background: gradients.accent }}
              >
                <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-semibold" style={{ color: colors.text }}>
                  Contrata con Tribu y gestiona todo desde aca
                </p>
                <p className="text-[10px] mt-0.5" style={{ color: colors.textSecondary }}>
                  Pagos, siniestros y asistencia en un solo lugar
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ═══ SECTION 3: Lo que no cubre / riesgos ═══ */}
      {excludedCoverages.length > 0 && (() => {
        const totalExcludedRisk = excludedCoverages.reduce((s, c) => s + (c.riskAmount || 0), 0);
        return (
          <div
            className={cn(
              "rounded-2xl border bg-card overflow-hidden transition-all duration-700 delay-300",
              show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ borderColor: alpha(colors.risk, 0.12) }}
          >
            {/* Section header */}
            <div className="px-5 pt-4 pb-2 flex items-center gap-2">
              <AlertTriangle className="h-3.5 w-3.5" style={{ color: colors.risk }} strokeWidth={1.8} />
              <span className="text-[10px] font-bold uppercase tracking-[.15em]" style={{ color: colors.risk }}>
                Lo que no cubre — tu riesgo
              </span>
              <div className="flex-1 h-px" style={{ backgroundColor: alpha(colors.risk, 0.12) }} />
            </div>

            <div className="px-5 pb-4">
              <p className="text-[11px] mb-4" style={{ color: colors.textSecondary }}>
                Estas coberturas no estan incluidas. Si ocurre algo, el gasto sale de tu bolsillo.
              </p>

              {/* Risk rows */}
              <div className="space-y-2 mb-4">
                {excludedCoverages.map((cov, i) => (
                  <div
                    key={cov.name}
                    className={cn(
                      "rounded-xl p-3.5 transition-all duration-500",
                      show ? "opacity-100" : "opacity-0"
                    )}
                    style={{
                      transitionDelay: `${600 + i * 60}ms`,
                      backgroundColor: alpha(colors.risk, 0.03),
                      border: `1px solid ${alpha(colors.risk, 0.08)}`,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-[3px] self-stretch rounded-full shrink-0" style={{ backgroundColor: colors.risk }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] font-semibold" style={{ color: colors.text }}>{cov.name}</p>
                        {cov.riskNote && (
                          <p className="text-[10px] mt-0.5" style={{ color: colors.textSecondary }}>{cov.riskNote}</p>
                        )}
                        {cov.stat && (
                          <p className="text-[10px] mt-1 font-medium" style={{ color: colors.accent }}>⚡ {cov.stat}</p>
                        )}
                      </div>
                      {cov.riskAmount && (
                        <div className="text-right shrink-0">
                          <p className="text-[14px] font-bold tabular-nums" style={{ color: colors.risk }}>
                            {formatCurrency(cov.riskAmount)}
                          </p>
                          <p className="text-[9px] uppercase tracking-wider font-medium" style={{ color: colors.risk, opacity: 0.7 }}>
                            Riesgo
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Total risk row */}
              {totalExcludedRisk > 0 && (
                <div
                  className="rounded-xl p-4 flex items-center justify-between"
                  style={{ backgroundColor: alpha(colors.risk, 0.06), border: `1px solid ${alpha(colors.risk, 0.12)}` }}
                >
                  <div>
                    <p className="text-[12px] font-bold" style={{ color: colors.risk }}>
                      Exposicion total sin cubrir
                    </p>
                    <p className="text-[10px] mt-0.5" style={{ color: colors.textSecondary }}>
                      Lo que podrias pagar de tu bolsillo
                    </p>
                  </div>
                  <p className="text-[18px] font-bold tabular-nums" style={{ color: colors.risk }}>
                    {formatCurrency(totalExcludedRisk)}
                  </p>
                </div>
              )}
            </div>

            {/* CTA to improve coverage */}
            <div className="px-5 pb-5">
              <Link
                href="/"
                className="group flex w-full items-center justify-center gap-2 rounded-xl py-3 text-[12px] font-bold transition-all hover:shadow-lg"
                style={{
                  background: gradients.cta,
                  boxShadow: shadows.cta,
                  color: colors.primary,
                }}
              >
                No quiero pagar esto de mi bolsillo
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
