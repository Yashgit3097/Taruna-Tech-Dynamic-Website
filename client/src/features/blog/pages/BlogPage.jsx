import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Search,
  Sparkles,
  Tag,
  User,
  X,
} from 'lucide-react';
import { api, resolveMediaUrl } from '../../../app/api/apiClient';
import { usePageData } from '../../../hooks/usePageData';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import PageLoader from '../../../components/feedback/PageLoader';
import SeoHead from '../../../components/common/SeoHead';
import { Reveal } from '../../../components/ui/Reveal';
import ConsultationModal from '../../../components/feedback/ConsultationModal';

const COLOR_STYLES = {
  purple: {
    pill: 'bg-purple-500/15 text-purple-300 border-purple-400/30',
    banner: 'from-purple-600/30 via-fuchsia-500/15 to-indigo-600/25',
    accent: 'text-purple-300',
  },
  pink: {
    pill: 'bg-pink-500/15 text-pink-300 border-pink-400/30',
    banner: 'from-pink-600/30 via-purple-500/15 to-rose-600/25',
    accent: 'text-pink-300',
  },
  blue: {
    pill: 'bg-blue-500/15 text-blue-300 border-blue-400/30',
    banner: 'from-blue-600/30 via-indigo-500/15 to-cyan-600/25',
    accent: 'text-blue-300',
  },
  cyan: {
    pill: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
    banner: 'from-cyan-600/30 via-sky-500/15 to-blue-600/25',
    accent: 'text-cyan-300',
  },
  amber: {
    pill: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    banner: 'from-amber-600/30 via-orange-500/15 to-yellow-600/25',
    accent: 'text-amber-300',
  },
};

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');
}

