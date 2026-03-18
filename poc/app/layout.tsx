import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { AIChat } from "@/components/ai-chat";

export const metadata: Metadata = {
  title: "Tribu — Seguros Inteligentes",
  description: "Plataforma de gestion inteligente de seguros",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        <Navbar />
        <main className="pt-14 min-h-screen">
          {children}
        </main>
        <AIChat />
      </body>
    </html>
  );
}
