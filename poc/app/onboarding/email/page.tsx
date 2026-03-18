"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { encodeState } from "@/lib/onboarding-data";

export default function OnboardingEmailPage() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  function handleContinue() {
    if (!email) return;
    const s = encodeState({ email });
    router.push(`/onboarding/perfil?s=${s}`);
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold mb-2">Empez&aacute; con tu email</h1>
        <p className="text-muted-foreground mb-8">
          Lo guardamos para que puedas retomar tu an&aacute;lisis en cualquier momento
        </p>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
          className={cn(
            "w-full rounded-2xl border-2 border-border bg-card px-5 py-4 text-base outline-none transition-all",
            "focus:border-accent focus:ring-2 focus:ring-accent/30",
            "placeholder:text-muted-foreground/50"
          )}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleContinue();
          }}
        />

        <div className="mt-8">
          <button
            onClick={handleContinue}
            disabled={!email}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold transition-all",
              email
                ? "bg-cta text-primary hover:bg-cta/90 hover:shadow-lg hover:shadow-cta/20"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            )}
          >
            Continuar
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
