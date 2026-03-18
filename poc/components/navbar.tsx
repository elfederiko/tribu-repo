"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Shield,
  Settings,
  HelpCircle,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { colors, alpha, gradients, shadows } from "@/lib/theme";

const navItems = [
  { href: "/", label: "Inicio", icon: LayoutDashboard },
  { href: "#", label: "Ayuda", icon: HelpCircle },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 h-14"
      style={{
        background: alpha(colors.card, 0.85),
        backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${alpha(colors.border, 0.5)}`,
      }}
    >
      <div className="max-w-[1200px] mx-auto h-full flex items-center px-6 gap-8">
      {/* ── Logo ── */}
      <Link href="/" className="flex items-center gap-2.5 shrink-0">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-xl"
          style={{
            background: gradients.accent,
            boxShadow: shadows.accentSm,
          }}
        >
          <Shield className="h-4 w-4" style={{ color: colors.card }} strokeWidth={2.4} />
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

      {/* ── Nav links ── */}
      <div className="flex items-center gap-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex items-center gap-2 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-200"
              style={
                isActive
                  ? { color: colors.primary, backgroundColor: alpha(colors.primary, 0.06) }
                  : { color: colors.textSecondary }
              }
              onMouseEnter={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.color = colors.primary;
                  (e.currentTarget as HTMLElement).style.backgroundColor = alpha(colors.primary, 0.03);
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.color = colors.textSecondary;
                  (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                }
              }}
            >
              <item.icon className="h-4 w-4" strokeWidth={isActive ? 2.2 : 1.6} />
              {item.label}
              {isActive && (
                <div
                  className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full"
                  style={{ backgroundColor: colors.cta }}
                />
              )}
            </Link>
          );
        })}
      </div>

      {/* ── Spacer ── */}
      <div className="flex-1" />

      {/* ── User menu ── */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg transition-all duration-200"
          style={{ color: colors.primary }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor = alpha(colors.primary, 0.03);
          }}
          onMouseLeave={(e) => {
            if (!menuOpen) {
              (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
            }
          }}
        >
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-bold"
            style={{
              background: gradients.dark,
              color: colors.textOnDark,
            }}
          >
            FG
          </div>
          <span className="text-[13px] font-medium">Federico</span>
          <ChevronDown
            className="h-3.5 w-3.5 transition-transform duration-200"
            style={{
              color: colors.textSecondary,
              transform: menuOpen ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </button>

        {/* Dropdown */}
        {menuOpen && (
          <div
            className="absolute right-0 top-full mt-1.5 w-48 rounded-xl py-1.5 z-50"
            style={{
              backgroundColor: colors.card,
              border: `1px solid ${alpha(colors.border, 0.6)}`,
              boxShadow: shadows.card,
            }}
          >
            <div className="px-3 py-2 mb-1" style={{ borderBottom: `1px solid ${alpha(colors.border, 0.4)}` }}>
              <p className="text-[12px] font-semibold" style={{ color: colors.primary }}>
                Federico Garcia
              </p>
              <p className="text-[10px]" style={{ color: colors.accent }}>
                Plan Personal
              </p>
            </div>
            <Link
              href="#"
              className="flex items-center gap-2.5 px-3 py-2 text-[12px] transition-colors duration-150"
              style={{ color: colors.textSecondary }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = colors.primary;
                (e.currentTarget as HTMLElement).style.backgroundColor = alpha(colors.primary, 0.03);
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = colors.textSecondary;
                (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
              }}
            >
              <Settings className="h-3.5 w-3.5" />
              Configuracion
            </Link>
            <div style={{ borderTop: `1px solid ${alpha(colors.border, 0.4)}`, margin: "4px 0" }} />
            <button
              className="flex w-full items-center gap-2.5 px-3 py-2 text-[12px] transition-colors duration-150"
              style={{ color: colors.textSecondary }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = colors.risk;
                (e.currentTarget as HTMLElement).style.backgroundColor = alpha(colors.risk, 0.04);
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = colors.textSecondary;
                (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
              }}
            >
              <LogOut className="h-3.5 w-3.5" />
              Cerrar sesion
            </button>
          </div>
        )}
      </div>
      </div>
    </nav>
  );
}
