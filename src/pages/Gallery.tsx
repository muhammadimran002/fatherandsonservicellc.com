import { motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import SgGallery from "@/components/SgGallery";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BUSINESS_NAME } from "@/lib/site-config";

const Gallery = () => {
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
            <p className="text-white/70 text-sm uppercase tracking-[0.2em] mb-3">{BUSINESS_NAME}</p>
            <h1 className="font-heading text-4xl md:text-6xl text-white mb-4 tracking-tight font-bold">Project gallery</h1>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
              Real job sites across Jacksonville—tap any photo to open the lightbox.
            </p>
          </motion.div>
        </PageHero>

        <section className="section-padding bg-gradient-to-b from-background to-muted/40">
          <div className="container-max">
            <SgGallery />
            <div className="flex justify-center mt-14">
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

export default Gallery;
