import { MessageCircle, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const ResellerBanner = () => (
  <section className="py-16">
    <div className="container mx-auto px-4">
      <div className="glass-card relative overflow-hidden rounded-3xl p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-secondary/30 blur-[100px]" />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-start gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Users className="h-7 w-7" />
            </div>
            <div>
              <h2 className="mb-2 text-2xl font-heading font-extrabold sm:text-3xl">
                Unbeatable rates for <span className="text-primary">Resellers</span> & <span className="text-secondary">Mini Admins</span>
              </h2>
              <p className="max-w-xl text-muted-foreground">Start your own IPTV & OTT business. Get panels and credits for every server at the best wholesale prices.</p>
            </div>
          </div>
          <a href={getWhatsAppUrl("Hi, I'm interested in becoming a reseller / mini admin")} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="gap-2 bg-primary px-8 font-bold uppercase tracking-wide text-primary-foreground hover:bg-primary/90">
              <MessageCircle className="h-5 w-5" /> Become a Reseller
            </Button>
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default ResellerBanner;
