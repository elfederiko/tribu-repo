"use client";

import { useState, useRef, useEffect } from "react";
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
import { colors, alpha, gradients, shadows } from "@/lib/theme";

const iconMap: Record<string, LucideIcon> = {
  baby: Baby,
  car: Car,
  home: Home,
  stethoscope: Stethoscope,
  "heart-pulse": HeartPulse,
  "shield-alert": ShieldAlert,
  plane: Plane,
};

/** Custom button labels per question id */
const buttonLabels: Record<string, { yes: string; no: string }> = {
  hijos: { yes: "Sí", no: "No" },
  auto: { yes: "Sí, tengo", no: "No tengo" },
  propiedad: { yes: "Sí, tengo", no: "No tengo" },
  salud: { yes: "Sí, tengo", no: "No tengo" },
  vida: { yes: "Sí, tengo", no: "No tengo" },
  rc: { yes: "Sí, tengo", no: "No tengo" },
  viaje: { yes: "Sí, viajo", no: "No viajo" },
};

/** Background atmosphere SVG patterns keyed by question id */
function getAtmosphereStyle(questionId: string): React.CSSProperties {
  switch (questionId) {
    case "hijos":
      // Warm, soft radial glow
      return {
        background: `radial-gradient(circle at 50% 50%, ${alpha(colors.cta, 0.04)} 0%, transparent 70%)`,
      };
    case "auto":
      // Dynamic diagonal lines
      return {
        backgroundImage: `repeating-linear-gradient(30deg, ${alpha(colors.accent, 0.025)} 0px, ${alpha(colors.accent, 0.025)} 1px, transparent 1px, transparent 20px)`,
      };
    case "propiedad":
      // Stable grid
      return {
        backgroundImage: `
          linear-gradient(${alpha(colors.accent, 0.03)} 1px, transparent 1px),
          linear-gradient(90deg, ${alpha(colors.accent, 0.03)} 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      };
    case "salud":
      // Concentric circles
      return {
        background: `
          radial-gradient(circle at 50% 50%, transparent 40px, ${alpha(colors.accent, 0.025)} 41px, transparent 42px),
          radial-gradient(circle at 50% 50%, transparent 80px, ${alpha(colors.accent, 0.025)} 81px, transparent 82px),
          radial-gradient(circle at 50% 50%, transparent 120px, ${alpha(colors.accent, 0.025)} 121px, transparent 122px),
          radial-gradient(circle at 50% 50%, transparent 160px, ${alpha(colors.accent, 0.025)} 161px, transparent 162px),
          radial-gradient(circle at 50% 50%, transparent 200px, ${alpha(colors.accent, 0.025)} 201px, transparent 202px),
          radial-gradient(circle at 50% 50%, transparent 240px, ${alpha(colors.accent, 0.025)} 241px, transparent 242px)
        `,
      };
    case "vida":
      // Emotional pulsing radial
      return {
        background: `radial-gradient(circle at 50% 50%, ${alpha(colors.accent, 0.03)} 0%, transparent 60%)`,
      };
    case "rc":
      // Scattered shield pattern using repeating-linear-gradient diamond shapes
      return {
        backgroundImage: `
          radial-gradient(ellipse 8px 10px at 25% 25%, ${alpha(colors.accent, 0.02)} 50%, transparent 50%),
          radial-gradient(ellipse 8px 10px at 75% 35%, ${alpha(colors.accent, 0.02)} 50%, transparent 50%),
          radial-gradient(ellipse 8px 10px at 50% 65%, ${alpha(colors.accent, 0.02)} 50%, transparent 50%),
          radial-gradient(ellipse 8px 10px at 15% 80%, ${alpha(colors.accent, 0.02)} 50%, transparent 50%),
          radial-gradient(ellipse 8px 10px at 85% 75%, ${alpha(colors.accent, 0.02)} 50%, transparent 50%)
        `,
      };
    case "viaje":
      // Dotted arc paths
      return {
        backgroundImage: `
          radial-gradient(circle at 20% 80%, transparent 100px, ${alpha(colors.accent, 0.025)} 101px, transparent 103px),
          radial-gradient(circle at 80% 80%, transparent 130px, ${alpha(colors.accent, 0.025)} 131px, transparent 133px),
          radial-gradient(circle at 50% 120%, transparent 180px, ${alpha(colors.accent, 0.02)} 181px, transparent 183px)
        `,
      };
    default:
      return {};
  }
}

/** Gradient for the icon background per question */
function getIconGradient(questionId: string): string {
  switch (questionId) {
    case "hijos":
      return `linear-gradient(135deg, ${alpha(colors.cta, 0.15)} 0%, ${alpha(colors.accent, 0.1)} 100%)`;
    case "auto":
      return `linear-gradient(135deg, ${alpha(colors.accent, 0.12)} 0%, ${alpha(colors.primary, 0.08)} 100%)`;
    case "propiedad":
      return `linear-gradient(135deg, ${alpha(colors.accent, 0.1)} 0%, ${alpha(colors.cta, 0.12)} 100%)`;
    case "salud":
      return `linear-gradient(135deg, ${alpha(colors.cta, 0.12)} 0%, ${alpha(colors.accent, 0.1)} 100%)`;
    case "vida":
      return `linear-gradient(135deg, ${alpha(colors.accent, 0.14)} 0%, ${alpha(colors.primary, 0.08)} 100%)`;
    case "rc":
      return `linear-gradient(135deg, ${alpha(colors.primary, 0.1)} 0%, ${alpha(colors.accent, 0.12)} 100%)`;
    case "viaje":
      return `linear-gradient(135deg, ${alpha(colors.cta, 0.14)} 0%, ${alpha(colors.accent, 0.08)} 100%)`;
    default:
      return `linear-gradient(135deg, ${alpha(colors.accent, 0.1)} 0%, ${alpha(colors.cta, 0.1)} 100%)`;
  }
}

export default function PersonaPreguntasPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [animKey, setAnimKey] = useState(0);
  const [bgOpacity, setBgOpacity] = useState(1);
  const prevQuestionId = useRef<string | null>(null);

  const total = personaQuestions.length;
  const question = personaQuestions[currentIndex];
  const Icon = iconMap[question.icon] || ShieldAlert;
  const progress = ((currentIndex + 1) / total) * 100;

  const labels = buttonLabels[question.id] || { yes: "Sí, tengo", no: "No tengo" };
  const showIcons = question.id !== "hijos";

  // Trigger background transition when question changes
  useEffect(() => {
    if (prevQuestionId.current !== null && prevQuestionId.current !== question.id) {
      setBgOpacity(0);
      const timer = setTimeout(() => setBgOpacity(1), 50);
      return () => clearTimeout(timer);
    }
    prevQuestionId.current = question.id;
  }, [question.id]);

  useEffect(() => {
    prevQuestionId.current = question.id;
  }, [question.id]);

  function handleAnswer(value: boolean) {
    const next = { ...answers, [question.id]: value };
    setAnswers(next);

    if (currentIndex < total - 1) {
      setAnimKey((k) => k + 1);
      setCurrentIndex(currentIndex + 1);
    } else {
      const nextState = encodeState({ ...state, answers: next });
      router.push(`/onboarding/persona/riesgos?s=${nextState}`);
    }
  }

  function handleBack() {
    if (currentIndex > 0) {
      setAnimKey((k) => k + 1);
      setCurrentIndex(currentIndex - 1);
    }
  }

  return (
    <div className="relative w-full min-h-[80vh] flex flex-col items-center justify-center px-4">
      {/* Atmospheric background layer */}
      <div
        key={question.id}
        className="fixed inset-0 pointer-events-none"
        style={{
          ...getAtmosphereStyle(question.id),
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
              Paso 2 de 5 — Tus seguros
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
                  background: getIconGradient(question.id),
                  filter: "blur(12px)",
                }}
              />
              {/* Icon circle */}
              <div
                className="relative flex h-20 w-20 items-center justify-center rounded-full"
                style={{
                  background: getIconGradient(question.id),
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
              {question.question}
            </h1>
            <p className="text-sm text-muted-foreground mb-10">
              {question.subtitle}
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
                {showIcons && (
                  <Check className="h-4 w-4" style={{ color: colors.safe }} />
                )}
                {labels.yes}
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
                {showIcons && (
                  <X className="h-4 w-4 text-muted-foreground" />
                )}
                {labels.no}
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
