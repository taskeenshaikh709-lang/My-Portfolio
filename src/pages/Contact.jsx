import { useState } from 'react';
import {
  Mail,
  ArrowUpRight,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import PageTransition from '../components/PageTransition';
import { profile } from '../data/profile';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [preparedMailto, setPreparedMailto] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    setPreparedMailto(`mailto:${profile.email}?subject=${subject}&body=${body}`);
  };

  const handleCopyMessage = async () => {
    const text = `To: ${profile.email}\nFrom: ${form.name} (${form.email})\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <PageTransition className="bg-[#F8F7F3] text-[#111111] min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-20 editorial-grain overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="border-b border-[#111111]/12 pb-8 sm:pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
            Get in Touch
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl mt-3 leading-[1.08]">
            Have an idea?{' '}
            <span className="italic block sm:inline">
              Let&apos;s create something meaningful.
            </span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mt-8 sm:mt-12">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <p className="text-base text-[#555555] leading-relaxed">
              Open to data science internships, collaborative student projects,
              hackathons, and creative web development opportunities.
            </p>

            <div className="space-y-4">
              {/* Email */}
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center justify-between p-5 bg-white/80 border border-[#111111]/10 hover:border-[#111111]/35 transition-colors group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="p-2.5 rounded-xl bg-[#F3F1FA]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#777777]">
                      Email {profile.emailIsPlaceholder ? '(Placeholder)' : ''}
                    </p>
                    <p className="text-sm font-medium truncate">{profile.email}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#111111] shrink-0" />
              </a>

              {/* LinkedIn */}
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 bg-white/80 border border-[#111111]/10 hover:border-[#111111]/35 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-[#F3F1FA]">
                    <LinkedinIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#777777]">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium">Taskeen Shaikh</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#111111]" />
              </a>

              {/* GitHub */}
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 bg-white/80 border border-[#111111]/10 hover:border-[#111111]/35 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-[#F3F1FA]">
                    <GithubIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#777777]">
                      GitHub
                    </p>
                    <p className="text-sm font-medium">@taskeenshaikh709-lang</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#111111]" />
              </a>
            </div>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#111111] text-[#F8F7F3] text-xs sm:text-sm font-medium tracking-wide hover:bg-[#262626] transition-colors shadow-[0_10px_28px_rgba(17,17,17,0.14)]"
            >
              <Mail className="w-4 h-4" />
              <span>Send me an email</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white/85 border border-[#111111]/10 p-6 sm:p-10 space-y-6 shadow-[0_20px_50px_rgba(17,17,17,0.04)]"
            >
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl">Send a Note</h2>
                <p className="text-xs text-[#777777] mt-1">
                  Validates your message and prepares an email draft ready to send.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#555555] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 bg-[#F8F7F3] border border-[#111111]/12 text-sm focus:outline-none focus:border-[#111111]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#555555] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-3 bg-[#F8F7F3] border border-[#111111]/12 text-sm focus:outline-none focus:border-[#111111]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#555555] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: '' });
                  }}
                  placeholder="Tell me about your project, opportunity, or idea..."
                  className="w-full px-4 py-3 bg-[#F8F7F3] border border-[#111111]/12 text-sm focus:outline-none focus:border-[#111111] resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111111] text-[#F8F7F3] text-xs sm:text-sm font-medium hover:bg-[#262626] transition-colors"
              >
                <span>Prepare Message</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {preparedMailto && (
                <div className="p-5 bg-[#F3F1FA] border border-[#111111]/12 space-y-3">
                  <p className="text-xs text-[#111111] leading-relaxed">
                    Your message is validated and ready. Because this portfolio is a
                    static client-side site without a configured backend mail
                    service, send it directly via your email app or copy it below:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={preparedMailto}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111111] text-white text-xs font-medium"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#111111]/15 text-xs font-medium"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
