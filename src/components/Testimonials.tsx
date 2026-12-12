import { Star } from "lucide-react";

const testimonials = [
  { name: "Ahmed K.", text: "Got my Netflix account in under 5 minutes! Great prices and super reliable.", rating: 5 },
  { name: "Sarah M.", text: "I've been using their VPN service for months. Fast, secure, and affordable.", rating: 5 },
  { name: "James L.", text: "Best subscription service I've found. WhatsApp support is always responsive.", rating: 5 },
];

const Testimonials = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl sm:text-4xl font-heading font-bold text-center mb-12">
        What Our <span className="gradient-text">Customers Say</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <div key={t.name} className="rounded-xl border border-border/50 bg-card p-6">
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">"{t.text}"</p>
            <p className="font-heading font-semibold text-foreground">{t.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
