"use client";

import { useState, useEffect } from "react";
import { User, Building2, ArrowRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { encodeState, decodeState } from "@/lib/onboarding-data";
import { colors, alpha, gradients, shadows } from "@/lib/theme";

const options = [
  {
    id: "persona",
    title: "Persona",
    description: "Gestiona tus seguros personales y familiares",
    icon: User,
    gradient: gradients.dark,
    features: ["Auto", "Hogar", "Vida", "Salud", "Viaje"],
  },
  {
    id: "empresa",
    title: "Empresa",
    description: "Seguros para tu negocio y equipo de trabajo",
    icon: Building2,
    gradient: gradients.accent,
    features: ["Responsabilidad Civil", "Incendio", "Flota", "Vida Colectivo"],
  },
];

export default function OnboardingPerfilPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");
  const [selected, setSelected] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  function handleContinue() {
    if (!selected) return;
    const nextState = encodeState({ ...state, type: selected });
    const path =
      selected === "persona"
        ? `/onboarding/persona/preguntas?s=${nextState}`
        : `/onboarding/empresa/industria?s=${nextState}`;
    router.push(path);
  }

  return (
    <>
      {/* ── Atmospheric background: choice/crossroads ── */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      >
        {/* Split gradient — warm personal (left) / cool business (right) */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to right, ${alpha(colors.ice, 0.05)} 0%, transparent 50%, ${alpha(colors.primary, 0.03)} 100%)`,
          }}
        />

        {/* Dot grid pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, ${alpha(colors.accent, 0.035)} 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />

        {/* Thin lines radiating from center-bottom */}
        <svg
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          style={{ width: 800, height: 400, opacity: 0.03 }}
          viewBox="0 0 800 400"
          fill="none"
        >
          <line x1="400" y1="400" x2="100" y2="0" stroke={colors.accent} strokeWidth="1" />
          <line x1="400" y1="400" x2="250" y2="0" stroke={colors.accent} strokeWidth="0.7" />
          <line x1="400" y1="400" x2="400" y2="0" stroke={colors.accent} strokeWidth="0.5" />
          <line x1="400" y1="400" x2="550" y2="0" stroke={colors.accent} strokeWidth="0.7" />
          <line x1="400" y1="400" x2="700" y2="0" stroke={colors.accent} strokeWidth="1" />
        </svg>
      </div>

      {/* ── Main content ── */}
      <div className="relative flex min-h-screen items-center justify-center p-8" style={{ zIndex: 1 }}>
        <div className="w-full max-w-2xl">
          {/* ── Heading with accent underline ── */}
          <div
            className={cn(
              "mb-2 transition-all duration-700 delay-100",
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            )}
          >
            <h1
              className="text-[32px] font-bold tracking-tight leading-tight"
              style={{ color: colors.text }}
            >
              ¿Cómo querés usar Tribu?
            </h1>
            {/* Accent underline decoration */}
            <div
              className="mt-3 h-[3px] w-16 rounded-full"
              style={{ background: gradients.cta }}
            />
          </div>

          <p
            className={cn(
              "text-[15px] leading-relaxed mb-10 transition-all duration-700 delay-200",
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ color: colors.textSecondary }}
          >
            Elegí tu perfil para personalizar tu experiencia
          </p>

          {/* ── Profile cards ── */}
          <div className="grid grid-cols-2 gap-6 mb-10">
            {options.map((opt, i) => {
              const isSelected = selected === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setSelected(opt.id)}
                  className={cn(
                    "relative rounded-2xl border-2 text-left transition-all duration-300",
                    mounted
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6",
                  )}
                  style={{
                    padding: 32,
                    borderColor: isSelected ? colors.cta : alpha(colors.border, 0.8),
                    backgroundColor: isSelected
                      ? alpha(colors.cta, 0.04)
                      : colors.card,
                    boxShadow: isSelected
                      ? `0 12px 32px ${alpha(colors.cta, 0.15)}, 0 2px 8px ${alpha(colors.primary, 0.05)}`
                      : `0 2px 8px ${alpha(colors.primary, 0.04)}`,
                    transform: isSelected ? "translateY(-4px)" : "translateY(0)",
                    transitionDelay: `${300 + i * 120}ms`,
                    transitionProperty: "all",
                    transitionDuration: "700ms",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.transform = "translateY(-4px)";
                      e.currentTarget.style.borderColor = alpha(colors.cta, 0.5);
                      e.currentTarget.style.boxShadow = `0 8px 24px ${alpha(colors.primary, 0.1)}, 0 2px 8px ${alpha(colors.primary, 0.04)}`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.borderColor = alpha(colors.border, 0.8);
                      e.currentTarget.style.boxShadow = `0 2px 8px ${alpha(colors.primary, 0.04)}`;
                    }
                  }}
                >
                  {/* Selected radio indicator */}
                  <div
                    className="absolute right-5 top-5 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all duration-300"
                    style={{
                      borderColor: isSelected ? colors.cta : alpha(colors.border, 0.6),
                      backgroundColor: isSelected ? colors.cta : "transparent",
                    }}
                  >
                    {isSelected && (
                      <div
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: colors.card }}
                      />
                    )}
                  </div>

                  {/* Large icon area with gradient background */}
                  <div className="relative mb-5 inline-flex">
                    <div
                      className="absolute inset-0 rounded-2xl blur-xl transition-opacity duration-300"
                      style={{
                        background: alpha(
                          opt.id === "persona" ? colors.primary : colors.accent,
                          0.12
                        ),
                        opacity: isSelected ? 1 : 0.5,
                      }}
                    />
                    <div
                      className="relative flex h-16 w-16 items-center justify-center rounded-2xl"
                      style={{
                        background: opt.gradient,
                        boxShadow: opt.id === "persona" ? shadows.accent : shadows.accentSm,
                      }}
                    >
                      <opt.icon
                        className="h-7 w-7"
                        style={{ color: colors.cta }}
                        strokeWidth={2}
                      />
                    </div>
                  </div>

                  {/* Title and description */}
                  <h3
                    className="text-lg font-semibold mb-1.5"
                    style={{ color: colors.text }}
                  >
                    {opt.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: colors.textSecondary }}
                  >
                    {opt.description}
                  </p>

                  {/* Feature tags */}
                  <div className="flex flex-wrap gap-2">
                    {opt.features.map((f) => (
                      <span
                        key={f}
                        className="rounded-full px-3 py-1 text-[11px] font-medium transition-all duration-300"
                        style={{
                          color: isSelected ? colors.accent : colors.textTertiary,
                          backgroundColor: isSelected
                            ? alpha(colors.accent, 0.08)
                            : alpha(colors.muted, 0.6),
                          border: `1px solid ${isSelected ? alpha(colors.accent, 0.15) : alpha(colors.border, 0.6)}`,
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* ── CTA button ── */}
          <div
            className={cn(
              "transition-all duration-700 delay-[550ms]",
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <button
              onClick={handleContinue}
              disabled={!selected}
              className="group w-full rounded-xl px-8 py-4 text-[15px] font-semibold transition-all duration-300"
              style={{
                backgroundColor: selected ? colors.cta : alpha(colors.border, 0.4),
                color: selected ? colors.primary : colors.textTertiary,
                boxShadow: selected
                  ? `0 4px 16px ${alpha(colors.cta, 0.3)}, 0 1px 3px ${alpha(colors.cta, 0.2)}`
                  : "none",
                cursor: selected ? "pointer" : "not-allowed",
              }}
            >
              <span className="inline-flex items-center gap-2">
                Continuar
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
