import Link from "next/link";
import {
  Car,
  Home,
  HeartPulse,
  Stethoscope,
  ShieldAlert,
  Activity,
  Plane,
  Shield,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import type { ActiveInsurance, CoverageGap } from "@/lib/mock-data";

const iconMap: Record<string, LucideIcon> = {
  car: Car,
  home: Home,
  "heart-pulse": HeartPulse,
  stethoscope: Stethoscope,
  "shield-alert": ShieldAlert,
  activity: Activity,
  plane: Plane,
  shield: Shield,
};

export function ActiveInsuranceCard({
  insurance,
}: {
  insurance: ActiveInsurance;
}) {
  const Icon = iconMap[insurance.icon] || Shield;
  const isExpiring = insurance.status === "expiring-soon";

  return (
    <Link
      href={`/poliza/${insurance.id}`}
      className="group relative block overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:border-accent/25"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10">
            <Icon className="h-5 w-5 text-accent" />
          </div>
          <div>
            <p className="font-semibold text-sm">{insurance.type}</p>
            <p className="text-xs text-muted-foreground">{insurance.company}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
              isExpiring
                ? "bg-cta/10 text-accent"
                : "bg-safe/10 text-safe"
            )}
          >
            {isExpiring ? (
              <Clock className="h-3 w-3" />
            ) : (
              <CheckCircle2 className="h-3 w-3" />
            )}
            {isExpiring ? "Por vencer" : "Activo"}
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground/40 transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Prima mensual
          </p>
          <p className="text-sm font-semibold mt-0.5">
            {formatCurrency(insurance.monthlyPremium)}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Vence
          </p>
          <p className="text-sm font-semibold mt-0.5">
            {new Date(insurance.expiresAt).toLocaleDateString("es-CL", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "absolute bottom-0 left-0 h-0.5 w-full",
          isExpiring ? "bg-cta" : "bg-safe"
        )}
      />
    </Link>
  );
}

export function GapCard({ gap }: { gap: CoverageGap }) {
  const Icon = iconMap[gap.icon] || ShieldAlert;

  const severityStyles = {
    high: {
      bg: "bg-risk/10",
      text: "text-risk",
      badge: "bg-risk/10 text-risk",
      border: "border-risk/20",
    },
    medium: {
      bg: "bg-cta/10",
      text: "text-accent",
      badge: "bg-cta/10 text-accent",
      border: "border-cta/20",
    },
    low: {
      bg: "bg-accent/8",
      text: "text-accent",
      badge: "bg-accent/8 text-accent",
      border: "border-accent/15",
    },
  };

  const style = severityStyles[gap.severity];

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card p-5 shadow-sm transition-all duration-300 hover:shadow-md",
        style.border
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl", style.bg)}>
            <Icon className={cn("h-5 w-5", style.text)} />
          </div>
          <div>
            <p className="font-semibold text-sm">{gap.type}</p>
            <p className="text-xs text-muted-foreground">{gap.description}</p>
          </div>
        </div>
        <div
          className={cn(
            "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
            style.badge
          )}
        >
          <AlertTriangle className="h-3 w-3" />
          Descubierto
        </div>
      </div>

      <div className="mt-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Riesgo estimado
        </p>
        <p className={cn("text-lg font-bold mt-0.5", style.text)}>
          {formatCurrency(gap.riskAmount)}
        </p>
      </div>

      <Link
        href={`/cotizar/${gap.id}`}
        className="mt-3 block w-full rounded-xl bg-cta/8 py-2 text-center text-xs font-semibold text-accent transition-colors hover:bg-cta/15"
      >
        Cotizar ahora
      </Link>

      <div
        className={cn(
          "absolute bottom-0 left-0 h-0.5 w-full",
          gap.severity === "high"
            ? "bg-risk"
            : gap.severity === "medium"
            ? "bg-cta"
            : "bg-accent/30"
        )}
      />
    </div>
  );
}
