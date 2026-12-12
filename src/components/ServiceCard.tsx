import { MessageCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/whatsapp";
import type { Service } from "@/lib/services";
import ServiceLogo from "./ServiceLogo";

const ServiceCard = ({ service }: { service: Service }) => (
  <div className="group relative flex flex-col rounded-2xl border border-border bg-card/70 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--shadow-glow)]">
    <div className="mb-4 flex items-center justify-between">
      <ServiceLogo service={service} />
      <span className="inline-flex items-center gap-1.5 rounded-full border border-success/40 bg-success/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-success">
        <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" /> Live
      </span>
    </div>
    <h3 className="mb-2 text-lg font-heading font-bold text-foreground">{service.name}</h3>
    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
    <ul className="mb-6 space-y-2">
      {service.features.map((f) => (
        <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
          <Check className="h-4 w-4 flex-shrink-0 text-primary" />
          {f}
        </li>
      ))}
    </ul>
    <Button onClick={() => openWhatsApp(service.name)} className="mt-auto w-full gap-2 bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
      <MessageCircle className="h-4 w-4" /> Buy via WhatsApp
    </Button>
  </div>
);

export default ServiceCard;
