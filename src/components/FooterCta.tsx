"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  ArrowUpRight,
  Send,
  CheckCircle2,
  Copy,
  Check,
  MapPin,
} from "lucide-react";
import {
  GITHUB_URL,
  LINKEDIN_URL,
  INSTAGRAM_URL,
  FACEBOOK_URL,
  CONTACT_EMAIL,
  LOCATION,
} from "@/data/portfolio";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  FacebookIcon,
} from "./Icons";

export function FooterCta() {
  const [showForm, setShowForm] = useState(true);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
    }, 300);
  };

  return (
    <footer id="contact" className="scroll-mt-24 px-4 pb-12 pt-10 sm:px-6 lg:pb-16">
      <div className="mx-auto max-w-6xl">
        {/* Full-Width Rounded CTA Banner with Dark-to-Orange Mesh Gradient */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#262626] bg-[#141414] p-7 sm:p-12 lg:p-16"
        >
          {/* Mesh Gradient Layers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_18%,rgba(255,85,0,0.34)_0%,rgba(255,133,71,0.12)_35%,transparent_65%),radial-gradient(circle_at_12%_88%,rgba(255,85,0,0.16)_0%,transparent_55%)]"
          />
          <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-50" />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5500]/35 bg-[#FF5500]/10 px-3.5 py-1 text-xs font-medium text-[#FF8547]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500]" />
                  <span>Open to Data Analytics &amp; Software Roles</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#262626] bg-[#0A0A0A]/80 px-3.5 py-1 text-xs font-medium text-[#A1A1AA]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF5500]" />
                  <span>{LOCATION}</span>
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                Let&apos;s Connect &amp; Build Together
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A1A1AA]">
                Looking for a Python developer or aspiring Data Analyst for an
                internship, entry-level role, or collaborative build? Reach out
                directly via email or explore my repositories.
              </p>

              {/* Clickable Email with One-Click Copy + Social Links */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center overflow-hidden rounded-full border border-[#262626] bg-[#0A0A0A]/90">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2 px-4 py-3 text-xs font-medium text-white transition-colors hover:text-[#FF8547] sm:text-sm"
                  >
                    <Mail className="h-4 w-4 text-[#FF5500]" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 border-l border-[#262626] bg-[#141414] px-3.5 py-3 text-xs font-medium text-[#A1A1AA] transition-colors hover:bg-[#FF5500] hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#0A0A0A]/85 px-4 py-3 text-xs font-medium text-[#A1A1AA] transition-all duration-200 hover:-translate-y-1 hover:border-[#FF5500]/50 hover:text-white sm:text-sm"
                >
                  <GitHubIcon className="h-4 w-4 text-[#FF5500]" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#0A0A0A]/85 px-4 py-3 text-xs font-medium text-[#A1A1AA] transition-all duration-200 hover:-translate-y-1 hover:border-[#FF5500]/50 hover:text-white sm:text-sm"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#FF5500]" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#0A0A0A]/85 px-4 py-3 text-xs font-medium text-[#A1A1AA] transition-all duration-200 hover:-translate-y-1 hover:border-[#FF5500]/50 hover:text-white sm:text-sm"
                >
                  <InstagramIcon className="h-4 w-4 text-[#FF5500]" />
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#0A0A0A]/85 px-4 py-3 text-xs font-medium text-[#A1A1AA] transition-all duration-200 hover:-translate-y-1 hover:border-[#FF5500]/50 hover:text-white sm:text-sm"
                >
                  <FacebookIcon className="h-4 w-4 text-[#FF5500]" />
                  <span>Facebook</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm((prev) => !prev);
                    setSubmitted(false);
                  }}
                  className="text-xs font-medium text-[#A1A1AA] underline-offset-4 hover:text-white hover:underline"
                >
                  {showForm ? "Hide quick message form" : "Open quick message form"}
                </button>
              </div>
            </div>

            {/* Right: Contact Form / Direct Info */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                {showForm || submitted ? (
                  <motion.div
                    key="form-card"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl border border-[#262626] bg-[#0A0A0A]/90 p-5 backdrop-blur-md sm:p-6"
                  >
                    {submitted ? (
                      <div className="flex flex-col items-center py-6 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <h3 className="mt-4 text-lg font-bold text-white">
                          Message Ready to Send
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                          Thanks for reaching out! Launch your email client to
                          send directly to {CONTACT_EMAIL}.
                        </p>
                        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                          <a
                            href={`mailto:${CONTACT_EMAIL}?subject=Portfolio%20Inquiry`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5500] px-4 py-2 text-xs font-semibold text-white hover:bg-[#ff6a1f]"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Open Email App</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setSubmitted(false)}
                            className="rounded-full border border-[#262626] px-4 py-2 text-xs font-medium text-[#A1A1AA] hover:text-white"
                          >
                            Send Another
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-3.5">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-medium text-[#A1A1AA]"
                          >
                            Your Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Alex Rivera"
                            className="mt-1.5 w-full rounded-xl border border-[#262626] bg-[#141414] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A1A1AA]/45 focus:border-[#FF5500] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-medium text-[#A1A1AA]"
                          >
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="alex@company.com"
                            className="mt-1.5 w-full rounded-xl border border-[#262626] bg-[#141414] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A1A1AA]/45 focus:border-[#FF5500] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-message"
                            className="block text-xs font-medium text-[#A1A1AA]"
                          >
                            Role or Project Details
                          </label>
                          <textarea
                            id="contact-message"
                            rows={3}
                            required
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Tell me about the internship, role, or project..."
                            className="mt-1.5 w-full resize-none rounded-xl border border-[#262626] bg-[#141414] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A1A1AA]/45 focus:border-[#FF5500] focus:outline-none"
                          />
                        </div>
                        <button
                          type="submit"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#ff6a1f]"
                        >
                          <Send className="h-4 w-4" />
                          <span>Send Inquiry</span>
                        </button>
                      </form>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="quick-info"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl border border-[#262626] bg-[#0A0A0A]/80 p-6 backdrop-blur-md"
                  >
                    <p className="font-mono text-xs uppercase tracking-wider text-[#FF5500]">
                      Direct Connect
                    </p>
                    <p className="mt-2 text-lg font-bold text-white">
                      {LOCATION}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      Open to internships and entry-level roles in Data
                      Analytics, Python Development, and Software Engineering.
                    </p>
                    <div className="mt-5 space-y-2.5 border-t border-[#262626] pt-4 text-xs">
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="flex items-center justify-between rounded-xl border border-[#262626] bg-[#141414] px-3.5 py-2.5 text-[#A1A1AA] transition-colors hover:border-[#FF5500]/50 hover:text-white"
                      >
                        <span className="flex items-center gap-2">
                          <Mail className="h-3.5 w-3.5 text-[#FF5500]" />
                          <span>{CONTACT_EMAIL}</span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-[#262626] bg-[#141414] px-3.5 py-2.5 text-[#A1A1AA] transition-colors hover:border-[#FF5500]/50 hover:text-white"
                      >
                        <span className="flex items-center gap-2">
                          <GitHubIcon className="h-3.5 w-3.5 text-[#FF5500]" />
                          <span>github.com/ydvramsagar0045</span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-[#262626] bg-[#141414] px-3.5 py-2.5 text-[#A1A1AA] transition-colors hover:border-[#FF5500]/50 hover:text-white"
                      >
                        <span className="flex items-center gap-2">
                          <LinkedInIcon className="h-3.5 w-3.5 text-[#FF5500]" />
                          <span>linkedin.com/in/ramsagar-yadav</span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-[#262626] bg-[#141414] px-3.5 py-2.5 text-[#A1A1AA] transition-colors hover:border-[#FF5500]/50 hover:text-white"
                      >
                        <span className="flex items-center gap-2">
                          <InstagramIcon className="h-3.5 w-3.5 text-[#FF5500]" />
                          <span>@ydvramsagar45</span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={FACEBOOK_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-[#262626] bg-[#141414] px-3.5 py-2.5 text-[#A1A1AA] transition-colors hover:border-[#FF5500]/50 hover:text-white"
                      >
                        <span className="flex items-center gap-2">
                          <FacebookIcon className="h-3.5 w-3.5 text-[#FF5500]" />
                          <span>Facebook Profile</span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Minimal Copyright Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#262626] pt-6 text-xs text-[#A1A1AA] sm:flex-row">
          <p>© 2026 Ramsagar Yadav. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#home" className="transition-colors hover:text-white">
              Back to Top
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FF5500]"
            >
              GitHub
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FF5500]"
            >
              LinkedIn
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FF5500]"
            >
              Instagram
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FF5500]"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
