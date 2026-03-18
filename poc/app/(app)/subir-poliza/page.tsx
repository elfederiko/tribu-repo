"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Upload,
  Shield,
  FileText,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { colors, alpha, gradients, shadows } from "@/lib/theme";

export default function SubirPolizaPage() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [fileSelected, setFileSelected] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={cn(
        "px-10 py-8 max-w-[700px] mx-auto transition-all duration-700",
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      )}
    >
      {/* Back */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[.15em] transition-colors hover:opacity-70 mb-8"
        style={{ color: colors.accent }}
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Volver al inicio
      </Link>

      {/* Header */}
      <div
        className={cn(
          "text-center mb-8 transition-all duration-700 delay-100",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl mx-auto mb-4"
          style={{
            background: gradients.accent,
            boxShadow: `0 4px 14px ${alpha(colors.accent, 0.3)}`,
          }}
        >
          <Shield className="h-7 w-7 text-primary-foreground" strokeWidth={1.8} />
        </div>
        <h1 className="text-[22px] font-semibold tracking-tight mb-2" style={{ color: colors.text }}>
          Sube tu poliza y descubri tu riesgo real
        </h1>
        <p className="text-[13px] max-w-md mx-auto" style={{ color: colors.textSecondary }}>
          Nuestra IA analiza tu poliza en segundos, identifica que esta cubierto
          y que riesgos tenes sin proteccion.
        </p>
      </div>

      {/* Upload area */}
      <div
        className={cn(
          "transition-all duration-700 delay-200",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <button
          onClick={() => setFileSelected(true)}
          className={cn(
            "w-full rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-300 cursor-pointer",
            fileSelected ? "" : "hover:border-opacity-60"
          )}
          style={
            fileSelected
              ? {
                  borderColor: alpha(colors.safe, 0.3),
                  backgroundColor: alpha(colors.safe, 0.03),
                  borderStyle: "solid",
                }
              : {
                  borderColor: alpha(colors.accent, 0.25),
                  backgroundColor: alpha(colors.accent, 0.02),
                }
          }
        >
          {fileSelected ? (
            <div>
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl mx-auto mb-3"
                style={{ backgroundColor: alpha(colors.safe, 0.1) }}
              >
                <CheckCircle2 className="h-6 w-6" style={{ color: colors.safe }} />
              </div>
              <p className="text-[13px] font-semibold mb-1" style={{ color: colors.safe }}>
                Archivo listo
              </p>
              <div
                className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 mt-2"
                style={{ backgroundColor: alpha(colors.safe, 0.08) }}
              >
                <FileText className="h-3.5 w-3.5" style={{ color: colors.safe }} />
                <span className="text-[11px] font-medium" style={{ color: colors.safe }}>
                  poliza_auto_mapfre_2025.pdf
                </span>
              </div>
            </div>
          ) : (
            <div>
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl mx-auto mb-3"
                style={{ backgroundColor: alpha(colors.accent, 0.08) }}
              >
                <Upload className="h-6 w-6" style={{ color: colors.accent }} />
              </div>
              <p className="text-[13px] font-semibold mb-1" style={{ color: colors.text }}>
                Arrastra tu poliza aca o hace click para seleccionar
              </p>
              <p className="text-[11px]" style={{ color: colors.textSecondary }}>
                PDF, imagen o mail reenviado — maximo 10 MB
              </p>
            </div>
          )}
        </button>
      </div>

      {/* How it works */}
      <div
        className={cn(
          "mt-8 transition-all duration-700 delay-300",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <p className="text-[10px] font-bold uppercase tracking-[.15em] mb-4" style={{ color: colors.accent }}>
          Como funciona
        </p>
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              step: "1",
              title: "Subis tu poliza",
              desc: "PDF, foto o mail de tu aseguradora",
            },
            {
              step: "2",
              title: "IA analiza todo",
              desc: "Coberturas, exclusiones, montos y vigencia",
            },
            {
              step: "3",
              title: "Ves tu riesgo real",
              desc: "Que esta cubierto y que sale de tu bolsillo",
            },
          ].map((item, i) => (
            <div
              key={item.step}
              className="rounded-xl p-3.5"
              style={{
                backgroundColor: alpha(colors.primary, 0.02),
                border: `1px solid ${alpha(colors.border, 0.4)}`,
              }}
            >
              <div
                className="flex h-6 w-6 items-center justify-center rounded-lg text-[10px] font-bold mb-2"
                style={{
                  background: gradients.accent,
                  color: colors.card,
                }}
              >
                {item.step}
              </div>
              <p className="text-[12px] font-semibold mb-0.5" style={{ color: colors.text }}>
                {item.title}
              </p>
              <p className="text-[10px]" style={{ color: colors.textSecondary }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Info banner */}
      <div
        className={cn(
          "mt-6 rounded-xl p-3.5 flex items-center gap-3 transition-all duration-700 delay-400",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
        style={{
          background: `linear-gradient(135deg, ${alpha(colors.ice, 0.3)} 0%, ${alpha(colors.accent, 0.04)} 100%)`,
          border: `1px solid ${alpha(colors.accent, 0.1)}`,
        }}
      >
        <Sparkles className="h-4 w-4 shrink-0" style={{ color: colors.accent }} />
        <p className="text-[11px]" style={{ color: colors.textSecondary }}>
          <span className="font-semibold" style={{ color: colors.text }}>Tus datos son privados.</span>{" "}
          Solo usamos la informacion para analizar tu cobertura. No la compartimos con terceros.
        </p>
      </div>

      {/* CTA */}
      <div
        className={cn(
          "mt-8 transition-all duration-700 delay-500",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <button
          onClick={() => router.push("/subir-poliza/analizando")}
          className="group w-full flex items-center justify-center gap-2 rounded-xl py-3.5 text-[13px] font-bold transition-all hover:shadow-lg"
          style={{
            background: gradients.cta,
            boxShadow: shadows.cta,
            color: colors.primary,
          }}
        >
          Analizar mi poliza
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
        <Link
          href="/"
          className="block text-center mt-3 text-[11px] transition-colors hover:opacity-70"
          style={{ color: colors.textSecondary }}
        >
          Lo hago despues
        </Link>
      </div>
    </div>
  );
}
