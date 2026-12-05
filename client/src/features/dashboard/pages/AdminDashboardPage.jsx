import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  ExternalLink,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { api, clearToken, diffPatch, resolveMediaUrl } from '../../../app/api/apiClient';
import BrandLogo from '../../../components/common/BrandLogo';
import SeoHead from '../../../components/common/SeoHead';
import BlogPostsEditor from '../components/BlogPostsEditor';
import ProjectsEditor from '../components/ProjectsEditor';

const TABS = [
  { id: 'hero', label: 'Hero & Brand' },
  { id: 'about', label: 'About & Support' },
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'blog', label: 'Blog' },
  { id: 'why-stats', label: 'Why Choose & Stats' },
  { id: 'global', label: 'Global & Partners' },
  { id: 'analytics', label: 'Visitor Analytics' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact & Footer' },
  { id: 'leads', label: 'Leads' },
  { id: 'demo-requests', label: 'Demo Requests' },
  { id: 'security', label: 'Security' },
];

function Field({ label, value, onChange, type = 'text', placeholder = '' }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-300 mb-1.5">{label}</label>
      <input
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
      />
    </div>
  );
}

function TextArea({ label, value, onChange, rows = 3 }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-300 mb-1.5">{label}</label>
      <textarea
        rows={rows}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
      />
    </div>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('hero');
  const [content, setContent] = useState(null);
  const [settings, setSettings] = useState({});
  const [snapshots, setSnapshots] = useState({});
  const [leads, setLeads] = useState([]);
  const [demoRequests, setDemoRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [uploadingField, setUploadingField] = useState('');
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  async function loadAll() {
    setLoading(true);
    try {
      const [
        brandRes,
        homeRes,
        aboutRes,
        servicesRes,
        productsRes,
        projectsRes,
        eduRes,
        blogRes,
        contactRes,
        lRes,
        dRes,
      ] = await Promise.all([
        api.getBrand(),
        api.getHome(),
        api.getAbout(),
        api.getServices(),
        api.getProducts(),
        api.getAdminProjects(),
        api.getEducation(),
        api.getAdminBlog(),
        api.getContact(),
        api.getConsultations(),
        api.getDemoRequests(),
      ]);

      const domainMap = {
        brand: brandRes.settings || {},
        home: homeRes.settings || {},
        about: aboutRes.settings || {},
        services: servicesRes.settings || {},
        products: productsRes.settings || {},
        projects: projectsRes.settings || {},
        education: eduRes.settings || {},
        blog: blogRes.settings || {},
        contact: contactRes.settings || {},
      };

      setSnapshots(domainMap);
      setSettings({
        ...domainMap.brand,
        ...domainMap.home,
        ...domainMap.about,
        ...domainMap.services,
        ...domainMap.products,
        ...domainMap.projects,
        ...domainMap.education,
        ...domainMap.blog,
        ...domainMap.contact,
      });
      setContent({
        whyChoose: homeRes.whyChoose || [],
        stats: homeRes.stats || [],
        countries: homeRes.countries || [],
        partners: homeRes.partners || [],
        visitorRegions: homeRes.visitorRegions || [],
        testimonials: homeRes.testimonials || [],
        services: servicesRes.services || [],
        products: productsRes.products || [],
        projects: projectsRes.projects || [],
        courses: eduRes.courses || [],
        blogPosts: blogRes.posts || [],
      });
      setLeads(lRes.consultations || []);
      setDemoRequests(dRes.demoRequests || []);
    } catch (err) {
      notify(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function saveSettings(e) {
    if (e) e.preventDefault();
    setSaving(true);
    try {
      const patchers = [
        ['brand', api.patchBrand],
        ['home', api.patchHomeSettings],
        ['about', api.patchAbout],
        ['services', api.patchServicesSettings],
        ['products', api.patchProductsSettings],
        ['projects', api.patchProjectsSettings],
        ['education', api.patchEducationSettings],
        ['blog', api.patchBlogSettings],
        ['contact', api.patchContact],
      ];

      let updatedCount = 0;
      const nextSnapshots = { ...snapshots };

      for (const [domain, patchFn] of patchers) {
        const initialSlice = snapshots[domain] || {};
        const currentSlice = {};
        for (const key of Object.keys(initialSlice)) {
          currentSlice[key] = settings[key];
        }
        const patch = diffPatch(initialSlice, currentSlice);
        if (Object.keys(patch).length > 0) {
          const res = await patchFn(patch);
          nextSnapshots[domain] = res.settings;
          updatedCount += Object.keys(patch).length;
        }
      }

      if (updatedCount === 0) {
        notify('No changes to save');
      } else {
        setSnapshots(nextSnapshots);
        notify(`Saved ${updatedCount} changed field${updatedCount > 1 ? 's' : ''} via PATCH!`);
      }
    } catch (err) {
      notify(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleFileUpload(file, previousUrl, onUrl) {
    if (!file) return;
    setUploadingField('uploading');
    try {
      const res = await api.uploadFile(file, previousUrl);
      onUrl(res.url);
      notify('Media uploaded (old file removed)! Click Save Changes to persist.');
    } catch (err) {
      notify(`Upload error: ${err.message}`);
    } finally {
      setUploadingField('');
    }
  }

  async function handleCreate(resource, payload) {
    try {
      if (resource === 'services') await api.createService(payload);
      else if (resource === 'products') await api.createProduct(payload);
      else if (resource === 'projects') await api.createProject(payload);
      else if (resource === 'courses') await api.createCourse(payload);
      else if (resource === 'blogPosts') await api.createBlogPost(payload);
      else await api.createHomeItem(resource, payload);
      await loadAll();
      notify('Item added!');
    } catch (err) {
      notify(`Error: ${err.message}`);
    }
  }

  async function handleUpdate(resource, id, payload) {
    try {
      if (resource === 'services') await api.updateService(id, payload);
      else if (resource === 'products') await api.updateProduct(id, payload);
      else if (resource === 'projects') await api.updateProject(id, payload);
      else if (resource === 'courses') await api.updateCourse(id, payload);
      else if (resource === 'blogPosts') await api.updateBlogPost(id, payload);
      else await api.updateHomeItem(resource, id, payload);
      await loadAll();
      notify('Item updated!');
    } catch (err) {
      notify(`Error: ${err.message}`);
    }
  }

  async function handleDelete(resource, id) {
    try {
      if (resource === 'services') await api.deleteService(id);
      else if (resource === 'products') await api.deleteProduct(id);
      else if (resource === 'projects') await api.deleteProject(id);
      else if (resource === 'courses') await api.deleteCourse(id);
      else if (resource === 'blogPosts') await api.deleteBlogPost(id);
      else await api.deleteHomeItem(resource, id);
      await loadAll();
      notify('Item deleted!');
    } catch (err) {
      notify(`Error: ${err.message}`);
    }
  }

  function logout() {
    clearToken();
    navigate('/admin/login', { replace: true });
  }

  if (loading || !content) {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center text-slate-400 text-sm">
        Loading Admin Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200">
      <SeoHead title="Admin CMS — Taruna Technology" description="Admin CMS Dashboard" path="/admin" noIndex />
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#0b091e]/90 backdrop-blur-xl border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo compact />
            <span className="hidden sm:inline-block text-xs px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-400/25">
              Admin CMS
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white px-3 py-2 rounded-lg glass-card"
            >
              View Live Site <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-300 hover:text-rose-200 px-3 py-2 rounded-lg bg-rose-500/10 border border-rose-500/25 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 glass-card border-emerald-400/40 px-4 py-3 rounded-xl text-sm text-emerald-300 flex items-center gap-2 shadow-2xl">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {toast}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-8">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3 space-y-1.5">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                tab === t.id
                  ? 'btn-gradient text-white shadow-lg shadow-purple-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {t.label}
              {t.id === 'leads' && leads.length > 0 && (
                <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-white/15">{leads.length}</span>
              )}
              {t.id === 'demo-requests' && demoRequests.length > 0 && (
                <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-white/15">{demoRequests.length}</span>
              )}
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-9 space-y-6">
          {tab === 'hero' && (
            <form onSubmit={saveSettings} className="glass-card rounded-2xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-white">Hero, Video & Brand Settings</h2>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-gradient px-5 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <Field
                  label="Brand Name"
                  value={settings.brandName}
                  onChange={(v) => setSettings({ ...settings, brandName: v })}
                />
                <Field
                  label="Brand Subtext"
                  value={settings.brandSubtext}
                  onChange={(v) => setSettings({ ...settings, brandSubtext: v })}
                />
                <Field
                  label="Brand Tagline"
                  value={settings.brandTagline}
                  onChange={(v) => setSettings({ ...settings, brandTagline: v })}
                />
              </div>

              {/* Custom Logo Upload */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-white">Custom Logo (optional — leave empty for SVG circuit logo)</p>
                    <p className="text-[11px] text-slate-400">Upload PNG/SVG or paste URL</p>
                  </div>
                  <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-purple-500/20 border border-purple-400/30 text-xs font-semibold text-purple-200 cursor-pointer hover:bg-purple-500/30">
                    <Upload className="w-3.5 h-3.5" />
                    {uploadingField ? 'Uploading...' : 'Upload Logo'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e.target.files?.[0], settings.logoUrl, (url) =>
                          setSettings((s) => ({ ...s, logoUrl: url }))
                        )
                      }
                    />
                  </label>
                </div>
                <Field
                  label="Logo URL"
                  value={settings.logoUrl}
                  onChange={(v) => setSettings({ ...settings, logoUrl: v })}
                  placeholder="https://... or /uploads/..."
                />
              </div>

              {/* Hero Background Video Upload + Preview */}
              <div className="p-4 rounded-xl bg-purple-500/[0.06] border border-purple-500/25 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-white">Hero Background Video (MP4 / WebM)</p>
                    <p className="text-xs text-slate-400">Upload a video file from your computer or paste any MP4 URL</p>
                  </div>
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-gradient text-xs font-bold text-white cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    Upload Video
                    <input
                      type="file"
                      accept="video/mp4,video/webm"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e.target.files?.[0], settings.heroBgVideoUrl, (url) =>
                          setSettings((s) => ({ ...s, heroBgVideoUrl: url }))
                        )
                      }
                    />
                  </label>
                </div>
                <Field
                  label="Hero Background Video URL"
                  value={settings.heroBgVideoUrl}
                  onChange={(v) => setSettings({ ...settings, heroBgVideoUrl: v })}
                />
                {settings.heroBgVideoUrl && (
                  <video
                    key={settings.heroBgVideoUrl}
                    src={resolveMediaUrl(settings.heroBgVideoUrl)}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-44 object-cover rounded-xl border border-white/10"
                  />
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="Hero Eyebrow"
                  value={settings.heroEyebrow}
                  onChange={(v) => setSettings({ ...settings, heroEyebrow: v })}
                />
                <Field
                  label="Hero Rotating Badge Text"
                  value={settings.heroBadgeText}
                  onChange={(v) => setSettings({ ...settings, heroBadgeText: v })}
                />
                <Field
                  label="Hero Title Line 1"
                  value={settings.heroTitleLine1}
                  onChange={(v) => setSettings({ ...settings, heroTitleLine1: v })}
                />
                <Field
                  label="Hero Title Line 2"
                  value={settings.heroTitleLine2}
                  onChange={(v) => setSettings({ ...settings, heroTitleLine2: v })}
                />
                <Field
                  label="Hero Title Line 3 (Gradient)"
                  value={settings.heroTitleGradient}
                  onChange={(v) => setSettings({ ...settings, heroTitleGradient: v })}
                />
                <Field
                  label="Hero CTA Button Label"
                  value={settings.heroCtaLabel}
                  onChange={(v) => setSettings({ ...settings, heroCtaLabel: v })}
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <Field
                  label="Subtitle Before"
                  value={settings.heroSubtitleBefore}
                  onChange={(v) => setSettings({ ...settings, heroSubtitleBefore: v })}
                />
                <Field
                  label="Green Highlight Badge"
                  value={settings.heroHighlight1}
                  onChange={(v) => setSettings({ ...settings, heroHighlight1: v })}
                />
                <Field
                  label="Purple Highlight Badge"
                  value={settings.heroHighlight2}
                  onChange={(v) => setSettings({ ...settings, heroHighlight2: v })}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="Bottom Stat 1"
                  value={settings.heroBottomStat1}
                  onChange={(v) => setSettings({ ...settings, heroBottomStat1: v })}
                />
                <Field
                  label="Bottom Stat 2"
                  value={settings.heroBottomStat2}
                  onChange={(v) => setSettings({ ...settings, heroBottomStat2: v })}
                />
              </div>
            </form>
          )}

          {tab === 'about' && (
            <form onSubmit={saveSettings} className="glass-card rounded-2xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-white">About Section, About Page & Support</h2>
                <button type="submit" disabled={saving} className="btn-gradient px-5 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>

              <div className="p-4 rounded-xl bg-purple-500/[0.06] border border-purple-500/25 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-white">About Page Hero Background Video</p>
                    <p className="text-xs text-slate-400">Upload an MP4/WebM or paste a URL for the /about hero background</p>
                  </div>
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-gradient text-xs font-bold text-white cursor-pointer">
                    <Upload className="w-3.5 h-3.5" /> Upload Video
                    <input
                      type="file"
                      accept="video/mp4,video/webm"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e.target.files?.[0], settings.aboutHeroBgVideoUrl, (url) =>
                          setSettings((s) => ({ ...s, aboutHeroBgVideoUrl: url }))
                        )
                      }
                    />
                  </label>
                </div>
                <Field
                  label="About Hero Video URL"
                  value={settings.aboutHeroBgVideoUrl}
                  onChange={(v) => setSettings({ ...settings, aboutHeroBgVideoUrl: v })}
                />
                {settings.aboutHeroBgVideoUrl && (
                  <video
                    key={settings.aboutHeroBgVideoUrl}
                    src={resolveMediaUrl(settings.aboutHeroBgVideoUrl)}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-36 object-cover rounded-xl border border-white/10"
                  />
                )}
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <Field label="About Hero Eyebrow" value={settings.aboutHeroEyebrow} onChange={(v) => setSettings({ ...settings, aboutHeroEyebrow: v })} />
                <Field label="About Hero Title 1" value={settings.aboutHeroTitleLine1} onChange={(v) => setSettings({ ...settings, aboutHeroTitleLine1: v })} />
                <Field label="About Hero Gradient" value={settings.aboutHeroTitleGradient} onChange={(v) => setSettings({ ...settings, aboutHeroTitleGradient: v })} />
                <Field label="About Hero Title 2" value={settings.aboutHeroTitleLine2} onChange={(v) => setSettings({ ...settings, aboutHeroTitleLine2: v })} />
                <Field label="About Hero CTA" value={settings.aboutHeroCtaLabel} onChange={(v) => setSettings({ ...settings, aboutHeroCtaLabel: v })} />
              </div>
              <TextArea label="About Hero Description" value={settings.aboutHeroDescription} onChange={(v) => setSettings({ ...settings, aboutHeroDescription: v })} />

              <div className="pt-4 border-t border-white/10 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-purple-300">Digital Transformation Section (/about)</p>
                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Transform Eyebrow" value={settings.aboutTransformEyebrow} onChange={(v) => setSettings({ ...settings, aboutTransformEyebrow: v })} />
                  <Field label="Transform Title" value={settings.aboutTransformTitle} onChange={(v) => setSettings({ ...settings, aboutTransformTitle: v })} />
                  <Field label="Transform Highlight" value={settings.aboutTransformTitleHighlight} onChange={(v) => setSettings({ ...settings, aboutTransformTitleHighlight: v })} />
                </div>
                <TextArea label="Transform Paragraph 1" value={settings.aboutTransformPara1} onChange={(v) => setSettings({ ...settings, aboutTransformPara1: v })} />
                <TextArea label="Transform Paragraph 2" value={settings.aboutTransformPara2} onChange={(v) => setSettings({ ...settings, aboutTransformPara2: v })} />
              </div>

              <div className="pt-4 border-t border-white/10 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-purple-300">About Bottom CTA Card (/about)</p>
                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="CTA Title" value={settings.aboutCtaTitle} onChange={(v) => setSettings({ ...settings, aboutCtaTitle: v })} />
                  <Field label="CTA Subtitle" value={settings.aboutCtaSubtitle} onChange={(v) => setSettings({ ...settings, aboutCtaSubtitle: v })} />
                  <Field label="CTA Button Label" value={settings.aboutCtaButtonLabel} onChange={(v) => setSettings({ ...settings, aboutCtaButtonLabel: v })} />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-purple-300">Home About & Support Hexagons</p>
                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Home About Eyebrow" value={settings.aboutEyebrow} onChange={(v) => setSettings({ ...settings, aboutEyebrow: v })} />
                  <Field label="Home About Title" value={settings.aboutTitle} onChange={(v) => setSettings({ ...settings, aboutTitle: v })} />
                  <Field label="Home About Highlight" value={settings.aboutTitleHighlight} onChange={(v) => setSettings({ ...settings, aboutTitleHighlight: v })} />
                </div>
                <TextArea label="Home About Paragraph 1" value={settings.aboutPara1} onChange={(v) => setSettings({ ...settings, aboutPara1: v })} />
                <TextArea label="Home About Paragraph 2" value={settings.aboutPara2} onChange={(v) => setSettings({ ...settings, aboutPara2: v })} />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Support Eyebrow" value={settings.supportEyebrow} onChange={(v) => setSettings({ ...settings, supportEyebrow: v })} />
                  <Field label="Support Title" value={settings.supportTitle} onChange={(v) => setSettings({ ...settings, supportTitle: v })} />
                </div>
              </div>
            </form>
          )}

          {tab === 'services' && (
            <div className="space-y-6">
              <form onSubmit={saveSettings} className="glass-card rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold text-white">Services Page Hero &amp; Process Settings</h2>
                  <button type="submit" disabled={saving} className="btn-gradient px-5 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer">
                    <Save className="w-4 h-4" /> Save Changes
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-purple-500/[0.06] border border-purple-500/25 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-white">Services Page Hero Background Video</p>
                      <p className="text-xs text-slate-400">Upload an MP4/WebM or paste a URL for the /services hero background</p>
                    </div>
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-gradient text-xs font-bold text-white cursor-pointer">
                      <Upload className="w-3.5 h-3.5" /> Upload Video
                      <input
                        type="file"
                        accept="video/mp4,video/webm"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e.target.files?.[0], settings.servicesHeroBgVideoUrl, (url) =>
                            setSettings((s) => ({ ...s, servicesHeroBgVideoUrl: url }))
                          )
                        }
                      />
                    </label>
                  </div>
                  <Field
                    label="Services Hero Video URL"
                    value={settings.servicesHeroBgVideoUrl}
                    onChange={(v) => setSettings({ ...settings, servicesHeroBgVideoUrl: v })}
                  />
                  {settings.servicesHeroBgVideoUrl && (
                    <video
                      key={settings.servicesHeroBgVideoUrl}
                      src={resolveMediaUrl(settings.servicesHeroBgVideoUrl)}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-36 object-cover rounded-xl border border-white/10"
                    />
                  )}
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Hero Badge" value={settings.servicesHeroBadge} onChange={(v) => setSettings({ ...settings, servicesHeroBadge: v })} />
                  <Field label="Hero Title" value={settings.servicesHeroTitle} onChange={(v) => setSettings({ ...settings, servicesHeroTitle: v })} />
                  <Field label="Hero Highlight" value={settings.servicesHeroTitleHighlight} onChange={(v) => setSettings({ ...settings, servicesHeroTitleHighlight: v })} />
                </div>
                <TextArea label="Hero Description" value={settings.servicesHeroDescription} onChange={(v) => setSettings({ ...settings, servicesHeroDescription: v })} />
                <div className="grid sm:grid-cols-4 gap-4">
                  <Field label="Perf Stat 1 Value" value={settings.servicesPerfStat1Value} onChange={(v) => setSettings({ ...settings, servicesPerfStat1Value: v })} />
                  <Field label="Perf Stat 1 Label" value={settings.servicesPerfStat1Label} onChange={(v) => setSettings({ ...settings, servicesPerfStat1Label: v })} />
                  <Field label="Perf Stat 2 Value" value={settings.servicesPerfStat2Value} onChange={(v) => setSettings({ ...settings, servicesPerfStat2Value: v })} />
                  <Field label="Perf Stat 2 Label" value={settings.servicesPerfStat2Label} onChange={(v) => setSettings({ ...settings, servicesPerfStat2Label: v })} />
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Process Badge" value={settings.servicesProcessBadge} onChange={(v) => setSettings({ ...settings, servicesProcessBadge: v })} />
                  <Field label="Process Title" value={settings.servicesProcessTitle} onChange={(v) => setSettings({ ...settings, servicesProcessTitle: v })} />
                  <Field label="Process Highlight" value={settings.servicesProcessTitleHighlight} onChange={(v) => setSettings({ ...settings, servicesProcessTitleHighlight: v })} />
                  <Field label="Bottom CTA Title" value={settings.servicesCtaTitle} onChange={(v) => setSettings({ ...settings, servicesCtaTitle: v })} />
                  <Field label="Bottom CTA Subtitle" value={settings.servicesCtaSubtitle} onChange={(v) => setSettings({ ...settings, servicesCtaSubtitle: v })} />
                  <Field label="Bottom CTA Button" value={settings.servicesCtaButtonLabel} onChange={(v) => setSettings({ ...settings, servicesCtaButtonLabel: v })} />
                </div>
              </form>

              <ProcessStepsEditor
                steps={settings.servicesProcessSteps || []}
                saving={saving}
                onChange={(nextSteps) => setSettings({ ...settings, servicesProcessSteps: nextSteps })}
                onSave={() => saveSettings()}
              />

              <CollectionPanel
                title="IT Services & Solutions"
                items={content.services}
                fields={[
                  { key: 'title', label: 'Title' },
                  { key: 'description', label: 'Description' },
                  { key: 'icon', label: 'Icon (Code2, Smartphone, LayoutGrid, Users, TrendingUp, Server, Globe, Layout)' },
                  { key: 'color', label: 'Color (purple, blue, pink, emerald, amber, cyan, violet, sky)' },
                  { key: 'sortOrder', label: 'Order', type: 'number' },
                ]}
                defaultNew={{ title: 'New Service', description: 'Service description', icon: 'Code2', color: 'purple', link: '#consultation', sortOrder: 9 }}
                onCreate={(p) => handleCreate('services', p)}
                onUpdate={(id, p) => handleUpdate('services', id, p)}
                onDelete={(id) => handleDelete('services', id)}
              />
            </div>
          )}

          {tab === 'why-stats' && (
            <div className="space-y-6">
              <ProcessStepsEditor
                steps={settings.servicesProcessSteps || []}
                saving={saving}
                onChange={(nextSteps) => setSettings({ ...settings, servicesProcessSteps: nextSteps })}
                onSave={() => saveSettings()}
              />

              <CollectionPanel
                title="Why Choose Cards (01, 02, 03)"
                items={content.whyChoose}
                fields={[
                  { key: 'numberLabel', label: 'Number (e.g. 01)' },
                  { key: 'icon', label: 'Icon (Target, Zap, Users)' },
                  { key: 'title', label: 'Title' },
                  { key: 'description', label: 'Description' },
                  { key: 'sortOrder', label: 'Order', type: 'number' },
                ]}
                defaultNew={{ numberLabel: '04', icon: 'Sparkles', title: 'New Advantage:', description: 'Details...', sortOrder: 4 }}
                onCreate={(p) => handleCreate('why-choose', p)}
                onUpdate={(id, p) => handleUpdate('why-choose', id, p)}
                onDelete={(id) => handleDelete('why-choose', id)}
              />
              <ProcessStepsEditor
                steps={settings.servicesProcessSteps || []}
                saving={saving}
                onChange={(nextSteps) => setSettings({ ...settings, servicesProcessSteps: nextSteps })}
                onSave={() => saveSettings()}
              />

              <CollectionPanel
                title="Accomplishment Stats"
                items={content.stats}
                fields={[
                  { key: 'icon', label: 'Icon (Award, Package, RefreshCw, Globe)' },
                  { key: 'value', label: 'Value (e.g. 1,250+)' },
                  { key: 'label', label: 'Label' },
                  { key: 'sortOrder', label: 'Order', type: 'number' },
                ]}
                defaultNew={{ icon: 'Award', value: '500+', label: 'Happy Clients', sortOrder: 5 }}
                onCreate={(p) => handleCreate('stats', p)}
                onUpdate={(id, p) => handleUpdate('stats', id, p)}
                onDelete={(id) => handleDelete('stats', id)}
              />
            </div>
          )}

          {tab === 'global' && (
            <div className="space-y-6">
              <ProcessStepsEditor
                steps={settings.servicesProcessSteps || []}
                saving={saving}
                onChange={(nextSteps) => setSettings({ ...settings, servicesProcessSteps: nextSteps })}
                onSave={() => saveSettings()}
              />

              <CollectionPanel
                title="Global Reach Countries"
                items={content.countries}
                fields={[
                  { key: 'name', label: 'Country Name' },
                  { key: 'flagCode', label: 'ISO 2-Letter Code (us, gb, ae, sg, de, in)' },
                  { key: 'sortOrder', label: 'Order', type: 'number' },
                ]}
                defaultNew={{ name: 'Japan', flagCode: 'jp', sortOrder: 9 }}
                onCreate={(p) => handleCreate('countries', p)}
                onUpdate={(id, p) => handleUpdate('countries', id, p)}
                onDelete={(id) => handleDelete('countries', id)}
              />
              <ProcessStepsEditor
                steps={settings.servicesProcessSteps || []}
                saving={saving}
                onChange={(nextSteps) => setSettings({ ...settings, servicesProcessSteps: nextSteps })}
                onSave={() => saveSettings()}
              />

              <CollectionPanel
                title="Associate Partners"
                items={content.partners}
                fields={[
                  { key: 'name', label: 'Partner Name' },
                  { key: 'logoUrl', label: 'Logo URL (optional)' },
                  { key: 'websiteUrl', label: 'Website URL' },
                  { key: 'rowGroup', label: 'Marquee Row (1 or 2)', type: 'number' },
                ]}
                defaultNew={{ name: 'New Partner', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 11 }}
                onCreate={(p) => handleCreate('partners', p)}
                onUpdate={(id, p) => handleUpdate('partners', id, p)}
                onDelete={(id) => handleDelete('partners', id)}
              />
            </div>
          )}

          {tab === 'analytics' && (
            <div className="space-y-6">
              <form onSubmit={saveSettings} className="glass-card rounded-2xl p-6 flex flex-wrap items-end justify-between gap-4">
                <div className="flex-1 min-w-[200px]">
                  <Field
                    label="Total Visitors Counter"
                    type="number"
                    value={settings.totalVisitors}
                    onChange={(v) => setSettings({ ...settings, totalVisitors: v })}
                  />
                </div>
                <button type="submit" disabled={saving} className="btn-gradient px-5 py-2.5 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer">
                  <Save className="w-4 h-4" /> Save Total
                </button>
              </form>

              <CollectionPanel
                title="Visitor Regions"
                items={content.visitorRegions}
                fields={[
                  { key: 'region', label: 'Region Name' },
                  { key: 'visitorsCount', label: 'Visitors Count', type: 'number' },
                  { key: 'percentage', label: 'Percentage (%)', type: 'number' },
                  { key: 'color', label: 'Bar Color Hex (#ec4899)' },
                ]}
                defaultNew={{ region: 'Middle East', visitorsCount: 1200, percentage: 5, color: '#a855f7', sortOrder: 5 }}
                onCreate={(p) => handleCreate('visitor-regions', p)}
                onUpdate={(id, p) => handleUpdate('visitor-regions', id, p)}
                onDelete={(id) => handleDelete('visitor-regions', id)}
              />
            </div>
          )}

          {tab === 'testimonials' && (
            <CollectionPanel
              title="Client Testimonials"
              items={content.testimonials}
              fields={[
                { key: 'quote', label: 'Quote' },
                { key: 'authorName', label: 'Author Name' },
                { key: 'authorRole', label: 'Author Role' },
                { key: 'initials', label: 'Initials (e.g. SP)' },
                { key: 'rating', label: 'Rating (1-5)', type: 'number' },
              ]}
              defaultNew={{ quote: '“Great service!”', authorName: 'Client Name', authorRole: 'CEO', initials: 'CN', rating: 5, sortOrder: 5 }}
              onCreate={(p) => handleCreate('testimonials', p)}
              onUpdate={(id, p) => handleUpdate('testimonials', id, p)}
              onDelete={(id) => handleDelete('testimonials', id)}
            />
          )}

          {tab === 'contact' && (
            <form onSubmit={saveSettings} className="glass-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-white">Contact & Footer Settings</h2>
                <button type="submit" disabled={saving} className="btn-gradient px-5 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Consultation Phone" value={settings.consultPhone} onChange={(v) => setSettings({ ...settings, consultPhone: v })} />
                <Field label="Consultation Email" value={settings.consultEmail} onChange={(v) => setSettings({ ...settings, consultEmail: v })} />
                <Field label="India Address" value={settings.footerIndiaAddress} onChange={(v) => setSettings({ ...settings, footerIndiaAddress: v })} />
                <Field label="India Phone" value={settings.footerIndiaPhone} onChange={(v) => setSettings({ ...settings, footerIndiaPhone: v })} />
                <Field label="USA Address" value={settings.footerUsaAddress} onChange={(v) => setSettings({ ...settings, footerUsaAddress: v })} />
                <Field label="USA Phone" value={settings.footerUsaPhone} onChange={(v) => setSettings({ ...settings, footerUsaPhone: v })} />
                <Field label="Footer Copyright" value={settings.footerCopyright} onChange={(v) => setSettings({ ...settings, footerCopyright: v })} />
                <Field label="Footer Tagline" value={settings.footerTagline} onChange={(v) => setSettings({ ...settings, footerTagline: v })} />
                <Field label="Office Hours" value={settings.contactOfficeHours} onChange={(v) => setSettings({ ...settings, contactOfficeHours: v })} />
                <Field label="Open in Maps Link URL" value={settings.contactMapLinkUrl} onChange={(v) => setSettings({ ...settings, contactMapLinkUrl: v })} />
              </div>
              <Field label="Google Maps Embed Iframe URL" value={settings.contactMapEmbedUrl} onChange={(v) => setSettings({ ...settings, contactMapEmbedUrl: v })} />
              <TextArea label="Footer Description" value={settings.footerDescription} onChange={(v) => setSettings({ ...settings, footerDescription: v })} />
            </form>
          )}

          {tab === 'products' && (
            <div className="space-y-6">
              <form onSubmit={saveSettings} className="glass-card rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold text-white">Products Page Hero &amp; Settings</h2>
                  <button type="submit" disabled={saving} className="btn-gradient px-5 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer">
                    <Save className="w-4 h-4" /> Save Changes
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-purple-500/[0.06] border border-purple-500/25 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-white">Products Page Hero Background Video (hero.mp4)</p>
                      <p className="text-xs text-slate-400">Upload an MP4/WebM or paste a URL for the /products hero background</p>
                    </div>
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-gradient text-xs font-bold text-white cursor-pointer">
                      <Upload className="w-3.5 h-3.5" /> Upload Video
                      <input
                        type="file"
                        accept="video/mp4,video/webm"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e.target.files?.[0], settings.productsHeroBgVideoUrl, (url) =>
                            setSettings((s) => ({ ...s, productsHeroBgVideoUrl: url }))
                          )
                        }
                      />
                    </label>
                  </div>
                  <Field
                    label="Products Hero Video URL"
                    value={settings.productsHeroBgVideoUrl}
                    onChange={(v) => setSettings({ ...settings, productsHeroBgVideoUrl: v })}
                  />
                  {settings.productsHeroBgVideoUrl && (
                    <video
                      key={settings.productsHeroBgVideoUrl}
                      src={resolveMediaUrl(settings.productsHeroBgVideoUrl)}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-36 object-cover rounded-xl border border-white/10"
                    />
                  )}
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Hero Badge" value={settings.productsHeroBadge} onChange={(v) => setSettings({ ...settings, productsHeroBadge: v })} />
                  <Field label="Hero Title" value={settings.productsHeroTitle} onChange={(v) => setSettings({ ...settings, productsHeroTitle: v })} />
                  <Field label="Hero Highlight" value={settings.productsHeroTitleHighlight} onChange={(v) => setSettings({ ...settings, productsHeroTitleHighlight: v })} />
                </div>
                <TextArea label="Hero Description" value={settings.productsHeroDescription} onChange={(v) => setSettings({ ...settings, productsHeroDescription: v })} />
                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Section Eyebrow" value={settings.productsSectionEyebrow} onChange={(v) => setSettings({ ...settings, productsSectionEyebrow: v })} />
                  <Field label="Section Title" value={settings.productsSectionTitle} onChange={(v) => setSettings({ ...settings, productsSectionTitle: v })} />
                  <Field label="Section Highlight" value={settings.productsSectionTitleHighlight} onChange={(v) => setSettings({ ...settings, productsSectionTitleHighlight: v })} />
                  <Field label="Bottom CTA Title" value={settings.productsCtaTitle} onChange={(v) => setSettings({ ...settings, productsCtaTitle: v })} />
                  <Field label="Bottom CTA Subtitle" value={settings.productsCtaSubtitle} onChange={(v) => setSettings({ ...settings, productsCtaSubtitle: v })} />
                </div>
              </form>

              <ProductsEditor
                items={content.products || []}
                onCreate={(p) => handleCreate('products', p)}
                onUpdate={(id, p) => handleUpdate('products', id, p)}
                onDelete={(id) => handleDelete('products', id)}
              />
            </div>
          )}

          {tab === 'projects' && (
            <div className="space-y-6">
              <form onSubmit={saveSettings} className="glass-card rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold text-white">Projects Page Hero &amp; Settings</h2>
                  <button type="submit" disabled={saving} className="btn-gradient px-5 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer">
                    <Save className="w-4 h-4" /> Save Changes
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-purple-500/[0.06] border border-purple-500/25 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-white">Projects Hero Background Video</p>
                      <p className="text-xs text-slate-400">Upload an MP4/WebM or paste a URL for the /projects hero</p>
                    </div>
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-gradient text-xs font-bold text-white cursor-pointer">
                      <Upload className="w-3.5 h-3.5" /> Upload Video
                      <input
                        type="file"
                        accept="video/mp4,video/webm"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e.target.files?.[0], settings.projectsHeroBgVideoUrl, (url) =>
                            setSettings((s) => ({ ...s, projectsHeroBgVideoUrl: url }))
                          )
                        }
                      />
                    </label>
                  </div>
                  <Field
                    label="Projects Hero Video URL"
                    value={settings.projectsHeroBgVideoUrl}
                    onChange={(v) => setSettings({ ...settings, projectsHeroBgVideoUrl: v })}
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Hero Badge" value={settings.projectsHeroBadge} onChange={(v) => setSettings({ ...settings, projectsHeroBadge: v })} />
                  <Field label="Hero Title" value={settings.projectsHeroTitle} onChange={(v) => setSettings({ ...settings, projectsHeroTitle: v })} />
                  <Field label="Hero Title Highlight" value={settings.projectsHeroTitleHighlight} onChange={(v) => setSettings({ ...settings, projectsHeroTitleHighlight: v })} />
                </div>
                <TextArea label="Hero Description" value={settings.projectsHeroDescription} onChange={(v) => setSettings({ ...settings, projectsHeroDescription: v })} rows={2} />

                <div className="grid sm:grid-cols-3 gap-4 pt-3 border-t border-white/10">
                  <Field label="Section Eyebrow" value={settings.projectsSectionEyebrow} onChange={(v) => setSettings({ ...settings, projectsSectionEyebrow: v })} />
                  <Field label="Section Title" value={settings.projectsSectionTitle} onChange={(v) => setSettings({ ...settings, projectsSectionTitle: v })} />
                  <Field label="Section Highlight" value={settings.projectsSectionTitleHighlight} onChange={(v) => setSettings({ ...settings, projectsSectionTitleHighlight: v })} />
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-white/10">
                  <Field label="Bottom CTA Title" value={settings.projectsCtaTitle} onChange={(v) => setSettings({ ...settings, projectsCtaTitle: v })} />
                  <Field label="Bottom CTA Subtitle" value={settings.projectsCtaSubtitle} onChange={(v) => setSettings({ ...settings, projectsCtaSubtitle: v })} />
                </div>
              </form>

              <ProjectsEditor
                items={content.projects || []}
                onCreate={(p) => handleCreate('projects', p)}
                onUpdate={(id, p) => handleUpdate('projects', id, p)}
                onDelete={(id) => handleDelete('projects', id)}
                onNotify={notify}
              />
            </div>
          )}

          {tab === 'education' && (
            <div className="space-y-6">
              <form onSubmit={saveSettings} className="glass-card rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold text-white">Education Page Hero &amp; Settings</h2>
                  <button type="submit" disabled={saving} className="btn-gradient px-5 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer">
                    <Save className="w-4 h-4" /> Save Changes
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-purple-500/[0.06] border border-purple-500/25 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-white">Education Hero Background Video</p>
                      <p className="text-xs text-slate-400">Upload an MP4/WebM or paste a URL for the /education hero</p>
                    </div>
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-gradient text-xs font-bold text-white cursor-pointer">
                      <Upload className="w-3.5 h-3.5" /> Upload Video
                      <input
                        type="file"
                        accept="video/mp4,video/webm"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e.target.files?.[0], settings.eduHeroBgVideoUrl, (url) =>
                            setSettings((s) => ({ ...s, eduHeroBgVideoUrl: url }))
                          )
                        }
                      />
                    </label>
                  </div>
                  <Field
                    label="Education Hero Video URL"
                    value={settings.eduHeroBgVideoUrl}
                    onChange={(v) => setSettings({ ...settings, eduHeroBgVideoUrl: v })}
                  />
                  {settings.eduHeroBgVideoUrl && (
                    <video
                      key={settings.eduHeroBgVideoUrl}
                      src={resolveMediaUrl(settings.eduHeroBgVideoUrl)}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-36 object-cover rounded-xl border border-white/10"
                    />
                  )}
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Field label="Hero Badge" value={settings.eduHeroBadge} onChange={(v) => setSettings({ ...settings, eduHeroBadge: v })} />
                  <Field label="Hero Title 1" value={settings.eduHeroTitleLine1} onChange={(v) => setSettings({ ...settings, eduHeroTitleLine1: v })} />
                  <Field label="Hero Gradient" value={settings.eduHeroTitleGradient} onChange={(v) => setSettings({ ...settings, eduHeroTitleGradient: v })} />
                  <Field label="Hero Title 2" value={settings.eduHeroTitleLine2} onChange={(v) => setSettings({ ...settings, eduHeroTitleLine2: v })} />
                </div>
                <TextArea label="Hero Description" value={settings.eduHeroDescription} onChange={(v) => setSettings({ ...settings, eduHeroDescription: v })} rows={2} />
                <Field label="Hero Cyan Subnote" value={settings.eduHeroSubnote} onChange={(v) => setSettings({ ...settings, eduHeroSubnote: v })} />

                <div className="grid sm:grid-cols-3 gap-4 pt-3 border-t border-white/10">
                  <Field label="Courses Badge" value={settings.eduSectionBadge} onChange={(v) => setSettings({ ...settings, eduSectionBadge: v })} />
                  <Field label="Courses Title" value={settings.eduSectionTitle} onChange={(v) => setSettings({ ...settings, eduSectionTitle: v })} />
                  <Field label="Courses Highlight" value={settings.eduSectionTitleHighlight} onChange={(v) => setSettings({ ...settings, eduSectionTitleHighlight: v })} />
                </div>
                <TextArea label="Courses Subtitle" value={settings.eduSectionSubtitle} onChange={(v) => setSettings({ ...settings, eduSectionSubtitle: v })} rows={2} />

                <div className="grid sm:grid-cols-3 gap-4 pt-3 border-t border-white/10">
                  <Field label="Bottom CTA Badge" value={settings.eduCtaBadge} onChange={(v) => setSettings({ ...settings, eduCtaBadge: v })} />
                  <Field label="Bottom CTA Title" value={settings.eduCtaTitle} onChange={(v) => setSettings({ ...settings, eduCtaTitle: v })} />
                  <Field label="Bottom CTA Subtitle" value={settings.eduCtaSubtitle} onChange={(v) => setSettings({ ...settings, eduCtaSubtitle: v })} />
                </div>
              </form>

              <CoursesEditor
                items={content.courses || []}
                onCreate={(p) => handleCreate('courses', p)}
                onUpdate={(id, p) => handleUpdate('courses', id, p)}
                onDelete={(id) => handleDelete('courses', id)}
              />
            </div>
          )}

          {tab === 'blog' && (
            <div className="space-y-6">
              <form onSubmit={saveSettings} className="glass-card rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold text-white">Blog Page Hero &amp; Settings</h2>
                  <button type="submit" disabled={saving} className="btn-gradient px-5 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer">
                    <Save className="w-4 h-4" /> Save Changes
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-purple-500/[0.06] border border-purple-500/25 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-white">Blog Hero Background Video</p>
                      <p className="text-xs text-slate-400">Upload an MP4/WebM or paste a URL for the /blog hero</p>
                    </div>
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-gradient text-xs font-bold text-white cursor-pointer">
                      <Upload className="w-3.5 h-3.5" /> Upload Video
                      <input
                        type="file"
                        accept="video/mp4,video/webm"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e.target.files?.[0], settings.blogHeroBgVideoUrl, (url) =>
                            setSettings((s) => ({ ...s, blogHeroBgVideoUrl: url }))
                          )
                        }
                      />
                    </label>
                  </div>
                  <Field
                    label="Blog Hero Video URL"
                    value={settings.blogHeroBgVideoUrl}
                    onChange={(v) => setSettings({ ...settings, blogHeroBgVideoUrl: v })}
                  />
                  {settings.blogHeroBgVideoUrl && (
                    <video
                      key={settings.blogHeroBgVideoUrl}
                      src={resolveMediaUrl(settings.blogHeroBgVideoUrl)}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-36 object-cover rounded-xl border border-white/10"
                    />
                  )}
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="Hero Badge" value={settings.blogHeroBadge} onChange={(v) => setSettings({ ...settings, blogHeroBadge: v })} />
                  <Field label="Hero Title" value={settings.blogHeroTitle} onChange={(v) => setSettings({ ...settings, blogHeroTitle: v })} />
                  <Field label="Hero Title Highlight" value={settings.blogHeroTitleHighlight} onChange={(v) => setSettings({ ...settings, blogHeroTitleHighlight: v })} />
                </div>
                <TextArea label="Hero Description" value={settings.blogHeroDescription} onChange={(v) => setSettings({ ...settings, blogHeroDescription: v })} rows={2} />

                <div className="grid sm:grid-cols-4 gap-4 pt-3 border-t border-white/10">
                  <Field label="Featured Eyebrow" value={settings.blogFeaturedEyebrow} onChange={(v) => setSettings({ ...settings, blogFeaturedEyebrow: v })} />
                  <Field label="Section Eyebrow" value={settings.blogSectionEyebrow} onChange={(v) => setSettings({ ...settings, blogSectionEyebrow: v })} />
                  <Field label="Section Title" value={settings.blogSectionTitle} onChange={(v) => setSettings({ ...settings, blogSectionTitle: v })} />
                  <Field label="Section Highlight" value={settings.blogSectionTitleHighlight} onChange={(v) => setSettings({ ...settings, blogSectionTitleHighlight: v })} />
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-white/10">
                  <Field label="Bottom CTA Title" value={settings.blogCtaTitle} onChange={(v) => setSettings({ ...settings, blogCtaTitle: v })} />
                  <Field label="Bottom CTA Subtitle" value={settings.blogCtaSubtitle} onChange={(v) => setSettings({ ...settings, blogCtaSubtitle: v })} />
                </div>
              </form>

              <BlogPostsEditor
                items={content.blogPosts || []}
                onCreate={(p) => handleCreate('blogPosts', p)}
                onUpdate={(id, p) => handleUpdate('blogPosts', id, p)}
                onDelete={(id) => handleDelete('blogPosts', id)}
                onNotify={notify}
              />
            </div>
          )}

          {tab === 'leads' && (
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-white">Consultation Leads ({leads.length})</h2>
              {leads.length === 0 ? (
                <p className="text-sm text-slate-400">No consultation requests yet.</p>
              ) : (
                <div className="space-y-3">
                  {leads.map((lead) => (
                    <div key={lead.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span className="font-bold text-white text-sm">{lead.fullName}</span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
                            {lead.service || 'General'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">
                          {lead.email} {lead.phone ? `• ${lead.phone}` : ''}
                        </p>
                        {lead.message && <p className="text-xs text-slate-300 pt-1">{lead.message}</p>}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={lead.status}
                          onChange={async (e) => {
                            await api.updateConsultationStatus(lead.id, e.target.value);
                            await loadAll();
                            notify('Lead status updated');
                          }}
                          className="rounded-lg bg-[#100d24] border border-white/10 px-2.5 py-1.5 text-xs text-white"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="closed">Closed</option>
                        </select>
                        <button
                          type="button"
                          onClick={async () => {
                            await api.deleteConsultation(lead.id);
                            await loadAll();
                            notify('Lead deleted');
                          }}
                          className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'demo-requests' && (
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-white">Product Demo Requests ({demoRequests.length})</h2>
              {demoRequests.length === 0 ? (
                <p className="text-sm text-slate-400">No demo requests submitted yet.</p>
              ) : (
                <div className="space-y-3">
                  {demoRequests.map((req) => (
                    <div key={req.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-white text-sm">{req.fullName}</span>
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-semibold">
                            {req.productName}
                          </span>
                          {req.companyName && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                              {req.companyName}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400">
                          {req.email} • {req.phone}
                        </p>
                        {req.message && <p className="text-xs text-slate-300 pt-1">{req.message}</p>}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={req.status}
                          onChange={async (e) => {
                            await api.updateDemoRequestStatus(req.id, e.target.value);
                            await loadAll();
                            notify('Demo request status updated');
                          }}
                          className="rounded-lg bg-[#100d24] border border-white/10 px-2.5 py-1.5 text-xs text-white"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="closed">Closed</option>
                        </select>
                        <button
                          type="button"
                          onClick={async () => {
                            await api.deleteDemoRequest(req.id);
                            await loadAll();
                            notify('Demo request deleted');
                          }}
                          className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'security' && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  await api.changePassword(pwForm.currentPassword, pwForm.newPassword);
                  setPwForm({ currentPassword: '', newPassword: '' });
                  notify('Admin password updated!');
                } catch (err) {
                  notify(`Error: ${err.message}`);
                }
              }}
              className="glass-card rounded-2xl p-6 space-y-4 max-w-md"
            >
              <h2 className="font-display text-xl font-bold text-white">Change Admin Password</h2>
              <Field
                label="Current Password"
                type="password"
                value={pwForm.currentPassword}
                onChange={(v) => setPwForm({ ...pwForm, currentPassword: v })}
              />
              <Field
                label="New Password (min 6 chars)"
                type="password"
                value={pwForm.newPassword}
                onChange={(v) => setPwForm({ ...pwForm, newPassword: v })}
              />
              <button type="submit" className="btn-gradient px-5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer">
                Update Password
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}

function CollectionPanel({ title, items, fields, defaultNew, onCreate, onUpdate, onDelete }) {
  const [drafts, setDrafts] = useState({});

  useEffect(() => {
    const map = {};
    items.forEach((it) => {
      map[it.id] = { ...it };
    });
    setDrafts(map);
  }, [items]);

  return (
    <div className="glass-card rounded-2xl p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-white">{title}</h2>
        <button
          type="button"
          onClick={() => onCreate(defaultNew)}
          className="btn-gradient px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Item
        </button>
      </div>

      <div className="space-y-4">
        {items.map((item) => {
          const draft = drafts[item.id] || item;
          return (
            <div key={item.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {fields.map((f) => (
                  <Field
                    key={f.key}
                    label={f.label}
                    type={f.type || 'text'}
                    value={draft[f.key]}
                    onChange={(val) =>
                      setDrafts((prev) => ({ ...prev, [item.id]: { ...draft, [f.key]: val } }))
                    }
                  />
                ))}
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onUpdate(item.id, draft)}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" /> Save
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item.id)}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CoursesEditor({ items, onCreate, onUpdate, onDelete }) {
  const [drafts, setDrafts] = useState({});

  useEffect(() => {
    const map = {};
    items.forEach((it) => {
      map[it.id] = {
        ...it,
        tagsText: Array.isArray(it.tags) ? it.tags.join(', ') : '',
      };
    });
    setDrafts(map);
  }, [items]);

  return (
    <div className="glass-card rounded-2xl p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Featured Courses</h2>
          <p className="text-xs text-slate-400">Add or edit courses shown on /education</p>
        </div>
        <button
          type="button"
          onClick={() =>
            onCreate({
              title: 'New Course',
              badge: '',
              description: 'Hands-on training program...',
              duration: '3 Months',
              level: 'Beginner Friendly',
              icon: 'Code2',
              color: 'purple',
              tags: ['Skill 1', 'Skill 2', 'Skill 3'],
              sortOrder: items.length + 1,
            })
          }
          className="btn-gradient px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Course
        </button>
      </div>

      <div className="space-y-4">
        {items.map((item) => {
          const draft = drafts[item.id] || { ...item, tagsText: (item.tags || []).join(', ') };
          const setDraft = (patch) =>
            setDrafts((prev) => ({ ...prev, [item.id]: { ...draft, ...patch } }));

          return (
            <div key={item.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <Field label="Title" value={draft.title} onChange={(v) => setDraft({ title: v })} />
                <Field label="Badge (Most Popular, Hot, Trending)" value={draft.badge} onChange={(v) => setDraft({ badge: v })} />
                <Field label="Duration" value={draft.duration} onChange={(v) => setDraft({ duration: v })} />
                <Field label="Level" value={draft.level} onChange={(v) => setDraft({ level: v })} />
                <Field label="Icon (Code2, Sparkles, Smartphone, Globe, Zap, TrendingUp, Layout)" value={draft.icon} onChange={(v) => setDraft({ icon: v })} />
                <Field label="Color (purple, violet, blue, cyan, emerald, sky, amber, pink)" value={draft.color} onChange={(v) => setDraft({ color: v })} />
                <Field label="Tags (comma-separated)" value={draft.tagsText} onChange={(v) => setDraft({ tagsText: v })} />
                <Field label="Order" type="number" value={draft.sortOrder} onChange={(v) => setDraft({ sortOrder: v })} />
              </div>
              <TextArea label="Description" value={draft.description} onChange={(v) => setDraft({ description: v })} rows={2} />
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const tags = draft.tagsText
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean);
                    const { tagsText: _, ...payload } = draft;
                    onUpdate(item.id, { ...payload, tags });
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" /> Save
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item.id)}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProductsEditor({ items, onCreate, onUpdate, onDelete }) {
  const [drafts, setDrafts] = useState({});

  useEffect(() => {
    const map = {};
    items.forEach((it) => {
      map[it.id] = {
        ...it,
        featuresText: Array.isArray(it.features) ? it.features.join('\n') : '',
      };
    });
    setDrafts(map);
  }, [items]);

  return (
    <div className="glass-card rounded-2xl p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Products Catalog</h2>
          <p className="text-xs text-slate-400">Add or edit software solutions shown on /products</p>
        </div>
        <button
          type="button"
          onClick={() =>
            onCreate({
              title: 'New Product',
              badge: '',
              subtitle: 'Software Solution',
              description: 'Product description...',
              icon: 'LayoutGrid',
              color: 'purple',
              features: ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4'],
              sortOrder: items.length + 1,
            })
          }
          className="btn-gradient px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Product
        </button>
      </div>

      <div className="space-y-4">
        {items.map((item) => {
          const draft = drafts[item.id] || { ...item, featuresText: (item.features || []).join('\n') };
          const setDraft = (patch) =>
            setDrafts((prev) => ({ ...prev, [item.id]: { ...draft, ...patch } }));

          return (
            <div key={item.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <Field label="Title" value={draft.title} onChange={(v) => setDraft({ title: v })} />
                <Field label="Badge (e.g. Most Popular)" value={draft.badge} onChange={(v) => setDraft({ badge: v })} />
                <Field label="Subtitle Pill" value={draft.subtitle} onChange={(v) => setDraft({ subtitle: v })} />
                <Field label="Icon (LayoutGrid, Users, Code2, Globe)" value={draft.icon} onChange={(v) => setDraft({ icon: v })} />
                <Field label="Color (purple, pink, blue, amber, cyan)" value={draft.color} onChange={(v) => setDraft({ color: v })} />
                <Field label="Sort Order" type="number" value={draft.sortOrder} onChange={(v) => setDraft({ sortOrder: v })} />
              </div>
              <TextArea label="Description" value={draft.description} onChange={(v) => setDraft({ description: v })} rows={2} />
              <TextArea
                label="Key Features (one per line)"
                value={draft.featuresText}
                onChange={(v) => setDraft({ featuresText: v })}
                rows={4}
              />
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const features = draft.featuresText
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean);
                    const { featuresText: _, ...payload } = draft;
                    onUpdate(item.id, { ...payload, features });
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" /> Save
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item.id)}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProcessStepsEditor({ steps, saving, onChange, onSave }) {
  const [openIdx, setOpenIdx] = useState(0);

  function updateStep(idx, patch) {
    const next = steps.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    onChange(next);
  }

  function addStep() {
    const num = String(steps.length + 1).padStart(2, '0');
    const next = [
      ...steps,
      {
        step: num,
        tabLabel: `Phase ${num}`,
        phaseLabel: `PHASE ${num}: NEW PHASE`,
        tags: 'Tag 1 • Tag 2 • Tag 3',
        title: 'New Phase Title',
        description: 'Describe what happens in this phase.',
        pillars: [{ title: 'Key Pillar 1', desc: 'Description of pillar 1' }],
        deliverables: ['Deliverable 1'],
      },
    ];
    onChange(next);
    setOpenIdx(next.length - 1);
  }

  function removeStep(idx) {
    const next = steps.filter((_, i) => i !== idx);
    onChange(next);
    setOpenIdx(Math.max(0, idx - 1));
  }

  return (
    <div className="glass-card rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-white">How We Work — Process Phases</h2>
          <p className="text-xs text-slate-400">Edit existing phases (Discover, Plan, Design, etc.) or add new phases</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={addStep}
            className="glass-card px-3.5 py-2 rounded-xl text-xs font-bold text-purple-300 hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Phase
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={onSave}
            className="btn-gradient px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" /> {saving ? 'Saving...' : 'Save Phases'}
          </button>
        </div>
      </div>

      {/* Phase Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {steps.map((st, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setOpenIdx(idx)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
              openIdx === idx ? 'btn-gradient text-white' : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {st.step} {st.tabLabel}
          </button>
        ))}
      </div>

      {steps[openIdx] && (
        <div className="rounded-xl bg-white/[0.03] border border-white/10 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-300">
              Editing Phase {steps[openIdx].step}: {steps[openIdx].tabLabel}
            </span>
            <button
              type="button"
              onClick={() => removeStep(openIdx)}
              className="px-3 py-1 rounded-lg bg-rose-500/10 border border-rose-500/25 text-xs text-rose-300 hover:bg-rose-500/20 inline-flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Remove Phase
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Field label="Step Number" value={steps[openIdx].step} onChange={(v) => updateStep(openIdx, { step: v })} />
            <Field label="Tab Label" value={steps[openIdx].tabLabel} onChange={(v) => updateStep(openIdx, { tabLabel: v })} />
            <Field label="Phase Label" value={steps[openIdx].phaseLabel} onChange={(v) => updateStep(openIdx, { phaseLabel: v })} />
            <Field label="Top Tags" value={steps[openIdx].tags} onChange={(v) => updateStep(openIdx, { tags: v })} />
          </div>

          <Field label="Phase Title" value={steps[openIdx].title} onChange={(v) => updateStep(openIdx, { title: v })} />
          <TextArea label="Phase Description" value={steps[openIdx].description} onChange={(v) => updateStep(openIdx, { description: v })} rows={2} />

          {/* Pillars */}
          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">Key Focus Pillars</span>
              <button
                type="button"
                onClick={() =>
                  updateStep(openIdx, {
                    pillars: [...(steps[openIdx].pillars || []), { title: 'New Pillar', desc: 'Details...' }],
                  })
                }
                className="text-xs text-purple-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Pillar
              </button>
            </div>
            {(steps[openIdx].pillars || []).map((p, pIdx) => (
              <div key={pIdx} className="grid sm:grid-cols-12 gap-2 items-end">
                <div className="sm:col-span-4">
                  <Field
                    label={`Pillar ${pIdx + 1} Title`}
                    value={p.title}
                    onChange={(v) => {
                      const nextP = steps[openIdx].pillars.map((item, i) => (i === pIdx ? { ...item, title: v } : item));
                      updateStep(openIdx, { pillars: nextP });
                    }}
                  />
                </div>
                <div className="sm:col-span-7">
                  <Field
                    label="Description"
                    value={p.desc}
                    onChange={(v) => {
                      const nextP = steps[openIdx].pillars.map((item, i) => (i === pIdx ? { ...item, desc: v } : item));
                      updateStep(openIdx, { pillars: nextP });
                    }}
                  />
                </div>
                <div className="sm:col-span-1">
                  <button
                    type="button"
                    onClick={() =>
                      updateStep(openIdx, {
                        pillars: steps[openIdx].pillars.filter((_, i) => i !== pIdx),
                      })
                    }
                    className="w-full py-2.5 rounded-xl bg-rose-500/10 text-rose-300 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Deliverables */}
          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">Key Deliverables</span>
              <button
                type="button"
                onClick={() =>
                  updateStep(openIdx, {
                    deliverables: [...(steps[openIdx].deliverables || []), 'New Deliverable'],
                  })
                }
                className="text-xs text-emerald-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Deliverable
              </button>
            </div>
            <div className="grid sm:grid-cols-3 gap-2">
              {(steps[openIdx].deliverables || []).map((del, dIdx) => (
                <div key={dIdx} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={del}
                    onChange={(e) => {
                      const nextD = steps[openIdx].deliverables.map((item, i) => (i === dIdx ? e.target.value : item));
                      updateStep(openIdx, { deliverables: nextD });
                    }}
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateStep(openIdx, {
                        deliverables: steps[openIdx].deliverables.filter((_, i) => i !== dIdx),
                      })
                    }
                    className="p-2 rounded-lg bg-rose-500/10 text-rose-300 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
