import { cn } from "@/lib/utils";
import { HOME_HERO_IMAGE } from "@/lib/gallery-data";
import { BUSINESS_NAME, SERVICE_AREA_LABEL } from "@/lib/site-config";

export type PageHeroAlign = "center" | "bottom";

interface PageHeroProps {
  children: React.ReactNode;
  align?: PageHeroAlign;
  /** When set (e.g. service or blog detail hero), replaces {@link HOME_HERO_IMAGE}. */
  imageSrc?: string;
  alt?: string;
  className?: string;
}

export function PageHero({ children, align = "center", imageSrc, alt, className }: PageHeroProps) {
  const defaultAlt = `${BUSINESS_NAME} — remodeling across ${SERVICE_AREA_LABEL}`;
  const src = imageSrc ?? HOME_HERO_IMAGE;

  return (
    <section
      className={cn(
        "relative overflow-hidden",
        align === "center" && "h-[40vh] min-h-[280px] md:h-[50vh]",
        align === "bottom" && "flex min-h-[360px] h-[50vh] flex-col justify-end",
        className,
      )}
    >
      <img
        src={src}
        alt={alt ?? defaultAlt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 hero-overlay" />
      <div
        className={cn(
          "relative z-10 w-full",
          align === "center" && "flex h-full items-center justify-center px-4 text-center",
          align === "bottom" && "px-4 pb-10 md:pb-14",
        )}
      >
        {align === "bottom" ? (
          <div className="container-max w-full text-left text-white">{children}</div>
        ) : (
          children
        )}
      </div>
    </section>
  );
}
