"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Monitor,
  UtensilsCrossed,
  HardHat,
  Store,
  Briefcase,
  Truck,
  HeartPulse,
  Factory,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { industries, encodeState, decodeState } from "@/lib/onboarding-data";
import { colors, alpha } from "@/lib/theme";

const iconMap: Record<string, LucideIcon> = {
  monitor: Monitor,
  utensils: UtensilsCrossed,
  "hard-hat": HardHat,
  store: Store,
  briefcase: Briefcase,
  truck: Truck,
  "heart-pulse": HeartPulse,
  factory: Factory,
};

export default function EmpresaIndustriaPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");
  const [selected, setSelected] = useState<string | null>(null);

  const selectedIndustry = industries.find((i) => i.id === selected);

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        {/* Step indicator */}
        <p className="text-xs text-muted-foreground mb-6">
          Paso 2 de 7 — Tu industria
        </p>

        <h1 className="text-3xl font-bold mb-2" style={{ color: colors.text }}>
          ¿En qué industria está tu negocio?
        </h1>
        <p className="text-muted-foreground mb-8">
          Esto nos permite personalizar las coberturas para tu rubro
        </p>

        {/* Industry grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {industries.map((ind) => {
            const Icon = iconMap[ind.icon] || Monitor;
            const isSelected = selected === ind.id;

            return (
              <button
                key={ind.id}
                onClick={() => setSelected(ind.id)}
                className={cn(
                  "relative rounded-2xl border-2 bg-card p-5 text-left transition-all duration-200",
                  isSelected
                    ? "border-cta shadow-lg shadow-cta/10"
                    : "border-border hover:border-accent/30 hover:shadow-md"
                )}
              >
                {isSelected && (
                  <div className="absolute right-3 top-3 h-5 w-5 rounded-full bg-cta flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                )}

                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-2xl mb-3",
                    isSelected ? "bg-cta/15" : "bg-muted"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-6 w-6",
                      isSelected ? "text-accent" : "text-muted-foreground"
                    )}
                    strokeWidth={1.5}
                  />
                </div>

                <p
                  className="text-base font-semibold"
                  style={{ color: colors.text }}
                >
                  {ind.name}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {ind.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Continue button */}
        <button
          onClick={() => {
            if (!selected || !selectedIndustry) return;
            const nextState = encodeState({
              ...state,
              industryId: selected,
              industryName: selectedIndustry.name,
            });
            router.push(`/onboarding/empresa/preguntas?s=${nextState}`);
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
