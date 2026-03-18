import { Navbar } from "@/components/navbar";
import { AIChat } from "@/components/ai-chat";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="pt-14 min-h-screen">{children}</main>
      <AIChat />
    </>
  );
}
