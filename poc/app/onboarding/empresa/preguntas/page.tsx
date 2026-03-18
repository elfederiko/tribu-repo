"use client";

import { useState, useMemo, useRef, useEffect } from "react";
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
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  getEmpresaQuestions,
  categoryLabels,
  encodeState,
  decodeState,
  type EmpresaCategory,
  type EmpresaQuestion,
} from "@/lib/onboarding-data";
import { colors, alpha, gradients, shadows } from "@/lib/theme";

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

const categoryIconMap: Record<EmpresaCategory, LucideIcon> = {
  negocio: Shield,
  empleados: Users,
  activos: Package,
};

/** Category-based background atmospheres */
function getCategoryAtmosphereStyle(category: EmpresaCategory): React.CSSProperties {
  switch (category) {
    case "negocio":
      // Shield/building pattern — scattered diamond shapes
      return {
        backgroundImage: `
          radial-gradient(ellipse 10px 12px at 20% 20%, ${alpha(colors.accent, 0.02)} 50%, transparent 50%),
          radial-gradient(ellipse 10px 12px at 70% 30%, ${alpha(colors.accent, 0.02)} 50%, transparent 50%),
          radial-gradient(ellipse 10px 12px at 40% 60%, ${alpha(colors.accent, 0.02)} 50%, transparent 50%),
          radial-gradient(ellipse 10px 12px at 85% 70%, ${alpha(colors.accent, 0.02)} 50%, transparent 50%),
          radial-gradient(ellipse 10px 12px at 10% 85%, ${alpha(colors.accent, 0.02)} 50%, transparent 50%),
          radial-gradient(ellipse 10px 12px at 60% 90%, ${alpha(colors.accent, 0.02)} 50%, transparent 50%)
        `,
      };
    case "empleados":
      // People/group patterns — small circles in clusters
      return {
        backgroundImage: `
          radial-gradient(circle 4px at 25% 30%, ${alpha(colors.accent, 0.025)} 100%, transparent 100%),
          radial-gradient(circle 4px at 28% 32%, ${alpha(colors.accent, 0.02)} 100%, transparent 100%),
          radial-gradient(circle 4px at 22% 31%, ${alpha(colors.accent, 0.02)} 100%, transparent 100%),
          radial-gradient(circle 4px at 70% 25%, ${alpha(colors.accent, 0.025)} 100%, transparent 100%),
          radial-gradient(circle 4px at 73% 27%, ${alpha(colors.accent, 0.02)} 100%, transparent 100%),
          radial-gradient(circle 4px at 67% 26%, ${alpha(colors.accent, 0.02)} 100%, transparent 100%),
          radial-gradient(circle 4px at 45% 70%, ${alpha(colors.accent, 0.025)} 100%, transparent 100%),
          radial-gradient(circle 4px at 48% 72%, ${alpha(colors.accent, 0.02)} 100%, transparent 100%),
          radial-gradient(circle 4px at 42% 71%, ${alpha(colors.accent, 0.02)} 100%, transparent 100%),
          radial-gradient(circle 4px at 80% 80%, ${alpha(colors.accent, 0.025)} 100%, transparent 100%),
          radial-gradient(circle 4px at 83% 82%, ${alpha(colors.accent, 0.02)} 100%, transparent 100%),
          radial-gradient(circle 4px at 77% 81%, ${alpha(colors.accent, 0.02)} 100%, transparent 100%)
        `,
      };
    case "activos":
      // Gear/cog patterns — concentric circles with gaps
      return {
        backgroundImage: `
          radial-gradient(circle at 30% 35%, transparent 14px, ${alpha(colors.accent, 0.02)} 15px, transparent 17px),
          radial-gradient(circle at 30% 35%, transparent 24px, ${alpha(colors.accent, 0.015)} 25px, transparent 27px),
          radial-gradient(circle at 75% 65%, transparent 14px, ${alpha(colors.accent, 0.02)} 15px, transparent 17px),
          radial-gradient(circle at 75% 65%, transparent 24px, ${alpha(colors.accent, 0.015)} 25px, transparent 27px),
          radial-gradient(circle at 55% 20%, transparent 10px, ${alpha(colors.accent, 0.018)} 11px, transparent 13px),
          radial-gradient(circle at 20% 75%, transparent 10px, ${alpha(colors.accent, 0.018)} 11px, transparent 13px)
        `,
      };
    default:
      return {};
  }
}

/** Icon gradient per category */
function getCategoryIconGradient(category: EmpresaCategory): string {
  switch (category) {
    case "negocio":
      return `linear-gradient(135deg, ${alpha(colors.primary, 0.1)} 0%, ${alpha(colors.accent, 0.12)} 100%)`;
    case "empleados":
      return `linear-gradient(135deg, ${alpha(colors.cta, 0.12)} 0%, ${alpha(colors.accent, 0.1)} 100%)`;
    case "activos":
      return `linear-gradient(135deg, ${alpha(colors.accent, 0.12)} 0%, ${alpha(colors.cta, 0.1)} 100%)`;
    default:
      return `linear-gradient(135deg, ${alpha(colors.accent, 0.1)} 0%, ${alpha(colors.cta, 0.1)} 100%)`;
  }
}

