import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5544999067278?text=Olá%20quero%20informações%20sobre%20o%20curso%20de%20Câmara%20Fria";

export function WhatsAppCTA({ children, className = "", large = false }: { children: React.ReactNode; className?: string; large?: boolean }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-3 bg-gradient-cta text-primary-foreground font-display uppercase tracking-wide rounded-xl shadow-glow hover:scale-[1.03] active:scale-[0.98] transition-transform animate-pulse-cta ${large ? "px-8 py-5 text-lg sm:text-xl" : "px-6 py-3 text-base"} ${className}`}
    >
      <MessageCircle className={large ? "h-7 w-7" : "h-5 w-5"} strokeWidth={2.5} />
      {children}
    </a>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-cta shadow-glow animate-pulse-cta hover:scale-110 transition-transform"
    >
      <MessageCircle className="h-7 w-7 text-primary-foreground" strokeWidth={2.5} />
    </a>
  );
}
