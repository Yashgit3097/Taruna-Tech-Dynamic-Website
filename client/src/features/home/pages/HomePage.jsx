import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  Mail,
  Phone,
  Send,
  ShieldCheck,
  Star,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import { api, resolveMediaUrl } from '../../../app/api/apiClient';
import { usePageData } from '../../../hooks/usePageData';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import ConsultationModal from '../../../components/feedback/ConsultationModal';
import PageLoader from '../../../components/feedback/PageLoader';
import SeoHead from '../../../components/common/SeoHead';
import { CircuitTMark } from '../../../components/common/BrandLogo';
import TechWheelCarousel from '../../../components/common/TechWheelCarousel';
import { CircuitLines, ParticleConstellation, WireframeGlobe } from '../../../components/ui/BackgroundEffects';
import { CountUpText, Reveal } from '../../../components/ui/Reveal';
import IconResolver from '../../../components/common/IconResolver';

const COLOR_STYLES = {
  purple: {
    bg: 'bg-purple-500/15 text-purple-400',
    link: 'text-purple-400',
    hover: 'hover:border-purple-400/50 hover:shadow-[0_12px_40px_-10px_rgba(168,85,247,0.35)]',
  },
  blue: {
    bg: 'bg-blue-500/15 text-blue-400',
    link: 'text-blue-400',
    hover: 'hover:border-blue-400/50 hover:shadow-[0_12px_40px_-10px_rgba(59,130,246,0.35)]',
  },
  pink: {
    bg: 'bg-pink-500/15 text-pink-400',
    link: 'text-pink-400',
    hover: 'hover:border-pink-400/50 hover:shadow-[0_12px_40px_-10px_rgba(236,72,153,0.35)]',
  },
  emerald: {
    bg: 'bg-emerald-500/15 text-emerald-400',
    link: 'text-emerald-400',
    hover: 'hover:border-emerald-400/50 hover:shadow-[0_12px_40px_-10px_rgba(16,185,129,0.35)]',
  },
  amber: {
    bg: 'bg-amber-500/15 text-amber-400',
    link: 'text-amber-400',
    hover: 'hover:border-amber-400/50 hover:shadow-[0_12px_40px_-10px_rgba(245,158,11,0.35)]',
  },
  cyan: {
    bg: 'bg-cyan-500/15 text-cyan-400',
    link: 'text-cyan-400',
    hover: 'hover:border-cyan-400/50 hover:shadow-[0_12px_40px_-10px_rgba(6,182,212,0.35)]',
  },
  violet: {
    bg: 'bg-violet-500/15 text-violet-400',
    link: 'text-violet-400',
    hover: 'hover:border-violet-400/50 hover:shadow-[0_12px_40px_-10px_rgba(139,92,246,0.35)]',
  },
  sky: {
    bg: 'bg-sky-500/15 text-sky-400',
    link: 'text-sky-400',
    hover: 'hover:border-sky-400/50 hover:shadow-[0_12px_40px_-10px_rgba(14,165,233,0.35)]',
  },
};

