"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  ShieldAlert,
  Flame,
  Shield,
  Briefcase,
  FileCheck,
  HeartPulse,
  Stethoscope,
  HardHat,
  Car,
  Wrench,
  Package,
  Truck,
  ArrowRight,
  Check,
  type LucideIcon,
} from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import {
  getEmpresaQuestions,
  categoryLabels,
  decodeState,
  type EmpresaCategory,
} from "@/lib/onboarding-data";
import { colors, alpha } from "@/lib/theme";

const iconMap: Record<string, LucideIcon> = {
  "shield-alert": ShieldAlert,
  flame: Flame,
  shield: Shield,
  briefcase: Briefcase,
  "file-check": FileCheck,
  "heart-pulse": HeartPulse,
  stethoscope: Stethoscope,
  "hard-hat": HardHat,
  car: Car,
  wrench: Wrench,
  package: Package,
  truck: Truck,
};

const categoryOrder: EmpresaCategory[] = ["negocio", "empleados", "activos"];

export default function EmpresaRiesgosPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");
  const answers = (state.empresaAnswers as Record<string, boolean>) || {};
  const industryId = (state.industryId as string) || "";
  const encoded = searchParams.get("s") || "";

  const questions = getEmpresaQuestions(industryId);

  // Risks: questions answered "no"
  const risks = questions
    .filter((q) => answers[q.id] === false)
    .sort((a, b) => b.riskAmount - a.riskAmount);

  const totalExposure = risks.reduce((sum, q) => sum + q.riskAmount, 0);
  const allCovered = risks.length === 0;

  // Group risks by category
  const risksByCategory = categoryOrder
    .map((cat) => ({
      category: cat,
      risks: risks
        .filter((q) => q.category === cat)
        .sort((a, b) => b.riskAmount - a.riskAmount),
    }))
    .filter((g) => g.risks.length > 0);

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-8 text-center">
        {allCovered ? (
          <>
            <div
              className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full"
              style={{ backgroundColor: alpha(colors.safe, 0.1) }}
            >
              <Check className="h-8 w-8" style={{ color: colors.safe }} />
            </div>
            <h1
              className="text-2xl font-bold mb-2"
              style={{ color: colors.safe }}
            >
              Tu negocio está bien cubierto
            </h1>
            <p className="text-sm text-muted-foreground">
              Tenés cobertura en todas las áreas. Subí tus pólizas para que
              analicemos si podés optimizar costos.
            </p>
          </>
        ) : (
          <>
            <p
              className="text-sm font-medium mb-1"
              style={{ color: colors.risk }}
            >
              Tu negocio tiene
            </p>
            <h1
              className="text-4xl font-bold"
              style={{ color: colors.risk }}
            >
              {formatCurrency(totalExposure)}
            </h1>
            <p
              className="text-lg font-semibold mt-1"
              style={{ color: colors.risk }}
            >
              de exposición
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Lo que construiste puede estar en riesgo — esto es lo que no está
              cubierto
            </p>
          </>
        )}
      </div>

      {/* Risk cards grouped by category */}
      {!allCovered && (
        <div className="space-y-6 mb-8">
          {risksByCategory.map((group, groupIdx) => (
            <div key={group.category}>
              {/* Category header */}
              <div
                className={cn(
                  "mb-3",
                  groupIdx > 0 && "pt-4 border-t"
                )}
                style={{
                  borderColor: groupIdx > 0 ? alpha(colors.border, 0.6) : undefined,
                }}
              >
                <p
                  className="text-xs uppercase tracking-wider font-medium text-muted-foreground"
                >
                  {categoryLabels[group.category].title}
                </p>
              </div>

              {/* Cards */}
              <div className="space-y-3">
                {group.risks.map((q) => {
                  const Icon = iconMap[q.icon] || ShieldAlert;

                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border bg-card p-4"
                      style={{ borderColor: alpha(colors.risk, 0.15) }}
                    >
                      <div className="flex items-start gap-4">
                        {/* Icon */}
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                          style={{ backgroundColor: alpha(colors.risk, 0.1) }}
                        >
                          <Icon
                            className="h-5 w-5"
                            style={{ color: colors.risk }}
                            strokeWidth={1.5}
                          />
                        </div>

                        {/* Text */}
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-[13px] font-semibold"
                            style={{ color: colors.text }}
                          >
                            {q.insuranceType}
                          </p>
                          <p className="text-[12px] text-muted-foreground mt-0.5 leading-snug">
                            {q.riskCopy}
                          </p>
                          <p
                            className="text-[12px] font-semibold mt-1"
                            style={{ color: colors.risk }}
                          >
                            {formatCurrency(q.riskAmount)}
                          </p>
                        </div>
                      </div>

                      {/* CTA pill */}
                      <div className="mt-3 flex justify-end">
                        <span
                          className="inline-flex items-center rounded-lg px-3.5 py-2 text-[11px] font-semibold text-primary-foreground"
                          style={{
                            backgroundColor: colors.primary,
                            boxShadow: `0 2px 8px ${alpha(colors.primary, 0.19)}`,
                          }}
                        >
                          Cubrí tu negocio desde {q.ufPrice} UF/mes
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex flex-col items-center gap-3">
        <button
          onClick={() =>
            router.push(`/onboarding/empresa/datos?s=${encoded}`)
          }
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold transition-all",
            "hover:shadow-lg"
          )}
          style={{
            backgroundColor: colors.cta,
            color: colors.primary,
          }}
        >
          Siguiente
          <ArrowRight className="h-4 w-4" />
        </button>

        <button
          onClick={() =>
            router.push(`/onboarding/empresa/home?s=${encoded}`)
          }
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Saltar por ahora
        </button>
      </div>
    </div>
  );
}
