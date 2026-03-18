"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Shield,
  FileText,
  Search,
  BarChart3,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { colors, alpha, gradients, shadows } from "@/lib/theme";

const steps = [
  { icon: FileText, label: "Leyendo tu poliza", duration: 1200 },
  { icon: Search, label: "Identificando coberturas", duration: 1400 },
  { icon: BarChart3, label: "Calculando riesgo residual", duration: 1200 },
  { icon: Sparkles, label: "Buscando mejores opciones", duration: 1200 },
];

export default function AnalizandoPage() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!show) return;

    let timeout: NodeJS.Timeout;
    let stepIndex = 0;

    const advance = () => {
      if (stepIndex < steps.length) {
        setCurrentStep(stepIndex);
        timeout = setTimeout(() => {
          stepIndex++;
          advance();
        }, steps[stepIndex].duration);
      } else {
        setDone(true);
        timeout = setTimeout(() => {
          router.push("/subir-poliza/informe");
        }, 800);
      }
    };

    timeout = setTimeout(() => advance(), 400);
    return () => clearTimeout(timeout);
  }, [show, router]);

  const progress = done
    ? 100
    : currentStep < 0
      ? 0
      : Math.round(((currentStep + 1) / steps.length) * 100);

  return (
    <div
      className={cn(
        "flex min-h-[calc(100vh-3.5rem)] items-center justify-center px-10 py-8 transition-all duration-700",
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      )}
    >
      <div className="w-full max-w-md text-center">
        {/* Animated icon */}
        <div className="relative mx-auto mb-8" style={{ width: 80, height: 80 }}>
          {/* Outer ring — rotating */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              border: `2px solid ${alpha(colors.accent, 0.12)}`,
              borderTopColor: colors.accent,
              animation: done ? "none" : "spin 1.2s linear infinite",
            }}
          />
          {/* Inner ring — counter-rotating */}
          <div
            className="absolute rounded-full"
            style={{
              inset: 8,
              border: `2px solid ${alpha(colors.cta, 0.1)}`,
              borderTopColor: colors.cta,
              animation: done ? "none" : "spin 1.8s linear infinite reverse",
            }}
          />
          {/* Center icon */}
          <div
            className="absolute rounded-2xl flex items-center justify-center transition-all duration-500"
            style={{
              inset: 18,
              background: done ? gradients.safe : gradients.accent,
              boxShadow: done
                ? `0 4px 14px ${alpha(colors.safe, 0.3)}`
                : `0 4px 14px ${alpha(colors.accent, 0.3)}`,
            }}
          >
            {done ? (
              <CheckCircle2 className="h-5 w-5 text-primary-foreground" strokeWidth={2} />
            ) : (
              <Shield className="h-5 w-5 text-primary-foreground" strokeWidth={1.8} />
            )}
          </div>
        </div>

        {/* Title */}
        <h1
          className="text-[20px] font-semibold tracking-tight mb-2 transition-all duration-500"
          style={{ color: done ? colors.safe : colors.text }}
        >
          {done ? "Analisis completo" : "Analizando tu poliza"}
        </h1>
        <p className="text-[12px] mb-8" style={{ color: colors.textSecondary }}>
          {done
            ? "Encontramos tus coberturas y riesgos"
            : "Esto toma unos segundos, no cierres esta pagina"}
        </p>

        {/* Progress bar */}
        <div className="mb-8">
          <div
            className="w-full h-1.5 rounded-full overflow-hidden"
            style={{ backgroundColor: alpha(colors.accent, 0.08) }}
          >
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${progress}%`,
                background: done
                  ? colors.safe
                  : `linear-gradient(90deg, ${colors.accent} 0%, ${colors.cta} 100%)`,
              }}
            />
          </div>
          <p
            className="text-[10px] font-bold tabular-nums mt-2 uppercase tracking-wider"
            style={{ color: done ? colors.safe : colors.accent }}
          >
            {progress}%
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-2">
          {steps.map((step, i) => {
            const isActive = i === currentStep && !done;
            const isCompleted = i < currentStep || done;
            const isPending = i > currentStep && !done;

            return (
              <div
                key={step.label}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-4 py-2.5 transition-all duration-500",
                  isActive && "translate-x-1"
                )}
                style={{
                  backgroundColor: isActive
                    ? alpha(colors.accent, 0.05)
                    : isCompleted
                      ? alpha(colors.safe, 0.03)
                      : "transparent",
                  border: isActive
                    ? `1px solid ${alpha(colors.accent, 0.12)}`
                    : "1px solid transparent",
                  opacity: isPending ? 0.35 : 1,
                }}
              >
                <div
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all duration-500"
                  style={{
                    backgroundColor: isCompleted
                      ? alpha(colors.safe, 0.1)
                      : isActive
                        ? alpha(colors.accent, 0.08)
                        : alpha(colors.primary, 0.03),
                  }}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-3.5 w-3.5" style={{ color: colors.safe }} />
                  ) : (
                    <step.icon
                      className="h-3.5 w-3.5"
                      style={{ color: isActive ? colors.accent : colors.textSecondary }}
                      strokeWidth={1.6}
                    />
                  )}
                </div>
                <span
                  className="text-[12px] font-medium transition-all duration-300"
                  style={{
                    color: isCompleted
                      ? colors.safe
                      : isActive
                        ? colors.text
                        : colors.textSecondary,
                  }}
                >
                  {step.label}
                  {isCompleted && " ✓"}
                </span>
                {isActive && (
                  <div className="ml-auto flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <div
                        key={d}
                        className="h-1 w-1 rounded-full"
                        style={{
                          backgroundColor: colors.accent,
                          animation: `pulse 1s ease-in-out ${d * 0.2}s infinite`,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CSS for spin animation */}
        <style jsx>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
}
