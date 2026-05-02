import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { services } from "@/lib/services-data";
import { locations } from "@/lib/locations-data";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import { BUSINESS_NAME, LOGO_SRC } from "@/lib/site-config";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", dropdown: "services" as const },
  { label: "Locations", href: "/locations", dropdown: "locations" as const },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

const Navbar = () => {
  const { openQuoteForm } = useQuoteForm();
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileLocationsOpen, setMobileLocationsOpen] = useState(false);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout>>();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const openDropdown = (id: string) => {
    clearTimeout(hoverTimeout.current);
    setActiveDropdown(id);
  };

  const closeDropdown = () => {
    hoverTimeout.current = setTimeout(() => setActiveDropdown(null), 160);
  };

  const mobileMenu = (
    <>
      <div
        className={`fixed inset-0 bg-black/65 z-[998] md:hidden transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      />
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-card z-[999] md:hidden transform transition-transform duration-300 ease-in-out shadow-2xl border-r border-border/90 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <img src={LOGO_SRC} alt={BUSINESS_NAME} className="h-10 w-auto max-w-[200px] object-contain" />
          </Link>
          <button type="button" onClick={() => setOpen(false)} className="p-1 text-foreground/70 hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>
        <ul className="flex flex-col px-4 py-4 gap-1 overflow-y-auto h-[calc(100%-72px)] scrollbar-hide">
          {navLinks.map((link) =>
            link.dropdown === "services" ? (
              <li key={link.href}>
                <div className="flex items-center justify-between py-3">
                  <Link
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="font-heading text-lg tracking-wide text-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="p-1 text-foreground/80"
                  >
                    <ChevronDown className={`h-4 w-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                  </button>
                </div>
                {mobileServicesOpen && (
                  <ul className="pl-3 pb-2 space-y-1">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to={`/services/${s.slug}`}
                          onClick={() => setOpen(false)}
                          className="block py-1.5 text-sm text-foreground/70 hover:text-primary transition-colors"
                        >
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : link.dropdown === "locations" ? (
              <li key={link.href}>
                <div className="flex items-center justify-between py-3">
                  <Link
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="font-heading text-lg tracking-wide text-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileLocationsOpen(!mobileLocationsOpen)}
                    className="p-1 text-foreground/80"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${mobileLocationsOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
                {mobileLocationsOpen && (
                  <ul className="pl-3 pb-2 space-y-1">
                    {locations.map((loc) => (
                      <li key={loc.slug}>
                        <Link
                          to={`/locations/${loc.slug}`}
                          onClick={() => setOpen(false)}
                          className="block py-1.5 text-sm text-foreground/70 hover:text-primary transition-colors"
                        >
                          {loc.name}, {loc.state}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={link.href}>
                <Link
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className="font-heading text-lg tracking-wide text-foreground/80 hover:text-primary transition-colors block py-3"
                >
                  {link.label}
                </Link>
              </li>
            )
          )}
          <li className="pt-4">
            <Button
              variant="default"
              size="sm"
              className="w-full"
              onClick={() => {
                openQuoteForm();
                setOpen(false);
              }}
            >
              Get Free Estimate
            </Button>
          </li>
        </ul>
      </div>
    </>
  );

  return (
    <>
      <nav className="sticky top-0 z-[100] border-b border-border/60 bg-background/75 backdrop-blur-xl shadow-[0_8px_30px_-12px_hsl(var(--primary)/0.2)]">
        <div className="container-max flex items-center justify-between px-4 py-2">
          <Link to="/" className="flex items-center gap-2 min-w-0">
            <img
              src={LOGO_SRC}
              alt={BUSINESS_NAME}
              className="h-11 md:h-12 w-auto max-w-[220px] object-contain shrink-0"
            />
          </Link>
          <ul className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) =>
              link.dropdown ? (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => openDropdown(link.dropdown)}
                  onMouseLeave={closeDropdown}
                >
                  <Link
                    to={link.href}
                    className="nav-link-underline font-heading text-[15px] lg:text-base tracking-wide text-foreground/80 hover:text-primary transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${activeDropdown === link.dropdown ? "rotate-180" : ""}`}
                    />
                  </Link>
                  {activeDropdown === link.dropdown && link.dropdown === "services" && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-[110] w-[min(100vw-2rem,720px)]">
                      <div className="rounded-xl border border-border bg-popover/95 backdrop-blur-xl shadow-2xl p-3 grid grid-cols-2 md:grid-cols-3 gap-1">
                        {services.map((s) => (
                          <Link
                            key={s.slug}
                            to={`/services/${s.slug}`}
                            className="rounded-lg px-2 py-1.5 text-[14px] leading-snug text-popover-foreground hover:bg-primary/10 hover:text-primary transition-colors block"
                            onClick={() => setActiveDropdown(null)}
                          >
                            <span className="font-semibold block">{s.title}</span>
                            <span className="block text-[12px] text-muted-foreground line-clamp-2">{s.subtitle}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                  {activeDropdown === link.dropdown && link.dropdown === "locations" && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-[110] w-[min(100vw-2rem,780px)]">
                      <div className="rounded-xl border border-border bg-popover/95 backdrop-blur-xl shadow-2xl p-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1">
                        {locations.map((loc) => (
                          <Link
                            key={loc.slug}
                            to={`/locations/${loc.slug}`}
                            className="rounded-lg px-2 py-1.5 text-[14px] leading-tight text-popover-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                            onClick={() => setActiveDropdown(null)}
                          >
                            <span className="font-semibold block">
                              {loc.name}, {loc.state}
                            </span>
                            <span className="block text-[12px] text-muted-foreground">{loc.region}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ) : (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="nav-link-underline font-heading text-[15px] lg:text-base tracking-wide text-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )}
            <li className="hidden lg:block pl-2">
              <Button variant="default" size="sm" className="rounded-lg" onClick={openQuoteForm}>
                Get Free Estimate
              </Button>
            </li>
          </ul>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden text-foreground p-2 z-[1000]"
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>
      {createPortal(mobileMenu, document.body)}
    </>
  );
};

export default Navbar;