export default function BlogPage() {
  const { data, brand, contact, footerServices, loading, error, navigateWithLoader } = usePageData(api.getBlog);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [consultOpen, setConsultOpen] = useState(false);

  const posts = useMemo(() => data?.posts || [], [data]);

  const categories = useMemo(() => {
    const counts = new Map();
    posts.forEach((p) => {
      const cat = p.category || 'General';
      counts.set(cat, (counts.get(cat) || 0) + 1);
    });
    return [
      { name: 'All', count: posts.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [posts]);

  const featuredPost = useMemo(() => {
    if (!posts.length) return null;
    return posts.find((p) => p.isFeatured) || posts[0];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat = activeCategory === 'All' || post.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const inTitle = post.title?.toLowerCase().includes(q);
      const inExcerpt = post.excerpt?.toLowerCase().includes(q);
      const inAuthor = post.authorName?.toLowerCase().includes(q);
      const inTags = Array.isArray(post.tags) && post.tags.some((t) => String(t).toLowerCase().includes(q));
      return inTitle || inExcerpt || inAuthor || inTags;
    });
  }, [posts, activeCategory, search]);

  const gridPosts = useMemo(() => {
    if (activeCategory === 'All' && !search.trim() && featuredPost) {
      return filteredPosts.filter((p) => p.id !== featuredPost.id);
    }
    return filteredPosts;
  }, [filteredPosts, activeCategory, search, featuredPost]);

  if (loading) {
    return <PageLoader />;
  }

  const settings = data?.settings;
  if (error || !settings || !brand) {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center px-6 text-center">
        <div className="glass-card rounded-2xl p-8 max-w-md">
          <h2 className="text-xl font-bold text-white mb-2">Backend Connection Needed</h2>
          <p className="text-sm text-slate-400 mb-4">{error || 'Unable to load blog content.'}</p>
          <Link to="/admin" className="btn-gradient inline-block px-5 py-2.5 rounded-lg text-sm font-semibold text-white">
            Go to Admin Panel
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title="Blog — Taruna Technology | Engineering Insights, ERP & AI"
        description={settings.blogHeroDescription}
        path="/blog"
        keywords="Taruna Technology blog, custom ERP insights, enterprise AI articles, software engineering, cloud architecture"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Taruna Technology Blog',
          description: settings.blogHeroDescription,
          url: `${typeof window !== 'undefined' ? window.location.origin : 'https://tarunatechnology.com'}/blog`,
        }}
      />
      <Navbar settings={brand} onNavigate={navigateWithLoader} />

      <main>
        {/* 1. BLOG HERO SECTION */}
        <section className="relative min-h-[72vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
          {settings.blogHeroBgVideoUrl ? (
            <video
              key={settings.blogHeroBgVideoUrl}
              src={resolveMediaUrl(settings.blogHeroBgVideoUrl)}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-60 brightness-110"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-b from-[#070615]/60 via-[#0b0820]/45 to-[#070615]" />
          <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-purple-600/20 blur-[120px] animate-float-slow pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-pink-600/15 blur-[110px] animate-float-slow pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-semibold tracking-wider text-purple-200 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                {settings.blogHeroBadge}
              </span>

              <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.08] text-white mb-6">
                <span className="block">{settings.blogHeroTitle}</span>
                <span className="block text-gradient">{settings.blogHeroTitleHighlight}</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8">
                {settings.blogHeroDescription}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card">
                  <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                  {posts.length} Published {posts.length === 1 ? 'Article' : 'Articles'}
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card">
                  <Tag className="w-3.5 h-3.5 text-cyan-400" />
                  {Math.max(0, categories.length - 1)} Topics Covered
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2. FEATURED ARTICLE SPOTLIGHT */}
        {featuredPost && activeCategory === 'All' && !search.trim() && (
          <section className="pb-16 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-purple-300 mb-4">
                  <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
                  {settings.blogFeaturedEyebrow}
                </div>

                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="group block glass-card blog-card-interactive rounded-3xl overflow-hidden border border-white/10"
                >
                  <div className="grid lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[340px] overflow-hidden">
                      {featuredPost.coverImageUrl ? (
                        <img
                          src={resolveMediaUrl(featuredPost.coverImageUrl)}
                          alt={featuredPost.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      ) : (
                        <div
                          className={`w-full h-full bg-gradient-to-br ${
                            (COLOR_STYLES[featuredPost.color] || COLOR_STYLES.purple).banner
                          } flex items-center justify-center p-8 relative`}
                        >
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.12),transparent_60%)]" />
                          <div className="relative text-center space-y-3">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform duration-500">
                              <BookOpen className="w-8 h-8 text-white" />
                            </div>
                            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-white/80">
                              {featuredPost.category}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          <span
                            className={`px-3 py-1 rounded-full border font-semibold ${
                              (COLOR_STYLES[featuredPost.color] || COLOR_STYLES.purple).pill
                            }`}
                          >
                            {featuredPost.category}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-slate-400">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatDate(featuredPost.publishedAt)}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-slate-400">
                            <Clock className="w-3.5 h-3.5" />
                            {featuredPost.readTime}
                          </span>
                        </div>

                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white group-hover:text-gradient transition-colors leading-snug">
                          {featuredPost.title}
                        </h2>

                        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                          {featuredPost.excerpt}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/40 to-pink-500/40 border border-white/15 flex items-center justify-center text-xs font-bold text-white">
                            {getInitials(featuredPost.authorName)}
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white">{featuredPost.authorName}</div>
                            <div className="text-xs text-slate-400">{featuredPost.authorRole}</div>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-purple-300 group-hover:text-pink-300 transition-colors">
                          Read Full Article
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            </div>
          </section>
        )}

        {/* 3. FILTER BAR & ARTICLES GRID */}
        <section className="py-12 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div>
                  <span className="text-xs font-bold tracking-[0.22em] uppercase text-purple-400">
                    — {settings.blogSectionEyebrow}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-2">
                    {settings.blogSectionTitle}{' '}
                    <span className="text-gradient">{settings.blogSectionTitleHighlight}</span>
                  </h2>
                </div>

                <div className="relative w-full lg:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search articles, tags, authors..."
                    className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-9 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400 transition-colors"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-2.5 mb-10">
                {categories.map((cat) => {
                  const active = activeCategory === cat.name;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => setActiveCategory(cat.name)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                        active
                          ? 'btn-gradient text-white shadow-lg shadow-purple-500/25'
                          : 'glass-card text-slate-300 hover:text-white hover:border-purple-400/40'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                          active ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-400'
                        }`}
                      >
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {gridPosts.length === 0 && (activeCategory !== 'All' || search.trim()) ? (
              <div className="glass-card rounded-3xl p-12 text-center max-w-lg mx-auto animate-fade-slide-up">
                <BookOpen className="w-10 h-10 text-purple-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">No matching articles found</h3>
                <p className="text-sm text-slate-400 mb-5">
                  Try clearing your search query or switching to another topic category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setActiveCategory('All');
                  }}
                  className="btn-gradient px-5 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div
                key={`${activeCategory}-${search}`}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 animate-fade-slide-up"
              >
                {gridPosts.map((post, idx) => {
                  const theme = COLOR_STYLES[post.color] || COLOR_STYLES.purple;
                  return (
                    <Reveal key={post.id} delay={idx * 70}>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="group glass-card blog-card-interactive rounded-2xl flex flex-col h-full border border-white/10"
                      >
                        <div className="relative h-48 overflow-hidden rounded-t-2xl">
                          {post.coverImageUrl ? (
                            <img
                              src={resolveMediaUrl(post.coverImageUrl)}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                            />
                          ) : (
                            <div
                              className={`w-full h-full bg-gradient-to-br ${theme.banner} flex items-center justify-center p-6 relative`}
                            >
                              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
                                <BookOpen className="w-6 h-6 text-white" />
                              </div>
                            </div>
                          )}
                          <div className="absolute top-3 left-3">
                            <span className={`px-3 py-1 rounded-full border text-[11px] font-semibold backdrop-blur-md ${theme.pill}`}>
                              {post.category}
                            </span>
                          </div>
                        </div>

                        <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                          <div className="space-y-3">
                            <div className="flex items-center gap-3 text-xs text-slate-400">
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                {formatDate(post.publishedAt)}
                              </span>
                              <span>•</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {post.readTime}
                              </span>
                            </div>

                            <h3 className="font-display text-lg font-bold text-white group-hover:text-purple-200 transition-colors leading-snug line-clamp-2">
                              {post.title}
                            </h3>

                            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
                              {post.excerpt}
                            </p>

                            {Array.isArray(post.tags) && post.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {post.tags.slice(0, 3).map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] text-slate-300"
                                  >
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs">
                            <span className="inline-flex items-center gap-1.5 text-slate-300 font-medium">
                              <User className="w-3.5 h-3.5 text-purple-400" />
                              {post.authorName}
                            </span>
                            <span className={`inline-flex items-center gap-1 font-semibold ${theme.accent}`}>
                              Read
                              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 4. CTA SECTION */}
        <section className="pb-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="glass-card rounded-3xl p-8 sm:p-12 text-center border border-purple-500/25 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.16),transparent_70%)] pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
                    {settings.blogCtaTitle}
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
                    {settings.blogCtaSubtitle}
                  </p>
                  <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setConsultOpen(true)}
                      className="btn-gradient px-6 py-3 rounded-xl text-sm font-semibold text-white cursor-pointer"
                    >
                      Get Free Consultation
                    </button>
                    <Link
                      to="/services"
                      className="px-6 py-3 rounded-xl glass-card text-sm font-semibold text-slate-200 hover:text-white"
                    >
                      Explore Services
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer settings={{ ...brand, ...contact }} services={footerServices} onNavigate={navigateWithLoader} />
      <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </div>
  );
}
