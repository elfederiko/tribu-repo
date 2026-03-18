"use client";

import { useEffect, useState } from "react";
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
  AlertTriangle,
  ShieldCheck,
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
import { colors, alpha, gradients, shadows } from "@/lib/theme";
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
  const coveredCount = questions.filter((q) => answers[q.id] === true).length;

  // Group questions by category
  const questionsByCategory = categoryOrder
    .map((cat) => ({
      category: cat,
      questions: questions.filter((q) => q.category === cat),
    }))
    .filter((g) => g.questions.length > 0);

  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Navbar />
      <div className="pt-14">
        {/* ═══ Hero Section ═══ */}
        <div
          className={cn(
            "w-full transition-all duration-700",
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          )}
          style={{
            background: gradients.riskFade,
          }}
        >
          <div className="w-full max-w-2xl mx-auto px-6 pt-10 pb-8">
            {/* Company name + industry pill */}
            <div className="flex items-center gap-3 mb-6">
              <h1
                className="text-2xl font-bold tracking-tight"
                style={{ color: colors.text }}
              >
                {companyName || "Tu empresa"}
              </h1>
              {industryName && (
                <span
                  className="rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wide"
                  style={{
                    backgroundColor: alpha(colors.accent, 0.08),
                    color: colors.accent,
                  }}
                >
                  {industryName}
                </span>
              )}
            </div>

            {/* MASSIVE exposure number — the star */}
            {totalExposure > 0 && (
              <div className="mb-2">
                <p
                  className="text-5xl sm:text-6xl font-bold tracking-tight leading-none"
                  style={{
                    color: colors.risk,
                    filter: `drop-shadow(0 2px 12px ${alpha(colors.risk, 0.15)})`,
                  }}
                >
                  {formatCurrency(totalExposure)}
                </p>
                <p
                  className="text-lg font-medium mt-2"
                  style={{ color: colors.risk }}
                >
                  de exposición
                </p>
                <p
                  className="text-[13px] mt-1.5"
                  style={{ color: colors.textSecondary }}
                >
                  Lo que construiste puede estar en riesgo
                </p>
              </div>
            )}

            {/* Quick stats row */}
            <div className="flex items-center gap-4 mt-5">
              <div
                className="flex items-center gap-1.5 text-[11px] font-medium"
                style={{ color: colors.risk }}
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                {risks.length} {risks.length === 1 ? "brecha" : "brechas"} detectadas
              </div>
              {coveredCount > 0 && (
                <div
                  className="flex items-center gap-1.5 text-[11px] font-medium"
                  style={{ color: colors.safe }}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {coveredCount} {coveredCount === 1 ? "área cubierta" : "áreas cubiertas"}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ═══ Category Sections ═══ */}
        <div className="w-full max-w-2xl mx-auto px-6 py-8">
          <div className="space-y-10">
            {questionsByCategory.map((group, gi) => {
              const uncovered = group.questions.filter(
                (q) => answers[q.id] === false
              );
              const covered = group.questions.filter(
                (q) => answers[q.id] === true
              );

              return (
                <div
                  key={group.category}
                  className={cn(
                    "transition-all duration-700",
                    show
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  )}
                  style={{ transitionDelay: `${200 + gi * 150}ms` }}
                >
                  {/* Category header with accent bar */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-[3px] h-5 rounded-full"
                      style={{ backgroundColor: colors.accent }}
                    />
                    <h2
                      className="text-[13px] uppercase tracking-[.15em] font-semibold"
                      style={{ color: colors.text }}
                    >
                      {categoryLabels[group.category].title}
                    </h2>
                  </div>

                  {/* Cards grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Uncovered cards first — SALES OPPORTUNITIES */}
                    {uncovered.map((q, qi) => {
                      const Icon = iconMap[q.icon] || ShieldAlert;
                      const copy =
                        q.category === "empleados" && employeeRange
                          ? `${q.riskCopy} (equipo de ${employeeRange} personas)`
                          : q.riskCopy;

                      return (
                        <div
                          key={q.id}
                          className={cn(
                            "rounded-xl border p-4 transition-all duration-500 hover:shadow-md",
                            show
                              ? "opacity-100 translate-y-0"
                              : "opacity-0 translate-y-3"
                          )}
                          style={{
                            transitionDelay: `${300 + gi * 150 + qi * 80}ms`,
                            borderColor: alpha(colors.risk, 0.18),
                            borderLeftWidth: "3px",
                            borderLeftColor: colors.risk,
                            background: alpha(colors.risk, 0.025),
                          }}
                        >
                          <div className="flex items-start gap-3">
                            {/* Icon in risk circle */}
                            <div
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                              style={{
                                backgroundColor: alpha(colors.risk, 0.08),
                              }}
                            >
                              <Icon
                                className="h-5 w-5"
                                style={{ color: colors.risk }}
                                strokeWidth={1.5}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p
                                className="text-[13px] font-semibold leading-snug"
                                style={{ color: colors.text }}
                              >
                                {q.insuranceType}
                              </p>
                              <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
                                {copy}
                              </p>
                            </div>
                          </div>

                          {/* CTA pill */}
                          <div className="mt-3.5 flex justify-end">
                            <span
                              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[11px] font-semibold text-primary-foreground transition-all hover:shadow-lg cursor-pointer"
                              style={{
                                backgroundColor: colors.primary,
                                boxShadow: `0 2px 8px ${alpha(
                                  colors.primary,
                                  0.19
                                )}`,
                              }}
                            >
                              Cubrí tu negocio desde {q.ufPrice} UF/mes
                              <ArrowRight className="h-3 w-3" />
                            </span>
                          </div>
                        </div>
                      );
                    })}

                    {/* Covered cards — calm & resolved */}
                    {covered.map((q, qi) => {
                      const Icon = iconMap[q.icon] || ShieldAlert;
                      const isUploaded = uploads.includes(q.id);

                      return (
                        <div
                          key={q.id}
                          className={cn(
                            "rounded-xl border p-4 transition-all duration-500",
                            show
                              ? "opacity-100 translate-y-0"
                              : "opacity-0 translate-y-3"
                          )}
                          style={{
                            transitionDelay: `${
                              300 +
                              gi * 150 +
                              uncovered.length * 80 +
                              qi * 80
                            }ms`,
                            borderColor: alpha(colors.safe, 0.15),
                            background: alpha(colors.safe, 0.02),
                          }}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                              style={{
                                backgroundColor: alpha(colors.safe, 0.08),
                              }}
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
                              {/* Cubierto badge */}
                              <div className="flex items-center gap-1.5 mt-1.5">
                                <div
                                  className="flex items-center gap-1 rounded-full px-2 py-0.5"
                                  style={{
                                    backgroundColor: alpha(colors.safe, 0.08),
                                  }}
                                >
                                  <Check
                                    className="h-3 w-3"
                                    style={{ color: colors.safe }}
                                    strokeWidth={2.5}
                                  />
                                  <span
                                    className="text-[10px] font-semibold"
                                    style={{ color: colors.safe }}
                                  >
                                    Cubierto
                                  </span>
                                </div>
                              </div>
                              {/* Upload analyzing state */}
                              {isUploaded && (
                                <div className="flex items-center gap-1.5 mt-2">
                                  <div
                                    className="h-1.5 w-1.5 rounded-full animate-pulse"
                                    style={{ backgroundColor: colors.accent }}
                                  />
                                  <p
                                    className="text-[10px] font-medium"
                                    style={{ color: colors.accent }}
                                  >
                                    Analizando tu póliza...
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ═══ Register CTA Section ═══ */}
          <div
            className={cn(
              "mt-12 mb-8 transition-all duration-700",
              show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ transitionDelay: `${200 + questionsByCategory.length * 150 + 200}ms` }}
          >
            <div
              className="relative rounded-2xl p-[1px] overflow-hidden"
              style={{
                background: gradients.cta,
              }}
            >
              <div
                className="rounded-2xl px-8 py-10 text-center"
                style={{
                  backgroundColor: colors.card,
                }}
              >
                {/* Heading */}
                <div
                  className="flex items-center justify-center gap-2 mb-2"
                >
                  <Shield
                    className="h-5 w-5"
                    style={{ color: colors.accent }}
                    strokeWidth={2}
                  />
                  <h2
                    className="text-xl font-bold tracking-tight"
                    style={{ color: colors.text }}
                  >
                    Creá tu cuenta para tu negocio
                  </h2>
                </div>
                <p
                  className="text-[13px] mb-6"
                  style={{ color: colors.textSecondary }}
                >
                  Protegé todo lo que construiste con un solo clic
                </p>

                {/* Form */}
                <div className="max-w-xs mx-auto space-y-3">
                  <div className="relative">
                    <Lock
                      className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4"
                      style={{ color: colors.textTertiary }}
                    />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Creá una contraseña"
                      className={cn(
                        "w-full rounded-xl border-2 py-3.5 pl-11 pr-4 text-sm transition-all duration-200",
                        "focus:outline-none"
                      )}
                      style={{
                        borderColor: alpha(colors.border, 0.8),
                        color: colors.text,
                        backgroundColor: alpha(colors.ice, 0.3),
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = colors.accent;
                        e.target.style.boxShadow = `0 0 0 3px ${alpha(
                          colors.accent,
                          0.15
                        )}`;
                        e.target.style.backgroundColor = colors.card;
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = alpha(colors.border, 0.8);
                        e.target.style.boxShadow = "none";
                        e.target.style.backgroundColor = alpha(
                          colors.ice,
                          0.3
                        );
                      }}
                    />
                  </div>
                  <button
                    className={cn(
                      "w-full inline-flex items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-sm font-bold transition-all duration-200",
                      "hover:shadow-lg active:scale-[0.98]"
                    )}
                    style={{
                      backgroundColor: colors.cta,
                      color: colors.primary,
                      boxShadow: shadows.cta,
                    }}
                  >
                    Registrarme
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  {/* Trust signal */}
                  <div className="flex items-center justify-center gap-1.5 pt-1">
                    <Lock
                      className="h-3 w-3"
                      style={{ color: colors.textTertiary }}
                    />
                    <p
                      className="text-[10px] font-medium"
                      style={{ color: colors.textTertiary }}
                    >
                      Tus datos están encriptados
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
