"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Shield,
  CheckCircle2,
  AlertTriangle,
  Car,
  FileText,
  Sparkles,
  TrendingDown,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { policiesById } from "@/lib/mock-data";
import { colors, alpha, gradients, shadows } from "@/lib/theme";

// Simulating analysis of policy "1" (Auto - Mapfre)
const p = policiesById["1"];
const included = p.coverages.filter((c) => c.included);
const excluded = p.coverages.filter((c) => !c.included);
const totalRisk = excluded.reduce((s, c) => s + (c.riskAmount || 0), 0);
const coveragePercent = Math.round((included.length / p.coverages.length) * 100);

export default function InformePage() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={cn(
        "px-10 py-8 max-w-[800px] mx-auto transition-all duration-700",
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      )}
    >
      {/* Header */}
      <div
        className={cn(
          "text-center mb-8 transition-all duration-700 delay-100",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl mx-auto mb-4"
          style={{
            background: gradients.safe,
            boxShadow: `0 4px 14px ${alpha(colors.safe, 0.3)}`,
          }}
        >
          <CheckCircle2 className="h-6 w-6 text-primary-foreground" strokeWidth={1.8} />
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[.15em] mb-2" style={{ color: colors.safe }}>
          Analisis completo
        </p>
        <h1 className="text-[22px] font-semibold tracking-tight mb-1" style={{ color: colors.text }}>
          Informe de tu {p.type}
        </h1>
        <p className="text-[12px]" style={{ color: colors.textSecondary }}>
          {p.company} · {p.assetInfo?.title}
        </p>
      </div>

      {/* What IS covered — compact */}
      <div
        className={cn(
          "rounded-2xl border bg-card mb-5 overflow-hidden transition-all duration-700 delay-300",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
        style={{ borderColor: alpha(colors.border, 0.5) }}
      >
        <div className="px-5 pt-4 pb-2 flex items-center gap-2">
          <CheckCircle2 className="h-3.5 w-3.5" style={{ color: colors.safe }} />
          <span className="text-[10px] font-bold uppercase tracking-[.15em]" style={{ color: colors.safe }}>
            Lo que tu poliza cubre
          </span>
          <div className="flex-1 h-px" style={{ backgroundColor: alpha(colors.safe, 0.15) }} />
          <span className="text-[10px] font-bold tabular-nums" style={{ color: colors.safe }}>
            {coveragePercent}%
          </span>
        </div>

        <div className="px-5 pb-5">
          {/* Coverage bar */}
          <div className="h-2 rounded-full overflow-hidden mb-4" style={{ backgroundColor: alpha(colors.safe, 0.08) }}>
            <div
              className="h-full rounded-full transition-all duration-1000 delay-500"
              style={{
                width: show ? `${coveragePercent}%` : "0%",
                backgroundColor: colors.safe,
              }}
            />
          </div>

          <div className="divide-y" style={{ borderColor: alpha(colors.border, 0.3) }}>
            {included.map((cov, i) => (
              <div
                key={cov.name}
                className={cn(
                  "flex items-center gap-3 py-3 transition-all duration-500",
                  show ? "opacity-100" : "opacity-0"
                )}
                style={{ transitionDelay: `${400 + i * 50}ms` }}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: colors.safe }} />
                <span className="text-[12px] font-medium" style={{ color: colors.text }}>{cov.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* What is NOT covered — prominent */}
      <div
        className={cn(
          "rounded-2xl border bg-card mb-5 overflow-hidden transition-all duration-700 delay-400",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
        style={{ borderColor: alpha(colors.risk, 0.15) }}
      >
        <div className="px-5 pt-4 pb-2 flex items-center gap-2">
          <AlertTriangle className="h-3.5 w-3.5" style={{ color: colors.risk }} strokeWidth={1.8} />
          <span className="text-[10px] font-bold uppercase tracking-[.15em]" style={{ color: colors.risk }}>
            Donde estas desprotegido
          </span>
          <div className="flex-1 h-px" style={{ backgroundColor: alpha(colors.risk, 0.12) }} />
        </div>

        <div className="px-5 pb-2">
          <p className="text-[11px] mb-4" style={{ color: colors.textSecondary }}>
            Detectamos coberturas que no estan incluidas en tu poliza. Si ocurre alguno de estos eventos, el costo total sale de tu bolsillo.
          </p>

          <div className="space-y-3 mb-4">
            {excluded.map((cov, i) => (
              <div
                key={cov.name}
                className={cn(
                  "rounded-xl p-4 transition-all duration-500",
                  show ? "opacity-100" : "opacity-0"
                )}
                style={{
                  transitionDelay: `${600 + i * 80}ms`,
                  backgroundColor: alpha(colors.risk, 0.03),
                  border: `1px solid ${alpha(colors.risk, 0.1)}`,
                }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-[3px] self-stretch rounded-full shrink-0" style={{ backgroundColor: colors.risk }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold" style={{ color: colors.text }}>
                      {cov.name}
                    </p>
                    {cov.riskNote && (
                      <p className="text-[11px] mt-1" style={{ color: colors.textSecondary }}>
                        {cov.riskNote}
                      </p>
                    )}
                    {cov.stat && (
                      <p className="text-[10px] mt-1.5 font-medium" style={{ color: colors.accent }}>
                        ⚡ {cov.stat}
                      </p>
                    )}
                  </div>
                  {cov.riskAmount && (
                    <div className="text-right shrink-0">
                      <p className="text-[16px] font-bold tabular-nums" style={{ color: colors.risk }}>
                        {formatCurrency(cov.riskAmount)}
                      </p>
                      <p className="text-[9px] uppercase tracking-wider font-medium" style={{ color: colors.risk, opacity: 0.7 }}>
                        De tu bolsillo
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Total risk */}
          <div
            className="rounded-xl p-4 flex items-center justify-between mb-4"
            style={{ backgroundColor: alpha(colors.risk, 0.06), border: `1px solid ${alpha(colors.risk, 0.12)}` }}
          >
            <div>
              <p className="text-[13px] font-bold" style={{ color: colors.risk }}>
                Tu exposicion total
              </p>
              <p className="text-[10px] mt-0.5" style={{ color: colors.textSecondary }}>
                Lo que podrias tener que pagar ante un imprevisto
              </p>
            </div>
            <p className="text-[22px] font-bold tabular-nums" style={{ color: colors.risk }}>
              {formatCurrency(totalRisk)}
            </p>
          </div>
        </div>

        {/* CTA to protect */}
        <div className="px-5 pb-5">
          <button
            className="group w-full flex items-center justify-center gap-2 rounded-xl py-3.5 text-[13px] font-bold transition-all hover:shadow-lg"
            style={{
              background: gradients.cta,
              boxShadow: shadows.cta,
              color: colors.primary,
            }}
          >
            No quiero pagar esto de mi bolsillo
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* Better offer — if savings exist */}
      {p.marketComparison.savings > 0 && (
        <div
          className={cn(
            "rounded-2xl border mb-5 overflow-hidden transition-all duration-700 delay-500",
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
          style={{
            borderColor: alpha(colors.safe, 0.2),
            background: `linear-gradient(135deg, ${alpha(colors.safe, 0.03)} 0%, ${alpha(colors.ice, 0.15)} 100%)`,
          }}
        >
          <div className="px-5 pt-4 pb-2 flex items-center gap-2">
            <TrendingDown className="h-3.5 w-3.5" style={{ color: colors.safe }} strokeWidth={1.8} />
            <span className="text-[10px] font-bold uppercase tracking-[.15em]" style={{ color: colors.safe }}>
              Ademas, encontramos un mejor precio
            </span>
            <div className="flex-1 h-px" style={{ backgroundColor: alpha(colors.safe, 0.15) }} />
          </div>

          <div className="px-5 pb-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[16px] font-bold" style={{ color: colors.safe }}>
                  Podes ahorrar {formatCurrency(p.marketComparison.savings)}/mes
                </p>
                <p className="text-[11px] mt-0.5" style={{ color: colors.textSecondary }}>
                  Misma cobertura con {p.marketComparison.bestCompany}, {p.marketComparison.savingsPercent}% menos
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: colors.textSecondary }}>Ahorro anual</p>
                <p className="text-[16px] font-bold tabular-nums" style={{ color: colors.safe }}>
                  {formatCurrency(p.marketComparison.savings * 12)}
                </p>
              </div>
            </div>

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

      {/* Bottom actions */}
      <div
        className={cn(
          "flex gap-3 transition-all duration-700 delay-600",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <Link
          href={`/poliza/${p.id}`}
          className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 text-[12px] font-semibold transition-all hover:shadow-sm"
          style={{
            backgroundColor: alpha(colors.primary, 0.04),
            color: colors.text,
            border: `1px solid ${alpha(colors.border, 0.5)}`,
          }}
        >
          <FileText className="h-3.5 w-3.5" />
          Ver detalle completo de la poliza
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/"
          className="flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-[12px] font-medium transition-all hover:shadow-sm"
          style={{ color: colors.textSecondary }}
        >
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
