import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { api, resolveMediaUrl } from '../../../app/api/apiClient';
import { usePageData } from '../../../hooks/usePageData';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import PageLoader from '../../../components/feedback/PageLoader';
import SeoHead from '../../../components/common/SeoHead';
import { CircuitLines } from '../../../components/ui/BackgroundEffects';
import { Reveal } from '../../../components/ui/Reveal';
import SpotlightCourseCard from '../components/SpotlightCourseCard';
import CourseEnrollmentModal from '../components/CourseEnrollmentModal';
import { toCourseSlug } from '../data/courseDetails';

const HERO_SKILLS = [
  { label: 'Full Stack', color: 'border-purple-400/30 text-purple-300 bg-purple-500/10' },
  { label: 'AI / ML', color: 'border-violet-400/30 text-violet-300 bg-violet-500/10' },
  { label: 'React.js', color: 'border-cyan-400/30 text-cyan-300 bg-cyan-500/10' },
  { label: 'Mobile Apps', color: 'border-blue-400/30 text-blue-300 bg-blue-500/10' },
  { label: 'Backend Dev', color: 'border-emerald-400/30 text-emerald-300 bg-emerald-500/10' },
  { label: 'Frontend Dev', color: 'border-pink-400/30 text-pink-300 bg-pink-500/10' },
  { label: 'Data Analysis', color: 'border-amber-400/30 text-amber-300 bg-amber-500/10' },
  { label: 'UI / UX', color: 'border-fuchsia-400/30 text-fuchsia-300 bg-fuchsia-500/10' },
  { label: 'Graphic Design', color: 'border-rose-400/30 text-rose-300 bg-rose-500/10' },
  { label: 'Digital Marketing', color: 'border-yellow-400/30 text-yellow-300 bg-yellow-500/10' },
  { label: 'HR Management', color: 'border-teal-400/30 text-teal-300 bg-teal-500/10' },
  { label: 'Business Dev', color: 'border-sky-400/30 text-sky-300 bg-sky-500/10' },
];

