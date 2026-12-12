import { ShieldCheck, Clock, Users, Heart } from "lucide-react";

const values = [
  { icon: Heart, title: "Affordable Access", desc: "We believe everyone deserves premium entertainment without breaking the bank." },
  { icon: Clock, title: "Fast Delivery", desc: "Get your subscription credentials within minutes of ordering." },
  { icon: Users, title: "1,000+ Happy Customers", desc: "A growing community of satisfied users who trust our service." },
  { icon: ShieldCheck, title: "Reliable & Secure", desc: "Every account is verified and comes with a replacement guarantee." },
];

const About = () => (
  <section className="pt-24 pb-20 bg-background min-h-screen">
    <div className="container mx-auto px-4 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-heading font-bold mb-4">
          About <span className="gradient-text">Global IPTV Subs</span>
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          We're a small team passionate about making premium digital subscriptions accessible
          to everyone. From streaming platforms to VPN services, we offer affordable plans
          with instant delivery via WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {values.map((v) => (
          <div key={v.title} className="rounded-xl border border-border/50 bg-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <v.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-heading font-bold mb-2">{v.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
