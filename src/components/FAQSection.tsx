import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { PHONE_DISPLAY } from "@/lib/site-config";

const faqs = [
  {
    q: "Do you offer free estimates in Jacksonville?",
    a: `Yes. We walk the scope in person or review detailed photos, then email a written estimate. Call ${PHONE_DISPLAY} any time—our team answers 24 hours a day.`,
  },
  {
    q: "Can you handle drywall, paint, and flooring together?",
    a: "That is our preferred workflow. Sequencing trades internally keeps walls protected, shortens downtime, and avoids conflicting schedules between separate contractors.",
  },
  {
    q: "How do you control dust during sanding?",
    a: "We isolate work zones, run negative-air tactics when needed, and protect HVAC returns. Expect daily cleanup so living spaces stay usable whenever possible.",
  },
  {
    q: "Is pressure washing required before exterior paint?",
    a: "Usually yes. Organic growth and chalky pigment must be removed so primer bonds. We soft-wash or pressure-wash per substrate, then confirm dryness before coating.",
  },
  {
    q: "What is included in bathroom remodeling?",
    a: "Scope varies, but we typically cover demo as needed, moisture-smart substrates, drywall finishing, paint, and coordination of fixtures you supply or we source.",
  },
  {
    q: "Do you travel outside Jacksonville city limits?",
    a: "We routinely serve beaches, Clay, and St. Johns communities within about 30 miles. If you are unsure, text your address when you call and we will confirm routing.",
  },
  {
    q: "Are discounts available?",
    a: "We publish a standing 15% savings on pressure washing when mentioned at booking. Referral appreciation may also apply—ask during your estimate.",
  },
  {
    q: "How soon can you start?",
    a: "Lead times shift seasonally. After approval we place you on the calendar with a clear prep checklist so materials and access are ready before crews arrive.",
  },
];

const FAQSection = () => {
  return (
    <section className="section-padding section-surface-soft">
      <div className="container-max max-w-3xl">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 tracking-tight font-bold"
          >
            Questions homeowners <span className="text-gradient-primary">ask</span>
          </motion.h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
            >
              <AccordionItem
                value={`faq-${i}`}
                className="bg-card rounded-xl border border-border px-6 data-[state=open]:shadow-md data-[state=open]:border-primary/25 transition-all"
              >
                <AccordionTrigger className="font-heading text-base md:text-lg tracking-tight text-foreground hover:no-underline py-5 text-left font-semibold">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5 text-left">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
