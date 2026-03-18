"use client";

import { User, Building2, ArrowRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { encodeState, decodeState } from "@/lib/onboarding-data";
import { useState } from "react";

const options = [
  {
    id: "persona",
    title: "Persona",
    description: "Gestiona tus seguros personales y familiares",
    icon: User,
    features: ["Auto", "Hogar", "Vida", "Salud", "Viaje"],
  },
  {
    id: "empresa",
    title: "Empresa",
    description: "Seguros para tu negocio y equipo de trabajo",
    icon: Building2,
    features: ["Responsabilidad Civil", "Incendio", "Flota", "Vida Colectivo"],
  },
];

export default function OnboardingPerfilPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold",
                    step === 1
                      ? "bg-cta text-primary"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {step}
                </div>
                {step < 3 && (
                  <div className="h-0.5 w-12 bg-muted rounded-full" />
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">Paso 1 de 3</p>
        </div>

        <h1 className="text-3xl font-bold mb-2">Como queres usar Tribu?</h1>
        <p className="text-muted-foreground mb-8">
          Elegi tu perfil para personalizar tu experiencia
        </p>

        <div className="grid grid-cols-2 gap-5 mb-8">
          {options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setSelected(opt.id)}
              className={cn(
                "relative rounded-2xl border-2 bg-card p-6 text-left transition-all duration-200",
                selected === opt.id
                  ? "border-cta shadow-lg shadow-cta/10"
                  : "border-border hover:border-accent/30 hover:shadow-md"
              )}
            >
              {selected === opt.id && (
                <div className="absolute right-4 top-4 h-5 w-5 rounded-full bg-cta flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
              )}

              <div
                className={cn(
                  "flex h-14 w-14 items-center justify-center rounded-2xl mb-4",
                  selected === opt.id ? "bg-cta/15" : "bg-muted"
                )}
              >
                <opt.icon
                  className={cn(
                    "h-7 w-7",
                    selected === opt.id ? "text-accent" : "text-muted-foreground"
                  )}
                />
              </div>

              <h3 className="text-lg font-semibold mb-1">{opt.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{opt.description}</p>

              <div className="flex flex-wrap gap-1.5">
                {opt.features.map((f) => (
                  <span
                    key={f}
                    className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            if (!selected) return;
            const nextState = encodeState({ ...state, type: selected });
            const path =
              selected === "persona"
                ? `/onboarding/persona/preguntas?s=${nextState}`
                : `/onboarding/empresa/industria?s=${nextState}`;
            router.push(path);
          }}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold transition-all",
            selected
              ? "bg-cta text-primary hover:bg-cta/90 hover:shadow-lg hover:shadow-cta/20"
              : "bg-muted text-muted-foreground cursor-not-allowed pointer-events-none"
          )}
        >
          Continuar
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
