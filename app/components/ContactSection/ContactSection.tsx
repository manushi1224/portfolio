"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Github, LinkedIn } from "../ui/SocialSvgs";

const EMAIL = "manushi2003@gmail.com";

function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = EMAIL;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section className="container-md">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: High-contrast editorial closing */}
        <div className="lg:col-span-7">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Let&apos;s Build Something Solid
          </h2>

          <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-xl">
            I&apos;m open to full-stack engineering roles, AI-integrated products,
            and scalable backend collaborations. Reach out directly or connect on
            GitHub and LinkedIn.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-8">
            <Link
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-accent-primary text-white font-display font-semibold rounded-lg hover:bg-accent-primaryDark hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send Email</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/25 text-white font-display font-semibold hover:bg-white/10 transition-colors"
              aria-label="Copy email address to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                  <span>Copied {EMAIL}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy {EMAIL}</span>
                </>
              )}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
          </div>
        </div>

        {/* Right: Direct Links Card */}
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-white/15 bg-white/[0.04] p-6 sm:p-7 space-y-4">
            <p className="text-xs font-mono uppercase tracking-wider text-gray-300">
              Direct Channels
            </p>

            <div className="space-y-2.5">
              <Link
                href={`mailto:${EMAIL}`}
                className="flex items-center justify-between p-3.5 rounded-lg border border-white/10 bg-white/[0.03] hover:border-accent-primary hover:bg-white/[0.07] transition-colors text-white group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-white/10 text-white group-hover:text-accent-primary flex items-center justify-center flex-shrink-0 transition-colors">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs font-mono text-gray-300">Email</span>
                    <span className="text-sm font-semibold text-white">{EMAIL}</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-white transition-colors" aria-hidden="true" />
              </Link>

              <Link
                href="https://github.com/manushi1224"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-lg border border-white/10 bg-white/[0.03] hover:border-accent-primary hover:bg-white/[0.07] transition-colors text-white group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-white/10 text-white group-hover:text-accent-primary flex items-center justify-center flex-shrink-0 transition-colors">
                    <Github />
                  </span>
                  <div>
                    <span className="block text-xs font-mono text-gray-300">GitHub</span>
                    <span className="text-sm font-semibold text-white">github.com/manushi1224</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-white transition-colors" aria-hidden="true" />
              </Link>

              <Link
                href="https://www.linkedin.com/in/manushi-oza-704594231/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-lg border border-white/10 bg-white/[0.03] hover:border-accent-primary hover:bg-white/[0.07] transition-colors text-white group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-white/10 text-white group-hover:text-accent-primary flex items-center justify-center flex-shrink-0 transition-colors">
                    <LinkedIn />
                  </span>
                  <div>
                    <span className="block text-xs font-mono text-gray-300">LinkedIn</span>
                    <span className="text-sm font-semibold text-white">Manushi Oza</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-white transition-colors" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-300">
        <p>© 2026 Manushi Oza</p>
        <p className="font-mono text-xs text-gray-400">
          Built with Next.js, TypeScript &amp; Tailwind CSS
        </p>
      </footer>
    </section>
  );
}

export default ContactSection;
