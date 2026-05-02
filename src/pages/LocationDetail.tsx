import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { locations } from "@/lib/locations-data";
import { MapPin, CheckCircle, ArrowLeft, Phone, Navigation, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import { PageHero } from "@/components/PageHero";
import { PHONE_DISPLAY, PHONE_E164, SERVICE_AREA_LABEL } from "@/lib/site-config";

const LocationDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = locations.find((l) => l.slug === slug);
  const { openQuoteForm } = useQuoteForm();
  const tel = `tel:${PHONE_E164}`;

  if (!location) {
    return (
      <div className="min-h-screen bg-background">
        <TopBar />
        <Navbar />
        <main className="section-padding">
          <div className="container-max text-center py-20">
            <h1 className="font-heading text-4xl text-foreground mb-4 tracking-wide font-bold">Location not found</h1>
            <Link to="/locations" className="text-primary font-semibold hover:underline">
              ← Back to locations
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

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
            className="mx-auto max-w-3xl"
          >
            <div className="flex items-center justify-center gap-2 text-white/70 text-sm mb-3">
              <MapPin className="h-4 w-4" />
              <span>
                {location.state} · {location.region}
              </span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-4 tracking-tight font-bold">
              {location.name}, {location.state}
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">{location.description}</p>
          </motion.div>
        </PageHero>

        <section className="section-padding section-surface-muted">
          <div className="container-max max-w-4xl">
            <Link
              to="/locations"
              className="inline-flex items-center gap-1 text-primary font-semibold text-sm mb-8 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" /> All locations
            </Link>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {location.highlights.map((h) => (
                <motion.div
                  key={h}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-3 bento-card card-hover-lift"
                >
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium text-sm">{h}</span>
                </motion.div>
              ))}
            </div>

            {location.content.map((p, i) => (
              <p key={i} className="text-foreground/80 leading-relaxed text-base md:text-lg mb-6">
                {p}
              </p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bento-card mt-10 card-hover-lift"
            >
              <h3 className="font-heading text-xl text-foreground mb-4 tracking-wide font-bold flex items-center gap-2">
                <Navigation className="h-5 w-5 text-primary" />
                Nearby context in {location.name}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-3">
                {location.nearbyAreas.map((area) => (
                  <div key={area} className="text-sm py-2 px-3 bg-muted rounded-lg text-foreground text-center font-medium">
                    {area}
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="bento-card text-center mt-10 card-hover-lift">
              <h3 className="font-heading text-2xl text-foreground mb-3 tracking-wide font-bold">
                Need drywall or paint in {location.name}?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                {SERVICE_AREA_LABEL}. Call {PHONE_DISPLAY} or send a note through our estimate form.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" onClick={openQuoteForm} className="gap-2 rounded-xl">
                  Get Free Estimate <ArrowRight className="h-5 w-5" />
                </Button>
                <a href={tel}>
                  <Button size="lg" className="gap-2 rounded-xl shadow-md">
                    <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LocationDetail;