interface FlatQuestion {
  question: EmpresaQuestion;
  category: EmpresaCategory;
  isFirstInCategory: boolean;
}

export default function EmpresaPreguntasPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");
  const industryId = (state.industryId as string) || "";

  const flatQuestions = useMemo(() => {
    const qs = getEmpresaQuestions(industryId);
    const result: FlatQuestion[] = [];
    let lastCategory: EmpresaCategory | null = null;

    for (const q of qs) {
      const isFirst = q.category !== lastCategory;
      result.push({
        question: q,
        category: q.category,
        isFirstInCategory: isFirst,
      });
      lastCategory = q.category;
    }
    return result;
  }, [industryId]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [showingCategoryIntro, setShowingCategoryIntro] = useState(true);
  const [animKey, setAnimKey] = useState(0);
  const [bgOpacity, setBgOpacity] = useState(1);
  const prevCategory = useRef<EmpresaCategory | null>(null);

  const total = flatQuestions.length;
  const current = flatQuestions[currentIndex];
  const progress = total > 0 ? ((currentIndex + 1) / total) * 100 : 0;

  if (!current) return null;

  const Icon = iconMap[current.question.icon] || ShieldAlert;
  const CategoryIcon = categoryIconMap[current.category];
  const iconGradient = getCategoryIconGradient(current.category);

  // Trigger background transition when category changes
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    if (prevCategory.current !== null && prevCategory.current !== current.category) {
      setBgOpacity(0);
      const timer = setTimeout(() => setBgOpacity(1), 50);
      return () => clearTimeout(timer);
    }
    prevCategory.current = current.category;
  }, [current.category]);

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    prevCategory.current = current.category;
  }, [current.category]);

  function handleAnswer(value: boolean) {
    const next = { ...answers, [current.question.id]: value };
    setAnswers(next);

    if (currentIndex < total - 1) {
      const nextIdx = currentIndex + 1;
      setAnimKey((k) => k + 1);
      setCurrentIndex(nextIdx);
      if (flatQuestions[nextIdx].isFirstInCategory) {
        setShowingCategoryIntro(true);
      }
    } else {
      const nextState = encodeState({
        ...state,
        empresaAnswers: next,
      });
      router.push(`/onboarding/empresa/riesgos?s=${nextState}`);
    }
  }

  function handleBack() {
    if (showingCategoryIntro && currentIndex > 0) {
      setAnimKey((k) => k + 1);
      setCurrentIndex(currentIndex - 1);
      setShowingCategoryIntro(false);
      return;
    }
    if (showingCategoryIntro && currentIndex === 0) {
      return;
    }

    if (currentIndex > 0) {
      const prevIdx = currentIndex - 1;
      setAnimKey((k) => k + 1);
      setCurrentIndex(prevIdx);
      if (current.isFirstInCategory) {
        setShowingCategoryIntro(false);
      }
    }
  }

  function handleCategoryIntroContinue() {
    setAnimKey((k) => k + 1);
    setShowingCategoryIntro(false);
  }

  // Category intro screen — full chapter break
  if (showingCategoryIntro && current.isFirstInCategory) {
    return (
      <div className="relative w-full min-h-[80vh] flex flex-col items-center justify-center px-4">
        {/* Atmospheric background */}
        <div
          key={`bg-${current.category}`}
          className="fixed inset-0 pointer-events-none"
          style={{
            ...getCategoryAtmosphereStyle(current.category),
            opacity: bgOpacity,
            transition: "opacity 500ms ease-in-out",
          }}
        />

        <div className="w-full max-w-lg mx-auto relative z-10">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="h-1 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${progress}%`,
                  backgroundColor: colors.cta,
                }}
              />
            </div>
            <div className="flex items-center justify-between mt-3">
              <p className="text-xs text-muted-foreground">
                Paso 3 de 7 — Tu negocio
              </p>
              <p className="text-xs text-muted-foreground font-medium">
                {currentIndex + 1}/{total}
              </p>
            </div>
          </div>

          <div
            key={`intro-${current.category}-${animKey}`}
            className="rounded-2xl border bg-card p-10"
            style={{
              borderColor: alpha(colors.border, 0.6),
              boxShadow: shadows.card,
              animation: "fadeSlideIn 0.4s ease-out both",
            }}
          >
            <div className="flex flex-col items-center text-center py-8">
              {/* Large category icon with gradient + outer glow */}
              <div className="relative flex items-center justify-center mb-8">
                {/* Outer glow */}
                <div
                  className="absolute h-28 w-28 rounded-full"
                  style={{
                    background: iconGradient,
                    filter: "blur(16px)",
                  }}
                />
                {/* Icon circle */}
                <div
                  className="relative flex h-24 w-24 items-center justify-center rounded-full"
                  style={{
                    background: iconGradient,
                  }}
                >
                  <CategoryIcon
                    className="h-12 w-12"
                    style={{ color: colors.accent }}
                    strokeWidth={1.5}
                  />
                </div>
              </div>

              <h1
                className="text-2xl font-bold mb-8"
                style={{ color: colors.text }}
              >
                {categoryLabels[current.category].intro}
              </h1>

              <button
                onClick={handleCategoryIntroContinue}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold transition-all duration-200",
                  "hover:shadow-lg"
                )}
                style={{
                  backgroundColor: colors.cta,
                  color: colors.primary,
                  boxShadow: shadows.cta,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Continuar
                <ArrowRight className="h-4 w-4" />
              </button>

              {currentIndex > 0 && (
                <button
                  onClick={handleBack}
                  className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Pregunta anterior
                </button>
              )}
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes fadeSlideIn {
            from {
              opacity: 0;
              transform: translateY(12px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    );
  }

  // Question screen
  return (
    <div className="relative w-full min-h-[80vh] flex flex-col items-center justify-center px-4">
      {/* Atmospheric background */}
      <div
        key={`bg-${current.category}`}
        className="fixed inset-0 pointer-events-none"
        style={{
          ...getCategoryAtmosphereStyle(current.category),
          opacity: bgOpacity,
          transition: "opacity 500ms ease-in-out",
        }}
      />

      <div className="w-full max-w-lg mx-auto relative z-10">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="h-1 w-full rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${progress}%`,
                backgroundColor: colors.cta,
              }}
            />
          </div>
          <div className="flex items-center justify-between mt-3">
            <p className="text-xs text-muted-foreground">
              Paso 3 de 7 — Tu negocio
            </p>
            <p className="text-xs text-muted-foreground font-medium">
              {currentIndex + 1}/{total}
            </p>
          </div>
        </div>

        {/* Card container */}
        <div
          key={`card-${animKey}`}
          className="rounded-2xl border bg-card p-8"
          style={{
            borderColor: alpha(colors.border, 0.6),
            boxShadow: shadows.card,
            animation: "fadeSlideIn 0.4s ease-out both",
          }}
        >
          {/* Icon */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative flex items-center justify-center">
              {/* Outer glow */}
              <div
                className="absolute h-24 w-24 rounded-full"
                style={{
                  background: iconGradient,
                  filter: "blur(12px)",
                }}
              />
              {/* Icon circle */}
              <div
                className="relative flex h-20 w-20 items-center justify-center rounded-full"
                style={{
                  background: iconGradient,
                }}
              >
                <Icon
                  className="h-10 w-10"
                  style={{ color: colors.accent }}
                  strokeWidth={1.5}
                />
              </div>
            </div>
          </div>

          {/* Question text */}
          <div className="flex flex-col items-center text-center">
            <h1
              className="text-2xl font-bold mb-2"
              style={{ color: colors.text }}
            >
              {current.question.question}
            </h1>
            <p className="text-sm text-muted-foreground mb-10">
              {current.question.subtitle}
            </p>

            {/* Answer buttons */}
            <div className="flex gap-4 w-full">
              <button
                onClick={() => handleAnswer(true)}
                className={cn(
                  "flex-1 inline-flex items-center justify-center gap-2 rounded-xl border-2 px-8 py-4 text-sm font-semibold transition-all duration-200",
                  "hover:shadow-md"
                )}
                style={{
                  borderColor: alpha(colors.safe, 0.3),
                  color: colors.text,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = colors.safe;
                  e.currentTarget.style.backgroundColor = alpha(colors.safe, 0.05);
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = alpha(colors.safe, 0.3);
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                <Check className="h-4 w-4" style={{ color: colors.safe }} />
                Sí, tengo
              </button>
              <button
                onClick={() => handleAnswer(false)}
                className={cn(
                  "flex-1 inline-flex items-center justify-center gap-2 rounded-xl border-2 px-8 py-4 text-sm font-semibold transition-all duration-200",
                  "hover:shadow-md"
                )}
                style={{
                  borderColor: alpha(colors.border, 0.6),
                  color: colors.text,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = alpha(colors.risk, 0.3);
                  e.currentTarget.style.backgroundColor = alpha(colors.risk, 0.05);
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = alpha(colors.border, 0.6);
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                <X className="h-4 w-4 text-muted-foreground" />
                No tengo
              </button>
            </div>

            {/* Back button */}
            {currentIndex > 0 && (
              <button
                onClick={handleBack}
                className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Pregunta anterior
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Keyframes */}
      <style jsx>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
