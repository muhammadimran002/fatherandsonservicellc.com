import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { services } from "@/lib/services-data";
import { ArrowRight, Paintbrush, Home, Droplets, Bath, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import { BUSINESS_NAME } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const serviceIcons = [Layers, Layers, Paintbrush, Bath, Home, Droplets];

const learnMoreButtonClass = cn(
  "mt-auto h-10 w-full gap-2 rounded-xl border-2 border-secondary/40 bg-background px-4 py-2 font-semibold text-foreground shadow-none",
  "hover:border-secondary hover:bg-secondary hover:text-secondary-foreground",
);

const Services = () => {
  const { openQuoteForm } = useQuoteForm();

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Navbar />
      <main>
        <PageHero>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mb-3 font-heading text-5xl font-bold tracking-tight text-white md:text-6xl">Our services</h1>
            <p className="mx-auto max-w-2xl text-lg text-white/80">
              Drywall, finishing, interior &amp; exterior paint, bathroom remodeling, flooring, and pressure washing.
            </p>
          </motion.div>
        </PageHero>

        <section className="section-padding section-surface-muted">
          <div className="container-max">
            <div className="flex justify-center">
              <div className="grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((s, i) => {
                  const Icon = serviceIcons[i] ?? Home;
                  return (
                    <motion.div
                      key={s.slug}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06, duration: 0.5 }}
                      className="flex w-full"
                    >
                      <div className="group relative flex min-h-[460px] w-full flex-col overflow-hidden rounded-2xl border border-border bg-card card-hover-lift">
                        <Link
                          to={`/services/${s.slug}`}
                          className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden"
                        >
                          <img
                            src={s.image}
                            alt={`${s.title} — ${s.subtitle}`}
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
                              {s.price}
                            </span>
                          </div>
                        </Link>

                        <div className="flex flex-1 flex-col p-6">
                          <h3 className="mb-2 font-heading text-2xl font-bold tracking-tight text-foreground">{s.title}</h3>
                          <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">{s.subtitle}</p>
                          <Button asChild variant="outline" className={learnMoreButtonClass}>
                            <Link to={`/services/${s.slug}`}>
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

            <div className="mt-14 flex justify-center">
              <Button size="lg" onClick={openQuoteForm} className="gap-2 rounded-xl px-8">
                Get Free Estimate <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
