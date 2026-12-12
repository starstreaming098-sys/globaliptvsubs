import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Gift, MessageCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { allServices } from "@/lib/services";
import ServiceLogo from "./ServiceLogo";

interface Slide { tag: string; titleA: string; titleB: string; text: string; ids: string[]; points: string[] }

const slides: Slide[] = [
  { tag: "Premium OTT Subscriptions", titleA: "Netflix, Prime &", titleB: "HBO Max", text: "Get Netflix, Prime Amazon, HBO Max and YouTube Premium at affordable prices — delivered instantly on WhatsApp.", ids: ["netflix", "amazon-prime", "hbo-max", "youtube-premium"], points: ["4K Ultra HD", "Instant delivery", "24/7 support"] },
  { tag: "IPTV Servers", titleA: "Starshare, B1G &", titleB: "Opplex", text: "Thousands of live channels, movies and series with anti-freeze technology and full EPG on every device.", ids: ["starshare", "b1g", "opplex", "geo"], points: ["Live sports", "Anti-freeze", "All devices"] },
  { tag: "Premium OTT Servers", titleA: "Strong 8K, Mega &", titleB: "Lion OTT", text: "Strong 8K, Strong 4K, Mega OTT, Lion OTT, Golden OTT, Dino OTT and Extra OTT — the best servers in one place.", ids: ["strong-8k", "mega-ott", "lion-ott", "golden-ott"], points: ["Up to 8K", "PPV events", "Stable streams"] },
  { tag: "More Servers", titleA: "Boss, Rolex, Filex &", titleB: "Plixi", text: "Boss, 5G / Zain TV, Rolex, Filex, Plixi and all other OTT subscriptions available. Just message us.", ids: ["boss", "5g-zain-tv", "rolex", "filex"], points: ["Fast activation", "Free trial", "Safe payment"] },
  { tag: "Resellers & Mini Admins", titleA: "Unbeatable rates for", titleB: "Resellers", text: "Run your own IPTV business with reseller and mini admin panels at unbeatable wholesale rates.", ids: ["mega-ott", "strong-4k", "dino-ott", "extra-ott"], points: ["Wholesale credits", "Own panel", "Priority support"] },
];

const byId = (id: string) => allServices.find((s) => s.id === id)!;

const HeroSlider = () => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n: number) => setI((n + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, [paused]);

  const s = slides[i];

  return (
    <section className="relative overflow-hidden pt-28 pb-16" style={{ background: "var(--gradient-hero)" }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute -left-20 top-20 h-96 w-96 rounded-full bg-secondary/25 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-primary/15 blur-[120px]" />

      <div className="container relative z-10 mx-auto grid min-h-[560px] items-center gap-12 px-4 lg:grid-cols-2">
        <div key={i} className="animate-fade-in-up">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
            <span className="h-2 w-2 rounded-full bg-secondary" /> {s.tag}
          </span>
          <h1 className="mb-6 text-4xl font-heading font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            {s.titleA} <span className="text-primary">{s.titleB}</span>
          </h1>
          <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground">{s.text}</p>
          <div className="mb-8 flex flex-wrap gap-3">
            <a href={getWhatsAppUrl("Hi, I'd like a free trial")} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="gap-2 bg-secondary px-7 font-bold uppercase tracking-wide text-secondary-foreground shadow-[var(--shadow-pink)] hover:bg-secondary/90">
                <Gift className="h-5 w-5" /> Free Trial
              </Button>
            </a>
            <a href={getWhatsAppUrl("Hi, I'd like to order a subscription")} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="gap-2 bg-primary px-7 font-bold uppercase tracking-wide text-primary-foreground hover:bg-primary/90">
                <MessageCircle className="h-5 w-5" /> Order on WhatsApp
              </Button>
            </a>
            <Link to="/services">
              <Button size="lg" variant="outline" className="gap-2 border-border bg-card/50 px-7 font-bold uppercase tracking-wide hover:bg-muted">
                All Services <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="flex flex-wrap gap-5">
            {s.points.map((p) => (
              <span key={p} className="flex items-center gap-2 text-sm font-medium text-foreground/90">
                <CheckCircle2 className="h-4 w-4 text-primary" /> {p}
              </span>
            ))}
          </div>
        </div>

        <div key={`v${i}`} className="relative mx-auto grid w-full max-w-md animate-fade-in-up grid-cols-2 items-stretch gap-5">
          {s.ids.map((id) => {
            const svc = byId(id);
            return (
              <div key={id} className="glass-card flex h-full flex-col items-center justify-between gap-3 rounded-3xl p-6 text-center">
                <ServiceLogo service={svc} className="h-20 w-20 rounded-2xl" />
                <span className="flex min-h-10 items-center font-heading font-bold leading-tight">{svc.name}</span>
                <span className="rounded-full bg-secondary/20 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-secondary">Available</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="container relative z-10 mx-auto mt-10 flex items-center justify-center gap-4 px-4">
        <button aria-label="Previous slide" onClick={() => go(i - 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/60 hover:border-primary hover:text-primary">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {slides.map((_, k) => (
            <button key={k} aria-label={`Go to slide ${k + 1}`} onClick={() => go(k)} className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-primary" : "w-2.5 bg-muted-foreground/40"}`} />
          ))}
        </div>
        <button aria-label="Next slide" onClick={() => go(i + 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/60 hover:border-primary hover:text-primary">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
};

export default HeroSlider;
