"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Car,
  Home,
  Stethoscope,
  HeartPulse,
  ShieldAlert,
  Plane,
  Check,
  X,
  ArrowRight,
  ArrowLeft,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { onboardingQuestions } from "@/lib/mock-data";

const iconMap: Record<string, LucideIcon> = {
  car: Car,
  home: Home,
  stethoscope: Stethoscope,
  "heart-pulse": HeartPulse,
  "shield-alert": ShieldAlert,
  plane: Plane,
};

export default function OnboardingPreguntasPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const isFinished = currentIndex >= onboardingQuestions.length;

  const currentQ = onboardingQuestions[currentIndex];
  const Icon = currentQ ? iconMap[currentQ.icon] || ShieldAlert : ShieldAlert;

  const handleAnswer = (answer: boolean) => {
    if (!currentQ) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: answer }));
    setCurrentIndex((prev) => prev + 1);
  };

  const progress = (currentIndex / onboardingQuestions.length) * 100;

  if (isFinished) {
    const yesCount = Object.values(answers).filter(Boolean).length;
    const noCount = Object.values(answers).filter((v) => !v).length;

    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="w-full max-w-lg text-center">
          <div className="mb-8">
            <div className="flex items-center gap-3 justify-center mb-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold",
                      step <= 2
                        ? "bg-cta text-primary"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {step < 2 ? <Check className="h-4 w-4" /> : step}
                  </div>
                  {step < 3 && (
                    <div
                      className={cn(
                        "h-0.5 w-12 rounded-full",
                        step < 2 ? "bg-cta" : "bg-muted"
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-safe/10 mx-auto mb-6">
            <Check className="h-8 w-8 text-safe" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Listo!</h1>
          <p className="text-muted-foreground mb-6">
            Tenes {yesCount} seguros para subir y detectamos {noCount} riesgos
            descubiertos.
          </p>

          <div className="grid grid-cols-2 gap-3 mb-8 text-left">
            <div className="rounded-xl bg-safe/8 border border-safe/12 p-4">
              <p className="text-2xl font-bold text-safe">{yesCount}</p>
              <p className="text-xs text-muted-foreground">Seguros para subir</p>
            </div>
            <div className="rounded-xl bg-risk/8 border border-risk/12 p-4">
              <p className="text-2xl font-bold text-risk">{noCount}</p>
              <p className="text-xs text-muted-foreground">Riesgos detectados</p>
            </div>
          </div>

          <Link
            href="/onboarding/subida"
            className="inline-flex items-center gap-2 rounded-xl bg-cta px-8 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-cta/90 hover:shadow-lg hover:shadow-cta/20"
          >
            Subir mis polizas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-lg">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold",
                    step <= 2
                      ? "bg-cta text-primary"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {step < 2 ? <Check className="h-4 w-4" /> : step}
                </div>
                {step < 3 && (
                  <div
                    className={cn(
                      "h-0.5 w-12 rounded-full",
                      step < 2 ? "bg-cta" : "bg-muted"
                    )}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs text-muted-foreground">Paso 2 de 3 — Tus seguros</p>
            <p className="text-xs text-muted-foreground font-medium">
              {currentIndex + 1}/{onboardingQuestions.length}
            </p>
          </div>
          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-cta transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-10 shadow-sm text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 mx-auto mb-6">
            <Icon className="h-8 w-8 text-accent" />
          </div>

          <h1 className="text-2xl font-bold mb-2">{currentQ.question}</h1>
          <p className="text-sm text-muted-foreground mb-8">
            {currentQ.id === "car" && "Incluye auto, moto, camioneta u otro vehiculo"}
            {currentQ.id === "home" && "Incluye propiedad propia con o sin hipoteca"}
            {currentQ.id === "health" && "Adicional a tu plan de salud obligatorio"}
            {currentQ.id === "life" && "Cobertura por fallecimiento o invalidez"}
            {currentQ.id === "liability" && "Proteccion ante demandas de terceros"}
            {currentQ.id === "travel" && "Para cobertura medica y equipaje en el exterior"}
          </p>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => handleAnswer(true)}
              className="flex items-center gap-2.5 rounded-xl border-2 border-safe/30 bg-safe/5 px-8 py-4 text-sm font-semibold text-safe transition-all hover:border-safe hover:bg-safe/10 hover:shadow-lg hover:shadow-safe/10"
            >
              <Check className="h-5 w-5" />
              Si, tengo
            </button>
            <button
              onClick={() => handleAnswer(false)}
              className="flex items-center gap-2.5 rounded-xl border-2 border-border bg-card px-8 py-4 text-sm font-semibold text-muted-foreground transition-all hover:border-risk/30 hover:bg-risk/5 hover:text-risk hover:shadow-lg hover:shadow-risk/10"
            >
              <X className="h-5 w-5" />
              No tengo
            </button>
          </div>
        </div>

        {currentIndex > 0 && (
          <button
            onClick={() => setCurrentIndex((prev) => prev - 1)}
            className="mt-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mx-auto"
          >
            <ArrowLeft className="h-4 w-4" />
            Pregunta anterior
          </button>
        )}
      </div>
    </div>
  );
}
