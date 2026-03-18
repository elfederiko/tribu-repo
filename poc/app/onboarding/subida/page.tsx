"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Car,
  Home,
  HeartPulse,
  Upload,
  Check,
  FileText,
  ArrowRight,
  Mail,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { uploadItems } from "@/lib/mock-data";

const iconMap: Record<string, LucideIcon> = {
  car: Car,
  home: Home,
  "heart-pulse": HeartPulse,
};

export default function OnboardingSubidaPage() {
  const [uploaded, setUploaded] = useState<Record<string, boolean>>({});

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
                    step <= 3
                      ? "bg-cta text-primary"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {step < 3 ? <Check className="h-4 w-4" /> : step}
                </div>
                {step < 3 && (
                  <div className="h-0.5 w-12 rounded-full bg-cta" />
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Paso 3 de 3 — Subi tus polizas
          </p>
        </div>

        <h1 className="text-3xl font-bold mb-2">Subi tus polizas</h1>
        <p className="text-muted-foreground mb-8">
          Subi el PDF de cada poliza o reenvia el mail de tu aseguradora.
          Procesamos todo automaticamente.
        </p>

        <div className="space-y-4 mb-8">
          {uploadItems.map((item) => {
            const Icon = iconMap[item.icon] || FileText;
            const isUploaded = uploaded[item.id];

            return (
              <div
                key={item.id}
                className={cn(
                  "rounded-2xl border-2 border-dashed p-6 transition-all",
                  isUploaded
                    ? "border-safe/30 bg-safe/5"
                    : "border-border bg-card hover:border-accent/30"
                )}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
                      isUploaded ? "bg-safe/10" : "bg-accent/10"
                    )}
                  >
                    <Icon
                      className={cn("h-6 w-6", isUploaded ? "text-safe" : "text-accent")}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold">{item.type}</h3>
                      {isUploaded && (
                        <div className="flex items-center gap-1.5 text-safe text-xs font-medium">
                          <Check className="h-3.5 w-3.5" />
                          Subido
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      {item.instruction}
                    </p>

                    {!isUploaded ? (
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            setUploaded((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="flex items-center gap-2 rounded-xl bg-cta/10 border border-cta/20 px-4 py-2.5 text-sm font-medium text-accent transition-all hover:bg-cta/15"
                        >
                          <Upload className="h-4 w-4" />
                          Subir PDF
                        </button>
                        <button className="flex items-center gap-2 rounded-xl bg-muted px-4 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-muted/80">
                          <Mail className="h-4 w-4" />
                          Reenviar por mail
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 rounded-xl bg-safe/10 px-3 py-2 text-xs text-safe font-medium">
                        <FileText className="h-3.5 w-3.5" />
                        poliza_auto_mapfre_2025.pdf
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-start gap-3 rounded-2xl bg-accent/5 border border-accent/10 p-4 mb-8">
          <Sparkles className="h-5 w-5 text-accent shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium">
              Lo procesamos automaticamente en minutos
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Nuestra IA extrae los datos de tus polizas y los organiza en tu
              dashboard. No necesitas ingresar nada manualmente.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-cta px-8 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-cta/90 hover:shadow-lg hover:shadow-cta/20"
          >
            Ir al Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Omitir por ahora
          </Link>
        </div>
      </div>
    </div>
  );
}
