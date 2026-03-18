"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Car,
  Home,
  HeartPulse,
  Stethoscope,
  ShieldAlert,
  Plane,
  Sparkles,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  CircleDashed,
  type LucideIcon,
} from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import {
  dimensions,
  evaluatedDimensions,
  unevaluatedDimensions,
  totalExposure,
  policies,
  user,
  type Dimension,
} from "@/lib/dashboard-data";
import { colors, alpha, gradients, shadows, statusColor, feedTheme } from "@/lib/theme";

const iconMap: Record<string, LucideIcon> = {
  car: Car,
  home: Home,
  "heart-pulse": HeartPulse,
  stethoscope: Stethoscope,
  "shield-alert": ShieldAlert,
  plane: Plane,
  shield: Shield,
};

/* ── Protection Score — arc gauge with tepee inside ── */
const protectionScore = Math.round(
  (dimensions.reduce((s, d) => s + d.fill, 0) / dimensions.length) * 100
);

function ScoreArc({ animate }: { animate: boolean }) {
  const size = 160;
  const cx = size / 2;
  const cy = size / 2;
  const r = 64;
  const stroke = 8;
  const startAngle = 135;
  const sweepAngle = 270;

  const polarToCart = (angleDeg: number, radius: number) => ({
    x: cx + radius * Math.cos((angleDeg * Math.PI) / 180),
    y: cy - radius * Math.sin((angleDeg * Math.PI) / 180),
  });

  const arcPath = (start: number, sweep: number) => {
    const s = polarToCart(start, r);
    const e = polarToCart(start + sweep, r);
    const largeArc = sweep > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${largeArc} 1 ${e.x} ${e.y}`;
  };

  const bgPath = arcPath(startAngle, sweepAngle);
  const fillSweep = animate ? (protectionScore / 100) * sweepAngle : 0;
  const fillPath = arcPath(startAngle, fillSweep);

  const scoreColor = protectionScore >= 70 ? colors.safe : protectionScore >= 40 ? colors.warning : colors.risk;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Background track */}
      <path d={bgPath} fill="none" stroke={alpha(colors.border, 0.4)} strokeWidth={stroke} strokeLinecap="round" />

      {/* Filled arc */}
      <path
        d={fillPath}
        fill="none"
        stroke={scoreColor}
        strokeWidth={stroke}
        strokeLinecap="round"
        style={{
          transition: "d 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)",
          filter: `drop-shadow(0 0 6px ${alpha(scoreColor, 0.3)})`,
        }}
      />

      {/* Score number */}
      <text
        x={cx}
        y={cy + 2}
        textAnchor="middle"
        dominantBaseline="central"
        className="font-bold"
        style={{ fontSize: "36px", fill: colors.text, opacity: animate ? 1 : 0, transition: "opacity 0.5s ease 0.6s" }}
      >
        {animate ? protectionScore : 0}
      </text>
    </svg>
  );
}

/* ── Build prioritized feed items ── */
interface FeedItem {
  id: string;
  type: "offer" | "gap" | "warning";
  icon: string;
  title: string;
  body: string;
  href: string;
  ctaLabel: string;
}

function buildFeed(): FeedItem[] {
  const items: FeedItem[] = [];

  // 1. Best savings offer
  const withOffers = evaluatedDimensions.filter((d) => d.offer);
  if (withOffers.length > 0) {
    const best = withOffers.sort((a, b) => (b.offer!.savings - a.offer!.savings))[0];
    items.push({
      id: `offer-${best.id}`,
      type: "offer",
      icon: best.icon,
      title: `Ahorra ${formatCurrency(best.offer!.savings)}/mes en tu seguro de ${best.label}`,
      body: `Encontramos la misma cobertura en ${best.offer!.company} por ${formatCurrency(best.premium! - best.offer!.savings)}/mes`,
      href: `/poliza/${best.policyId}`,
      ctaLabel: "Ver oferta",
    });
  }

  // 2. Biggest unprotected gap
  const gaps = [...unevaluatedDimensions].sort((a, b) => b.riskAmount - a.riskAmount);
  if (gaps.length > 0) {
    items.push({
      id: `gap-${gaps[0].id}`,
      type: "gap",
      icon: gaps[0].icon,
      title: gaps[0].description,
      body: `No tienes seguro de ${gaps[0].label.toLowerCase()} — cotiza en minutos`,
      href: `/cotizar/${gaps[0].gapId}`,
      ctaLabel: "Cotizar",
    });
  }

  // 3. Partial coverage warning
  const partials = evaluatedDimensions.filter((d) => d.status === "partial");
  if (partials.length > 0) {
    items.push({
      id: `warn-${partials[0].id}`,
      type: "warning",
      icon: partials[0].icon,
      title: partials[0].description,
      body: `Tu poliza de ${partials[0].label.toLowerCase()} con ${partials[0].company} tiene huecos`,
      href: `/poliza/${partials[0].policyId}`,
      ctaLabel: "Ver detalle",
    });
  }

  // 4. Second gap if exists
  if (gaps.length > 1) {
    items.push({
      id: `gap-${gaps[1].id}`,
      type: "gap",
      icon: gaps[1].icon,
      title: gaps[1].description,
      body: `Sin seguro de ${gaps[1].label.toLowerCase()}`,
      href: `/cotizar/${gaps[1].gapId}`,
      ctaLabel: "Cotizar",
    });
  }

  return items;
}

const feedItems = buildFeed();

/* ── Dashboard Page ── */
export default function DashboardPage() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={cn(
        "px-10 py-8 max-w-[1200px] mx-auto transition-all duration-700",
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      )}
    >
      {/* Header */}
      <div className="mb-6">
        <p className="text-[12px] font-medium uppercase tracking-[.15em] mb-1" style={{ color: colors.accent }}>
          Bienvenido
        </p>
        <h1 className="text-[22px] font-semibold tracking-tight" style={{ color: colors.text }}>
          Hola, {user.name}
        </h1>
      </div>


      {/* ═══ Score + Feed ═══ */}
      <div
        className={cn(
          "mb-6 transition-all duration-700 delay-200",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        {/* ── Protection rings ── */}
        <div className="mb-6">
          {/* Header row */}
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="text-[18px] font-bold" style={{ color: colors.text }}>
                {protectionScore}
                <span className="text-[13px] font-medium ml-1" style={{ color: colors.textSecondary }}>/ 100</span>
              </h2>
              <p className="text-[12px] mt-0.5" style={{ color: colors.textSecondary }}>
                Tu indice de proteccion en {dimensions.length} areas de tu vida
              </p>
            </div>
          </div>

          {/* Ring grid */}
          <div className="grid grid-cols-6 gap-4">
            {dimensions.map((dim, i) => {
              const Icon = iconMap[dim.icon] || Shield;
              const color = statusColor(dim.status);
              const pct = dim.fill;
              const isEmpty = dim.status === "empty";

              // Ring SVG params
              const ringSize = 88;
              const ringR = 37;
              const ringStroke = 5;
              const circumference = 2 * Math.PI * ringR;
              const offset = circumference * (1 - pct);

              const label = dim.status === "covered"
                ? "Protegido"
                : dim.status === "partial"
                ? "Gaps"
                : "Sin seguro";

              return (
                <div
                  key={dim.id}
                  className={cn(
                    "flex flex-col items-center gap-2 transition-all duration-500",
                    show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                  )}
                  style={{ transitionDelay: `${200 + i * 80}ms` }}
                >
                  {/* Ring + icon */}
                  <div className="relative">
                    <svg width={ringSize} height={ringSize} className="block">
                      {/* Track */}
                      <circle
                        cx={ringSize / 2}
                        cy={ringSize / 2}
                        r={ringR}
                        fill="none"
                        stroke={alpha(colors.border, 0.4)}
                        strokeWidth={ringStroke}
                      />
                      {/* Fill */}
                      <circle
                        cx={ringSize / 2}
                        cy={ringSize / 2}
                        r={ringR}
                        fill="none"
                        stroke={color}
                        strokeWidth={ringStroke}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={show ? offset : circumference}
                        style={{
                          transition: `stroke-dashoffset 1.2s cubic-bezier(0.34, 1.2, 0.64, 1) ${0.3 + i * 0.1}s`,
                          transform: "rotate(-90deg)",
                          transformOrigin: "50% 50%",
                          filter: isEmpty ? "none" : `drop-shadow(0 0 4px ${alpha(color, 0.3)})`,
                        }}
                      />
                    </svg>
                    {/* Icon centered inside ring */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon
                        className="h-7 w-7"
                        style={{ color: isEmpty ? alpha(color, 0.35) : color }}
                        strokeWidth={1.6}
                      />
                    </div>
                  </div>

                  {/* Label below */}
                  <div className="text-center">
                    <p className="text-[11px] font-semibold leading-tight" style={{ color: colors.text }}>
                      {dim.label}
                    </p>
                    <p className="text-[9px] font-medium" style={{ color }}>
                      {label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Action feed — only what matters ── */}
        <div className="space-y-2.5">
          <p className="text-[11px] uppercase tracking-[.18em] font-medium text-muted-foreground">
            Que puedes hacer
          </p>

          {feedItems.map((item, i) => {
            const Icon = iconMap[item.icon] || Shield;
            const itemColors = feedTheme[item.type];

            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "group flex items-center gap-4 rounded-xl border bg-card p-4 transition-all duration-500 hover:shadow-md",
                  show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                )}
                style={{
                  transitionDelay: `${400 + i * 100}ms`,
                  borderColor: alpha(itemColors.accent, 0.125),
                  backgroundColor: itemColors.bg,
                }}
              >
                {/* Icon */}
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: alpha(itemColors.accent, 0.063) }}
                >
                  <Icon className="h-5 w-5" style={{ color: itemColors.accent }} strokeWidth={1.5} />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold leading-snug" style={{ color: colors.text }}>
                    {item.title}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{item.body}</p>
                </div>

                {/* CTA pill */}
                <div
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[11px] font-semibold text-primary-foreground transition-all group-hover:shadow-lg"
                  style={{
                    backgroundColor: itemColors.cta,
                    boxShadow: `0 2px 8px ${alpha(itemColors.cta, 0.19)}`,
                  }}
                >
                  {item.ctaLabel}
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}

          {/* Remaining gaps count */}
          {unevaluatedDimensions.length > 2 && (
            <p
              className={cn(
                "text-[11px] text-muted-foreground text-center py-2 transition-all duration-500",
                show ? "opacity-100" : "opacity-0"
              )}
              style={{ transitionDelay: "800ms" }}
            >
              y {unevaluatedDimensions.length - 1} areas mas sin proteccion
            </p>
          )}
        </div>

        {/* ── Upload CTA ── */}
        <Link
          href="/subir-poliza"
          className={cn(
            "mt-4 flex items-center gap-3 rounded-xl border bg-card p-4 transition-all hover:shadow-md group duration-700",
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          )}
          style={{ transitionDelay: "900ms", borderColor: alpha(colors.accent, 0.15) }}
        >
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
            style={{ background: gradients.accent, boxShadow: `0 2px 6px ${alpha(colors.accent, 0.2)}` }}
          >
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-semibold" style={{ color: colors.text }}>
              Sube otra poliza y mejora tu score
            </p>
            <p className="text-[10px] text-muted-foreground mt-0.5">
              Nuestra IA analiza tus coberturas en segundos
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground/40 group-hover:text-accent transition-all group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* ═══ Tus Seguros — bottom ═══ */}
      <div
        className={cn(
          "transition-all duration-700 delay-500",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <div className="mb-3">
          <h2 className="text-[11px] uppercase tracking-[.2em] text-muted-foreground font-medium">
            Tus seguros
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {policies.map((pol) => {
            const Icon = iconMap[pol.icon] || Shield;
            const expiring = pol.status === "expiring-soon";
            const isTribu = pol.source === "tribu";

            return (
              <Link
                key={pol.id}
                href={`/poliza/${pol.id}`}
                className={cn(
                  "group relative bg-card border rounded-xl p-4 transition-all hover:shadow-md hover:shadow-primary/5",
                  isTribu
                    ? "hover:border-accent/40"
                    : pol.offer
                      ? "border-safe/25 hover:border-safe/40"
                      : "border-border/60 hover:border-accent/30"
                )}
                style={isTribu ? { borderColor: alpha(colors.accent, 0.15) } : undefined}
              >
                {/* Source badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: isTribu ? alpha(colors.accent, 0.08) : alpha(colors.text, 0.04),
                      }}
                    >
                      <Icon className="h-4 w-4" style={{ color: isTribu ? colors.accent : colors.textSecondary }} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium">{pol.type}</p>
                      <p className="text-[10px] text-muted-foreground">{pol.company}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-accent transition-colors" />
                </div>

                {/* Origin tag */}
                <div className="mb-3">
                  {isTribu ? (
                    <span
                      className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: alpha(colors.accent, 0.08), color: colors.accent }}
                    >
                      <Shield className="h-2.5 w-2.5" />
                      Poliza Tribu
                    </span>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1 text-[9px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: alpha(colors.border, 0.3), color: colors.textTertiary }}
                    >
                      <FileCheck className="h-2.5 w-2.5" />
                      Poliza subida
                    </span>
                  )}
                </div>

                {/* Premium + status */}
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Prima</p>
                    <p className="text-base font-medium tabular-nums">
                      {formatCurrency(pol.monthlyPremium)}
                      <span className="text-[11px] text-muted-foreground font-normal">/mes</span>
                    </p>
                  </div>
                  {expiring ? (
                    <span className="flex items-center gap-1 text-[10px] text-accent font-medium">
                      <Clock className="h-3 w-3" /> Por vencer
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] text-safe font-medium">
                      <CheckCircle2 className="h-3 w-3" /> Activo
                    </span>
                  )}
                </div>

                {/* Contextual footer */}
                {pol.offer && (
                  <div className="mt-3 pt-2.5 border-t flex items-center gap-1.5" style={{ borderColor: alpha(colors.safe, 0.1) }}>
                    <Sparkles className="h-3 w-3" style={{ color: colors.safe }} />
                    <span className="text-[10px] font-semibold" style={{ color: colors.safe }}>Encontramos una opcion mas barata</span>
                  </div>
                )}
                {isTribu && !pol.offer && (
                  <div className="mt-3 pt-2.5 border-t flex items-center gap-1.5" style={{ borderColor: alpha(colors.accent, 0.1) }}>
                    <Shield className="h-3 w-3" style={{ color: colors.accent }} />
                    <span className="text-[10px] font-medium" style={{ color: colors.accent }}>Gestiona tu poliza y reporta siniestros desde aca</span>
                  </div>
                )}
                {!isTribu && !pol.offer && (
                  <div className="mt-3 pt-2.5 border-t flex items-center gap-1.5" style={{ borderColor: alpha(colors.text, 0.06) }}>
                    <Sparkles className="h-3 w-3" style={{ color: colors.textSecondary }} />
                    <span className="text-[10px] font-medium" style={{ color: colors.textSecondary }}>Tribu busca mejores opciones para vos</span>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
