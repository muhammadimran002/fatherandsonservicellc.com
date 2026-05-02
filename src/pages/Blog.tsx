import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/blog-data";
import { CalendarDays, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import { PageHero } from "@/components/PageHero";
import { BUSINESS_NAME } from "@/lib/site-config";

const Blog = () => {
  const { openQuoteForm } = useQuoteForm();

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
            <p className="text-white/70 text-xs uppercase tracking-[0.25em] mb-3">{BUSINESS_NAME}</p>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white mb-4 tracking-tight font-bold">
              Remodeling insights
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
              Practical guidance for Jacksonville homeowners—no fluff, no stock photography in articles.
            </p>
          </motion.div>
        </PageHero>

        <section className="section-padding section-surface-soft">
          <div className="container-max">
            <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
              {blogPosts.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="flex w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group bg-card rounded-2xl overflow-hidden border border-border card-hover-lift flex flex-col w-full h-full min-h-[460px]"
                  >
                    <div className="aspect-[16/10] overflow-hidden shrink-0">
                      <img
                        src={post.cardImage}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-2 text-muted-foreground text-xs mb-3">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {post.date}
                      </div>
                      <h2 className="font-heading text-xl text-foreground mb-2 group-hover:text-primary transition-colors tracking-tight line-clamp-2 font-bold">
                        {post.title}
                      </h2>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3 flex-1">{post.excerpt}</p>
                      <span className="inline-flex items-center gap-1 text-primary font-semibold text-sm mt-auto">
                        Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center mt-14">
              <Button size="lg" onClick={openQuoteForm} className="gap-2 rounded-xl">
                Get Free Estimate <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
