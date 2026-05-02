import { Link } from "react-router-dom";
import { Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import {
  BUSINESS_NAME,
  EMAIL_PRIMARY,
  EIN,
  LOGO_SRC,
  OWNER_NAME,
  PHONE_DISPLAY,
  PHONE_E164,
  PRESSURE_WASH_PROMO,
  BUSINESS_HOURS,
  REFERRAL_OFFER_LINE,
  SERVICE_AREA_LABEL,
} from "@/lib/site-config";

const Footer = () => {
  const { openQuoteForm } = useQuoteForm();
  const tel = `tel:${PHONE_E164}`;

  return (
    <footer className="text-accent-foreground relative overflow-hidden border-t border-white/5">
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(165deg, hsl(222 47% 12%) 0%, hsl(221 83% 22%) 42%, hsl(222 47% 8%) 100%)",
        }}
      />
      <div className="absolute inset-0 gradient-mesh opacity-25 z-0" />

      <div className="relative z-10 border-y border-border/60 bg-card/95 backdrop-blur-sm">
        <div className="container-max px-4 py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl md:text-3xl text-foreground font-bold tracking-tight">
                Ready for a spotless finish?
              </h3>
              <p className="text-muted-foreground text-sm mt-1 max-w-xl">
                {REFERRAL_OFFER_LINE} {PRESSURE_WASH_PROMO}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Button size="lg" onClick={openQuoteForm} className="gap-2 rounded-xl font-bold shadow-md">
                Get Free Estimate <ArrowRight className="h-5 w-5" />
              </Button>
              <a href={tel} className="w-full sm:w-auto">
                <Button size="lg" className="gap-2 rounded-xl font-bold shadow-md w-full">
                  <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-max section-padding relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="mb-4 inline-flex rounded-xl bg-white p-4 shadow-lg shadow-black/20 ring-1 ring-black/5">
              <img src={LOGO_SRC} alt={BUSINESS_NAME} className="h-14 w-auto max-w-[220px] object-contain" />
            </div>
            <p className="text-accent-foreground/70 text-sm leading-relaxed">
              {BUSINESS_NAME} serves {SERVICE_AREA_LABEL} with drywall, paint, bathroom remodeling, flooring, and
              pressure washing. Owner: {OWNER_NAME}.
            </p>
            <div className="mt-4 bg-white/5 border border-white/10 rounded-xl px-4 py-3 backdrop-blur-sm">
              <p className="text-secondary font-semibold text-sm">{PRESSURE_WASH_PROMO}</p>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg tracking-tight mb-4 text-accent-foreground/90 font-bold">Quick links</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Services", to: "/services" },
                { label: "Locations", to: "/locations" },
                { label: "Gallery", to: "/gallery" },
                { label: "Blog", to: "/blog" },
                { label: "About", to: "/about" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="footer-link-underline text-accent-foreground/65 hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg tracking-tight mb-4 text-accent-foreground/90 font-bold">Contact</h4>
            <ul className="space-y-3 text-sm text-accent-foreground/70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a href={tel} className="hover:text-primary transition-colors">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a href={`mailto:${EMAIL_PRIMARY}`} className="hover:text-primary transition-colors break-all">
                  {EMAIL_PRIMARY}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg tracking-tight mb-4 text-accent-foreground/90 font-bold">Hours</h4>
            <ul className="space-y-2 text-sm text-accent-foreground/70">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                {BUSINESS_HOURS}
              </li>
            </ul>
            <p className="mt-4 text-accent-foreground/45 text-xs leading-relaxed">
              EIN {EIN} · {SERVICE_AREA_LABEL}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-accent-foreground/45 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
          </p>
          <span className="text-accent-foreground/45 text-xs">{OWNER_NAME}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
