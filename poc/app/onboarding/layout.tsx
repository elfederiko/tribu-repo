import Link from "next/link";
import { Shield } from "lucide-react";
import { colors, gradients, shadows } from "@/lib/theme";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: colors.bg }}
    >
      {/* ── Header — logo only, no nav ── */}
      <header className="px-6 py-4">
        <Link href="/onboarding/email" className="inline-flex items-center gap-2.5">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-xl"
            style={{
              background: gradients.accent,
              boxShadow: shadows.accentSm,
            }}
          >
            <Shield
              className="h-4 w-4"
              style={{ color: colors.card }}
              strokeWidth={2.4}
            />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span
              className="text-lg font-bold tracking-tight leading-none"
              style={{ color: colors.primary }}
            >
              Tribu
            </span>
            <span
              className="text-[9px] font-medium tracking-[.12em] uppercase leading-none"
              style={{ color: colors.accent }}
            >
              Seguros
            </span>
          </div>
        </Link>
      </header>

      {/* ── Content — centered ── */}
      <main className="flex-1 flex items-center justify-center px-4">
        {children}
      </main>
    </div>
  );
}
