"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Shield, Lock, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { encodeState } from "@/lib/onboarding-data";
import { colors, alpha, gradients, shadows } from "@/lib/theme";

export default function OnboardingEmailPage() {
  const [email, setEmail] = useState("");
  const [mounted, setMounted] = useState(false);
  const [focused, setFocused] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  function handleContinue() {
    if (!email) return;
    router.push(`/onboarding/perfil?s=${encodeState({ email })}`);
  }

  return (
    <>
      {/* ── Full-page atmospheric background ── */}
      <style>{`
        @keyframes emailBgFloat1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes emailBgFloat2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes emailBgFloat3 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes emailBgFloat4 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
      `}</style>
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      >
        {/* Gradient mesh — ice radial from center-top */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${alpha("#F0EEFF", 0.15)} 0%, transparent 70%)`,
          }}
        />

        {/* Dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, ${alpha(colors.accent, 0.04)} 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />

        {/* Large shield silhouette — bottom-right */}
        <svg
          className="absolute"
          style={{
            bottom: -60,
            right: -40,
            width: 500,
            height: 500,
            opacity: 0.02,
            transform: "rotate(-12deg)",
          }}
          viewBox="0 0 200 200"
          fill={colors.primary}
        >
          <path d="M100 10 L170 40 C170 40 175 120 100 185 C25 120 30 40 30 40 Z" />
        </svg>

        {/* Floating geometric shapes */}
        <div
          className="absolute rounded-full"
          style={{
            width: 60,
            height: 60,
            top: "15%",
            left: "8%",
            backgroundColor: alpha(colors.accent, 0.05),
            animation: "emailBgFloat1 7s ease-in-out infinite",
          }}
        />
        <div
          className="absolute"
          style={{
            width: 50,
            height: 50,
            top: "25%",
            right: "10%",
            borderRadius: 14,
            backgroundColor: alpha(colors.cta, 0.06),
            animation: "emailBgFloat2 6s ease-in-out infinite",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 40,
            height: 40,
            bottom: "20%",
            left: "12%",
            backgroundColor: alpha(colors.cta, 0.04),
            animation: "emailBgFloat3 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute"
          style={{
            width: 80,
            height: 80,
            top: "60%",
            right: "6%",
            borderRadius: 20,
            backgroundColor: alpha(colors.accent, 0.04),
            animation: "emailBgFloat4 7.5s ease-in-out infinite",
          }}
        />
      </div>

    <div className="relative w-full max-w-[520px] mx-auto" style={{ zIndex: 1 }}>
      {/* ── Decorative background orbs ── */}
      <div
        className="pointer-events-none absolute -top-32 -right-40 h-[400px] w-[400px] rounded-full blur-[100px] transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle, ${alpha(colors.accent, 0.12)} 0%, transparent 70%)`,
          opacity: mounted ? 1 : 0,
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-32 h-[300px] w-[300px] rounded-full blur-[80px] transition-opacity duration-1000 delay-300"
        style={{
          background: `radial-gradient(circle, ${alpha(colors.cta, 0.1)} 0%, transparent 70%)`,
          opacity: mounted ? 1 : 0,
        }}
      />

      {/* ── Main card ── */}
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl border transition-all duration-700",
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        )}
        style={{
          borderColor: alpha(colors.border, 0.5),
          boxShadow: `0 24px 48px ${alpha(colors.primary, 0.06)}, 0 4px 12px ${alpha(colors.primary, 0.03)}`,
          backgroundColor: colors.card,
        }}
      >
        {/* ── Decorative top strip — gradient bar ── */}
        <div
          className="h-1.5 w-full"
          style={{ background: gradients.cta }}
        />

        {/* ── Inner geometric decoration ── */}
        <div className="pointer-events-none absolute top-0 right-0 w-48 h-48 opacity-[0.035]">
          <svg viewBox="0 0 200 200" fill="none">
            <circle cx="160" cy="40" r="120" stroke={colors.accent} strokeWidth="0.5" />
            <circle cx="160" cy="40" r="80" stroke={colors.accent} strokeWidth="0.5" />
            <circle cx="160" cy="40" r="40" stroke={colors.accent} strokeWidth="0.5" />
          </svg>
        </div>

        <div className="px-10 pt-10 pb-10">
          {/* ── Shield icon with layered bg ── */}
          <div
            className={cn(
              "relative mb-8 transition-all duration-700 delay-200",
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <div className="relative inline-flex">
              {/* Outer glow */}
              <div
                className="absolute inset-0 rounded-2xl blur-xl"
                style={{ background: alpha(colors.accent, 0.15) }}
              />
              {/* Icon container */}
              <div
                className="relative flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{
                  background: gradients.dark,
                  boxShadow: shadows.accent,
                }}
              >
                <Shield className="h-6 w-6" style={{ color: colors.cta }} strokeWidth={2} />
              </div>
            </div>
          </div>

          {/* ── Heading ── */}
          <div
            className={cn(
              "mb-2 transition-all duration-700 delay-300",
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <h1
              className="text-[28px] font-bold tracking-tight leading-tight"
              style={{ color: colors.text }}
            >
              Protegé lo que
              <br />
              más importa
            </h1>
          </div>

          {/* ── Subtitle ── */}
          <p
            className={cn(
              "text-[15px] leading-relaxed mb-8 transition-all duration-700 delay-[400ms]",
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ color: colors.textSecondary }}
          >
            Empezá con tu email — te toma menos de 3 minutos
            <br />
            descubrir cuánto riesgo tenés sin cubrir.
          </p>

          {/* ── Email input ── */}
          <div
            className={cn(
              "mb-4 transition-all duration-700 delay-500",
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onKeyDown={(e) => e.key === "Enter" && handleContinue()}
                placeholder="tu@email.com"
                className="w-full rounded-xl border-2 bg-transparent px-5 py-4 text-[15px] font-medium outline-none transition-all duration-300 placeholder:font-normal"
                style={{
                  borderColor: focused ? colors.accent : alpha(colors.border, 0.8),
                  color: colors.text,
                  boxShadow: focused
                    ? `0 0 0 4px ${alpha(colors.accent, 0.1)}, 0 2px 8px ${alpha(colors.accent, 0.08)}`
                    : "none",
                }}
              />
              {/* Floating lock icon */}
              <div
                className="absolute right-4 top-1/2 -translate-y-1/2 transition-all duration-300"
                style={{ opacity: focused ? 1 : 0.3 }}
              >
                <Lock
                  className="h-4 w-4"
                  style={{ color: focused ? colors.accent : colors.textTertiary }}
                />
              </div>
            </div>
          </div>

          {/* ── CTA button ── */}
          <div
            className={cn(
              "transition-all duration-700 delay-[600ms]",
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <button
              onClick={handleContinue}
              disabled={!email}
              className="group w-full rounded-xl px-8 py-4 text-[15px] font-semibold transition-all duration-300"
              style={{
                backgroundColor: email ? colors.cta : alpha(colors.border, 0.4),
                color: email ? colors.primary : colors.textTertiary,
                boxShadow: email
                  ? `0 4px 16px ${alpha(colors.cta, 0.3)}, 0 1px 3px ${alpha(colors.cta, 0.2)}`
                  : "none",
                cursor: email ? "pointer" : "not-allowed",
              }}
            >
              <span className="inline-flex items-center gap-2">
                Analizar mis riesgos
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </button>
          </div>

          {/* ── Trust signals ── */}
          <div
            className={cn(
              "mt-6 flex items-center gap-4 transition-all duration-700 delay-700",
              mounted ? "opacity-100" : "opacity-0"
            )}
          >
            <div className="flex items-center gap-1.5">
              <Lock className="h-3 w-3" style={{ color: colors.textTertiary }} />
              <span className="text-[11px]" style={{ color: colors.textTertiary }}>
                Datos encriptados
              </span>
            </div>
            <div
              className="h-3 w-px"
              style={{ backgroundColor: alpha(colors.border, 0.6) }}
            />
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3 w-3" style={{ color: colors.textTertiary }} />
              <span className="text-[11px]" style={{ color: colors.textTertiary }}>
                Análisis con IA en 3 min
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom footnote ── */}
      <p
        className={cn(
          "text-center mt-5 text-[11px] transition-all duration-700 delay-[800ms]",
          mounted ? "opacity-100" : "opacity-0"
        )}
        style={{ color: colors.textTertiary }}
      >
        Al continuar, aceptás nuestros términos y condiciones
      </p>
    </div>
    </>
  );
}
