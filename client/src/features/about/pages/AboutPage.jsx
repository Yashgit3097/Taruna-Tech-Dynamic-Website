import { Link } from 'react-router-dom';
import { ArrowRight, Globe } from 'lucide-react';
import { api, resolveMediaUrl } from '../../../app/api/apiClient';
import { usePageData } from '../../../hooks/usePageData';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import PageLoader from '../../../components/feedback/PageLoader';
import SeoHead from '../../../components/common/SeoHead';
import { CircuitLines, ParticleConstellation } from '../../../components/ui/BackgroundEffects';
import { Reveal } from '../../../components/ui/Reveal';
import IconResolver from '../../../components/common/IconResolver';

export default function AboutPage() {
  const { data, brand, contact, footerServices, loading, error, navigateWithLoader } = usePageData(api.getAbout);

  if (loading) {
    return <PageLoader />;
  }

  const settings = data?.settings;
  if (error || !settings || !brand) {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center px-6 text-center">
        <div className="glass-card rounded-2xl p-8 max-w-md">
          <h2 className="text-xl font-bold text-white mb-2">Backend Connection Needed</h2>
          <p className="text-sm text-slate-400 mb-4">{error || 'Unable to load site content.'}</p>
          <Link to="/admin" className="btn-gradient inline-block px-5 py-2.5 rounded-lg text-sm font-semibold text-white">
            Go to Admin Panel
          </Link>
        </div>
      </div>
    );
  }

  const whyChoose = data?.whyChoose || [];
  const countries = data?.countries || [];
  const heroPills = settings.aboutHeroPills || [];
  const transformPills = settings.aboutTransformPills || [];
  const heroFeatures = [
    { icon: 'Target', title: 'Personalized Solutions', description: 'Tailored to your unique business needs and workflows.' },
    { icon: 'Zap', title: 'Innovative Technology', description: 'Leveraging the latest tools to keep you ahead of the curve.' },
    { icon: 'Users', title: 'Expert Team', description: 'Seasoned professionals passionate about delivering excellence.' },
  ];

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title="About Us — Taruna Technology | Digital Transformation & Custom Software"
        description="Learn how Taruna Technology delivers custom software development, intuitive UX/UI design, and scalable cloud solutions across India, USA, UK, UAE, Germany & Singapore."
        path="/about"
      />
      <Navbar settings={brand} onNavigate={navigateWithLoader} />
      <main>

      {/* 1. ABOUT HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden">
        {settings.aboutHeroBgVideoUrl ? (
          <video
            key={settings.aboutHeroBgVideoUrl}
            src={resolveMediaUrl(settings.aboutHeroBgVideoUrl)}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-55 brightness-110"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070615]/80 via-[#0b0820]/55 to-[#070615]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.18),transparent_60%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-[11px] font-bold tracking-[0.18em] uppercase text-amber-400 mb-6">
                <Globe className="w-3.5 h-3.5" />
                {settings.aboutHeroEyebrow}
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] text-white mb-6">
                <span className="block">{settings.aboutHeroTitleLine1}</span>
                <span className="block text-gradient">{settings.aboutHeroTitleGradient}</span>
                <span className="block">{settings.aboutHeroTitleLine2}</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mb-7">
                {settings.aboutHeroDescription}
              </p>

              <div className="flex flex-wrap gap-2.5 mb-8">
                {heroPills.map((pill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/10 text-xs font-medium text-slate-200 backdrop-blur-md"
                  >
                    <IconResolver name={pill.icon} className="w-3.5 h-3.5 text-purple-300" />
                    {pill.label}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => navigateWithLoader('/#consultation')}
                className="btn-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-white cursor-pointer"
              >
                {settings.aboutHeroCtaLabel || 'CONTACT US'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={140}>
              <div className="rounded-2xl bg-[#1a1632]/70 backdrop-blur-xl border border-white/15 p-7 sm:p-9 space-y-6 shadow-2xl">
                {heroFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/25 flex items-center justify-center text-purple-300 shrink-0 group-hover:scale-110 transition-transform">
                      <IconResolver name={feat.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white">{feat.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{feat.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. DIGITAL TRANSFORMATION & CUSTOM SOFTWARE SOLUTIONS */}
      <section className="relative py-24 overflow-hidden">
        <ParticleConstellation />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-4">
              {settings.aboutTransformEyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
              {settings.aboutTransformTitle}{' '}
              <span className="text-gradient block">{settings.aboutTransformTitleHighlight}</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-4">
              {settings.aboutTransformPara1}
            </p>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-8">
              {settings.aboutTransformPara2}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-9">
              {transformPills.map((pill, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs font-medium text-slate-200"
                >
                  <IconResolver name={pill.icon} className="w-3.5 h-3.5 text-purple-400" />
                  {pill.label}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigateWithLoader('/#consultation')}
              className="btn-gradient inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase text-white cursor-pointer"
            >
              CONTACT US
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* 3. WHY CHOOSE TARUNA TECHNOLOGY */}
      <section className="relative py-24 overflow-hidden">
        <CircuitLines />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
              WHY CHOOSE TARUNA TECHNOLOGY
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
              Empowering Your Vision <span className="text-gradient">with Innovation</span>
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {whyChoose.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 100}>
                <div className="glass-card rounded-2xl p-7 h-full relative overflow-hidden group">
                  <div className="w-11 h-11 rounded-xl bg-purple-500/20 border border-purple-400/25 flex items-center justify-center text-purple-300 mb-6">
                    <IconResolver name={item.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2.5">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVING THE WORLD, ONE DIGITAL SOLUTION AT A TIME */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-3">
              Serving the World, One Digital{' '}
              <span className="text-gradient block sm:inline">Solution at a Time</span>
            </h2>
            <p className="text-sm text-slate-400">Taruna Technology working with worldwide to deliver excellence</p>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {countries.slice(0, 6).map((c, idx) => (
              <Reveal key={c.id} delay={idx * 60}>
                <div className="glass-card rounded-2xl h-32 flex flex-col items-center justify-center gap-3 p-4 hover:-translate-y-1">
                  <img
                    src={`https://flagcdn.com/w80/${c.flagCode.toLowerCase()}.png`}
                    alt={c.name}
                    className="w-11 h-7 object-cover rounded shadow-md"
                    loading="lazy"
                  />
                  <span className="text-xs font-semibold text-slate-200 text-center">{c.name}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. READY TO BUILD SOMETHING BETTER CTA */}
      <section className="py-20 px-4 sm:px-6">
        <Reveal>
          <div className="max-w-4xl mx-auto glass-card rounded-3xl p-10 sm:p-14 text-center">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white mb-3">
              {settings.aboutCtaTitle}
            </h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto mb-8">
              {settings.aboutCtaSubtitle}
            </p>
            <button
              type="button"
              onClick={() => navigateWithLoader('/#consultation')}
              className="btn-gradient inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase text-white cursor-pointer"
            >
              {settings.aboutCtaButtonLabel || 'CONTACT US'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>
      </section>
      </main>

      <Footer settings={{ ...brand, ...contact }} services={footerServices} onNavigate={navigateWithLoader} />
    </div>
  );
}
