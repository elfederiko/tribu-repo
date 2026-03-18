"use client";

import { useState, useMemo } from "react";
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

const categoryIconMap: Record<EmpresaCategory, LucideIcon> = {
  negocio: Shield,
  empleados: Users,
  activos: Package,
};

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

  const total = flatQuestions.length;
  const current = flatQuestions[currentIndex];
  const progress = total > 0 ? ((currentIndex + 1) / total) * 100 : 0;

  if (!current) return null;

  const Icon = iconMap[current.question.icon] || ShieldAlert;
  const CategoryIcon = categoryIconMap[current.category];

  function handleAnswer(value: boolean) {
    const next = { ...answers, [current.question.id]: value };
    setAnswers(next);

    if (currentIndex < total - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      // If next question starts a new category, show intro
      if (flatQuestions[nextIdx].isFirstInCategory) {
        setShowingCategoryIntro(true);
      }
    } else {
      // Done — navigate to riesgos
      const nextState = encodeState({
        ...state,
        empresaAnswers: next,
      });
      router.push(`/onboarding/empresa/riesgos?s=${nextState}`);
    }
  }

  function handleBack() {
    if (showingCategoryIntro && currentIndex > 0) {
      // Go back to previous question (last of previous category)
      setCurrentIndex(currentIndex - 1);
      setShowingCategoryIntro(false);
      return;
    }
    if (showingCategoryIntro && currentIndex === 0) {
      return;
    }

    if (currentIndex > 0) {
      const prevIdx = currentIndex - 1;
      setCurrentIndex(prevIdx);
      // If current question is first in category, going back means previous category's last question
      if (current.isFirstInCategory) {
        setShowingCategoryIntro(false);
      }
    }
  }

  function handleCategoryIntroContinue() {
    setShowingCategoryIntro(false);
  }

  // Category intro screen
  if (showingCategoryIntro && current.isFirstInCategory) {
    return (
      <div className="w-full max-w-lg mx-auto">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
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
          key={`intro-${current.category}`}
          className="rounded-2xl border bg-card p-8 shadow-sm"
          style={{
            borderColor: alpha(colors.border, 0.6),
            animation: "fadeSlideIn 0.35s ease-out both",
          }}
        >
          <div className="flex flex-col items-center text-center mt-8">
            {/* Icon area with layered circles + decorative ring */}
            <div className="relative flex items-center justify-center mb-6">
              <div
                className="absolute h-32 w-32 rounded-full"
                style={{
                  border: `1.5px dashed ${alpha(colors.accent, 0.12)}`,
                }}
              />
              <div
                className="absolute h-28 w-28 rounded-full"
                style={{ backgroundColor: alpha(colors.accent, 0.05) }}
              />
              <div
                className="flex h-24 w-24 items-center justify-center rounded-full"
                style={{ backgroundColor: alpha(colors.accent, 0.1) }}
              >
                <CategoryIcon
                  className="h-11 w-11"
                  style={{ color: colors.accent }}
                  strokeWidth={1.5}
                />
              </div>
            </div>

            <h1
              className="text-2xl font-bold mb-6"
              style={{ color: colors.text }}
            >
              {categoryLabels[current.category].intro}
            </h1>

            <button
              onClick={handleCategoryIntroContinue}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold transition-all",
                "hover:shadow-lg hover:shadow-cta/20"
              )}
              style={{
                backgroundColor: colors.cta,
                color: colors.primary,
              }}
            >
              Continuar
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
    <div className="w-full max-w-lg mx-auto">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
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
        key={current.question.id}
        className="rounded-2xl border bg-card p-8 shadow-sm"
        style={{
          borderColor: alpha(colors.border, 0.6),
          animation: "fadeSlideIn 0.35s ease-out both",
        }}
      >
        {/* Gradient background card behind question */}
        <div
          className="rounded-3xl p-6 mb-6 flex flex-col items-center"
          style={{
            background: `linear-gradient(135deg, ${alpha(colors.accent, 0.04)} 0%, ${alpha(colors.cta, 0.06)} 100%)`,
          }}
        >
          {/* Icon area with layered circles + decorative ring */}
          <div className="relative flex items-center justify-center mb-4">
            <div
              className="absolute h-32 w-32 rounded-full"
              style={{
                border: `1.5px dashed ${alpha(colors.accent, 0.12)}`,
              }}
            />
            <div
              className="absolute h-28 w-28 rounded-full"
              style={{ backgroundColor: alpha(colors.accent, 0.05) }}
            />
            <div
              className="flex h-24 w-24 items-center justify-center rounded-full"
              style={{ backgroundColor: alpha(colors.accent, 0.1) }}
            >
              <Icon
                className="h-11 w-11"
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
                "flex-1 inline-flex items-center justify-center gap-2 rounded-xl border-2 px-6 py-4 text-sm font-semibold transition-all duration-200",
                "hover:shadow-md"
              )}
              style={{
                borderColor: alpha(colors.safe, 0.3),
                color: colors.text,
              }}
            >
              <Check className="h-4 w-4" style={{ color: colors.safe }} />
              Sí, tengo
            </button>
            <button
              onClick={() => handleAnswer(false)}
              className={cn(
                "flex-1 inline-flex items-center justify-center gap-2 rounded-xl border-2 px-6 py-4 text-sm font-semibold transition-all duration-200",
                "hover:shadow-md"
              )}
              style={{
                borderColor: alpha(colors.border, 0.6),
                color: colors.text,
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

      {/* Transition keyframes */}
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
