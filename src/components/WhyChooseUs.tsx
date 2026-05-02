import { motion } from "framer-motion";
import { Shield, DollarSign, Users, Zap, Award, Clock } from "lucide-react";

const FOOTER_GRADIENT_BG = {
  background:
    "linear-gradient(165deg, hsl(222 47% 12%) 0%, hsl(221 83% 22%) 42%, hsl(222 47% 8%) 100%)",
} as const;

const reasons = [
  {
    icon: Shield,
    title: "Clean, protected jobsites",
    desc: "Floors, furniture, and adjacent rooms stay shielded while we sand, spray, or cut.",
    accent: "primary" as const,
  },
  {
    icon: Clock,
    title: "24-hour availability",
    desc: "Call when it fits your shift—we answer around the clock for urgent timelines.",
    accent: "primary" as const,
  },
  {
    icon: DollarSign,
    title: "Transparent estimates",
    desc: "Scope is spelled out before we mobilize so allowances and upgrades are predictable.",
    accent: "secondary" as const,
  },
  {
    icon: Zap,
    title: "Trades under one roof",
    desc: "Drywall, paint, bath, floors, and washing sequenced by crews who know each other’s work.",
    accent: "primary" as const,
  },
  {
    icon: Award,
    title: "Finish-first standards",
    desc: "We sand, sight-check, and re-touch under raking light—especially before deep sheens.",
    accent: "secondary" as const,
  },
  {
    icon: Users,
    title: "Local, referral-driven",
    desc: "Most of our calendar comes from neighbors. We protect that trust on every punch list.",
    accent: "primary" as const,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding relative overflow-hidden text-accent-foreground border-t border-white/5">
      <div className="absolute inset-0 z-0" style={FOOTER_GRADIENT_BG} />
      <div className="absolute inset-0 gradient-mesh opacity-25 z-0 pointer-events-none" />

      <div className="container-max relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            Why families hire us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl text-accent-foreground mb-4 tracking-tight font-bold"
          >
            Craft, clarity &amp; <span className="text-gradient-primary">care</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-accent-foreground/70 max-w-xl mx-auto text-lg"
          >
            Father &amp; Son Service LLC blends old-school pride with modern scheduling so your home feels composed, not chaotic.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className={`flex flex-col h-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm card-hover-lift ${
                i === 0 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="px-6 pt-6">
                <div
                  className={`inline-flex items-center justify-center h-14 w-14 rounded-2xl mb-0 ${
                    reason.accent === "secondary"
                      ? "bg-secondary/15 text-secondary"
                      : "bg-primary/20 text-primary"
                  }`}
                >
                  <reason.icon className="h-7 w-7" />
                </div>
              </div>

              <div className="flex flex-col flex-1 p-6">
                <h3 className="font-heading text-2xl text-accent-foreground mb-2 tracking-tight font-bold">{reason.title}</h3>
                <p className="text-accent-foreground/65 text-sm leading-relaxed mb-5 flex-1">{reason.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
