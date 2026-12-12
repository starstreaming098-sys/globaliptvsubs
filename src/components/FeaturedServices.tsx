import ServiceCard from "./ServiceCard";
import { ottServices, iptvServices, vpnServices, type Service } from "@/lib/services";

const Block = ({ id, eyebrow, title, accent, text, items }: { id: string; eyebrow: string; title: string; accent: string; text: string; items: Service[] }) => (
  <div id={id} className="mb-20 last:mb-0">
    <div className="mb-10 text-center">
      <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-success/40 bg-success/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-success">
        <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" /> {eyebrow}
      </span>
      <h2 className="mb-3 text-3xl font-heading font-extrabold sm:text-4xl">
        {title} <span className="text-primary">{accent}</span>
      </h2>
      <p className="mx-auto max-w-xl text-muted-foreground">{text}</p>
    </div>
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((s) => <ServiceCard key={s.id} service={s} />)}
    </div>
  </div>
);

const FeaturedServices = () => (
  <section className="py-20">
    <div className="container mx-auto px-4">
      <Block id="ott" eyebrow="Premium OTT" title="OTT" accent="Platforms" text="Netflix, Prime Amazon, HBO Max, YouTube Premium and more." items={ottServices} />
      <Block id="iptv" eyebrow="All servers active now" title="IPTV" accent="Servers" text="All OTT & IPTV servers available — and any other subscription you need, just ask." items={iptvServices} />
      <Block id="vpn" eyebrow="Secure & private" title="VPN" accent="Services" text="Security, speed, no logs and global servers." items={vpnServices} />
    </div>
  </section>
);

export default FeaturedServices;
