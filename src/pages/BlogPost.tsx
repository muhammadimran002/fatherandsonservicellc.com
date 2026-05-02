import { useParams, Link } from "react-router-dom";
import { ArrowRight, CalendarDays, User, ArrowLeft } from "lucide-react";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/blog-data";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { useQuoteForm } from "@/components/QuoteFormContext";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);
  const { openQuoteForm } = useQuoteForm();

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <TopBar />
        <Navbar />
        <main className="section-padding">
          <div className="container-max text-center py-20">
            <h1 className="font-heading text-4xl text-foreground mb-4 tracking-wide font-bold">Post not found</h1>
            <Link to="/blog" className="text-primary font-semibold hover:underline">
              ← Back to blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Navbar />
      <main>
        <PageHero imageSrc={post.heroImage} alt={post.title}>
          <div className="mx-auto max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-4 tracking-tight font-bold">
              {post.title}
            </h1>
            <div className="flex items-center justify-center gap-4 text-white/75 text-sm">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" /> {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" /> {post.author}
              </span>
            </div>
          </div>
        </PageHero>

        <section className="section-padding section-surface-muted">
          <div className="container-max max-w-3xl">
            <Link to="/blog" className="inline-flex items-center gap-1 text-primary font-semibold text-sm mb-8 hover:underline">
              <ArrowLeft className="h-4 w-4" /> Back to blog
            </Link>
            <article>
              {post.content.map((paragraph, index) => (
                <p key={index} className="text-foreground/80 leading-relaxed text-base md:text-lg mb-6">
                  {paragraph}
                </p>
              ))}
            </article>

            <div className="flex justify-center mt-10">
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

export default BlogPost;
