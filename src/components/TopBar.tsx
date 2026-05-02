import { Phone, Clock, Mail } from "lucide-react";
import {
  BUSINESS_NAME,
  EMAIL_PRIMARY,
  PHONE_DISPLAY,
  PHONE_E164,
  BUSINESS_HOURS,
} from "@/lib/site-config";

const TopBar = () => {
  const tel = `tel:${PHONE_E164}`;

  return (
    <div className="hidden sm:block bg-accent/95 text-accent-foreground border-b border-white/5">
      <div className="container-max flex flex-col sm:flex-row items-center justify-between px-4 py-2 text-xs sm:text-sm gap-1 sm:gap-0">
        <div className="flex items-center gap-4">
          <a href={`mailto:${EMAIL_PRIMARY}`} className="flex items-center gap-2 hover:text-primary transition-colors">
            <Mail className="h-3.5 w-3.5 text-primary" />
            <span>{EMAIL_PRIMARY}</span>
          </a>
          <div className="hidden md:flex items-center gap-2 text-accent-foreground/85">
            <Clock className="h-3.5 w-3.5 text-primary" />
            <span>{BUSINESS_HOURS}</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden lg:inline text-accent-foreground/60 text-xs">{BUSINESS_NAME}</span>
          <a href={tel} className="flex items-center gap-2 hover:text-primary transition-colors font-semibold">
            <Phone className="h-3.5 w-3.5 text-primary" />
            <span>{PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
