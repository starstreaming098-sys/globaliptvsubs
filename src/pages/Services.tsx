import { useState } from "react";
import ServiceCard from "@/components/ServiceCard";
import { allServices, type Category } from "@/lib/services";

type Filter = "all" | Category;
const labels: Record<Filter, string> = { all: "All", ott: "OTT", iptv: "IPTV Servers", vpn: "VPN" };

const Services = () => {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = filter === "all" ? allServices : allServices.filter((s) => s.category === filter);

  return (
    <section className="pt-32 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-heading font-bold mb-4">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Browse our full catalog of OTT platforms, IPTV servers and VPN subscriptions.
          </p>

          {/* Filter buttons */}
          <div className="inline-flex flex-wrap justify-center rounded-lg border border-border/50 bg-card p-1 gap-1">
            {(["all", "ott", "iptv", "vpn"] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-md px-5 py-2 text-sm font-medium transition-all ${
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {labels[f]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
