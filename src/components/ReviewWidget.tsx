import { useEffect } from "react";
import { motion } from "framer-motion";
import { REVIEW_WIDGET_IFRAME_SRC, REVIEW_WIDGET_SCRIPT } from "@/lib/site-config";

const SCRIPT_ID = "reputation-review-widget-script";

const ReviewWidget = () => {
  useEffect(() => {
    if (document.getElementById(SCRIPT_ID)) return;
    const s = document.createElement("script");
    s.id = SCRIPT_ID;
    s.src = REVIEW_WIDGET_SCRIPT;
    s.async = true;
    document.body.appendChild(s);
  }, []);

  return (
    <section className="section-padding section-surface-soft">
      <div className="container-max">
        <div className="text-center mb-8">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            Reviews
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl text-foreground mb-3 tracking-tight font-bold"
          >
            Client <span className="text-gradient-primary">feedback</span>
          </motion.h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            Live reviews powered by our reputation partner—displayed at full width with no artificial height limits.
          </p>
        </div>

        <iframe
          className="lc_reviews_widget"
          src={REVIEW_WIDGET_IFRAME_SRC}
          title="Customer reviews"
          frameBorder={0}
          scrolling="no"
          style={{ minWidth: "100%", width: "100%" }}
        />
      </div>
    </section>
  );
};

export default ReviewWidget;
