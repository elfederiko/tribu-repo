"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Baby,
  Car,
  Home,
  Stethoscope,
  HeartPulse,
  ShieldAlert,
  Plane,
  Upload,
  Mail,
  Check,
  Sparkles,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  personaQuestions,
  encodeState,
  decodeState,
} from "@/lib/onboarding-data";
import { colors, alpha } from "@/lib/theme";

const iconMap: Record<string, LucideIcon> = {
  baby: Baby,
  car: Car,
  home: Home,
  stethoscope: Stethoscope,
  "heart-pulse": HeartPulse,
  "shield-alert": ShieldAlert,
  plane: Plane,
};

export default function PersonaSubidaPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");
  const answers = (state.answers as Record<string, boolean>) || {};

  const [uploaded, setUploaded] = useState<Record<string, boolean>>({});

  // Questions answered "sí" (except hijos)
  const covered = personaQuestions.filter(
    (q) => q.id !== "hijos" && answers[q.id] === true
  );

  function handleUpload(id: string) {
    setUploaded((prev) => ({ ...prev, [id]: true }));
  }

  function handleNavigate() {
    const nextState = encodeState({ ...state, uploaded });
    router.push(`/onboarding/persona/home?s=${nextState}`);
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: colors.text }}>
          Subí tus pólizas
        </h1>
        <p className="text-sm text-muted-foreground">
          Subí el PDF de cada póliza o reenviá el mail de tu aseguradora.
        </p>
      </div>

      {/* Upload cards */}
      <div className="space-y-3 mb-6">
        {covered.map((q) => {
          const Icon = iconMap[q.icon] || ShieldAlert;
          const isUploaded = uploaded[q.id];

          return (
            <div
              key={q.id}
              className="rounded-xl border bg-card p-4"
              style={{
                borderColor: isUploaded
                  ? alpha(colors.safe, 0.3)
                  : colors.border,
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: isUploaded
                      ? alpha(colors.safe, 0.1)
                      : alpha(colors.accent, 0.08),
                  }}
                >
                  {isUploaded ? (
                    <Check
                      className="h-4 w-4"
                      style={{ color: colors.safe }}
                    />
                  ) : (
                    <Icon
                      className="h-4 w-4"
                      style={{ color: colors.accent }}
                      strokeWidth={1.5}
                    />
                  )}
                </div>
                <p
                  className="text-[13px] font-semibold"
                  style={{ color: colors.text }}
                >
                  {q.insuranceType}
                </p>
              </div>

              {isUploaded ? (
                <div
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-[12px] font-medium"
                  style={{
                    backgroundColor: alpha(colors.safe, 0.06),
                    color: colors.safe,
                  }}
                >
                  <Check className="h-3.5 w-3.5" />
                  poliza_{q.id}.pdf
                </div>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpload(q.id)}
                    className={cn(
                      "flex-1 inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-[12px] font-semibold transition-all",
                      "hover:shadow-sm"
                    )}
                    style={{
                      backgroundColor: alpha(colors.cta, 0.1),
                      borderColor: alpha(colors.cta, 0.2),
                      color: colors.text,
                    }}
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Subir PDF
                  </button>
                  <button
                    className={cn(
                      "flex-1 inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-[12px] font-semibold transition-all bg-muted",
                      "hover:shadow-sm"
                    )}
                    style={{ color: colors.text }}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Reenviar por mail
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Sparkles message */}
      <div
        className="flex items-start gap-3 rounded-xl p-4 mb-8"
        style={{ backgroundColor: alpha(colors.accent, 0.04) }}
      >
        <Sparkles
          className="h-5 w-5 shrink-0 mt-0.5"
          style={{ color: colors.accent }}
        />
        <p className="text-[12px] text-muted-foreground leading-relaxed">
          Nuestra IA analiza tus pólizas en minutos — vamos a encontrar gaps y
          mejores precios
        </p>
      </div>

      {/* Footer */}
      <div className="flex flex-col items-center gap-3">
        <button
          onClick={handleNavigate}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold transition-all",
            "hover:shadow-lg"
          )}
          style={{
            backgroundColor: colors.cta,
            color: colors.primary,
          }}
        >
          Ver mi dashboard
          <ArrowRight className="h-4 w-4" />
        </button>

        <button
          onClick={handleNavigate}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Omitir por ahora
        </button>
      </div>
    </div>
  );
}
