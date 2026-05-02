import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { locations } from "@/lib/locations-data";
import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import LocationMap from "@/components/LocationMap";
import { PageHero } from "@/components/PageHero";
import { SERVICE_AREA_LABEL } from "@/lib/site-config";

const Locations = () => {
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
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white mb-4 tracking-tight font-bold">
              Service locations
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">{SERVICE_AREA_LABEL}</p>
          </motion.div>
        </PageHero>

        <section className="section-padding section-surface-soft">
          <div className="container-max">
            <div className="max-w-6xl mx-auto mb-16 relative z-0">
              <LocationMap />
            </div>

            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-10 tracking-tight font-bold text-center">
              Cities &amp; towns we cover
            </h2>

            <div className="flex justify-center">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
                {locations.map((loc, i) => (
                  <motion.div
                    key={loc.slug}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.45 }}
                    className="flex w-full"
                  >
                    <div className="bento-card card-hover-lift flex flex-col h-full w-full text-center p-8 justify-between">
                      <div>
                        <MapPin className="h-6 w-6 text-primary mx-auto mb-3" />
                        <h3 className="font-heading text-lg text-foreground font-bold mb-2">
                          {loc.name}, {loc.state}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-4">{loc.description}</p>
                      </div>
                      <Link to={`/locations/${loc.slug}`} className="mt-6 block">
                        <Button variant="default" className="w-full rounded-xl">
                          Learn more
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-14">
              <Button size="lg" onClick={openQuoteForm} className="gap-2 rounded-xl">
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

export default Locations;
