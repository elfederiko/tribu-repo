"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Baby,
  Car,
  Home,
  Stethoscope,
  HeartPulse,
  ShieldAlert,
  Plane,
  ArrowLeft,
  Check,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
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

export default function PersonaPreguntasPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const total = personaQuestions.length;
  const question = personaQuestions[currentIndex];
  const Icon = iconMap[question.icon] || ShieldAlert;
  const progress = ((currentIndex + 1) / total) * 100;
  const isHijos = question.id === "hijos";

  function handleAnswer(value: boolean) {
    const next = { ...answers, [question.id]: value };
    setAnswers(next);

    if (currentIndex < total - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // All questions answered — navigate to riesgos
      const nextState = encodeState({ ...state, answers: next });
      router.push(`/onboarding/persona/riesgos?s=${nextState}`);
    }
  }

  function handleBack() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }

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
            Paso 2 de 5 — Tus seguros
          </p>
          <p className="text-xs text-muted-foreground font-medium">
            {currentIndex + 1}/{total}
          </p>
        </div>
      </div>

      {/* Question */}
      <div className="flex flex-col items-center text-center">
        <div
          className="flex h-20 w-20 items-center justify-center rounded-2xl mb-6"
          style={{ backgroundColor: alpha(colors.accent, 0.1) }}
        >
          <Icon
            className="h-10 w-10"
            style={{ color: colors.accent }}
            strokeWidth={1.5}
          />
        </div>

        <h1
          className="text-2xl font-bold mb-2"
          style={{ color: colors.text }}
        >
          {question.question}
        </h1>
        <p className="text-sm text-muted-foreground mb-10">
          {question.subtitle}
        </p>

        {/* Answer buttons */}
        <div className="flex gap-4 w-full">
          {isHijos ? (
            <>
              <button
                onClick={() => handleAnswer(true)}
                className={cn(
                  "flex-1 rounded-xl border-2 px-6 py-4 text-sm font-semibold transition-all duration-200",
                  "hover:shadow-md"
                )}
                style={{
                  borderColor: alpha(colors.safe, 0.3),
                  color: colors.text,
                }}
              >
                Sí
              </button>
              <button
                onClick={() => handleAnswer(false)}
                className={cn(
                  "flex-1 rounded-xl border-2 px-6 py-4 text-sm font-semibold transition-all duration-200",
                  "hover:shadow-md"
                )}
                style={{
                  borderColor: alpha(colors.border, 0.6),
                  color: colors.text,
                }}
              >
                No
              </button>
            </>
          ) : (
            <>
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
            </>
          )}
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
  );
}
