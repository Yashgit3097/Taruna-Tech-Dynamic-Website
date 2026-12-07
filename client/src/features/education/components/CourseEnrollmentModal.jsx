import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Send, X } from 'lucide-react';
import { api } from '../../../app/api/apiClient';

export default function CourseEnrollmentModal({
  initialCourse = '',
  courses = [],
  onClose,
}) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    selectedCourse: initialCourse || '',
    message: '',
  });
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

  const courseOptions = courses.length > 0
    ? courses.map((c) => c.title)
    : initialCourse
      ? [initialCourse]
      : ['Full Stack / MERN', 'AI/ML', 'Mobile App Dev', 'Frontend Development', 'Backend Development', 'React.js', 'Data Analysis', 'UI / UX Design'];

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.submitDemoRequest({
        productName: form.selectedCourse || initialCourse || 'Course Enrollment',
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        companyName: 'Course Enrollment',
        message: form.message,
      });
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
        className="w-full max-w-md rounded-2xl bg-[#100d24] border border-purple-500/30 p-6 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.65)] relative animate-[fadeIn_0.2s_ease-out]"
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

        <h3 className="font-display text-xl font-extrabold text-white">Course Enrollment Application</h3>
        <p className="text-xs text-slate-400 mt-1 mb-5">
          Fill in your details to enroll in{' '}
          <span className="text-purple-300 font-semibold">{form.selectedCourse || initialCourse || 'a course'}</span>.
        </p>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Application Received!</h4>
              <p className="text-xs text-slate-400 mt-1">
                Our admissions team will contact you shortly regarding{' '}
                <span className="text-purple-300">{form.selectedCourse || initialCourse}</span>.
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
                Full Name <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Your full name"
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Email Address <span className="text-rose-400">*</span>
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400 transition-colors"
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
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Select Course <span className="text-rose-400">*</span>
              </label>
              <select
                required
                value={form.selectedCourse}
                onChange={(e) => setForm({ ...form, selectedCourse: e.target.value })}
                className="w-full rounded-xl bg-[#161230] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400 transition-colors cursor-pointer"
              >
                <option value="" disabled>
                  Choose a course
                </option>
                {courseOptions.map((title) => (
                  <option key={title} value={title} className="bg-[#100d24] text-white">
                    {title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Message (Optional)</label>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your goals or any questions you have..."
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full btn-gradient py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
