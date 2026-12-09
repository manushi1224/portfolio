import Link from "next/link";
import Image from "next/image";
import { Github, LinkedIn, Mail } from "../ui/SocialSvgs";
import heroIllustration from "@/app/assets/hero-illustration.png";

function HeroSection() {
  return (
    <section className="relative overflow-x-clip min-h-screen flex flex-col justify-center py-10 sm:py-14 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:py-0 lg:px-8">
      <div className="mx-auto max-w-7xl w-full flex flex-col gap-6 lg:gap-10 lg:flex-row lg:items-center lg:justify-between">
        {/* Left side: Name & role (below illustration on mobile) */}
        <div className="order-2 lg:order-1 flex-1 flex flex-col justify-center w-full">
          <div className="mb-8">
            <p className="text-sm font-mono text-gray-500 mb-4 uppercase tracking-wide">
              Full-Stack Developer
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-black leading-tight mb-6">
              Manushi
              <br />
              <span className="text-accent-primary">Oza</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-lg leading-relaxed">
              3 years building scalable web applications with React, Go, Node.js, 
              and SQL. Specialized in REST APIs, semantic search, and production-ready solutions.
            </p>
          </div>

          {/* CTA buttons (horizontal, minimal) */}
          <div className="flex flex-col gap-4 mt-8 sm:flex-row sm:items-center">
            <Link
              href="#work"
              className="inline-flex w-full items-center justify-center px-6 py-3 bg-accent-primary text-white font-display font-semibold rounded-lg hover:bg-accent-secondary hover:text-white transition-colors duration-200 group max-w-fit sm:w-auto"
            >
              View My Work
              <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="#contact"
              className="inline-flex w-full items-center justify-center px-6 py-3 border-2 border-black text-black font-display font-semibold rounded-lg hover:bg-black hover:text-white transition-colors duration-200 max-w-fit sm:w-auto"
            >
              Get in Touch
            </Link>
          </div>

          {/* Social links (horizontal, on the left) */}
          <div className="flex gap-6 mt-12">
            <Link
              href="https://github.com/manushi1224"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-accent-primary transition-colors duration-200"
              aria-label="GitHub"
            >
              <Github />
            </Link>
            <Link
              href="https://www.linkedin.com/in/manushi-oza-704594231/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-accent-primary transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <LinkedIn />
            </Link>
            <Link
              href="mailto:manushi2003@gmail.com"
              className="text-gray-500 hover:text-accent-primary transition-colors duration-200"
              aria-label="Email"
            >
              <Mail />
            </Link>
          </div>
        </div>

        {/* Illustration: shrunken above heading on mobile, full right-side on lg+ */}
        <div className="order-1 lg:order-2 flex justify-center lg:flex-1 lg:justify-end relative lg:h-full">
          <Image 
            src={heroIllustration}
            alt="Developer working on laptop with plants and coffee" 
            className="w-44 sm:w-56 lg:w-full lg:max-w-lg lg:max-h-[80vh] h-auto object-contain"
            width={500}
            height={800}
            priority
            quality={95}
          />
        </div>
      </div>

      {/* Scroll indicator (bottom center) */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 hidden lg:flex flex-col items-center gap-2">
        <p className="text-xs text-gray-400 font-mono">Scroll to explore</p>
        <div className="animate-bounce">
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
