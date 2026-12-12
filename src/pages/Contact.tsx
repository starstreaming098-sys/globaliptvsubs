import { useState } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { useToast } from "@/hooks/use-toast";

const email = "globaliptvsubs@gmail.com";

const Contact = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waMessage = `Hi, my name is ${name}. ${message}`;
    window.open(getWhatsAppUrl(waMessage), "_blank");
    toast({ title: "Opening WhatsApp...", description: "Your message is ready to send!" });
  };

  return (
    <section className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-heading font-bold mb-4">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-muted-foreground">
            Have questions? Email us, chat on WhatsApp, or fill out the form below.
          </p>
        </div>

        <a href={`mailto:${email}`} className="mb-10 flex items-center justify-center gap-3 rounded-xl border border-border/50 bg-card p-6 transition-colors hover:border-primary/50">
          <Mail className="h-6 w-6 text-primary" />
          <span className="font-heading text-lg font-bold">{email}</span>
        </a>

        {/* WhatsApp CTA */}
        <div className="rounded-xl border border-border/50 bg-card p-8 text-center mb-10">
          <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
          <h2 className="text-xl font-heading font-bold mb-2">Chat with us on WhatsApp</h2>
          <p className="text-sm text-muted-foreground mb-6">Fastest way to get a response. We typically reply within 5 minutes.</p>
          <a href={getWhatsAppUrl("Hi, I have a question about your services")} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-[#25D366] text-primary-foreground font-semibold hover:bg-[#20BD5A] gap-2">
              <MessageCircle className="h-5 w-5" />
              Start WhatsApp Chat
            </Button>
          </a>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="rounded-xl border border-border/50 bg-card p-8 space-y-6">
          <h2 className="text-xl font-heading font-bold">Send a Message</h2>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Your Name</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              className="bg-muted border-border"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Message</label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help you?"
              required
              rows={4}
              className="bg-muted border-border"
            />
          </div>
          <Button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold gap-2">
            <Send className="h-4 w-4" />
            Send via WhatsApp
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
