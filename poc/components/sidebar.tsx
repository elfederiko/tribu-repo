"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Shield,
  FileText,
  Settings,
  HelpCircle,
  LogOut,
} from "lucide-react";
import { colors, alpha, gradients, shadows } from "@/lib/theme";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/poliza/1", label: "Mis Polizas", icon: FileText },
  { href: "/onboarding/perfil", label: "Onboarding", icon: Shield },
];

const bottomItems = [
  { href: "#", label: "Configuracion", icon: Settings },
  { href: "#", label: "Ayuda", icon: HelpCircle },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col overflow-hidden"
      style={{
        background: gradients.sidebar,
        borderRight: `1px solid ${colors.border}`,
      }}
    >
      {/* Decorative orb — top right */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 180,
          height: 180,
          top: -40,
          right: -60,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${alpha(colors.accent, 0.08)} 0%, transparent 70%)`,
        }}
      />
      {/* Decorative orb — bottom left */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 200,
          height: 200,
          bottom: 40,
          left: -80,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${alpha(colors.accent, 0.06)} 0%, transparent 70%)`,
        }}
      />

      {/* ── Logo ── */}
      <div className="relative flex items-center gap-3 px-6 pt-7 pb-6">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-2xl"
          style={{
            background: gradients.accent,
            boxShadow: shadows.accent,
          }}
        >
          <Shield className="h-5 w-5" style={{ color: colors.card }} strokeWidth={2.4} />
        </div>
        <div>
          <span
            className="text-xl font-bold tracking-tight block leading-none"
            style={{ color: colors.text }}
          >
            Tribu
          </span>
          <span
            className="text-[10px] font-medium tracking-[.12em] uppercase leading-none mt-0.5 block"
            style={{ color: colors.accent }}
          >
            Seguros
          </span>
        </div>
      </div>

      {/* ── User card ── */}
      <div className="relative mx-4 mb-6">
        <div className="flex items-center gap-3 px-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[11px] font-bold shrink-0"
            style={{
              background: gradients.dark,
              color: colors.textOnDark,
              boxShadow: `0 2px 8px ${alpha(colors.primary, 0.15)}`,
            }}
          >
            FG
          </div>
          <div className="flex-1 min-w-0">
            <p
              className="text-[13px] font-semibold truncate"
              style={{ color: colors.text }}
            >
              Federico Garcia
            </p>
            <p className="text-[11px]" style={{ color: colors.accent }}>
              Plan Personal
            </p>
          </div>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="relative flex-1 px-3">
        <p
          className="mb-2.5 px-3 text-[10px] font-bold uppercase tracking-[.2em]"
          style={{ color: colors.accent, opacity: 0.6 }}
        >
          Menu
        </p>
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-250"
                style={
                  isActive
                    ? {
                        background: gradients.cta,
                        color: colors.primary,
                        boxShadow: shadows.accentBtn,
                      }
                    : {
                        color: colors.textSecondary,
                        background: "transparent",
                      }
                }
                onMouseEnter={(e) => {
                  if (!isActive) {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = alpha(colors.primary, 0.04);
                    el.style.color = colors.text;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "transparent";
                    el.style.color = colors.textSecondary;
                  }
                }}
              >
                {isActive && (
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full"
                    style={{
                      background: colors.primary,
                      opacity: 0.25,
                    }}
                  />
                )}
                <item.icon
                  className="h-[18px] w-[18px]"
                  strokeWidth={isActive ? 2.3 : 1.7}
                />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* ── Bottom section ── */}
      <div
        className="relative space-y-0.5 px-3 py-4"
        style={{ borderTop: `1px solid ${alpha(colors.border, 0.5)}` }}
      >
        {bottomItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-[12px] transition-all duration-200"
            style={{ color: colors.textTertiary }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.color = colors.text;
              el.style.background = alpha(colors.primary, 0.03);
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.color = colors.textTertiary;
              el.style.background = "transparent";
            }}
          >
            <item.icon className="h-[16px] w-[16px]" strokeWidth={1.6} />
            {item.label}
          </Link>
        ))}
        <button
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[12px] transition-all duration-200"
          style={{ color: colors.textTertiary }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.color = colors.risk;
            el.style.background = alpha(colors.risk, 0.05);
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.color = colors.textTertiary;
            el.style.background = "transparent";
          }}
        >
          <LogOut className="h-[16px] w-[16px]" strokeWidth={1.6} />
          Cerrar sesion
        </button>
      </div>
    </aside>
  );
}
