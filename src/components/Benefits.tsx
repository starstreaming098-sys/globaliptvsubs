import { Clock, ShieldCheck, DollarSign, Headphones } from "lucide-react";

const benefits = [
  { icon: DollarSign, title: "Affordable Prices", desc: "Get premium subscriptions at unbeatable prices." },
  { icon: Clock, title: "Instant Delivery", desc: "Receive your credentials within minutes via WhatsApp." },
  { icon: ShieldCheck, title: "Trusted & Secure", desc: "Serving 1,000+ happy customers with reliable accounts." },
  { icon: Headphones, title: "24/7 Support", desc: "Always available on WhatsApp for any questions." },
];

const Benefits = () => (
  <section className="py-20 bg-muted/30">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl sm:text-4xl font-heading font-bold text-center mb-12">
        Why Choose <span className="gradient-text">Global IPTV Subs?</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {benefits.map((b) => (
          <div key={b.title} className="text-center group">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
              <b.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-lg font-heading font-bold mb-2">{b.title}</h3>
            <p className="text-sm text-muted-foreground">{b.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Benefits;
