import Image from "next/image";
import image from "@/app/assets/manushi-image.png";

const AboutSection = () => {
  return (
    <section className="container-md">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Portrait */}
        <div className="flex justify-center lg:order-1">
          <div className="relative w-64 h-64 lg:w-96 lg:h-96 rounded-2xl overflow-hidden border border-gray-200">
            <Image
              src={image}
              fill
              alt="Manushi Oza"
              className="object-cover object-top"
              sizes="(max-width: 1024px) 256px, 384px"
            />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-5 lg:order-2">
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
            My work spans both ends of the stack — from leading interactive canvas
            frontends in React and Konva.js to designing Go REST APIs, RSS/product
            ingestion pipelines processing 500k+ records, and RAG / semantic search
            workflows backed by MySQL and PostgreSQL.
          </p>

          <p className="text-gray-700 leading-relaxed">
            I focus on clean API contracts, database query optimization, and maintainable
            code that ships reliably. I hold a B.E. in Computer Engineering from{" "}
            <span className="font-semibold text-black">L.J. University</span>.
          </p>

          <div className="pt-2">
            <a
              href="#work"
              className="inline-flex items-center text-accent-primary font-display font-semibold hover:text-accent-secondary transition-colors"
            >
              See my featured work
              <svg
                className="ml-2 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
