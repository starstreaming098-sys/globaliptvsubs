import { allServices } from "@/lib/services";

const ServerTicker = () => {
  const items = allServices.filter((s) => s.category !== "vpn");
  const row = [...items, ...items];
  return (
    <div className="flex h-8 items-stretch overflow-hidden bg-gradient-to-r from-secondary via-secondary/80 to-primary/80 text-[11px] font-bold uppercase tracking-wider text-secondary-foreground">
      <span className="relative z-10 flex shrink-0 items-center gap-2 bg-secondary px-4">
        <span className="h-2 w-2 rounded-full bg-success animate-pulse" /> Live Servers
      </span>
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className="flex h-full w-max animate-marquee items-center whitespace-nowrap">
          {row.map((s, k) => (
            <span key={k} className="mx-5 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary-foreground/70" /> {s.name} · {s.category === "ott" ? "OTT" : "Live"}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServerTicker;
