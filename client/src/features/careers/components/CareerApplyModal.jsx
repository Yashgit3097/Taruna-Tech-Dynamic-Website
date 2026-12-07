import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, FileText, Loader2, Send, UploadCloud, X } from 'lucide-react';
import { api } from '../../../app/api/apiClient';

const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB

function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function CareerApplyModal({ job, jobs = [], onClose }) {
  const fileInputRef = useRef(null);
  const [form, setForm] = useState({
    jobId: job?.id || '',
    jobTitle: job?.title || 'General Application',
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    portfolioUrl: '',
    coverLetter: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  function handleFileSelect(file) {
    setError('');
    if (!file) return;
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setError('Only PDF files are accepted for resumes.');
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setError('Resume file exceeds the 10 MB maximum limit.');
      return;
    }
    setResumeFile(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!resumeFile) {
      setError('Please upload your resume (PDF, max 10 MB).');
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      if (form.jobId) fd.append('jobId', String(form.jobId));
      fd.append('jobTitle', form.jobTitle);
      fd.append('fullName', form.fullName);
      fd.append('email', form.email);
      fd.append('phone', form.phone);
      fd.append('experience', form.experience);
      fd.append('portfolioUrl', form.portfolioUrl);
      fd.append('coverLetter', form.coverLetter);
      fd.append('resume', resumeFile);

      await api.submitCareerApplication(fd);
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#100d24] border border-purple-500/30 p-6 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.7)] relative animate-[fadeIn_0.2s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 className="font-display text-xl font-extrabold text-white">Apply for Position</h3>
        <p className="text-xs text-slate-400 mt-1 mb-5">
          Role: <span className="text-purple-300 font-semibold">{form.jobTitle}</span>
        </p>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Application Submitted!</h4>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Thank you for applying for <span className="text-purple-300">{form.jobTitle}</span>.
                Your resume has been securely compressed and stored for review.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="btn-gradient px-6 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {error && (
              <div className="rounded-xl bg-rose-500/15 border border-rose-400/30 px-3.5 py-2 text-xs text-rose-300">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Position <span className="text-rose-400">*</span>
              </label>
              <select
                value={form.jobTitle}
                onChange={(e) => {
                  const selected = jobs.find((j) => j.title === e.target.value);
                  setForm({
                    ...form,
                    jobId: selected?.id || '',
                    jobTitle: e.target.value,
                  });
                }}
                className="w-full rounded-xl bg-[#161230] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400 cursor-pointer"
              >
                {jobs.map((j) => (
                  <option key={j.id} value={j.title} className="bg-[#100d24]">
                    {j.title}
                  </option>
                ))}
                <option value="General Application" className="bg-[#100d24]">
                  General Application
                </option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Full Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Your full name"
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Phone Number <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Email Address <span className="text-rose-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Years of Experience
                </label>
                <input
                  type="text"
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  placeholder="e.g. 2 Years / Fresher"
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                LinkedIn / GitHub / Portfolio URL
              </label>
              <input
                type="url"
                value={form.portfolioUrl}
                onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                placeholder="https://linkedin.com/in/yourprofile"
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
              />
            </div>

            {/* Resume PDF Dropzone */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Resume (PDF, max 10 MB) <span className="text-rose-400">*</span>
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={(e) => handleFileSelect(e.target.files?.[0])}
              />
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  handleFileSelect(e.dataTransfer.files?.[0]);
                }}
                className={`rounded-xl border border-dashed p-4 text-center cursor-pointer transition-colors ${
                  dragOver
                    ? 'border-purple-400 bg-purple-500/15'
                    : 'border-white/20 bg-white/[0.03] hover:border-purple-400/50'
                }`}
              >
                {resumeFile ? (
                  <div className="flex items-center justify-between gap-3 text-left">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-300 shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">{resumeFile.name}</p>
                        <p className="text-[11px] text-emerald-400">
                          {formatBytes(resumeFile.size)} • Ready (will be compressed)
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setResumeFile(null);
                      }}
                      className="text-xs text-slate-400 hover:text-rose-400 px-2 py-1 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5 py-1">
                    <UploadCloud className="w-6 h-6 text-purple-400 mx-auto" />
                    <p className="text-xs font-medium text-slate-200">
                      Click to upload or drag &amp; drop your PDF resume
                    </p>
                    <p className="text-[11px] text-slate-500">
                      PDF only • Max 10 MB • Automatically compressed &amp; auto-purged 30 days after review
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Cover Note (Optional)
              </label>
              <textarea
                rows={2}
                value={form.coverLetter}
                onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
                placeholder="Briefly tell us why you'd be a great fit..."
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full btn-gradient py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {submitting ? 'Uploading & Compressing...' : 'Submit Application'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
