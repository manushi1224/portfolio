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
                className="px-6 py-3 bg-gray-900 text-white font-display font-semibold rounded-lg hover:bg-black transition-colors flex items-center gap-2"
              >
                GitHub
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>github [#142]</title> <desc>Created with Sketch.</desc> <defs> </defs> <g id="Page-1" stroke="none" stroke-width="1" fill="none" fillRule="evenodd"> <g id="Dribbble-Light-Preview" transform="translate(-140.000000, -7559.000000)" fill="white"> <g id="icons" transform="translate(56.000000, 160.000000)"> <path d="M94,7399 C99.523,7399 104,7403.59 104,7409.253 C104,7413.782 101.138,7417.624 97.167,7418.981 C96.66,7419.082 96.48,7418.762 96.48,7418.489 C96.48,7418.151 96.492,7417.047 96.492,7415.675 C96.492,7414.719 96.172,7414.095 95.813,7413.777 C98.04,7413.523 100.38,7412.656 100.38,7408.718 C100.38,7407.598 99.992,7406.684 99.35,7405.966 C99.454,7405.707 99.797,7404.664 99.252,7403.252 C99.252,7403.252 98.414,7402.977 96.505,7404.303 C95.706,7404.076 94.85,7403.962 94,7403.958 C93.15,7403.962 92.295,7404.076 91.497,7404.303 C89.586,7402.977 88.746,7403.252 88.746,7403.252 C88.203,7404.664 88.546,7405.707 88.649,7405.966 C88.01,7406.684 87.619,7407.598 87.619,7408.718 C87.619,7412.646 89.954,7413.526 92.175,7413.785 C91.889,7414.041 91.63,7414.493 91.54,7415.156 C90.97,7415.418 89.522,7415.871 88.63,7414.304 C88.63,7414.304 88.101,7413.319 87.097,7413.247 C87.097,7413.247 86.122,7413.234 87.029,7413.87 C87.029,7413.87 87.684,7414.185 88.139,7415.37 C88.139,7415.37 88.726,7417.2 91.508,7416.58 C91.513,7417.437 91.522,7418.245 91.522,7418.489 C91.522,7418.76 91.338,7419.077 90.839,7418.982 C86.865,7417.627 84,7413.783 84,7409.253 C84,7403.59 88.478,7399 94,7399" id="github-[#142]"> </path> </g> </g> </g> </g></svg>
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
                  className="inline-flex items-center justify-center px-8 py-3 bg-accent-primary text-white font-display font-semibold rounded-lg hover:bg-accent-secondary hover:text-white transition-colors w-full"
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
          © 2026 Manushi Oza. Designed & built with React & Next.js
        </p>
      </div>
    </section>
  );
}

export default ContactSection;
