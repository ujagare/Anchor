import React from "react";
import { Link } from "react-router-dom";
import { Calendar, Clock3, MapPin } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { blogPosts } from "../data/mockData";

const BlogPage = () => {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Event Hosting Insights"
        subtitle="Practical guides on wedding anchoring, corporate emcee planning, and crowd engagement strategies."
      />

      <section className="pb-24 page-shell">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="card-lux p-6 md:p-8 mb-8 grid md:grid-cols-3 gap-4 text-sm font-inter text-white/75">
              <p className="flex items-center gap-2"><Clock3 size={15} className="text-[#d4a574]" /> Actionable, no-fluff planning formats</p>
              <p className="flex items-center gap-2"><MapPin size={15} className="text-[#d4a574]" /> Audience-first suggestions for Indian events</p>
              <p className="flex items-center gap-2"><Calendar size={15} className="text-[#d4a574]" /> Updated regularly with current event trends</p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.08}>
                <article className="card-lux h-full overflow-hidden flex flex-col">
                  <img src={post.cover} alt={post.title} className="h-48 w-full object-cover" loading="lazy" />
                  <div className="p-6 flex flex-col gap-3 grow">
                    <p className="text-[var(--accent)] text-xs uppercase tracking-[0.25em] font-inter">{post.category}</p>
                    <h2 className="text-xl font-playfair text-white leading-snug">{post.title}</h2>
                    <p className="text-white/60 text-sm font-inter leading-relaxed grow">{post.excerpt}</p>
                    <p className="text-white/45 text-xs font-inter flex items-center gap-2"><Calendar size={12} /> {post.date}</p>
                    <Link to={`/blog/${post.slug}`} className="text-[var(--accent)] text-sm font-inter">Read Article</Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPage;
