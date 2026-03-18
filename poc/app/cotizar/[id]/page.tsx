"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Car,
  Home,
  HeartPulse,
  Stethoscope,
  ShieldAlert,
  Activity,
  Plane,
  Shield,
  ShieldOff,
  Star,
  Check,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { quotesByGapId } from "@/lib/mock-data";
import { colors, alpha, gradients, shadows } from "@/lib/theme";

const iconMap: Record<string, LucideIcon> = {
  car: Car,
  home: Home,
  "heart-pulse": HeartPulse,
  stethoscope: Stethoscope,
  "shield-alert": ShieldAlert,
  activity: Activity,
  plane: Plane,
  shield: Shield,
};

export default function CotizarPage() {
  const params = useParams();
  const id = params.id as string;
  const data = quotesByGapId[id];

  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 60);
    return () => clearTimeout(t);
  }, []);

  if (!data) {
    return (
      <div
        className={cn(
          "px-10 py-8 max-w-[1200px] mx-auto transition-all duration-700",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        )}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[.15em] transition-colors hover:opacity-70 mb-6"
          style={{ color: colors.accent }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al inicio
        </Link>
        <div className="rounded-2xl border bg-card p-12 text-center" style={{ borderColor: alpha(colors.border, 0.5) }}>
          <ShieldOff className="h-12 w-12 mx-auto mb-4" style={{ color: colors.textSecondary }} />
          <h1 className="text-[18px] font-semibold tracking-tight mb-2" style={{ color: colors.text }}>
            Cotizacion no encontrada
          </h1>
          <p className="text-[12px]" style={{ color: colors.textSecondary }}>
            No encontramos cotizaciones para esta brecha de cobertura.
          </p>
        </div>
      </div>
    );
  }

  const Icon = iconMap[data.icon] || Shield;

  return (
    <div
      className={cn(
        "px-10 py-8 max-w-[1200px] mx-auto transition-all duration-700",
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      )}
    >
      {/* Back link */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[.15em] transition-colors hover:opacity-70 mb-6"
        style={{ color: colors.accent }}
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Volver al inicio
      </Link>

      {/* ═══ Header ═══ */}
      <div
        className={cn(
          "mb-6 transition-all duration-700 delay-100",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <div className="flex items-center gap-4 mb-2">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl"
            style={{ backgroundColor: alpha(colors.risk, 0.08) }}
          >
            <Icon className="h-6 w-6" style={{ color: colors.risk }} strokeWidth={1.6} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.15em] mb-0.5" style={{ color: colors.risk }}>
              Sin cobertura
            </p>
            <h1 className="text-[22px] font-semibold tracking-tight" style={{ color: colors.text }}>
              {data.type}
            </h1>
          </div>
        </div>
        <p className="text-[12px] ml-16" style={{ color: colors.textSecondary }}>
          {data.description}
        </p>
      </div>

      {/* ═══ Risk callout banner ═══ */}
      <div
        className={cn(
          "rounded-2xl border bg-card overflow-hidden mb-6 transition-all duration-700 delay-200",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
        style={{
          borderColor: alpha(colors.risk, 0.2),
          background: gradients.riskFade,
        }}
      >
        <div className="flex items-center gap-4 px-5 py-4">
          <div className="relative">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{ backgroundColor: alpha(colors.risk, 0.1) }}
            >
              <AlertTriangle className="h-5 w-5" style={{ color: colors.risk }} />
            </div>
            <div
              className="absolute inset-0 rounded-xl animate-pulse"
              style={{ backgroundColor: alpha(colors.risk, 0.08) }}
            />
          </div>
          <div className="flex-1">
            <p className="text-[12px] font-bold uppercase tracking-[.15em]" style={{ color: colors.risk }}>
              Estas sin proteccion
            </p>
            <p className="text-[10px] mt-0.5" style={{ color: colors.textSecondary }}>
              Ante un imprevisto, tendrias que pagar de tu bolsillo
            </p>
          </div>
          <div className="text-right">
            <p className="text-[22px] font-bold tabular-nums" style={{ color: colors.risk }}>
              {formatCurrency(data.riskAmount)}
            </p>
            <p className="text-[9px] font-bold uppercase tracking-[.15em]" style={{ color: colors.risk }}>
              Riesgo total
            </p>
          </div>
        </div>
      </div>

      {/* ═══ Section header — Cotizaciones ═══ */}
      <div
        className={cn(
          "flex items-center gap-2 mb-4 transition-all duration-700 delay-300",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <Shield className="h-3 w-3" style={{ color: colors.text }} />
        <span className="text-[10px] font-bold uppercase tracking-[.15em]" style={{ color: colors.text }}>
          Cotizaciones para vos
        </span>
        <div className="flex-1 h-px" style={{ backgroundColor: alpha(colors.primary, 0.1) }} />
      </div>

      {/* ═══ Quote cards ═══ */}
      <div className="space-y-4">
        {data.quotes.map((quote, i) => (
          <div
            key={quote.company}
            className={cn(
              "relative rounded-2xl border bg-card transition-all duration-700 hover:shadow-md",
              show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{
              transitionDelay: `${350 + i * 100}ms`,
              borderColor: quote.recommended ? alpha(colors.safe, 0.3) : alpha(colors.border, 0.5),
              boxShadow: quote.recommended
                ? `0 2px 12px ${alpha(colors.safe, 0.08)}`
                : `0 1px 4px ${alpha(colors.primary, 0.03)}`,
            }}
          >
            {/* Recommended top accent */}
            {quote.recommended && (
              <div
                className="h-[3px] rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${colors.safe}, ${colors.safeLight})` }}
              />
            )}

            <div className="p-5">
              {/* Company + rating + badge */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-[15px] font-semibold" style={{ color: colors.text }}>
                    {quote.company}
                  </h3>
                  <div className="flex items-center gap-0.5 mt-1">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className="h-3.5 w-3.5"
                        style={{
                          color: j < quote.rating ? colors.cta : alpha(colors.border, 0.5),
                          fill: j < quote.rating ? colors.cta : "none",
                        }}
                      />
                    ))}
                  </div>
                </div>
                {quote.recommended && (
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[.1em]"
                    style={{ backgroundColor: alpha(colors.safe, 0.08), color: colors.safe }}
                  >
                    <Check className="h-3 w-3" />
                    Recomendado
                  </span>
                )}
              </div>

              {/* 3 stats */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div
                  className="rounded-xl p-3.5 border"
                  style={{ borderColor: alpha(colors.border, 0.5), backgroundColor: alpha(colors.ice, 0.15) }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[.15em] mb-1" style={{ color: colors.textSecondary }}>
                    Prima mensual
                  </p>
                  <p className="text-[15px] font-bold tabular-nums" style={{ color: colors.text }}>
                    {formatCurrency(quote.monthlyPremium)}
                  </p>
                </div>
                <div
                  className="rounded-xl p-3.5 border"
                  style={{ borderColor: alpha(colors.border, 0.5), backgroundColor: alpha(colors.ice, 0.15) }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[.15em] mb-1" style={{ color: colors.textSecondary }}>
                    Suma asegurada
                  </p>
                  <p className="text-[15px] font-bold tabular-nums" style={{ color: colors.text }}>
                    {formatCurrency(quote.sumAssured)}
                  </p>
                </div>
                <div
                  className="rounded-xl p-3.5 border"
                  style={{ borderColor: alpha(colors.border, 0.5), backgroundColor: alpha(colors.ice, 0.15) }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[.15em] mb-1" style={{ color: colors.textSecondary }}>
                    Deducible
                  </p>
                  <p className="text-[15px] font-bold tabular-nums" style={{ color: colors.text }}>
                    {formatCurrency(quote.deductible)}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 mb-5">
                {quote.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5" style={{ color: colors.safe }} />
                    <span className="text-[12px]" style={{ color: colors.text }}>{h}</span>
                  </div>
                ))}
              </div>

              {/* CTA button */}
              {quote.recommended ? (
                <button
                  className="group/cta w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-[12px] font-bold uppercase tracking-[.1em] transition-all hover:shadow-lg"
                  style={{
                    background: gradients.cta,
                    color: colors.primary,
                    boxShadow: shadows.cta,
                  }}
                >
                  Contratar
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/cta:translate-x-0.5" />
                </button>
              ) : (
                <button
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-[12px] font-bold uppercase tracking-[.1em] transition-all hover:shadow-sm"
                  style={{
                    border: `1px solid ${alpha(colors.border, 0.5)}`,
                    color: colors.text,
                    backgroundColor: "transparent",
                  }}
                >
                  Contratar
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ═══ Disclaimer ═══ */}
      <p
        className={cn(
          "mt-8 text-[10px] text-center leading-relaxed transition-all duration-700",
          show ? "opacity-100" : "opacity-0"
        )}
        style={{ color: colors.textSecondary, transitionDelay: "800ms" }}
      >
        Los precios son referenciales y pueden variar segun tu perfil. Un ejecutivo te contactara para confirmar las condiciones.
      </p>
    </div>
  );
}
