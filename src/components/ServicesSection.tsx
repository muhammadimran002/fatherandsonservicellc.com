import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { services } from "@/lib/services-data";
import { ArrowRight, Paintbrush, Home, Droplets, Bath, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import { SERVICE_AREA_LABEL } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const serviceIcons = [Layers, Layers, Paintbrush, Bath, Home, Droplets];

const learnMoreButtonClass = cn(
  "mt-auto h-10 w-full gap-2 rounded-xl border-2 border-secondary/40 bg-background px-4 py-2 font-semibold text-foreground shadow-none",
  "hover:border-secondary hover:bg-secondary hover:text-secondary-foreground",
);

const ServicesSection = () => {
  const { openQuoteForm } = useQuoteForm();

  return (
    <section id="services" className="relative -mt-px section-padding section-surface-soft">
      <div className="container-max">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            What we offer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 tracking-tight font-bold"
          >
            Remodel-ready <span className="text-gradient-primary">services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto text-lg"
          >
            One call covers drywall through exterior washing across {SERVICE_AREA_LABEL}.
          </motion.p>
        </div>

        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
            {services.map((service, i) => {
              const Icon = serviceIcons[i] ?? Home;
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="w-full flex"
                >
                  <div className="group relative flex w-full min-h-[460px] flex-col overflow-hidden rounded-2xl border border-border bg-card card-hover-lift">
                    <Link
                      to={`/services/${service.slug}`}
                      className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden"
                    >
                      <img
                        src={service.image}
                        alt={`${service.title} — ${service.subtitle}`}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 overlay-gradient" />

                      <div className="absolute left-4 top-4 z-10">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/90 backdrop-blur-sm">
                          <Icon className="h-6 w-6 text-primary-foreground" />
                        </div>
                      </div>

                      <div className="absolute right-4 top-4 z-10">
                        <span className="inline-block rounded-full bg-secondary px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-secondary-foreground shadow-md">
                          {service.price}
                        </span>
                      </div>
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="mb-2 font-heading text-2xl font-bold tracking-tight text-foreground">{service.title}</h3>
                      <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">{service.subtitle}</p>
                      <Button asChild variant="outline" className={learnMoreButtonClass}>
                        <Link to={`/services/${service.slug}`}>
                          Learn More <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Button size="lg" onClick={openQuoteForm} className="gap-2 rounded-xl px-8">
            Get Free Estimate <ArrowRight className="h-5 w-5" />
          </Button>
          <Button asChild size="lg" variant="outline" className="gap-2 rounded-xl px-8">
            <Link to="/services">
              View all services <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
