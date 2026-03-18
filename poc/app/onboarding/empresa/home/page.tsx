"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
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
  Check,
  Lock,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import {
  industries,
  getEmpresaQuestions,
  categoryLabels,
  decodeState,
  type EmpresaCategory,
} from "@/lib/onboarding-data";
import { colors, alpha } from "@/lib/theme";
import { Navbar } from "@/components/navbar";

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

export default function EmpresaHomePage() {
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");
  const answers = (state.empresaAnswers as Record<string, boolean>) || {};
  const industryId = (state.industryId as string) || "";
  const companyName = (state.companyName as string) || "";
  const employeeRange = (state.employeeRange as string) || "";
  const uploads = (state.uploads as string[]) || [];

  const industry = industries.find((i) => i.id === industryId);
  const industryName = industry?.name || (state.industryName as string) || "";
  const questions = getEmpresaQuestions(industryId);

  // Total exposure from "no" answers
  const risks = questions.filter((q) => answers[q.id] === false);
  const totalExposure = risks.reduce((sum, q) => sum + q.riskAmount, 0);

  // Group questions by category
  const questionsByCategory = categoryOrder
    .map((cat) => ({
      category: cat,
      questions: questions.filter((q) => q.category === cat),
    }))
    .filter((g) => g.questions.length > 0);

  const [password, setPassword] = useState("");

  return (
    <>
    <Navbar />
    <div className="pt-14">
      <div className="w-full max-w-2xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
            Tu negocio
          </p>
          <div className="flex items-center gap-3 mb-4">
            <h1
              className="text-2xl font-bold"
              style={{ color: colors.text }}
            >
              {companyName || "Tu empresa"}
            </h1>
            {industryName && (
              <span
                className="rounded-full px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: alpha(colors.accent, 0.1),
                  color: colors.accent,
                }}
              >
                {industryName}
              </span>
            )}
          </div>
        </div>

        {/* Exposure total */}
        {totalExposure > 0 && (
          <div className="mb-8">
            <p
              className="text-4xl font-bold"
              style={{ color: colors.risk }}
            >
              {formatCurrency(totalExposure)} de exposición
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Lo que construiste puede estar en riesgo
            </p>
          </div>
        )}

        {/* Category sections */}
        <div className="space-y-8 mb-10">
          {questionsByCategory.map((group) => (
            <div key={group.category}>
              {/* Category header */}
              <p className="text-sm uppercase tracking-wider font-medium text-muted-foreground mb-3">
                {categoryLabels[group.category].title}
              </p>

              {/* Cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {group.questions.map((q) => {
                  const Icon = iconMap[q.icon] || ShieldAlert;
                  const isCovered = answers[q.id] === true;
                  const isUploaded = uploads.includes(q.id);

                  if (isCovered) {
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border bg-card p-4"
                        style={{
                          borderColor: alpha(colors.safe, 0.15),
                          background: alpha(colors.safe, 0.02),
                        }}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                            style={{ backgroundColor: alpha(colors.safe, 0.1) }}
                          >
                            <Icon
                              className="h-5 w-5"
                              style={{ color: colors.safe }}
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
                            <div className="flex items-center gap-1.5 mt-1">
                              <Check
                                className="h-3.5 w-3.5"
                                style={{ color: colors.safe }}
                              />
                              <span
                                className="text-[12px] font-medium"
                                style={{ color: colors.safe }}
                              >
                                Cubierto
                              </span>
                            </div>
                            {isUploaded && (
                              <p className="text-[11px] text-muted-foreground mt-1 animate-pulse">
                                Analizando...
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  }

                  // Uncovered
                  const copy =
                    q.category === "empleados" && employeeRange
                      ? `${q.riskCopy} (equipo de ${employeeRange} personas)`
                      : q.riskCopy;

                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border bg-card p-4"
                      style={{
                        borderColor: alpha(colors.risk, 0.15),
                        background: alpha(colors.risk, 0.02),
                      }}
                    >
                      <div className="flex items-start gap-3">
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

        {/* Register CTA */}
        <div
          className="rounded-2xl border bg-card p-8 text-center"
          style={{ borderColor: colors.border }}
        >
          <h2
            className="text-xl font-bold mb-4"
            style={{ color: colors.text }}
          >
            Creá tu cuenta para tu negocio
          </h2>
          <div className="max-w-xs mx-auto space-y-3">
            <div className="relative">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Creá una contraseña"
                className={cn(
                  "w-full rounded-xl border-2 py-3 pl-11 pr-4 text-sm transition-all",
                  "focus:outline-none focus:ring-2"
                )}
                style={{
                  borderColor: colors.border,
                  color: colors.text,
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = colors.accent;
                  e.target.style.boxShadow = `0 0 0 3px ${alpha(colors.accent, 0.2)}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = colors.border;
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>
            <button
              className={cn(
                "w-full inline-flex items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold transition-all",
                "hover:shadow-lg hover:shadow-cta/20"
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
    </div>
    </>
  );
}