export default function Home() {
  const { data, brand, contact, loading, error, navigateWithLoader } = usePageData(api.getHome);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [consultOpen, setConsultOpen] = useState(false);

  // Consultation form state
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', service: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const settings = data?.settings;
  const whyChoose = data?.whyChoose || [];
  const services = data?.services || [];
  const stats = data?.stats || [];
  const countries = data?.countries || [];
  const partners = data?.partners || [];
  const visitorRegions = data?.visitorRegions || [];
  const testimonials = data?.testimonials || [];

  const partnerRow1 = useMemo(() => partners.filter((p) => p.rowGroup !== 2), [partners]);
  const partnerRow2 = useMemo(() => {
    const r2 = partners.filter((p) => p.rowGroup === 2);
    return r2.length > 0 ? r2 : partnerRow1;
  }, [partners, partnerRow1]);

  const visibleTestimonials = useMemo(() => {
    if (testimonials.length === 0) return [];
    const count = Math.min(3, testimonials.length);
    return Array.from({ length: count }, (_, i) => testimonials[(testimonialIdx + i) % testimonials.length]);
  }, [testimonials, testimonialIdx]);

  async function handleConsultationSubmit(e) {
    e.preventDefault();
    setFormError('');
    setSubmitted(false);
    setSubmitting(true);
    try {
      await api.submitConsultation(form);
      setSubmitted(true);
      setForm({ fullName: '', email: '', phone: '', service: '', message: '' });
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <PageLoader />;
  }

  if (error || !settings || !brand) {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center px-6 text-center">
        <div className="glass-card rounded-2xl p-8 max-w-md">
          <h2 className="text-xl font-bold text-white mb-2">Backend Connection Needed</h2>
          <p className="text-sm text-slate-400 mb-4">
            {error || 'Site content is not initialized yet. Please ensure PostgreSQL is running and seeded.'}
          </p>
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
        title="Taruna Technology — Custom ERP, Software, Mobile Apps & AI Solutions"
        description="Taruna Technology helps businesses build faster and scale effortlessly with custom ERPs, mobile apps, CRM, web solutions, and intelligent AI software across 35+ countries."
        path="/"
        keywords="Taruna Technology, Custom ERP, Enterprise Software, Mobile App Development, CRM Solutions, Web Development, AI Software, IT Consultancy"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Taruna Technology',
          url: typeof window !== 'undefined' ? window.location.origin : 'https://tarunatechnology.com',
          description:
            'Custom ERP systems, enterprise software, mobile apps, CRM, and AI solutions across 35+ countries.',
        }}
      />
      {/* 1. NAVBAR */}
      <Navbar settings={brand} onNavigate={navigateWithLoader} />
      <main>

      {/* 2. HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {settings.heroBgVideoUrl ? (
          <video
            key={settings.heroBgVideoUrl}
            src={resolveMediaUrl(settings.heroBgVideoUrl)}
            poster={resolveMediaUrl(settings.heroBgPosterUrl) || undefined}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-70 brightness-110"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070615]/60 via-[#0b0820]/45 to-[#070615]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.16),transparent_65%)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center py-8 sm:py-10">
          <Reveal immediate>
            <p className="text-xs sm:text-sm font-semibold tracking-[0.28em] uppercase text-slate-300 mb-6">
              {settings.heroEyebrow}
            </p>
          </Reveal>

          <Reveal immediate>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold leading-[1.08] tracking-tight text-white mb-7">
              <span className="block">{settings.heroTitleLine1}</span>
              <span className="block">{settings.heroTitleLine2}</span>
              <span className="block text-gradient">{settings.heroTitleGradient}</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed mb-10">
              {settings.heroSubtitleBefore}{' '}
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 font-medium">
                {settings.heroHighlight1}
              </span>{' '}
              {settings.heroSubtitleMid}{' '}
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-purple-500/20 text-purple-200 border border-purple-400/35 font-medium">
                {settings.heroHighlight2}
              </span>{' '}
              {settings.heroSubtitleAfter}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <button
              type="button"
              onClick={() => setConsultOpen(true)}
              className="inline-flex items-center gap-2.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold px-7 py-3.5 rounded-xl text-sm sm:text-base transition-all hover:scale-[1.02] shadow-[0_0_30px_rgba(16,185,129,0.4)] cursor-pointer"
            >
              {settings.heroCtaLabel}
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 pt-5 border-t border-white/10 max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-xs sm:text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-400" />
                {settings.heroBottomStat1}
              </span>
              <span className="text-white/20">|</span>
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-pink-400" />
                {settings.heroBottomStat2}
              </span>
              <span className="text-white/20">|</span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                99.8% Client Satisfaction
              </span>
            </div>

            <TechWheelCarousel items={settings.techStack || []} />
          </Reveal>
        </div>

        {/* Rotating Yellow Expertise Badge */}
        <div className="hidden md:flex absolute bottom-10 right-24 z-10 items-center justify-center w-28 h-28 rounded-full bg-yellow-400 shadow-[0_0_35px_rgba(250,204,21,0.45)]">
          <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
            <defs>
              <path id="badgeCircle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
            </defs>
            <text fill="#0f172a" fontSize="6.6" fontWeight="800" letterSpacing="1.6">
              <textPath href="#badgeCircle">{settings.heroBadgeText}</textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <CircuitTMark className="w-9 h-10" />
          </div>
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section id="about" className="relative py-24 sm:py-28 overflow-hidden">
        <ParticleConstellation />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
                {settings.aboutEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
                {settings.aboutTitle}{' '}
                <span className="text-gradient">{settings.aboutTitleHighlight}</span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">{settings.aboutPara1}</p>
              <p className="text-slate-400 leading-relaxed mb-8">{settings.aboutPara2}</p>
              <button
                type="button"
                onClick={() => navigateWithLoader('/about')}
                className="btn-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-white cursor-pointer"
              >
                {settings.aboutCtaLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={140}>
              <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
                {(settings.aboutFeatures || []).map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/20 flex items-center justify-center text-purple-300 shrink-0 group-hover:scale-110 transition-transform">
                      <IconResolver name={feat.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{feat.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-0.5">{feat.description}</p>
                    </div>
                  </div>
                ))}

                <div className="pt-4 border-t border-white/10">
                  <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 text-center">
                    <p className="text-sm font-semibold text-white">{settings.aboutCardFooterTitle}</p>
                    <p className="text-xs text-slate-400 mt-1">{settings.aboutCardFooterSubtitle}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE SECTION */}
      <section id="why-choose" className="relative py-24 overflow-hidden">
        <CircuitLines />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
              {settings.whyEyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
              {settings.whyTitle} <span className="text-gradient">{settings.whyTitleHighlight}</span>
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {whyChoose.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 100}>
                <div className="glass-card rounded-2xl p-7 h-full relative overflow-hidden group">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-purple-500/20 border border-purple-400/25 flex items-center justify-center text-purple-300">
                      <IconResolver name={item.icon} className="w-5 h-5" />
                    </div>
                    <span className="font-display text-5xl font-extrabold text-white/[0.04] group-hover:text-purple-400/15 transition-colors select-none">
                      {item.numberLabel}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2.5">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SERVICES GRID */}
      <section id="services" className="relative py-24 overflow-hidden">
        <CircuitLines />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
              {settings.servicesEyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-4">
              {settings.servicesTitle}{' '}
              <span className="text-gradient">{settings.servicesTitleHighlight}</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">{settings.servicesSubtitle}</p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc, idx) => {
              const style = COLOR_STYLES[svc.color] || COLOR_STYLES.purple;
              const serviceSlug =
                svc.slug ||
                String(svc.title || svc.id)
                  .toLowerCase()
                  .trim()
                  .replace(/[^a-z0-9\s-]/g, '')
                  .replace(/\s+/g, '-');
              return (
                <Reveal key={svc.id} delay={(idx % 4) * 80}>
                  <Link
                    to={`/services/${serviceSlug}`}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
                    className={`glass-card rounded-2xl p-6 h-full flex flex-col justify-between group hover:-translate-y-1 ${style.hover}`}
                  >
                    <div>
                      <div className={`w-11 h-11 rounded-xl ${style.bg} flex items-center justify-center mb-5`}>
                        <IconResolver name={svc.icon} className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-white mb-2">{svc.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5">{svc.description}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${style.link} group-hover:gap-2.5 transition-all`}
                    >
                      View Details <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ACCOMPLISHMENTS / STATS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
              {settings.statsEyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
              {settings.statsTitle} <span className="text-gradient">{settings.statsTitleHighlight}</span>
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((st, idx) => (
              <Reveal key={st.id} delay={idx * 90}>
                <div className="glass-card rounded-2xl p-8 text-center">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-white/5 flex items-center justify-center text-amber-400 mb-4">
                    <IconResolver name={st.icon} className="w-5 h-5" />
                  </div>
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-2">
                    <CountUpText value={st.value} />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400">{st.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GLOBAL REACH (COUNTRIES MARQUEE) */}
      <section id="global-reach" className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-3">
              {settings.globalTitle}{' '}
              <span className="text-gradient block sm:inline">{settings.globalTitleHighlight}</span>
            </h2>
            <p className="text-sm text-slate-400">{settings.globalSubtitle}</p>
          </Reveal>
        </div>

        <div className="relative overflow-hidden py-2">
          <div className="animate-marquee-left gap-5">
            {[...countries, ...countries].map((c, idx) => (
              <div
                key={`${c.id}-${idx}`}
                className="glass-card rounded-2xl w-56 h-36 flex flex-col items-center justify-center gap-3 shrink-0"
              >
                <img
                  src={`https://flagcdn.com/w80/${c.flagCode.toLowerCase()}.png`}
                  alt={c.name}
                  className="w-12 h-8 object-cover rounded shadow-md"
                  loading="lazy"
                />
                <span className="text-xs font-semibold text-slate-200">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. ASSOCIATE PARTNERS (DUAL MARQUEE) */}
      <section className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
              {settings.partnersEyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-3">
              {settings.partnersTitle}
            </h2>
            <p className="text-sm text-slate-400">{settings.partnersSubtitle}</p>
          </Reveal>
        </div>

        <div className="space-y-5">
          <div className="overflow-hidden">
            <div className="animate-marquee-left gap-5">
              {[...partnerRow1, ...partnerRow1].map((p, idx) => (
                <a
                  key={`r1-${p.id}-${idx}`}
                  href={p.websiteUrl || '#'}
                  target={p.websiteUrl && p.websiteUrl !== '#' ? '_blank' : undefined}
                  rel="noreferrer"
                  className="glass-card rounded-2xl w-64 h-40 p-5 flex flex-col items-center justify-center gap-3 shrink-0"
                >
                  {p.logoUrl ? (
                    <img src={resolveMediaUrl(p.logoUrl)} alt={p.name} className="h-14 w-auto object-contain rounded" />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-500/30 border border-white/10 flex items-center justify-center font-display font-bold text-lg text-white">
                      {p.name.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <span className="text-xs font-semibold text-slate-300">{p.name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="animate-marquee-right gap-5">
              {[...partnerRow2, ...partnerRow2].map((p, idx) => (
                <a
                  key={`r2-${p.id}-${idx}`}
                  href={p.websiteUrl || '#'}
                  target={p.websiteUrl && p.websiteUrl !== '#' ? '_blank' : undefined}
                  rel="noreferrer"
                  className="glass-card rounded-2xl w-64 h-40 p-5 flex flex-col items-center justify-center gap-3 shrink-0"
                >
                  {p.logoUrl ? (
                    <img src={resolveMediaUrl(p.logoUrl)} alt={p.name} className="h-14 w-auto object-contain rounded" />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/30 to-purple-500/30 border border-white/10 flex items-center justify-center font-display font-bold text-lg text-white">
                      {p.name.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <span className="text-xs font-semibold text-slate-300">{p.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. HEXAGON SUPPORT + WIREFRAME GLOBE */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <CircuitTMark className="w-10 h-12 mb-6" />
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
                {settings.supportEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-6">
                {settings.supportTitle}
              </h2>
              <div className="w-12 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" />
            </Reveal>
          </div>

          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[320px]">
            <div className="absolute inset-0 flex items-center justify-center">
              <WireframeGlobe />
            </div>
            <div className="relative z-10 flex flex-wrap items-center justify-center gap-5">
              {(settings.supportHexagons || []).map((hex, idx) => (
                <Reveal key={idx} delay={idx * 120}>
                  <div
                    className={`hexagon-clip w-40 h-36 bg-gradient-to-br ${hex.gradient} flex flex-col items-center justify-center text-center p-4 shadow-2xl hover:scale-105 transition-transform ${
                      idx === 1 ? '-translate-y-4' : ''
                    }`}
                  >
                    <div className="font-display text-2xl font-extrabold text-white flex items-center gap-1">
                      {hex.value}
                      {hex.star && <Star className="w-4 h-4 fill-white text-white" />}
                    </div>
                    <p className="text-[11px] font-medium text-white/90 mt-1 max-w-[100px] leading-tight">
                      {hex.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. GLOBAL VISITOR ANALYTICS */}
      <section id="analytics" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-3">
              {settings.analyticsTitle}{' '}
              <span className="text-gradient">{settings.analyticsTitleHighlight}</span>
            </h2>
            <p className="text-sm text-slate-400">{settings.analyticsSubtitle}</p>
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <Reveal className="lg:col-span-6">
              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-7">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/15 flex items-center justify-center text-purple-300">
                    <IconResolver name="TrendingUp" className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Visitor Distribution</h3>
                    <p className="text-xs text-slate-400">By region</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {visitorRegions.map((r) => (
                    <div key={r.id}>
                      <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                        <span className="font-medium text-slate-200">{r.region}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-slate-400 text-xs">
                            {r.visitorsCount.toLocaleString()} Visitors
                          </span>
                          <span className="font-bold text-purple-300">{r.percentage}%</span>
                        </div>
                      </div>
                      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{ width: `${Math.max(r.percentage, 2)}%`, backgroundColor: r.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6 space-y-4">
              <div className="glass-card rounded-2xl p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/15 flex items-center justify-center text-purple-300">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display text-3xl font-extrabold text-white">
                    <CountUpText value={Number(settings.totalVisitors || 0).toLocaleString()} />
                  </div>
                  <p className="text-xs text-slate-400">Total Visitors</p>
                </div>
              </div>

              {visitorRegions.map((r) => (
                <div key={r.id} className="glass-card rounded-xl px-5 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: r.color }} />
                    <span className="text-sm font-medium text-slate-200">{r.region}</span>
                  </div>
                  <span className="text-sm font-bold text-white">
                    {r.visitorsCount.toLocaleString()} Visitors
                  </span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 11. TESTIMONIALS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
              {settings.testimonialsEyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
              {settings.testimonialsTitle}{' '}
              <span className="text-gradient">{settings.testimonialsTitleHighlight}</span>
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {visibleTestimonials.map((t, idx) => (
              <div
                key={`${t.id}-${idx}`}
                className={`glass-card rounded-2xl p-7 flex-col justify-between ${
                  idx === 0 ? 'flex' : 'hidden md:flex'
                } ${idx === 1 ? 'md:-translate-y-2 border-purple-500/35' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display text-4xl font-bold text-purple-400/40 leading-none">“</span>
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: t.rating || 5 }).map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 italic leading-relaxed mb-8">{t.quote}</p>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full btn-gradient flex items-center justify-center font-bold text-sm text-white shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{t.authorName}</p>
                    <p className="text-xs text-slate-400">{t.authorRole}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {testimonials.length > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)
                }
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setTestimonialIdx(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === testimonialIdx ? 'w-6 bg-purple-400' : 'w-2 bg-white/20'
                    }`}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setTestimonialIdx((prev) => (prev + 1) % testimonials.length)}
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 12. CONSULTATION / QUOTE FORM */}
      <section id="consultation" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-4xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-medium text-slate-200 mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {settings.consultBadge}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
              {settings.consultTitle}{' '}
              <span className="text-gradient block">{settings.consultTitleHighlight}</span>
            </h2>
            <p className="text-sm text-slate-400">{settings.consultSubtitle}</p>
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="glass-card rounded-2xl p-6 sm:p-7 space-y-4">
                <h3 className="text-lg font-bold text-white">Schedule Consultation</h3>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Call us</p>
                    <p className="text-sm font-bold text-white">{contact?.consultPhone}</p>
                  </div>
                </div>

                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Email us</p>
                    <p className="text-sm font-bold text-white">{contact?.consultEmail}</p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 sm:p-7">
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{settings.consultSideText}</p>
                <a
                  href="#consultation-form"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-purple-400 hover:text-purple-300"
                >
                  CONTACT US <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-7">
              <form
                id="consultation-form"
                onSubmit={handleConsultationSubmit}
                className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
              >
                <h3 className="text-xl font-bold text-white">Get Your Quote Today</h3>

                {submitted && (
                  <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/30 px-4 py-3 text-sm text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Thank you! Your consultation request has been saved. Our team will contact you shortly.
                  </div>
                )}
                {formError && (
                  <div className="rounded-xl bg-rose-500/15 border border-rose-400/30 px-4 py-3 text-sm text-rose-300">
                    {formError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Phone</label>
                    <input
                      type="text"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Service</label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-xl bg-[#100d24] border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-400"
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your project..."
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full btn-gradient py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Submitting...' : 'Schedule Consultation'}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
      </main>

      {/* 13. FOOTER */}
      <Footer settings={{ ...brand, ...contact }} services={services} onNavigate={navigateWithLoader} />
      <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} services={services} />
    </div>
  );
}
