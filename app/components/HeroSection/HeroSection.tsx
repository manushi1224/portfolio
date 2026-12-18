import Link from "next/link";
import Image from "next/image";
import { Github, LinkedIn, Mail } from "../ui/SocialSvgs";
import heroIllustration from "@/app/assets/hero-illustration.png";

function HeroSection() {
  return (
    <section className="relative overflow-x-clip min-h-[calc(100svh-4.5rem)] flex items-center py-12 lg:py-16">
      <div className="container-md w-full flex flex-col gap-8 lg:gap-12 lg:flex-row lg:items-center lg:justify-between">
        {/* Left side: Name & role (below illustration on mobile) */}
        <div className="order-2 lg:order-1 flex-1 flex flex-col justify-center w-full">
          <div className="mb-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-black leading-[1.08] mb-5">
              Manushi
              <br />
              <span className="text-accent-primary">Oza</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-xl leading-relaxed">
              Full-Stack Developer with 3 years of experience building production
              applications with TypeScript, React, Go, and SQL — from 500k-record
              data pipelines to RAG chatbots and semantic search.
            </p>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link
              href="#work"
              className="inline-flex w-full sm:w-auto items-center justify-center px-6 py-3 bg-accent-primary text-white font-display font-semibold rounded-lg hover:bg-accent-secondary hover:text-white transition-colors duration-200 group"
            >
              View My Work
              <svg
                className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center px-6 py-3 border-2 border-black text-black font-display font-semibold rounded-lg hover:bg-black hover:text-white transition-colors duration-200"
            >
              Get in Touch
            </Link>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3 mt-10">
            <Link
              href="https://github.com/manushi1224"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-gray-200 text-gray-700 hover:border-accent-primary hover:text-accent-primary transition-colors duration-200"
              aria-label="GitHub profile"
            >
              <Github />
            </Link>
            <Link
              href="https://www.linkedin.com/in/manushi-oza-704594231/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-gray-200 text-gray-700 hover:border-accent-primary hover:text-accent-primary transition-colors duration-200"
              aria-label="LinkedIn profile"
            >
              <LinkedIn />
            </Link>
            <Link
              href="mailto:manushi2003@gmail.com"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-gray-200 text-gray-700 hover:border-accent-primary hover:text-accent-primary transition-colors duration-200"
              aria-label="Send email to manushi2003@gmail.com"
            >
              <Mail />
            </Link>
          </div>
        </div>

        {/* Illustration: compact above heading on mobile, right-side on lg+ */}
        <div className="order-1 lg:order-2 flex justify-center lg:flex-1 lg:justify-end relative">
          <Image
            src={heroIllustration}
            alt="Developer working on laptop with plants and coffee"
            className="w-44 sm:w-56 lg:w-full lg:max-w-lg lg:max-h-[75vh] h-auto object-contain"
            width={500}
            height={800}
            priority
            quality={95}
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
