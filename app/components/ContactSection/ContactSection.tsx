import Link from "next/link";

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
              <span className="text-accent-primary text-2xl">✉</span>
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
            
            <div className="flex items-center gap-4">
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
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <p className="text-sm font-mono text-gray-500 uppercase">Connect With Me</p>
            <div className="flex gap-4">
              <Link
                href="https://github.com/manushi1224"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gray-900 text-white font-display font-semibold rounded-lg hover:bg-black transition-colors flex items-center gap-2"
              >
                GitHub
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 . .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.001 12.001 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </Link>
              
              <Link
                href="https://www.linkedin.com/in/manushi-oza-704594231/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-blue-600 text-white font-display font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                LinkedIn
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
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
              <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center space-y-6 shadow-lg">
                <div className="text-6xl">💌</div>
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
                  className="inline-flex items-center justify-center px-8 py-3 bg-accent-primary text-white font-display font-semibold rounded-lg hover:bg-accent-secondary transition-colors w-full"
                >
                  Send Email
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16 pt-8 border-t border-gray-200 text-center">
        <p className="text-gray-500 text-sm">
          © 2024 Manushi Oza. Designed & built with React & Next.js
        </p>
      </div>
    </section>
  );
}

export default ContactSection;