export default function EducationPage() {
  const { data, brand, contact, footerServices, loading, error, navigateWithLoader } = usePageData(api.getEducation);
  const [terminalTab, setTerminalTab] = useState('terminal');
  const [selectedCourse, setSelectedCourse] = useState(null);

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

  const courses = data?.courses || [];

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title="Education & IT Training — Taruna Technology | MERN, AI/ML, Mobile & Cloud"
        description="Industry-aligned IT training courses at TarunaTech Education: Full Stack MERN, AI/ML, Mobile App Dev, Frontend, Backend, React.js, Data Analysis, and UI/UX Design."
        path="/education"
      />
      <Navbar
        settings={brand}
        onNavigate={navigateWithLoader}
        onApplyNow={() => setSelectedCourse({ title: courses[0]?.title || 'IT Training Program' })}
      />
      <main>

      {/* 1. EDUCATION HERO + INTERACTIVE TERMINAL */}
      <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden">
        {settings.eduHeroBgVideoUrl ? (
          <video
            key={settings.eduHeroBgVideoUrl}
            src={resolveMediaUrl(settings.eduHeroBgVideoUrl)}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-55 brightness-110"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070615]/80 via-[#0b0820]/55 to-[#070615]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.12),transparent_55%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-[11px] font-bold tracking-[0.18em] uppercase text-cyan-300 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                {settings.eduHeroBadge}
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.1] text-white mb-6">
                <span className="block">{settings.eduHeroTitleLine1}</span>
                <span className="block text-gradient">{settings.eduHeroTitleGradient}</span>
                <span className="block">{settings.eduHeroTitleLine2}</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mb-3">
                {settings.eduHeroDescription}
              </p>
              <p className="text-xs sm:text-sm font-medium text-cyan-300 mb-7">
                {settings.eduHeroSubnote}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                <button
                  type="button"
                  onClick={() => setSelectedCourse({ title: courses[0]?.title || 'IT Training Program' })}
                  className="btn-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white cursor-pointer"
                >
                  Enroll Now
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#courses-grid"
                  className="glass-card px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white hover:border-cyan-400/40"
                >
                  View Courses
                </a>
              </div>

              <div className="flex flex-wrap gap-2">
                {HERO_SKILLS.map((sk) => (
                  <span
                    key={sk.label}
                    className={`px-3 py-1 rounded-full border text-[11px] font-medium ${sk.color}`}
                  >
                    {sk.label}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right: macOS Interactive Terminal */}
          <div className="lg:col-span-6">
            <Reveal delay={140}>
              <div className="rounded-2xl bg-[#110e24]/85 backdrop-blur-xl border border-white/15 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-mono text-slate-400">taruna-edu v2.0</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase text-emerald-400 mr-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      LIVE
                    </span>
                    <button
                      type="button"
                      onClick={() => setTerminalTab('terminal')}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition-colors ${
                        terminalTab === 'terminal' ? 'bg-purple-500/30 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Terminal
                    </button>
                    <button
                      type="button"
                      onClick={() => setTerminalTab('courses')}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition-colors ${
                        terminalTab === 'courses' ? 'bg-purple-500/30 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Courses
                    </button>
                  </div>
                </div>

                {terminalTab === 'terminal' ? (
                  <div className="p-6 font-mono text-xs leading-relaxed space-y-1.5">
                    <p className="text-emerald-400">$ npm install taruna-skills</p>
                    <p className="text-slate-500">Resolving packages...</p>
                    <p className="text-sky-300">✓ Full Stack / MERN</p>
                    <p className="text-purple-300">✓ AI &amp; Machine Learning</p>
                    <p className="text-emerald-300">✓ Mobile App Development</p>
                    <p className="text-cyan-300">✓ Frontend &amp; Backend Dev</p>
                    <p className="text-blue-300">✓ React.js &amp; Node.js</p>
                    <p className="text-pink-300">✓ Web Design &amp; Data Analysis</p>
                    <p className="text-amber-300">✓ Graphic &amp; Digital Marketing</p>
                    <p className="text-teal-300">✓ HR &amp; Business Development</p>
                    <p className="text-slate-400 pt-1">{courses.length} courses installed successfully</p>
                    <p className="text-purple-300 pb-2">→ Ready to launch your career 🚀</p>
                    <p className="text-emerald-400">$ taruna --start-learning</p>
                    <p className="text-emerald-300">✓ Mentor sessions activated</p>
                    <p className="text-purple-300">✓ Live projects unlocked</p>
                    <span className="inline-block w-2 h-4 bg-emerald-400 animate-pulse mt-1" />
                  </div>
                ) : (
                  <div className="p-5 space-y-2 max-h-[360px] overflow-y-auto">
                    {courses.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedCourse(c)}
                        className="w-full text-left rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 px-4 py-2.5 flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <div>
                          <p className="text-xs font-bold text-white">{c.title}</p>
                          <p className="text-[11px] text-slate-400">{c.duration} • {c.level}</p>
                        </div>
                        <span className="text-[11px] font-semibold text-purple-300">Apply →</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. OUR FEATURED COURSES (MOUSE-TRACKING GLOSSY CARDS) */}
      <section id="courses-grid" className="relative py-24 overflow-hidden">
        <CircuitLines />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-[11px] font-bold tracking-[0.2em] uppercase text-amber-400 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              {settings.eduSectionBadge}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-4">
              {settings.eduSectionTitle}{' '}
              <span className="text-gradient">{settings.eduSectionTitleHighlight}</span>
            </h2>
            <p className="text-sm text-slate-400">{settings.eduSectionSubtitle}</p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {courses.map((course, idx) => (
              <Reveal key={course.id} delay={(idx % 4) * 70}>
                <SpotlightCourseCard
                  course={course}
                  onExplore={(c) => navigateWithLoader(`/education/${toCourseSlug(c.title)}`)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BOTTOM CTA CARD */}
      <section className="py-16 px-4 sm:px-6">
        <Reveal>
          <div className="max-w-4xl mx-auto glass-card rounded-3xl p-10 sm:p-14 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-[11px] font-bold tracking-[0.18em] uppercase text-amber-400 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              {settings.eduCtaBadge}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white mb-3">
              {settings.eduCtaTitle}
            </h2>
            <p className="text-sm text-slate-400 max-w-lg mx-auto mb-8">
              {settings.eduCtaSubtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setSelectedCourse({ title: courses[0]?.title || 'IT Training Program' })}
                className="btn-gradient inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white cursor-pointer"
              >
                Apply Now
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateWithLoader('/#consultation')}
                className="glass-card px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-white cursor-pointer"
              >
                Ask a Question
              </button>
            </div>
          </div>
        </Reveal>
      </section>
      </main>

      <Footer settings={{ ...brand, ...contact }} services={footerServices} onNavigate={navigateWithLoader} />

      {selectedCourse && (
        <CourseEnrollmentModal
          initialCourse={selectedCourse.title}
          courses={courses}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </div>
  );
}
