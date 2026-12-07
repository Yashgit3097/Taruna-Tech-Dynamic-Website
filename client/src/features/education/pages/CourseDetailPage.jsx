import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Terminal,
  Users,
} from 'lucide-react';
import { api } from '../../../app/api/apiClient';
import { usePageData } from '../../../hooks/usePageData';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import PageLoader from '../../../components/feedback/PageLoader';
import SeoHead from '../../../components/common/SeoHead';
import { Reveal } from '../../../components/ui/Reveal';
import GlossyCard from '../components/GlossyCard';
import InteractiveParticles from '../components/InteractiveParticles';
import CourseEnrollmentModal from '../components/CourseEnrollmentModal';
import { getCourseDetail, toCourseSlug } from '../data/courseDetails';

const TOKEN_COLORS = {
  kw: 'text-purple-400',
  fn: 'text-amber-300',
  str: 'text-emerald-400',
  pl: 'text-slate-300',
};

export default function CourseDetailPage() {
  const { slug } = useParams();
  const { data, brand, contact, footerServices, loading, error, navigateWithLoader } = usePageData(api.getEducation);
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const curriculumSectionRef = useRef(null);

  if (loading) {
    return <PageLoader />;
  }

  const courses = data?.courses || [];
  const course = courses.find((c) => toCourseSlug(c.title) === slug);

  if (error || !brand || !course) {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center px-6 text-center">
        <div className="glass-card rounded-2xl p-8 max-w-md space-y-4">
          <h2 className="text-xl font-bold text-white">Course Not Found</h2>
          <p className="text-sm text-slate-400">
            {error || 'The requested course could not be found.'}
          </p>
          <Link
            to="/education"
            className="btn-gradient inline-block px-5 py-2.5 rounded-lg text-sm font-semibold text-white"
          >
            Back to Education
          </Link>
        </div>
      </div>
    );
  }

  const detail = getCourseDetail(course);

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title={`${course.title} — TarunaTech Education | Taruna Technology`}
        description={course.description}
        path={`/education/${detail.slug}`}
        keywords={[course.title, ...(Array.isArray(course.tags) ? course.tags : []), 'IT training', 'Taruna Technology'].join(', ')}
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'Course',
            name: course.title,
            description: course.description,
            provider: {
              '@type': 'Organization',
              name: 'Taruna Technology',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Education', item: `${typeof window !== 'undefined' ? window.location.origin : 'https://tarunatechnology.com'}/education` },
              { '@type': 'ListItem', position: 2, name: course.title, item: `${typeof window !== 'undefined' ? window.location.origin : 'https://tarunatechnology.com'}/education/${detail.slug}` },
            ],
          },
        ]}
      />
      <Navbar
        settings={brand}
        onNavigate={navigateWithLoader}
        onApplyNow={() => setEnrollOpen(true)}
      />

      <main>
        {/* 1. HERO SECTION */}
        <section className="relative pt-28 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(147,51,234,0.14),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.08),transparent_50%)]" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-6">
              <Link to="/education" className="hover:text-white transition-colors">
                Education
              </Link>
              <span className="text-slate-600">/</span>
              <span className="text-slate-200 font-medium">{course.title}</span>
            </nav>

            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Hero Copy */}
              <div className="lg:col-span-6">
                <Reveal>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/25 text-[11px] font-bold tracking-[0.16em] uppercase text-purple-300 mb-6">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    <span>TARUNATECH EDUCATION</span>
                    {course.badge && (
                      <span className="ml-1 px-2 py-0.5 rounded-full bg-purple-500/25 border border-purple-400/35 text-[10px] text-purple-200 tracking-wider">
                        {course.badge}
                      </span>
                    )}
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.1] text-white mb-5">
                    {course.title}
                  </h1>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
                    {course.description}
                  </p>

                  {/* 4 Metadata Pills */}
                  <div className="flex flex-wrap items-center gap-2.5 mb-8">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-300">
                      <Clock className="w-3.5 h-3.5 text-purple-400" />
                      {course.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-300">
                      <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                      {course.level}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-300">
                      <Award className="w-3.5 h-3.5 text-purple-400" />
                      Certificate Included
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-300">
                      <Users className="w-3.5 h-3.5 text-purple-400" />
                      Placement Support
                    </span>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => setEnrollOpen(true)}
                      className="btn-gradient inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white cursor-pointer"
                    >
                      Enroll Now
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href="#curriculum"
                      className="glass-card px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-white hover:border-purple-400/40"
                    >
                      View Curriculum
                    </a>
                  </div>
                </Reveal>
              </div>

              {/* Right: macOS Code Preview Card */}
              <div className="lg:col-span-6">
                <Reveal delay={100}>
                  <GlossyCard lift={false} className="shadow-2xl">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-white/10 bg-white/[0.02]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        <span className="ml-2 text-xs font-mono text-slate-400">{detail.codeFile}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {detail.codeTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md bg-purple-500/15 border border-purple-400/25 text-[10px] font-medium text-purple-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
                      {detail.codeText ? (
                        <pre className="text-slate-200 whitespace-pre">{detail.codeText}</pre>
                      ) : (
                        detail.codeLines.map((line, i) => (
                          <div key={i} className="min-h-[1.35rem] whitespace-pre">
                            {line.tokens.map((tok, j) => (
                              <span key={j} className={TOKEN_COLORS[tok.t] || 'text-slate-300'}>
                                {tok.v}
                              </span>
                            ))}
                          </div>
                        ))
                      )}
                    </div>
                  </GlossyCard>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 2. COURSE OVERVIEW + DETAILS CARD */}
        <section className="py-20 border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-400/25 text-[11px] font-bold tracking-[0.18em] uppercase text-purple-300 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  COURSE OVERVIEW
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-5">
                  About This Course
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
                  {detail.overview}
                </p>

                <h3 className="text-sm font-bold text-white mb-3.5">Technologies You&apos;ll Master</h3>
                <div className="flex flex-wrap gap-2">
                  {detail.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/25 text-xs font-medium text-purple-200 hover:border-purple-400/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={90}>
                <GlossyCard className="p-6 sm:p-7">
                  <h3 className="font-display text-lg font-bold text-white mb-5">Course Details</h3>
                  <div className="divide-y divide-white/10">
                    <div className="flex items-center gap-3.5 py-3.5 first:pt-0">
                      <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300 shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-400">Duration</p>
                        <p className="text-sm font-semibold text-white">{course.duration}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 py-3.5">
                      <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300 shrink-0">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-400">Level</p>
                        <p className="text-sm font-semibold text-white">{course.level}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 py-3.5">
                      <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300 shrink-0">
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-400">Certificate</p>
                        <p className="text-sm font-semibold text-white">{detail.certificate}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 py-3.5">
                      <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300 shrink-0">
                        <Users className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-400">Mode</p>
                        <p className="text-sm font-semibold text-white">{detail.mode}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 py-3.5">
                      <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300 shrink-0">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-400">Projects</p>
                        <p className="text-sm font-semibold text-white">
                          {detail.projects.length} Real-World Projects
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEnrollOpen(true)}
                    className="mt-6 w-full btn-gradient py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Apply Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </GlossyCard>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. CURRICULUM SECTION WITH CURSOR-REACTIVE PARTICLES */}
        <section
          id="curriculum"
          ref={curriculumSectionRef}
          className="relative py-24 border-t border-white/[0.06] overflow-hidden"
        >
          <InteractiveParticles containerRef={curriculumSectionRef} />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-400/25 text-[11px] font-bold tracking-[0.18em] uppercase text-purple-300 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                CURRICULUM
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
                What You&apos;ll <span className="text-gradient">Learn</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Move your cursor over the section — particles react to you ✨
              </p>
            </Reveal>

            <div className="grid md:grid-cols-2 gap-4">
              {detail.curriculum.map((item, idx) => (
                <Reveal key={idx} delay={(idx % 4) * 50}>
                  <GlossyCard className="px-5 py-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-7 h-7 rounded-full bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-300 shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 font-medium leading-snug">{item}</p>
                    </div>
                  </GlossyCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. REAL-WORLD PROJECTS */}
        <section className="py-24 border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-400/25 text-[11px] font-bold tracking-[0.18em] uppercase text-purple-300 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                HANDS-ON PROJECTS
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
                Real-World <span className="text-gradient">Projects</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Build production-grade projects you can add directly to your portfolio.
              </p>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-5">
              {detail.projects.map((proj, idx) => (
                <Reveal key={proj.title} delay={idx * 70}>
                  <GlossyCard className="p-6 h-full">
                    <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-purple-500/15 border border-purple-400/25 text-xs font-bold text-purple-300 mb-4">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-bold text-white mb-2">
                      {proj.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {proj.description}
                    </p>
                  </GlossyCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. TOOLS & SOFTWARE + CAREER PATHS */}
        <section className="py-20 border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
            {/* Tools */}
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-400/25 text-[11px] font-bold tracking-[0.18em] uppercase text-purple-300 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                TOOLS &amp; SOFTWARE
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-6">
                Industry Tools You&apos;ll Use
              </h2>
              <div className="flex flex-wrap gap-3">
                {detail.tools.map((tool) => (
                  <GlossyCard key={tool} className="px-4 py-2.5 rounded-xl">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-200">
                      <Terminal className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>{tool}</span>
                    </div>
                  </GlossyCard>
                ))}
              </div>
            </Reveal>

            {/* Career Paths */}
            <Reveal delay={80}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-400/25 text-[11px] font-bold tracking-[0.18em] uppercase text-purple-300 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                CAREER PATHS
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-6">
                Roles You Can Land
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {detail.roles.map((role) => (
                  <GlossyCard key={role} className="px-4 py-3 rounded-xl">
                    <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-200">
                      <ArrowRight className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>{role}</span>
                    </div>
                  </GlossyCard>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. ELIGIBILITY: WHO SHOULD JOIN? */}
        <section className="py-20 border-t border-white/[0.06]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-10">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-400/25 text-[11px] font-bold tracking-[0.18em] uppercase text-purple-300 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                ELIGIBILITY
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Who Should Join?
              </h2>
            </Reveal>

            <div className="grid sm:grid-cols-2 gap-4">
              {detail.eligibility.map((item, idx) => (
                <Reveal key={idx} delay={idx * 50}>
                  <GlossyCard className="px-5 py-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-7 h-7 rounded-full bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-300 shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 font-medium">{item}</p>
                    </div>
                  </GlossyCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FAQ ACCORDION */}
        <section className="py-20 border-t border-white/[0.06]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-10">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-400/25 text-[11px] font-bold tracking-[0.18em] uppercase text-purple-300 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                FAQ
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Frequently Asked Questions
              </h2>
            </Reveal>

            <div className="space-y-3">
              {detail.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <Reveal key={idx} delay={idx * 40}>
                    <GlossyCard lift={false} className="rounded-xl">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-white">{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-purple-300' : ''
                          }`}
                        />
                      </button>
                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-5 pb-4 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-white/[0.06] pt-3">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </GlossyCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. BOTTOM CTA BANNER */}
        <section className="py-16 px-4 sm:px-6 border-t border-white/[0.06]">
          <Reveal>
            <GlossyCard lift={false} className="max-w-4xl mx-auto rounded-3xl p-10 sm:p-14 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-purple-500/10 border border-purple-400/25 text-[11px] font-bold tracking-[0.18em] uppercase text-purple-300 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                ENROLL TODAY
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white mb-3">
                Ready to Master <span className="text-gradient">{course.title}?</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto mb-8">
                Join hundreds of students who have transformed their careers. Real skills, real projects, real results.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setEnrollOpen(true)}
                  className="btn-gradient inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white cursor-pointer"
                >
                  Apply Now
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateWithLoader('/education#courses-grid')}
                  className="glass-card px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-white hover:border-purple-400/40 cursor-pointer"
                >
                  View All Courses
                </button>
              </div>
            </GlossyCard>
          </Reveal>
        </section>
      </main>

      <Footer settings={{ ...brand, ...contact }} services={footerServices} onNavigate={navigateWithLoader} />

      {enrollOpen && (
        <CourseEnrollmentModal
          initialCourse={course.title}
          courses={courses}
          onClose={() => setEnrollOpen(false)}
        />
      )}
    </div>
  );
}
