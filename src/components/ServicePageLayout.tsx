import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import type { ServiceData } from "@/lib/services-data";
import { useQuoteForm } from "@/components/QuoteFormContext";
import { PHONE_DISPLAY, PHONE_E164, PRESSURE_WASH_PROMO, REFERRAL_OFFER_LINE } from "@/lib/site-config";

interface Props {
  service: ServiceData;
}

const ServicePageLayout = ({ service }: Props) => {
  const { openQuoteForm } = useQuoteForm();
  const tel = `tel:${PHONE_E164}`;

  return (
    <>
      <PageHero
        align="bottom"
        imageSrc={service.image}
        alt={`${service.title} — ${service.subtitle}`}
      >
        <Link
          to="/services"
          className="mb-4 inline-flex items-center gap-1 text-sm text-white/80 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> All services
        </Link>
        <h1 className="mb-2 font-heading text-4xl font-bold tracking-wide text-white md:text-6xl">{service.title}</h1>
        <p className="text-lg text-white/80">{service.subtitle}</p>
        <span className="mt-3 inline-block rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">
          {service.price}
        </span>
      </PageHero>

      <section className="section-padding bg-background/80">
        <div className="container-max grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-foreground/90 text-lg leading-relaxed"
            >
              {service.description}
            </motion.p>

            <div>
              <h2 className="font-heading text-3xl text-foreground mb-6 tracking-wide font-bold">
                Our <span className="text-primary">process</span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.process.map((p, i) => (
                  <motion.div
                    key={p.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="bento-card card-hover-lift"
                  >
                    <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold text-sm mb-3">
                      {i + 1}
                    </span>
                    <h3 className="font-heading text-xl text-foreground mb-1 tracking-wide font-bold">{p.step}</h3>
                    <p className="text-muted-foreground text-sm">{p.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="bento-card card-hover-lift">
              <h3 className="font-heading text-2xl text-foreground mb-4 tracking-wide font-bold">What&apos;s included</h3>
              <ul className="space-y-3">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-foreground/90">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-accent rounded-2xl p-6 text-accent-foreground">
              <h3 className="font-heading text-2xl mb-2 tracking-wide font-bold">Book a walkthrough</h3>
              <p className="text-accent-foreground/80 text-sm mb-4">{REFERRAL_OFFER_LINE}</p>
              <Button variant="default" className="w-full mb-3 gap-2 rounded-xl" onClick={openQuoteForm}>
                Get Free Estimate <ArrowRight className="h-4 w-4" />
              </Button>
              <a href={tel} className="block">
                <Button className="w-full gap-2 rounded-xl shadow-md">
                  <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
                </Button>
              </a>
            </div>

            <div className="bg-primary/10 rounded-2xl p-6 border border-primary/20">
              <h3 className="font-heading text-2xl text-foreground mb-2 tracking-wide font-bold">Current promos</h3>
              <p className="text-foreground/80 text-sm">{PRESSURE_WASH_PROMO}</p>
            </div>
          </aside>
        </div>

        <div className="container-max flex justify-center mt-14">
          <Button size="lg" className="rounded-xl px-10" onClick={openQuoteForm}>
            Get Free Estimate
          </Button>
        </div>
      </section>
    </>
  );
};

export default ServicePageLayout;
