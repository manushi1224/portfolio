import Link from "next/link";
import { Mail, MailOpen } from "lucide-react";
import FadeUp from "../ui/FadeUp";

function ContactSection() {
  return (
    <section className="container-md">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <div>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-black mb-4">
            Let&apos;s Work Together
          </h2>
          <div className="w-16 h-1 bg-accent-primary rounded-full mb-6"></div>
          
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            I&apos;m always interested in hearing about new projects and opportunities.
            Whether you have a question or just want to say hello, feel free to 
            reach out. I&apos;ll do my best to respond as soon as possible.
          </p>

          {/* Contact Methods */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-lg bg-accent-primary/10 text-accent-primary flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-mono uppercase">Email</p>
                <Link 
                  href="mailto:manushi2003@gmail.com"
                  className="text-lg font-semibold text-black hover:text-accent-primary transition-colors"
                >
                  manushi2003@gmail.com
                </Link>
              </div>
            </div>
            
            {/* <div className="flex items-center gap-4">
              <span className="text-accent-primary text-2xl">📱</span>
              <div>
                <p className="text-sm text-gray-500 font-mono uppercase">Phone</p>
                <Link 
                  href="tel:+919876543210"
                  className="text-lg font-semibold text-black hover:text-accent-primary transition-colors"
                >
                  +91 9876543210
                </Link>
              </div>
            </div> */}
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <p className="text-sm font-mono text-gray-500 uppercase">Connect With Me</p>
            <div className="flex gap-4">
              <Link
                href="https://github.com/manushi1224"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gray-900 text-white font-display font-semibold rounded-lg hover:bg-black hover:text-white transition-colors flex items-center gap-2"
              >
                GitHub
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </Link>
              
              <Link
                href="https://www.linkedin.com/in/manushi-oza-704594231/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border-2 border-black text-black font-display font-semibold rounded-lg hover:bg-black hover:text-white transition-colors flex items-center gap-2"
              >
                LinkedIn
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Right side: Visual element */}
        <div className="hidden lg:flex items-center justify-center">
          <div className="relative w-full aspect-square max-w-md">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-primary rounded-full opacity-10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-secondary rounded-full opacity-10 blur-2xl"></div>
            
            {/* Main content box */}
            <div className="absolute inset-0 flex items-center justify-center">
              <FadeUp>
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center space-y-6 shadow-lg">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-accent-primary/10 text-accent-primary flex items-center justify-center">
                  <MailOpen className="w-8 h-8" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-black mb-2">
                    Ready to Collaborate?
                  </h3>
                  <p className="text-gray-600">
                    I respond to all inquiries within 24 hours
                  </p>
                </div>
                <Link
                  href="mailto:manushi2003@gmail.com"
                  className="inline-flex items-center justify-center px-8 py-3 bg-accent-primary text-white font-display font-semibold rounded-lg hover:bg-accent-secondary hover:text-white transition-colors w-full"
                >
                  Send Email
                </Link>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16 pt-8 border-t border-gray-200 text-center">
        <p className="text-gray-500 text-sm">
          © 2026 Manushi Oza. Designed & built with React & Next.js
        </p>
      </div>
    </section>
  );
}

export default ContactSection;
