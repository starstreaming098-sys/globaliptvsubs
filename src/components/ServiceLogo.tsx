import type { Service } from "@/lib/services";
import { cn } from "@/lib/utils";

const initials = (name: string) =>
  name.replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

const ServiceLogo = ({ service, className }: { service: Service; className?: string }) => (
  <div className={cn("flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl bg-muted/60 ring-1 ring-border", className)}>
    {service.logo ? (
      <img src={service.logo} alt={`${service.name} logo`} className="h-[85%] w-[85%] object-contain" loading="lazy" />
    ) : (
      <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-secondary to-primary font-heading text-xl font-extrabold text-primary-foreground">
        {initials(service.name)}
      </span>
    )}
  </div>
);

export default ServiceLogo;
