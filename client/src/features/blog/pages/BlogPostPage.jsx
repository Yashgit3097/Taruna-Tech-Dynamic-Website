import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Check, Clock, Share2 } from 'lucide-react';
import { api, resolveMediaUrl } from '../../../app/api/apiClient';
import { usePageData } from '../../../hooks/usePageData';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import PageLoader from '../../../components/feedback/PageLoader';
import SeoHead from '../../../components/common/SeoHead';
import { Reveal } from '../../../components/ui/Reveal';
import BlogContentRenderer from '../components/BlogContentRenderer';

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const fetcher = useCallback(() => api.getBlogPost(slug), [slug]);
  const { data, brand, contact, footerServices, loading, error, navigateWithLoader } = usePageData(fetcher);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  if (loading) {
    return <PageLoader />;
  }

  const post = data?.post;
  const related = data?.related || [];

  if (error || !post || !brand) {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center px-6 text-center">
        <div className="glass-card rounded-2xl p-8 max-w-md space-y-4">
          <BookOpen className="w-10 h-10 text-purple-400 mx-auto" />
          <h2 className="text-xl font-bold text-white">Article Not Found</h2>
          <p className="text-sm text-slate-400">{error || 'This article may have been moved or unpublished.'}</p>
          <Link to="/blog" className="btn-gradient inline-block px-5 py-2.5 rounded-lg text-sm font-semibold text-white">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const coverImg = post?.coverImageUrl ? resolveMediaUrl(post.coverImageUrl) : '';
  const blogKeywords =
    post?.seoKeywords ||
    [post?.category, ...(Array.isArray(post?.tags) ? post.tags : []), 'Taruna Technology'].filter(Boolean).join(', ');
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://tarunatechnology.com';
  const blogStructuredData = post
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.seoTitle || post.title,
          description: post.seoDescription || post.excerpt,
          image: coverImg || undefined,
          datePublished: post.publishedAt || post.createdAt,
          dateModified: post.updatedAt || post.publishedAt,
          author: {
            '@type': 'Person',
            name: post.authorName || 'Taruna Editorial',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Taruna Technology',
            url: origin,
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${origin}/blog/${post.slug}`,
          },
          keywords: blogKeywords,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
            { '@type': 'ListItem', position: 3, name: post.title, item: `${origin}/blog/${post.slug}` },
          ],
        },
      ]
    : null;

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title={post.seoTitle || `${post.title} — Taruna Technology Blog`}
        description={post.seoDescription || post.excerpt}
        path={`/blog/${post.slug}`}
        image={coverImg}
        type="article"
        keywords={blogKeywords}
        author={post.authorName}
        publishedTime={post.publishedAt}
        structuredData={blogStructuredData}
      />

      {/* Top Reading Progress Bar */}
      <div className="fixed top-20 left-0 right-0 h-1 bg-white/5 z-30">
        <div
          className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <Navbar settings={brand} onNavigate={navigateWithLoader} />

      <main className="pt-28 pb-24">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white glass-card px-4 py-2 rounded-full"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to All Articles
              </Link>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white glass-card px-4 py-2 rounded-full cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-purple-400" />}
                {copied ? 'Link Copied!' : 'Share Article'}
              </button>
            </div>

            <div className="space-y-5 mb-10">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 font-semibold">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(post.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-[1.12]">
                {post.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{post.excerpt}</p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/40 to-pink-500/40 border border-white/15 flex items-center justify-center text-xs font-bold text-white">
                    {(post.authorName || 'T')
                      .split(' ')
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((n) => n[0].toUpperCase())
                      .join('')}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{post.authorName}</div>
                    <div className="text-xs text-slate-400">{post.authorRole}</div>
                  </div>
                </div>

                {Array.isArray(post.tags) && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {post.coverImageUrl && (
              <div className="mb-10 rounded-3xl overflow-hidden glass-card border border-white/10 max-h-[460px]">
                <img
                  src={resolveMediaUrl(post.coverImageUrl)}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="glass-card rounded-3xl p-7 sm:p-11 border border-white/10">
              <BlogContentRenderer content={post.content} />
            </div>
          </Reveal>

          {related.length > 0 && (
            <section className="mt-20">
              <Reveal>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-2xl font-extrabold text-white">Continue Reading</h2>
                  <Link to="/blog" className="text-xs font-semibold text-purple-300 hover:text-white inline-flex items-center gap-1">
                    All Articles <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      to={`/blog/${item.slug}`}
                      className="group glass-card blog-card-interactive rounded-2xl p-5 flex flex-col justify-between space-y-4 border border-white/10"
                    >
                      <div className="space-y-2.5">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-400/25 text-[11px] font-semibold text-purple-300">
                          {item.category}
                        </span>
                        <h3 className="font-display text-base font-bold text-white group-hover:text-purple-200 transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-400 line-clamp-2">{item.excerpt}</p>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-3 border-t border-white/10">
                        <span>{item.readTime}</span>
                        <span className="text-purple-300 inline-flex items-center gap-1 font-semibold">
                          Read <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </Reveal>
            </section>
          )}
        </article>
      </main>

      <Footer settings={{ ...brand, ...contact }} services={footerServices} onNavigate={navigateWithLoader} />
    </div>
  );
}
