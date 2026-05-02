import { motion } from "framer-motion";
import { Star, Shield, CheckCircle, Phone, Sparkles, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import WebsiteFormEmbed from "@/components/WebsiteFormEmbed";
import { HOME_HERO_IMAGE } from "@/lib/gallery-data";
import {
  BUSINESS_NAME,
  PHONE_DISPLAY,
  PHONE_E164,
  PRESSURE_WASH_PROMO,
  REFERRAL_OFFER_LINE,
  SERVICE_AREA_LABEL,
} from "@/lib/site-config";

const badges = [
  { icon: Shield, label: "Licensed & insured workflow" },
  { icon: Star, label: "Finish-ready drywall & paint" },
  { icon: Hammer, label: "Bath, floor & exterior crews" },
  { icon: CheckCircle, label: "24-hour scheduling" },
];

const stats = [
  { value: "30", label: "Mile service radius", suffix: "+" },
  { value: "6", label: "Core trades in-house", suffix: "" },
  { value: "24", label: "Hours a day", suffix: "/7" },
];

const HeroSection = () => {
  const { openQuoteForm } = useQuoteForm();
  const tel = `tel:${PHONE_E164}`;

  return (
    <section
      id="home"
      className="relative min-h-[min(100svh,920px)] flex items-center overflow-hidden pb-20 md:pb-24"
    >
      <img
        src={HOME_HERO_IMAGE}
        alt={`${BUSINESS_NAME} project showcase in ${SERVICE_AREA_LABEL}`}
        className="absolute inset-0 w-full h-full object-cover scale-105"
        loading="eager"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 bg-gradient-to-tr from-[hsl(222_47%_6%/0.75)] via-[hsl(221_83%_22%/0.35)] to-transparent" />
      <div className="absolute inset-0 gradient-mesh opacity-40" />

      <motion.div
        className="absolute top-24 right-10 w-80 h-80 rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.45), transparent 70%)" }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 container-max px-4 pt-28 md:pt-32 pb-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-semibold px-5 py-2 rounded-full mb-6"
              >
                <Sparkles className="h-4 w-4 text-secondary" />
                {SERVICE_AREA_LABEL}
              </motion.div>

              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] mb-5 tracking-tight font-bold drop-shadow-sm">
                Premium drywall, paint &amp; remodeling for{" "}
                <span className="text-gradient-primary bg-clip-text text-transparent [background-image:linear-gradient(135deg,#fff,hsl(var(--secondary)))]">
                  Jacksonville homes
                </span>
              </h1>
              <p className="text-white/80 text-lg md:text-xl mb-8 leading-relaxed max-w-xl">
                {BUSINESS_NAME} delivers finish-quality interiors, bathroom updates, flooring, and pressure washing
                with clear estimates and respectful crews.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <Button
                  size="lg"
                  onClick={openQuoteForm}
                  className="text-base gap-2 px-8 py-6 text-lg rounded-xl shadow-lg"
                >
                  Get Free Estimate
                </Button>
                <Button size="lg" asChild className="text-base gap-2 px-8 py-6 text-lg rounded-xl shadow-lg">
                  <a href={tel}>
                    <Phone className="h-5 w-5" /> {PHONE_DISPLAY}
                  </a>
                </Button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="glass-card rounded-xl px-5 py-3 inline-flex flex-col sm:flex-row sm:items-center gap-2 max-w-xl"
              >
                <span className="text-white/90 font-semibold text-sm">{REFERRAL_OFFER_LINE}</span>
                <span className="hidden sm:inline text-white/30">|</span>
                <span className="text-secondary font-bold text-sm">{PRESSURE_WASH_PROMO}</span>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.65 }}
            className="lg:col-span-5 w-full"
          >
            <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-1">
              <WebsiteFormEmbed />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="mt-14 glass-card rounded-2xl p-6 md:p-8 gradient-border"
        >
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="flex flex-wrap gap-8 justify-center md:justify-start">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75 + i * 0.12, duration: 0.45 }}
                  className="text-center md:text-left"
                >
                  <div className="font-heading text-3xl md:text-4xl text-white tracking-wide font-bold">
                    {stat.value}
                    <span className="text-secondary">{stat.suffix}</span>
                  </div>
                  <div className="text-white/55 text-xs font-medium uppercase tracking-wider mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 justify-center">
              {badges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 max-w-[200px]">
                  <div className="h-9 w-9 rounded-lg bg-primary/25 flex items-center justify-center shrink-0 border border-white/10">
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-white/75 text-xs font-medium leading-snug">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute -bottom-px left-0 right-0 h-14 md:h-16 leading-none z-20">
        <svg
          viewBox="0 0 1440 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-full"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M0 32C240 64 480 64 720 32C960 0 1200 0 1440 32V64H0V32Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
