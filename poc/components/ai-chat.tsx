"use client";

import { useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const mockMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content:
      "Hola Federico, soy el asistente de Tribu. Puedo ayudarte a entender tus polizas, resolver dudas sobre coberturas o encontrar mejores opciones. En que te puedo ayudar?",
  },
];

const suggestedPrompts = [
  "Me cubre si choco a otra persona?",
  "Que seguros me faltan?",
  "Puedo ahorrar en mi poliza de auto?",
];

export function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content:
        "Segun tu poliza de Mapfre, si estas cubierto por danos a terceros en caso de colision. Tu cobertura incluye responsabilidad civil hasta $18.000.000. Sin embargo, te recomiendo revisar si la suma asegurada es suficiente para tu caso.",
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition-all duration-300",
          isOpen
            ? "bg-primary text-primary-foreground rotate-0"
            : "bg-cta text-primary hover:scale-105 hover:shadow-2xl hover:shadow-cta/30"
        )}
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageCircle className="h-5 w-5" />
        )}
      </button>

      {/* Glow pulse */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-40 h-14 w-14 animate-ping rounded-full bg-cta/20" />
      )}

      {/* Chat panel */}
      <div
        className={cn(
          "fixed bottom-24 right-6 z-50 w-[400px] overflow-hidden rounded-2xl border border-border bg-card shadow-2xl transition-all duration-300",
          isOpen
            ? "translate-y-0 opacity-100 scale-100"
            : "pointer-events-none translate-y-4 opacity-0 scale-95"
        )}
      >
        {/* Header — navy gradient */}
        <div className="bg-gradient-to-r from-primary to-sidebar-muted px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cta/20 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-accent" />
            </div>
            <div>
              <p className="text-sm font-semibold text-primary-foreground">Asistente Tribu</p>
              <p className="text-xs text-primary-foreground/60">IA especializada en seguros</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="h-[340px] overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn("flex gap-2.5", msg.role === "user" ? "flex-row-reverse" : "")}
            >
              <div
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                  msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-accent/10 text-accent"
                )}
              >
                {msg.role === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
              </div>
              <div
                className={cn(
                  "max-w-[280px] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-secondary text-foreground rounded-bl-sm"
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {messages.length === 1 && (
            <div className="space-y-2 pt-2">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Preguntas sugeridas
              </p>
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => setInput(prompt)}
                  className="block w-full rounded-xl border border-border px-3 py-2 text-left text-xs text-foreground transition-colors hover:bg-secondary hover:border-accent/20"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-2 border-t border-border bg-muted/50 px-4 py-2">
          <Info className="h-3 w-3 shrink-0 text-muted-foreground mt-0.5" />
          <p className="text-[10px] text-muted-foreground leading-relaxed">
            El asistente IA brinda orientacion general. No constituye asesoria
            legal ni reemplaza la lectura de tu poliza.
          </p>
        </div>

        {/* Input */}
        <div className="border-t border-border p-3">
          <div className="flex items-center gap-2 rounded-xl bg-background px-3 py-2 border border-border focus-within:border-accent/40 focus-within:ring-2 focus-within:ring-accent/10 transition-all">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Pregunta sobre tus seguros..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-cta text-primary transition-all hover:bg-cta/90 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
