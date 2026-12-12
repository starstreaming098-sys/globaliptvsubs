import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How does the delivery work?", a: "After you place your order via WhatsApp, we'll send you the login credentials within 5-15 minutes. It's instant and hassle-free." },
  { q: "What payment methods do you accept?", a: "We accept various payment methods including bank transfer, mobile payment, and cryptocurrency. Details are shared via WhatsApp." },
  { q: "Is account sharing safe?", a: "Yes! We provide dedicated profiles on shared accounts, ensuring your viewing experience is uninterrupted and private." },
  { q: "What if my account stops working?", a: "We offer full replacement guarantees. Just message us on WhatsApp and we'll resolve it immediately." },
  { q: "Can I get a refund?", a: "Yes, we offer refunds within the first 24 hours if the service doesn't meet your expectations." },
];

const FAQ = () => (
  <section className="py-20 bg-muted/30">
    <div className="container mx-auto px-4 max-w-3xl">
      <h2 className="text-3xl sm:text-4xl font-heading font-bold text-center mb-12">
        Frequently Asked <span className="gradient-text">Questions</span>
      </h2>
      <Accordion type="single" collapsible className="w-full space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="rounded-xl border border-border/50 bg-card px-6">
            <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:no-underline">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQ;
