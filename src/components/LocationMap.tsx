import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { locations, primaryLocation } from "@/lib/locations-data";
import { Button } from "@/components/ui/button";
import "leaflet/dist/leaflet.css";

const PRIMARY_BLUE = "hsl(221, 83%, 40%)";
const ACCENT_CYAN = "hsl(199, 89%, 48%)";

const LocationMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  useEffect(() => {
    const initMap = async () => {
      const L = await import("leaflet");

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      markersRef.current = {};

      if (!mapRef.current) return;

      const map = L.map(mapRef.current, {
        zoomControl: true,
        scrollWheelZoom: false,
      }).setView([primaryLocation.lat, primaryLocation.lng], 10);

      mapInstanceRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      L.circle([primaryLocation.lat, primaryLocation.lng], {
        radius: 48280,
        color: PRIMARY_BLUE,
        fillColor: PRIMARY_BLUE,
        fillOpacity: 0.07,
        weight: 2,
        dashArray: "8 4",
      }).addTo(map);

      const primaryIcon = L.divIcon({
        className: "custom-marker-primary",
        html: `<div style="background:${PRIMARY_BLUE};width:32px;height:32px;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/></svg>
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const areaIcon = L.divIcon({
        className: "custom-marker-city",
        html: `<div style="background:${ACCENT_CYAN};width:18px;height:18px;border-radius:50%;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.2);"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });

      locations.forEach((loc) => {
        const icon = loc.isPrimary ? primaryIcon : areaIcon;
        const marker = L.marker([loc.lat, loc.lng], { icon })
          .addTo(map)
          .bindPopup(
            `<div style="padding:8px;font-family:system-ui,sans-serif;max-width:220px;">
              <strong style="font-size:14px;">${loc.name}, ${loc.state}</strong>
              <p style="color:#555;font-size:12px;margin:4px 0 0;">${loc.isPrimary ? "Primary service hub" : "Service area"}</p>
            </div>`
          );
        markersRef.current[loc.slug] = marker;
      });
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const flyToLocation = (slug: string | null, lat: number, lng: number, zoom: number) => {
    setActiveSlug(slug);
    mapInstanceRef.current?.flyTo([lat, lng], zoom, { duration: 1 });
    if (slug) {
      setTimeout(() => {
        markersRef.current[slug]?.openPopup();
      }, 900);
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-border shadow-lg bg-card relative z-0">
      <div className="bg-primary px-5 py-3 flex items-center gap-2 relative z-[1]">
        <MapPin className="h-4 w-4 text-primary-foreground" />
        <span className="font-heading font-bold text-primary-foreground text-sm tracking-wide">
          Service Area — 30 mile radius from Jacksonville
        </span>
      </div>

      <div className="flex flex-col lg:flex-row">
        <div className="w-full lg:w-[38%] lg:border-r border-border lg:max-h-[520px] overflow-y-auto scrollbar-hide">
          {locations.map((loc) => (
            <div key={loc.slug} className="border-b border-border">
              <button
                type="button"
                onClick={() => flyToLocation(loc.slug, loc.lat, loc.lng, loc.isPrimary ? 10 : 12)}
                className={`w-full text-left px-5 py-3.5 flex items-center justify-between transition-all ${
                  activeSlug === loc.slug
                    ? "bg-primary/10 border-l-4 border-l-primary"
                    : "hover:bg-muted/50 border-l-4 border-l-transparent"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <MapPin className={`h-4 w-4 shrink-0 ${loc.isPrimary ? "text-primary" : "text-secondary"}`} />
                  <div className="min-w-0">
                    <h4
                      className={`font-heading font-bold text-[14px] tracking-wide truncate ${
                        activeSlug === loc.slug ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {loc.name}, {loc.state}
                    </h4>
                    <p className="text-muted-foreground text-[11px] truncate">{loc.region}</p>
                  </div>
                </div>
                <ChevronRight
                  className={`h-3.5 w-3.5 text-muted-foreground transition-transform shrink-0 ${
                    activeSlug === loc.slug ? "rotate-90" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeSlug === loc.slug && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-3 space-y-2">
                      <p className="text-muted-foreground text-xs leading-relaxed">{loc.description}</p>
                      <Link to={`/locations/${loc.slug}`} onClick={(e) => e.stopPropagation()}>
                        <Button size="sm" className="w-full text-xs shadow-sm">
                          Learn more
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="w-full lg:w-[62%] h-[380px] lg:h-[520px] relative z-0">
          <div ref={mapRef} className="w-full h-full z-0" />
        </div>
      </div>
    </div>
  );
};

export default LocationMap;
