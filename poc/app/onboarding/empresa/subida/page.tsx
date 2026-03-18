"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
  Upload,
  Mail,
  CheckCircle,
  Sparkles,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  empresaQuestions,
  decodeState,
  encodeState,
} from "@/lib/onboarding-data";
import { colors, alpha } from "@/lib/theme";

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

export default function EmpresaSubidaPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");
  const answers = (state.empresaAnswers as Record<string, boolean>) || {};

  const [uploaded, setUploaded] = useState<Record<string, boolean>>({});

  // Questions the user answered "sí" to
  const coveredQuestions = empresaQuestions.filter(
    (q) => answers[q.id] === true
  );

  function handleUpload(id: string) {
    setUploaded((prev) => ({ ...prev, [id]: true }));
  }

  function handleFinish() {
    const nextState = encodeState({
      ...state,
      uploads: Object.keys(uploaded).filter((k) => uploaded[k]),
    });
    router.push(`/onboarding/empresa/home?s=${nextState}`);
  }

  const encoded = searchParams.get("s") || "";

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-lg">
        <h1 className="text-3xl font-bold mb-2" style={{ color: colors.text }}>
          Subí las pólizas de tu negocio
        </h1>
        <p className="text-muted-foreground mb-8">
          Analizamos tus coberturas actuales para encontrar oportunidades de
          ahorro
        </p>

        {/* Upload cards */}
        <div className="space-y-3 mb-6">
          {coveredQuestions.map((q) => {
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
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: isUploaded
                        ? alpha(colors.safe, 0.1)
                        : alpha(colors.accent, 0.1),
                    }}
                  >
                    {isUploaded ? (
                      <CheckCircle
                        className="h-5 w-5"
                        style={{ color: colors.safe }}
                        strokeWidth={1.5}
                      />
                    ) : (
                      <Icon
                        className="h-5 w-5"
                        style={{ color: colors.accent }}
                        strokeWidth={1.5}
                      />
                    )}
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-[13px] font-semibold"
                      style={{ color: colors.text }}
                    >
                      {q.insuranceType}
                    </p>
                    {isUploaded && (
                      <p
                        className="text-[12px] font-medium mt-0.5"
                        style={{ color: colors.safe }}
                      >
                        Subido
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  {!isUploaded && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleUpload(q.id)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-all",
                          "hover:shadow-md"
                        )}
                        style={{
                          backgroundColor: colors.primary,
                          color: colors.card,
                        }}
                      >
                        <Upload className="h-3 w-3" />
                        Subir PDF
                      </button>
                      <button
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-semibold transition-all",
                          "hover:shadow-md"
                        )}
                        style={{
                          borderColor: colors.border,
                          color: colors.textSecondary,
                        }}
                      >
                        <Mail className="h-3 w-3" />
                        Reenviar por mail
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sparkles message */}
        <div
          className="flex items-center gap-3 rounded-xl p-4 mb-8"
          style={{ backgroundColor: alpha(colors.accent, 0.06) }}
        >
          <Sparkles
            className="h-5 w-5 shrink-0"
            style={{ color: colors.accent }}
          />
          <p className="text-[13px] text-muted-foreground">
            Nuestra IA analiza las pólizas de tu negocio en minutos
          </p>
        </div>

        {/* Footer */}
        <div className="flex flex-col items-center gap-3">
          <button
            onClick={handleFinish}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold transition-all",
              "hover:shadow-lg hover:shadow-cta/20"
            )}
            style={{
              backgroundColor: colors.cta,
              color: colors.primary,
            }}
          >
            Ver el dashboard de tu negocio
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            onClick={() =>
              router.push(`/onboarding/empresa/home?s=${encoded}`)
            }
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Omitir por ahora
          </button>
        </div>
      </div>
    </div>
  );
}
