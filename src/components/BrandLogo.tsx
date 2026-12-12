import { useId } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const Mark = ({ className }: { className?: string }) => {
  const id = useId().replace(/:/g, "");
  return (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <linearGradient id={id} x1="6" y1="4" x2="58" y2="62" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F2C14E" />
        <stop offset="1" stopColor="#E23D8C" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" fill={`url(#${id})`} />
    <circle cx="30" cy="30" r="16" fill="none" stroke="#1A1024" strokeWidth="2.6" />
    <ellipse cx="30" cy="30" rx="7" ry="16" fill="none" stroke="#1A1024" strokeWidth="2.3" />
    <path d="M14.5 30h31" stroke="#1A1024" strokeWidth="2.3" strokeLinecap="round" />
    <path d="M17.5 23.2c3.8 2 8 3.1 12.5 3.1s8.7-1.1 12.5-3.1M17.5 36.8c3.8-2 8-3.1 12.5-3.1s8.7 1.1 12.5 3.1" fill="none" stroke="#1A1024" strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="46" cy="46" r="11" fill="#1A1024" />
    <path d="M42.2 41.2v9.6l8.4-4.8-8.4-4.8z" fill="#F2C14E" />
  </svg>
  );
};

const BrandLogo = ({ className, markClassName, compact = false }: { className?: string; markClassName?: string; compact?: boolean }) => (
  <Link to="/" className={cn("flex items-center gap-2", className)}>
    <Mark className={cn("h-9 w-9 shrink-0", markClassName)} />
    <span className={cn("whitespace-nowrap font-heading font-extrabold leading-none tracking-tight", compact ? "text-base" : "text-[15px] sm:text-lg")}>
      Global <span className="text-primary">IPTV</span> <span className="text-secondary">Subs</span>
    </span>
  </Link>
);

export default BrandLogo;
