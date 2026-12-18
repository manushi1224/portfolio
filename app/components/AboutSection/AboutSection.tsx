import Image from "next/image";
import { ArrowRight, Cpu, Database, Layers } from "lucide-react";
import image from "@/app/assets/manushi-image.png";

const PILLARS = [
  {
    icon: Layers,
    title: "Frontend & Canvas UI",
    detail: "React 19, Next.js, TypeScript, Konva.js editors, and predictable state with Zustand & TanStack Query.",
  },
  {
    icon: Database,
    title: "Go & SQL Systems",
    detail: "High-volume ingestion workers, REST APIs with Gin/GORM, and indexed MySQL & PostgreSQL schemas.",
  },
  {
    icon: Cpu,
    title: "Applied AI & Search",
    detail: "Production RAG chatbots, semantic product discovery, vector embeddings, and FastAPI AI contracts.",
  },
] as const;

const AboutSection = () => {
  return (
    <section className="container-md">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-full lg:max-w-md aspect-square bg-transparent">
            <Image
              src={image}
              fill
              alt="Manushi Oza"
              className="object-contain object-top"
              sizes="(max-width: 1024px) 320px, 448px"
            />
          </div>
        </div>

        {/* Editorial Bio */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-black">
            About Me
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed">
            I&apos;m a <span className="font-semibold text-black">Full-Stack Developer</span> with
            3 years of experience building and maintaining production applications
            using TypeScript, React, Next.js, Go, and SQL. At{" "}
            <span className="font-semibold text-black">200OK Solutions</span>, I work across
            AI-powered platforms, high-volume product data pipelines, and multi-client
            web applications.
          </p>

          <p className="text-gray-700 leading-relaxed">
            I focus on clean API contracts, database query optimization, and maintainable
            code that ships reliably — from interactive browser canvases to backend
            ingestion services handling hundreds of thousands of records. I hold a B.E. in
            Computer Engineering from{" "}
            <span className="font-semibold text-black">L.J. University</span>.
          </p>

          {/* 3 Engineering Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
            {PILLARS.map(({ icon: Icon, title, detail }) => (
              <div
                key={title}
                className="p-4 rounded-xl bg-paper border border-paper-border space-y-2"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-paper-border text-accent-primary flex items-center justify-center">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-display font-bold text-black">
                  {title}
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed">
                  {detail}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <a
              href="#work"
              className="inline-flex items-center gap-2 text-accent-primary font-display font-semibold hover:text-accent-secondary transition-colors group"
            >
              <span>See my featured work</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
