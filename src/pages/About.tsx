import { motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle, Users, Award, Heart } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BUSINESS_NAME, OWNER_NAME, SERVICE_AREA_LABEL } from "@/lib/site-config";

const About = () => {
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
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white mb-4 tracking-tight font-bold">
              About {BUSINESS_NAME}
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
              Led by {OWNER_NAME} — drywall, paint, baths, floors, and washing across {SERVICE_AREA_LABEL}.
            </p>
          </motion.div>
        </PageHero>

        <section className="section-padding section-surface-soft">
          <div className="container-max max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-6 tracking-tight font-bold">Our story</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                {BUSINESS_NAME} started as a father-and-son answer to inconsistent subcontractor handoffs. Today we still run
                projects the same way: protect the home, sequence trades thoughtfully, and leave surfaces ready for real life—not
                just photos.
              </p>
              <p className="text-foreground/80 leading-relaxed mb-4">
                Jacksonville&apos;s humidity and storm cycles punish shortcuts. We choose fasteners, compounds, primers, and wash
                methods that hold up after the crew drives away.
              </p>
              <p className="text-foreground/80 leading-relaxed mb-6">
                Whether you need a fast rental turnover, a spa-like bathroom, or a full exterior refresh, you get direct
                communication with {OWNER_NAME} and crews who treat your neighbors respectfully.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section-padding bg-muted/40">
          <div className="container-max">
            <h2 className="font-heading text-4xl md:text-5xl text-foreground text-center mb-12 tracking-tight font-bold">
              What guides us
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: CheckCircle,
                  title: "Accountability",
                  desc: "If something misses spec, we document it, fix it, and show you the correction.",
                },
                {
                  icon: Users,
                  title: "Family-first scheduling",
                  desc: "We phase work so kitchens, baths, and bedrooms return to service quickly.",
                },
                {
                  icon: Award,
                  title: "Finish pride",
                  desc: "Drywall and paint are judged under real light—we plan for that moment.",
                },
                {
                  icon: Heart,
                  title: "Community",
                  desc: "Referrals built this business; we protect that trust on every job.",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="bento-card text-center card-hover-lift h-full flex flex-col"
                >
                  <item.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                  <h3 className="font-heading text-xl text-foreground mb-2 tracking-tight font-bold">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-max">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bento-card card-hover-lift"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl text-foreground tracking-tight font-bold">Mission</h3>
                </div>
                <p className="text-foreground/80 leading-relaxed">
                  Deliver luxury-level finishes with contractor-grade communication—so homeowners always know what happens next.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="bento-card card-hover-lift"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Heart className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl text-foreground tracking-tight font-bold">Vision</h3>
                </div>
                <p className="text-foreground/80 leading-relaxed">
                  Become Jacksonville&apos;s most referred remodeling partner by honoring timelines, jobsite cleanliness, and
                  honest scopes.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
