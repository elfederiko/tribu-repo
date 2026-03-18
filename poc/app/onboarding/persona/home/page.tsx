"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Car,
  Home,
  Stethoscope,
  HeartPulse,
  ShieldAlert,
  Plane,
  Shield,
  ArrowRight,
  Lock,
  type LucideIcon,
} from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { personaQuestions, decodeState } from "@/lib/onboarding-data";
import { colors, alpha, statusColor } from "@/lib/theme";
import { Navbar } from "@/components/navbar";

const iconMap: Record<string, LucideIcon> = {
  car: Car,
  home: Home,
  stethoscope: Stethoscope,
  "heart-pulse": HeartPulse,
  "shield-alert": ShieldAlert,
  plane: Plane,
  shield: Shield,
};

// The 6 ring dimensions (skip hijos)
const ringQuestions = personaQuestions.filter((q) => q.id !== "hijos");

export default function PersonaHomePage() {
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");
  const answers = (state.answers as Record<string, boolean>) || {};
  const uploaded = (state.uploaded as Record<string, boolean>) || {};
  const email = (state.email as string) || "";

  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 60);
    return () => clearTimeout(t);
  }, []);

  const hasKids = answers.hijos === true;
  const userName = email.includes("@") ? email.split("@")[0] : "usuario";

  // Risks: "no" answers with riskAmount > 0
  const risks = personaQuestions
    .filter((q) => answers[q.id] === false && q.riskAmount > 0)
    .sort((a, b) => b.riskAmount - a.riskAmount);

  const totalExposure = risks.reduce((sum, q) => sum + q.riskAmount, 0);

  // Uploaded policies
  const uploadedPolicies = personaQuestions.filter(
    (q) => q.id !== "hijos" && uploaded[q.id] === true
  );

  return (
    <>
    <Navbar />
    <div className="pt-14">
    <div
      className={cn(
        "w-full max-w-[900px] mx-auto px-6 py-8 transition-all duration-700",
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      )}
    >
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <h1
            className="text-[22px] font-semibold tracking-tight"
            style={{ color: colors.text }}
          >
            Hola, {userName}
          </h1>
          <span
            className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
            style={{
              backgroundColor: alpha(colors.accent, 0.1),
              color: colors.accent,
            }}
          >
            Plan Personal
          </span>
        </div>
      </div>

      {/* Exposure total */}
      {totalExposure > 0 && (
        <div className="mb-6">
          <h2 className="text-4xl font-bold" style={{ color: colors.risk }}>
            {formatCurrency(totalExposure)}
          </h2>
          <p className="text-lg font-semibold mt-1" style={{ color: colors.risk }}>
            en riesgo
          </p>
          <p className="text-[12px] mt-1" style={{ color: colors.textSecondary }}>
            Tu exposición total en {risks.length} áreas sin cobertura
          </p>
        </div>
      )}

      {/* Protection rings */}
      <div
        className={cn(
          "mb-8 transition-all duration-700 delay-200",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <div className="grid grid-cols-6 gap-4">
          {ringQuestions.map((q, i) => {
            const Icon = iconMap[q.icon] || Shield;
            const isCovered = answers[q.id] === true;
            const color = isCovered ? colors.safe : colors.risk;
            const pct = isCovered ? 1 : 0.08;
            const isEmpty = !isCovered;

            // Make vida and salud rings larger if user has kids
            const isKidsSensitive = q.id === "vida" || q.id === "salud";
            const ringSize = hasKids && isKidsSensitive ? 100 : 88;
            const ringR = hasKids && isKidsSensitive ? 42 : 37;
            const ringStroke = 5;
            const circumference = 2 * Math.PI * ringR;
            const offset = circumference * (1 - pct);

            const label = isCovered ? "Protegido" : "Sin seguro";

            return (
              <div
                key={q.id}
                className={cn(
                  "flex flex-col items-center gap-2 transition-all duration-500",
                  show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                )}
                style={{ transitionDelay: `${200 + i * 80}ms` }}
              >
                {/* Ring + icon */}
                <div className="relative">
                  <svg width={ringSize} height={ringSize} className="block">
                    {/* Track */}
                    <circle
                      cx={ringSize / 2}
                      cy={ringSize / 2}
                      r={ringR}
                      fill="none"
                      stroke={alpha(colors.border, 0.4)}
                      strokeWidth={ringStroke}
                    />
                    {/* Fill */}
                    <circle
                      cx={ringSize / 2}
                      cy={ringSize / 2}
                      r={ringR}
                      fill="none"
                      stroke={color}
                      strokeWidth={ringStroke}
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={show ? offset : circumference}
                      style={{
                        transition: `stroke-dashoffset 1.2s cubic-bezier(0.34, 1.2, 0.64, 1) ${0.3 + i * 0.1}s`,
                        transform: "rotate(-90deg)",
                        transformOrigin: "50% 50%",
                        filter: isEmpty
                          ? "none"
                          : `drop-shadow(0 0 4px ${alpha(color, 0.3)})`,
                      }}
                    />
                  </svg>
                  {/* Icon centered inside ring */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon
                      className="h-7 w-7"
                      style={{ color: isEmpty ? alpha(color, 0.35) : color }}
                      strokeWidth={1.6}
                    />
                  </div>
                </div>

                {/* Label below */}
                <div className="text-center">
                  <p
                    className="text-[11px] font-semibold leading-tight"
                    style={{ color: colors.text }}
                  >
                    {q.insuranceType || q.question}
                  </p>
                  <p className="text-[9px] font-medium" style={{ color }}>
                    {label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action feed — risk cards */}
      {risks.length > 0 && (
        <div
          className={cn(
            "mb-8 transition-all duration-700 delay-300",
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <p className="text-[11px] uppercase tracking-[.18em] font-medium text-muted-foreground mb-3">
            Que puedes hacer
          </p>
          <div className="space-y-2.5">
            {risks.map((q, i) => {
              const Icon = iconMap[q.icon] || Shield;
              const copy =
                hasKids && q.riskCopyWithKids
                  ? q.riskCopyWithKids
                  : q.riskCopy;

              return (
                <div
                  key={q.id}
                  className={cn(
                    "flex items-center gap-4 rounded-xl border bg-card p-4 transition-all duration-500",
                    show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                  )}
                  style={{
                    transitionDelay: `${400 + i * 100}ms`,
                    borderColor: alpha(colors.risk, 0.125),
                    backgroundColor: alpha(colors.risk, 0.03),
                  }}
                >
                  {/* Icon */}
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: alpha(colors.risk, 0.063) }}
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
                      className="text-[12px] font-semibold leading-snug"
                      style={{ color: colors.text }}
                    >
                      {copy}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Sin seguro de {q.insuranceType.toLowerCase()}
                    </p>
                  </div>

                  {/* CTA pill */}
                  <div
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[11px] font-semibold text-primary-foreground"
                    style={{
                      backgroundColor: colors.primary,
                      boxShadow: `0 2px 8px ${alpha(colors.primary, 0.19)}`,
                    }}
                  >
                    Protegete desde {q.ufPrice} UF/mes
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Uploaded policies */}
      {uploadedPolicies.length > 0 && (
        <div
          className={cn(
            "mb-8 transition-all duration-700 delay-500",
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <p className="text-[11px] uppercase tracking-[.18em] font-medium text-muted-foreground mb-3">
            Tus pólizas
          </p>
          <div className="space-y-2.5">
            {uploadedPolicies.map((q) => {
              const Icon = iconMap[q.icon] || Shield;
              return (
                <div
                  key={q.id}
                  className="flex items-center gap-3 rounded-xl border bg-card p-4"
                  style={{ borderColor: alpha(colors.safe, 0.15) }}
                >
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: alpha(colors.accent, 0.08) }}
                  >
                    <Icon
                      className="h-4 w-4"
                      style={{ color: colors.accent }}
                      strokeWidth={1.5}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-[13px] font-semibold"
                      style={{ color: colors.text }}
                    >
                      {q.insuranceType}
                    </p>
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                      <span
                        className="inline-block h-1.5 w-1.5 rounded-full animate-pulse"
                        style={{ backgroundColor: colors.accent }}
                      />
                      Analizando...
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Register CTA section */}
      <div
        className={cn(
          "rounded-2xl border bg-card p-6 transition-all duration-700 delay-700",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
        style={{ borderColor: alpha(colors.accent, 0.15) }}
      >
        <div className="flex items-center gap-2 mb-2">
          <Lock className="h-4 w-4" style={{ color: colors.accent }} />
          <h3
            className="text-lg font-bold"
            style={{ color: colors.text }}
          >
            Creá tu cuenta
          </h3>
        </div>
        <p className="text-sm text-muted-foreground mb-5">
          Ingresá una contraseña para guardar tu análisis
        </p>

        {/* Password input */}
        <input
          type="password"
          placeholder="Tu contraseña"
          className={cn(
            "w-full rounded-xl border bg-card px-4 py-3.5 text-sm font-medium outline-none transition-all",
            "placeholder:text-muted-foreground/60",
            "focus:ring-2 focus:ring-offset-0 mb-4"
          )}
          style={{
            borderColor: colors.border,
            color: colors.text,
          }}
        />

        {/* Register button */}
        <button
          className={cn(
            "w-full inline-flex items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold transition-all",
            "hover:shadow-lg"
          )}
          style={{
            backgroundColor: colors.cta,
            color: colors.primary,
          }}
        >
          Registrarme
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
    </div>
    </>
  );
}
