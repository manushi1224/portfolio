import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { Github, LinkedIn, Mail } from "../ui/SocialSvgs";
import heroIllustration from "@/app/assets/hero-illustration.png";

function HeroSection() {
  return (
    <section className="relative overflow-x-clip bg-paper border-b border-paper-border min-h-[calc(100svh-4.5rem)] flex items-center py-12 lg:py-16">
      <div className="container-md w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Identity & Actions */}
        <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col justify-center">
          <h1 className="text-5xl sm:text-6xl lg:text-[4.25rem] font-display font-bold text-black leading-[1.04] tracking-[-0.03em] mb-6">
            Manushi <span className="text-accent-primary">Oza</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-700 max-w-xl leading-relaxed mb-8">
            Full-Stack Developer building production TypeScript/React interfaces,
            Go backend services, high-volume ingestion pipelines, and AI-powered
            search systems.
          </p>

          {/* CTA Buttons + Social Icons */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 mb-9">
            <Link
              href="#work"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3.5 bg-accent-primary text-white font-display font-semibold rounded-lg hover:bg-accent-secondary hover:text-white transition-colors duration-200 group"
            >
              <span>Explore Work</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center px-6 py-3.5 border-2 border-black text-black font-display font-semibold rounded-lg hover:bg-black hover:text-white transition-colors duration-200"
            >
              Get in Touch
            </Link>

            <div className="flex items-center gap-2.5 sm:ml-2">
              <Link
                href="https://github.com/manushi1224"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white border border-paper-border text-gray-700 hover:border-accent-primary hover:text-accent-primary transition-colors duration-200"
                aria-label="GitHub profile"
              >
                <Github />
              </Link>
              <Link
                href="https://www.linkedin.com/in/manushi-oza-704594231/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white border border-paper-border text-gray-700 hover:border-accent-primary hover:text-accent-primary transition-colors duration-200"
                aria-label="LinkedIn profile"
              >
                <LinkedIn />
              </Link>
              <Link
                href="mailto:manushi2003@gmail.com"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white border border-paper-border text-gray-700 hover:border-accent-primary hover:text-accent-primary transition-colors duration-200"
                aria-label="Send email to manushi2003@gmail.com"
              >
                <Mail />
              </Link>
            </div>
          </div>

          {/* Experience & Location Strip */}
          <dl className="flex flex-wrap items-center gap-x-10 gap-y-4 pt-6 border-t border-paper-border max-w-lg">
            <div>
              <dt className="text-xs font-mono uppercase tracking-wider text-gray-600">
                Experience
              </dt>
              <dd className="text-xl sm:text-2xl font-display font-bold text-black tabular-nums mt-0.5">
                3 yrs
              </dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-wider text-gray-600">
                Location
              </dt>
              <dd className="inline-flex items-center gap-1.5 text-lg sm:text-xl font-display font-bold text-black mt-0.5">
                <MapPin className="w-4 h-4 text-accent-primary flex-shrink-0" aria-hidden="true" />
                <span>Ahmedabad, India</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: Developer Illustration */}
        <div className="order-1 lg:order-2 lg:col-span-6 flex justify-center lg:justify-end">
          <Image
            src={heroIllustration}
            alt="Developer working on laptop with plants and coffee"
            className="w-52 sm:w-64 lg:w-full lg:max-w-lg lg:max-h-[75vh] h-auto object-contain mix-blend-multiply"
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
