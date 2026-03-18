"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  Baby,
  Car,
  Home,
  Stethoscope,
  HeartPulse,
  ShieldAlert,
  Plane,
  ArrowRight,
  Check,
  type LucideIcon,
} from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import {
  personaQuestions,
  encodeState,
  decodeState,
} from "@/lib/onboarding-data";
import { colors, alpha } from "@/lib/theme";

const iconMap: Record<string, LucideIcon> = {
  baby: Baby,
  car: Car,
  home: Home,
  stethoscope: Stethoscope,
  "heart-pulse": HeartPulse,
  "shield-alert": ShieldAlert,
  plane: Plane,
};

export default function PersonaRiesgosPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");
  const answers = (state.answers as Record<string, boolean>) || {};

  const hasKids = answers.hijos === true;

  // Risks: questions answered "no" with riskAmount > 0
  const risks = personaQuestions
    .filter((q) => answers[q.id] === false && q.riskAmount > 0)
    .sort((a, b) => b.riskAmount - a.riskAmount);

  const totalExposure = risks.reduce((sum, q) => sum + q.riskAmount, 0);
  const allCovered = risks.length === 0;

  const encoded = searchParams.get("s") || "";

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
              Estás bien cubierto
            </h1>
            <p className="text-sm text-muted-foreground">
              Tenés cobertura en todas las áreas. Subí tus pólizas para que
              analicemos si podés ahorrar.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-4xl font-bold" style={{ color: colors.risk }}>
              {formatCurrency(totalExposure)}
            </h1>
            <p
              className="text-lg font-semibold mt-1"
              style={{ color: colors.risk }}
            >
              en riesgo
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Esto es lo que podrías tener que pagar de tu bolsillo si algo pasa
            </p>
          </>
        )}
      </div>

      {/* Risk cards */}
      {!allCovered && (
        <div className="space-y-3 mb-8">
          {risks.map((q) => {
            const Icon = iconMap[q.icon] || ShieldAlert;
            const copy =
              hasKids && q.riskCopyWithKids ? q.riskCopyWithKids : q.riskCopy;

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
                      {copy}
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
                    Protegete desde {q.ufPrice} UF/mes
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer */}
      <div className="flex flex-col items-center gap-3">
        <button
          onClick={() =>
            router.push(`/onboarding/persona/subida?s=${encoded}`)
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
            router.push(`/onboarding/persona/home?s=${encoded}`)
          }
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Saltar por ahora
        </button>
      </div>
    </div>
  );
}
