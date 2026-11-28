import React, { useState } from "react";
import { SITE_META, SOCIAL_LINKS } from "../data/portfolioData";
import { SectionHeader, FadeIn } from "./MotionPrimitives";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${SITE_META.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${SITE_META.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/10"
    >
      <SectionHeader
        index="06"
        label="Get In Touch"
        title="Let's build something"
        italicWord="meaningful"
        description="Open to full-time roles, internships, and select freelance collaborations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: Direct Channels & Resume */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <FadeIn>
              <p className="text-zinc-300 text-lg sm:text-xl leading-relaxed mb-8 max-w-lg">
                Have a product idea, engineering role, or collaboration in mind?
                Reach out directly—I&apos;d love to hear from you.
              </p>
            </FadeIn>

            {/* Primary Email CTA */}
            <FadeIn delay={0.1}>
              <div className="p-6 rounded-2xl border border-white/10 bg-[#111114]/80 mb-6">
                <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 block mb-2">
                  Direct Email
                </span>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="font-serif text-2xl sm:text-3xl text-[#f4f4f0] hover:text-emerald-400 transition-colors break-all"
                  >
                    {SITE_META.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="font-mono text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-white/15 bg-white/[0.03] hover:border-emerald-400/60 hover:text-emerald-300 transition-colors shrink-0"
                  >
                    {copied ? "Copied ✓" : "Copy"}
                  </button>
                </div>
                <p className="font-mono text-xs text-zinc-500 mt-3">
                  Phone: {SITE_META.phone}
                </p>
              </div>
            </FadeIn>

            {/* Social Links & Resume */}
            <FadeIn delay={0.18}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 rounded-xl border border-white/10 bg-[#111114]/50 hover:border-emerald-400/40 hover:bg-[#111114] transition-all duration-300"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#f4f4f0] group-hover:text-emerald-400 transition-colors">
                        {social.name}
                      </p>
                      <p className="font-mono text-xs text-zinc-500">
                        {social.handle}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    >
                      ↗
                    </span>
                  </a>
                ))}
              </div>

              <a
                href={SITE_META.resumeUrl}
                download
                className="inline-flex w-full sm:w-auto items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-[#f4f4f0] text-[#09090b] font-medium text-sm hover:bg-emerald-400 transition-colors duration-300"
              >
                <span>Download Resume</span>
                <span aria-hidden="true">↓</span>
              </a>
            </FadeIn>
          </div>
        </div>

        {/* Right: Clean Editorial Inquiry Form */}
        <FadeIn delay={0.15} className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-[#111114]/80 p-6 sm:p-10 space-y-6"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="w-full px-4 py-3.5 rounded-xl bg-[#09090b] border border-white/10 text-[#f4f4f0] placeholder:text-zinc-600 focus:outline-none focus:border-emerald-400 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                className="w-full px-4 py-3.5 rounded-xl bg-[#09090b] border border-white/10 text-[#f4f4f0] placeholder:text-zinc-600 focus:outline-none focus:border-emerald-400 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                className="w-full px-4 py-3.5 rounded-xl bg-[#09090b] border border-white/10 text-[#f4f4f0] placeholder:text-zinc-600 focus:outline-none focus:border-emerald-400 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-emerald-400 text-[#09090b] font-mono text-xs uppercase tracking-widest font-semibold hover:bg-emerald-300 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              Send Message ↗
            </button>

            {submitted && (
              <p className="font-mono text-xs text-emerald-400 text-center">
                Opening your email client with your message pre-filled.
              </p>
            )}
          </form>
        </FadeIn>
      </div>
    </section>
  );
};

export default Contact;
