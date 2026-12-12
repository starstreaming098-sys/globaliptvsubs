import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const WhatsAppFloat = () => (
  <a
    href={getWhatsAppUrl("Hi, I'm interested in your subscription services")}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform hover:scale-110 animate-float"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle className="h-7 w-7 text-background" />
  </a>
);

export default WhatsAppFloat;
