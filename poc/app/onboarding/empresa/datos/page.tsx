"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Building2,
  FileText,
  Tag,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  employeeRanges,
  encodeState,
  decodeState,
} from "@/lib/onboarding-data";
import { colors, alpha } from "@/lib/theme";

export default function EmpresaDatosPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = decodeState(searchParams.get("s") || "");
  const industryName = (state.industryName as string) || "";

  const [companyName, setCompanyName] = useState("");
  const [rut, setRut] = useState("");
  const [rubro, setRubro] = useState(industryName);
  const [employeeRange, setEmployeeRange] = useState<string | null>(null);
  const [hasFleet, setHasFleet] = useState<boolean | null>(null);
  const [vehicleCount, setVehicleCount] = useState("");

  function handleContinue() {
    const nextState = encodeState({
      ...state,
      companyName,
      rut,
      rubro,
      employeeRange,
      hasFleet,
      vehicleCount: hasFleet ? vehicleCount : undefined,
    });
    router.push(`/onboarding/empresa/subida?s=${nextState}`);
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-lg">
        <h1 className="text-3xl font-bold mb-2" style={{ color: colors.text }}>
          Contanos sobre tu negocio
        </h1>
        <p className="text-muted-foreground mb-8">
          Con estos datos podemos preparar cotizaciones personalizadas
        </p>

        {/* Form card */}
        <div
          className="rounded-2xl border bg-card p-8 shadow-sm space-y-5 mb-8"
          style={{ borderColor: colors.border }}
        >
          {/* Nombre de la empresa */}
          <div>
            <label
              className="text-xs font-medium text-muted-foreground mb-1.5 block"
            >
              Nombre de la empresa
            </label>
            <div className="relative">
              <Building2
                className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
              />
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Ej: Mi Empresa S.A."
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
          </div>

          {/* RUT */}
          <div>
            <label
              className="text-xs font-medium text-muted-foreground mb-1.5 block"
            >
              RUT
            </label>
            <div className="relative">
              <FileText
                className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
              />
              <input
                type="text"
                value={rut}
                onChange={(e) => setRut(e.target.value)}
                placeholder="Ej: 76.123.456-7"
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
          </div>

          {/* Rubro */}
          <div>
            <label
              className="text-xs font-medium text-muted-foreground mb-1.5 block"
            >
              Rubro
            </label>
            <div className="relative">
              <Tag
                className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
              />
              <input
                type="text"
                value={rubro}
                onChange={(e) => setRubro(e.target.value)}
                placeholder="Ej: Tecnología"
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
          </div>

          {/* Cantidad de empleados */}
          <div>
            <label
              className="text-xs font-medium text-muted-foreground mb-2 block"
            >
              Cantidad de empleados
            </label>
            <div className="flex flex-wrap gap-2">
              {employeeRanges.map((range) => (
                <button
                  key={range.id}
                  onClick={() => setEmployeeRange(range.id)}
                  className={cn(
                    "rounded-xl px-4 py-2 text-sm font-medium border transition-all duration-200"
                  )}
                  style={{
                    backgroundColor:
                      employeeRange === range.id ? colors.cta : undefined,
                    color:
                      employeeRange === range.id
                        ? colors.primary
                        : colors.textSecondary,
                    borderColor:
                      employeeRange === range.id
                        ? colors.cta
                        : colors.border,
                  }}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Flota de vehículos */}
          <div>
            <label
              className="text-xs font-medium text-muted-foreground mb-2 block"
            >
              ¿Tiene flota de vehículos?
            </label>
            <div className="flex gap-2">
              {[
                { value: true, label: "Sí" },
                { value: false, label: "No" },
              ].map((opt) => (
                <button
                  key={String(opt.value)}
                  onClick={() => setHasFleet(opt.value)}
                  className={cn(
                    "rounded-xl px-6 py-2 text-sm font-medium border transition-all duration-200"
                  )}
                  style={{
                    backgroundColor:
                      hasFleet === opt.value ? colors.cta : undefined,
                    color:
                      hasFleet === opt.value
                        ? colors.primary
                        : colors.textSecondary,
                    borderColor:
                      hasFleet === opt.value ? colors.cta : colors.border,
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Vehicle count — slide down */}
          <div
            className="overflow-hidden transition-all duration-300 ease-out"
            style={{
              maxHeight: hasFleet ? "120px" : "0px",
              opacity: hasFleet ? 1 : 0,
            }}
          >
            <div className="pt-1">
              <label
                className="text-xs font-medium text-muted-foreground mb-1.5 block"
              >
                ¿Cuántos vehículos?
              </label>
              <input
                type="number"
                min="1"
                value={vehicleCount}
                onChange={(e) => setVehicleCount(e.target.value)}
                placeholder="Ej: 5"
                className={cn(
                  "w-full rounded-xl border-2 py-3 px-4 text-sm transition-all",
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
          </div>
        </div>

        {/* Continue button */}
        <button
          onClick={handleContinue}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold transition-all",
            "hover:shadow-lg hover:shadow-cta/20"
          )}
          style={{
            backgroundColor: colors.cta,
            color: colors.primary,
          }}
        >
          Continuar
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
