import { MessageCircle, Phone } from "lucide-react";

import { COMPANY, whatsappLink } from "@/lib/company";

export function WhatsAppButton() {
  return (
    <div className="fixed bottom-5 left-4 z-40 flex flex-col gap-3 sm:left-6">
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-forest-foreground shadow-[var(--shadow-lift)] transition-transform hover:scale-110"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
      <a
        href={COMPANY.phoneHref}
        aria-label="Call us"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-ink shadow-[var(--shadow-gold)] transition-transform hover:scale-110"
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  );
}
