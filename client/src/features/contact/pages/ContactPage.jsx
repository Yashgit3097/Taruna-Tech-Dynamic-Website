import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Send,
  Zap,
} from 'lucide-react';
import { api } from '../../../app/api/apiClient';
import { usePageData } from '../../../hooks/usePageData';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import PageLoader from '../../../components/feedback/PageLoader';
import SeoHead from '../../../components/common/SeoHead';
import { CountUpText, Reveal } from '../../../components/ui/Reveal';
import IconResolver from '../../../components/common/IconResolver';

export default function ContactPage() {
  const { data, brand, contact, footerServices, loading, error, navigateWithLoader } = usePageData(api.getContact);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [mapLoaded, setMapLoaded] = useState(false);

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

  const services = data?.services || [];
  const countries = data?.countries || [];

  async function handleSubmit(e) {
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

  const heroStats = [
    { icon: 'Award', value: '1250+', label: 'Clients Served', glow: 'from-purple-600/25 to-indigo-900/10', iconColor: 'text-amber-400' },
    { icon: 'Globe', value: '35+', label: 'Countries Reached', glow: 'from-cyan-600/25 to-blue-900/10', iconColor: 'text-cyan-400' },
    { icon: 'Package', value: '870+', label: 'Projects Delivered', glow: 'from-pink-600/25 to-purple-900/10', iconColor: 'text-amber-300' },
    { icon: 'Zap', value: '2–4h', label: 'Avg. Response Time', glow: 'from-amber-600/25 to-orange-900/10', iconColor: 'text-amber-400' },
  ];

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title="Contact Us — Taruna Technology | Get Your IT Quote Today"
        description="Contact Taruna Technology for custom software, ERP, CRM, mobile app, and AI consultancy. Offices in Vadodara (India) and Houston (USA)."
        path="/contact"
      />
      <Navbar settings={brand} onNavigate={navigateWithLoader} />
      <main>

      {/* 1. CONTACT HERO + 2x2 GLOWING STATS */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.16),transparent_55%)] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Reveal immediate>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-[11px] font-bold tracking-[0.2em] uppercase text-pink-300 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                CONTACT TARUNA TECHNOLOGY
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              </span>

              <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.08] text-white mb-6">
                <span className="block">Get Your</span>
                <span className="block text-gradient">Quote Today</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-lg mb-8">
                {settings.consultSubtitle || 'Looking for the best IT business solution?'} Tell us about your
                project and our experts will get back to you within hours.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs text-slate-200">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  Response in 2–4 hrs
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs text-slate-200">
                  <Globe className="w-3.5 h-3.5 text-cyan-400" />
                  Available Worldwide
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs text-slate-200">
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  Confidential &amp; Secure
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={140}>
              <div className="grid grid-cols-2 gap-4">
                {heroStats.map((st, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl bg-gradient-to-br ${st.glow} border border-white/10 p-6 backdrop-blur-xl hover:border-purple-400/35 transition-all hover:-translate-y-1`}
                  >
                    <div className={`mb-4 ${st.iconColor}`}>
                      <IconResolver name={st.icon} className="w-5 h-5" />
                    </div>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-1">
                      {st.value.includes('+') ? <CountUpText value={st.value} /> : st.value}
                    </div>
                    <p className="text-xs text-slate-400">{st.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. CONTACT INFO + FORM */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="glass-card rounded-2xl p-6 sm:p-7 space-y-5">
                <h2 className="font-display text-lg font-bold text-white">Contact Information</h2>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-300 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="text-sm font-bold text-white">{settings.consultPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-300 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="text-sm font-bold text-white">{settings.consultEmail}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-300 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="space-y-3 text-xs">
                    <p className="text-slate-400">Office Locations</p>
                    <div>
                      <p className="font-bold text-white mb-0.5">🇮🇳 India</p>
                      <p className="text-slate-400 leading-relaxed">{settings.footerIndiaAddress}</p>
                      <p className="text-purple-300 mt-0.5">{settings.footerIndiaPhone}</p>
                    </div>
                    <div>
                      <p className="font-bold text-white mb-0.5">🇺🇸 United States</p>
                      <p className="text-slate-400 leading-relaxed">{settings.footerUsaAddress}</p>
                      <p className="text-purple-300 mt-0.5">{settings.footerUsaPhone}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="glass-card rounded-2xl p-6 sm:p-7">
                <h3 className="font-display text-base font-bold text-white mb-4">We Serve Worldwide</h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {countries.slice(0, 6).map((c) => (
                    <div
                      key={c.id}
                      className="rounded-xl bg-white/[0.03] border border-white/10 px-3 py-2.5 flex items-center gap-2.5 text-xs text-slate-200"
                    >
                      <img
                        src={`https://flagcdn.com/w40/${c.flagCode.toLowerCase()}.png`}
                        alt={c.name}
                        className="w-5 h-3.5 object-cover rounded-sm shrink-0"
                      />
                      <span className="truncate">{c.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="glass-card rounded-2xl p-5 flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-amber-500/15 flex items-center justify-center text-amber-400 shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Quick Response</p>
                  <p className="text-[11px] text-slate-400">
                    Guaranteed expert reply within 2–4 business hours.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Send Your Message Form */}
          <Reveal delay={120} className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-7 sm:p-9 space-y-5">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-white">Send Your Message</h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Fill out the form and we&apos;ll get back to you shortly.
                </p>
              </div>

              {submitted && (
                <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/30 px-4 py-3 text-sm text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Thank you! Your message has been sent. Our team will contact you shortly.
                </div>
              )}
              {formError && (
                <div className="rounded-xl bg-rose-500/15 border border-rose-400/30 px-4 py-3 text-sm text-rose-300">
                  {formError}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-full-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Full Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-full-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-purple-400"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label htmlFor="contact-service" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Service Required <span className="text-rose-400">*</span>
                </label>
                <select
                  id="contact-service"
                  required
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
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your project or requirements..."
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-purple-400"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-gradient py-3.5 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    SEND YOUR MESSAGE
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* 3. FIND US — VISIT OUR OFFICE & GOOGLE MAP */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Reveal>
            <div className="glass-card rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-purple-300">FIND US</p>
                  <h2 className="font-display text-lg font-extrabold text-white">Visit Our Office</h2>
                </div>
              </div>
              <p className="text-xs text-slate-400 max-w-md text-right">{settings.footerIndiaAddress}</p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative rounded-2xl overflow-hidden border border-purple-500/25 shadow-2xl h-[420px] bg-[#0b091e]">
              {mapLoaded ? (
                <iframe
                  title="Taruna Technology Office Location"
                  src={
                    settings.contactMapEmbedUrl ||
                    'https://www.google.com/maps?q=Broadway+Empire+Nilamber+Circle+Vadodara+Gujarat+391410&output=embed'
                  }
                  className="w-full h-full border-0 grayscale-[20%] invert-[90%] contrast-[92%] hue-rotate-180"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.16),transparent_65%)]">
                  <div className="w-14 h-14 rounded-2xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-purple-300 mb-4">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-1.5">
                    Taruna Technology — Vadodara Office
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mb-6">
                    {settings.footerIndiaAddress}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="btn-gradient px-5 py-2.5 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer"
                  >
                    <MapPin className="w-4 h-4" />
                    Load Interactive Map
                  </button>
                </div>
              )}
              <a
                href={
                  settings.contactMapLinkUrl ||
                  'https://www.google.com/maps/search/?api=1&query=Taruna+Technology+Broadway+Empire+Vadodara'
                }
                target="_blank"
                rel="noreferrer"
                className="absolute top-4 right-4 btn-gradient px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 shadow-lg"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open in Maps
              </a>
            </div>
          </Reveal>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 pt-2">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-pink-400" />
              {settings.footerIndiaAddress}
            </span>
            <span className="hidden sm:inline text-white/20">•</span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-purple-400" />
              {settings.contactOfficeHours || 'Mon–Sat: 10:00 AM – 7:00 PM'}
            </span>
            <span className="hidden sm:inline text-white/20">•</span>
            <span className="inline-flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-pink-400" />
              {settings.consultPhone}
            </span>
          </div>
        </div>
      </section>
      </main>

      <Footer settings={{ ...brand, ...contact }} services={footerServices} onNavigate={navigateWithLoader} />
    </div>
  );
}
