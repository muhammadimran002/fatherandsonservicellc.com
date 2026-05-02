import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const SHOW_AFTER_PX = 300;

const FloatingBackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed z-[9998] left-4 sm:left-6 bottom-28 sm:bottom-24 md:bottom-8 h-12 w-12 rounded-full border border-primary/30 bg-background/85 text-primary shadow-lg backdrop-blur-md flex items-center justify-center transition hover:-translate-y-0.5 hover:shadow-xl hover:bg-background"
    >
      <ArrowUp className="h-5 w-5" strokeWidth={2.5} />
    </button>
  );
};

export default FloatingBackToTop;
