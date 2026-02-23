import React from "react";
import { Navigate, Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { blogPosts } from "../data/mockData";

const BlogDetailPage = () => {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} subtitle={post.excerpt} />

      <section className="pb-24 page-shell">
        <div className="max-w-4xl mx-auto px-6">
          <Reveal>
            <img src={post.cover} alt={post.title} className="w-full rounded-3xl border border-white/10 mb-8" loading="lazy" />
          </Reveal>
          <Reveal>
            <article className="card-lux p-7 md:p-8 space-y-5">
              {post.content.map((line) => (
                <p key={line} className="text-white/70 font-inter leading-relaxed">
                  {line}
                </p>
              ))}
            </article>
          </Reveal>
          <Reveal delay={0.08} className="mt-8">
            <Link to="/blog" className="text-[var(--accent)] text-sm font-inter">
              Back to Blog
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default BlogDetailPage;



