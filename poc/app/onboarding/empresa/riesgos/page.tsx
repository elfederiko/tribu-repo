"use client";

import { useState, useEffect, useRef } from "react";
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

type Phase = "calculating" | "revealed";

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

  // Total flat card count for staggered reveal
  const totalCards = risksByCategory.reduce((s, g) => s + g.risks.length, 0);

  // Animation state
  const [phase, setPhase] = useState<Phase>(allCovered ? "revealed" : "calculating");
  const [progress, setProgress] = useState(0);
  const [displayAmount, setDisplayAmount] = useState(0);
  const [revealedCards, setRevealedCards] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);
  const [showSubtext, setShowSubtext] = useState(false);
  const progressRef = useRef<number | null>(null);
  const countUpRef = useRef<number | null>(null);

  // Progress bar animation (0-2.5s)
  useEffect(() => {
    if (allCovered) return;
    const start = performance.now();
    const duration = 2500;
    const animate = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(elapsed / duration, 1);
      setProgress(pct);
      if (pct < 1) {
        progressRef.current = requestAnimationFrame(animate);
      }
    };
    progressRef.current = requestAnimationFrame(animate);
    return () => {
      if (progressRef.current) cancelAnimationFrame(progressRef.current);
    };
  }, [allCovered]);

  // Phase transition: calculating -> revealed
  useEffect(() => {
    if (allCovered) return;
    const t1 = setTimeout(() => setFadeOut(true), 2300);
    const t2 = setTimeout(() => {
      setPhase("revealed");
      requestAnimationFrame(() => setFadeIn(true));
    }, 2500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [allCovered]);

  // Count-up animation
  useEffect(() => {
    if (phase !== "revealed" || allCovered) return;
    const start = performance.now();
    const duration = 1000;
    const animate = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - pct, 3);
      setDisplayAmount(Math.round(eased * totalExposure));
      if (pct < 1) {
        countUpRef.current = requestAnimationFrame(animate);
      }
    };
    countUpRef.current = requestAnimationFrame(animate);
    return () => {
      if (countUpRef.current) cancelAnimationFrame(countUpRef.current);
    };
  }, [phase, allCovered, totalExposure]);

  // Subtext fade-in after count-up
  useEffect(() => {
    if (phase !== "revealed" || allCovered) return;
    const t = setTimeout(() => setShowSubtext(true), 900);
    return () => clearTimeout(t);
  }, [phase, allCovered]);

  // Staggered card reveal
  useEffect(() => {
    if (phase !== "revealed" || allCovered) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 0; i < totalCards; i++) {
      timers.push(setTimeout(() => setRevealedCards((n) => n + 1), 1000 + i * 200));
    }
    return () => timers.forEach(clearTimeout);
  }, [phase, allCovered, totalCards]);

  // Calculating phase
  if (phase === "calculating" && !allCovered) {
    return (
      <div
        className="w-full max-w-lg mx-auto flex flex-col items-center justify-center"
        style={{
          minHeight: "50vh",
          opacity: fadeOut ? 0 : 1,
          transition: "opacity 0.3s ease-out",
        }}
      >
        {/* Pulsing ring */}
        <div className="relative mb-8">
          <div
            className="h-20 w-20 rounded-full"
            style={{
              border: `3px solid ${alpha(colors.accent, 0.25)}`,
            }}
          />
          <div
            className="absolute inset-0 h-20 w-20 rounded-full"
            style={{
              border: `3px solid ${colors.accent}`,
              borderTopColor: "transparent",
              borderRightColor: "transparent",
              animation: "spin 1.2s linear infinite",
            }}
          />
          <div
            className="absolute inset-0 flex items-center justify-center"
          >
            <div
              className="h-3 w-3 rounded-full"
              style={{
                backgroundColor: colors.accent,
                animation: "pulse 1.5s ease-in-out infinite",
              }}
            />
          </div>
        </div>

        {/* Text */}
        <p
          className="text-base font-semibold mb-6"
          style={{ color: colors.text }}
        >
          Analizando el riesgo de tu negocio...
        </p>

        {/* Progress bar */}
        <div
          className="w-48 h-1 rounded-full overflow-hidden"
          style={{ backgroundColor: alpha(colors.accent, 0.12) }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${progress * 100}%`,
              backgroundColor: colors.accent,
              transition: "width 0.05s linear",
            }}
          />
        </div>

        {/* Keyframes */}
        <style jsx>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          @keyframes pulse {
            0%, 100% { opacity: 0.4; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.5); }
          }
        `}</style>
      </div>
    );
  }

  // Build a flat index counter for staggered card reveal across groups
  let cardIndex = 0;

  return (
    <div
      className="w-full max-w-lg mx-auto"
      style={{
        opacity: allCovered ? 1 : fadeIn ? 1 : 0,
        transition: "opacity 0.4s ease-in",
      }}
    >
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
              style={{
                color: colors.risk,
                opacity: showSubtext ? 1 : 0,
                transition: "opacity 0.4s ease-in",
              }}
            >
              Tu negocio tiene
            </p>
            <h1
              className="text-4xl font-bold"
              style={{ color: colors.risk }}
            >
              {formatCurrency(displayAmount)}
            </h1>
            <p
              className="text-lg font-semibold mt-1"
              style={{
                color: colors.risk,
                opacity: showSubtext ? 1 : 0,
                transition: "opacity 0.4s ease-in",
              }}
            >
              de exposición
            </p>
            <p
              className="text-sm text-muted-foreground mt-2"
              style={{
                opacity: showSubtext ? 1 : 0,
                transition: "opacity 0.4s ease-in 0.15s",
              }}
            >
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
                  const myIndex = cardIndex++;
                  const visible = myIndex < revealedCards;

                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border bg-card p-4"
                      style={{
                        borderColor: alpha(colors.risk, 0.15),
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(12px)",
                        transition: "opacity 0.35s ease-out, transform 0.35s ease-out",
                      }}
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
