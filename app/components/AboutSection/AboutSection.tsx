import Image from "next/image";
import image from "@/app/assets/manushi-image.png";

type Props = {};

const AboutSection = (props: Props) => {
  return (
    <section className="container-md">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Image */}
        <div className="flex justify-center lg:order-1">
          <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border border-gray-200 shadow-lg">
            <Image
              src={image}
              fill
              alt="Manushi Oza"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 lg:order-2">
          <div>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-black mb-2">
              About Me
            </h2>
            <div className="w-16 h-1 bg-accent-primary rounded-full"></div>
          </div>

          <p className="text-lg text-gray-600 leading-relaxed">
            I&apos;m a <span className="font-semibold text-black">Full-Stack Developer</span> with 
            2+ years of experience building scalable web applications. I specialize in 
            React, Next.js, Node.js, Go, and SQL. Currently working at 
            <span className="font-semibold"> 200OK Solutions</span> on personalized 
            e-commerce platforms and news aggregation services.
          </p>

          <p className="text-gray-600 leading-relaxed">
            I&apos;m passionate about designing REST APIs, building backend services, 
            and implementing AI-assisted features. My work focuses on semantic search, 
            vector embeddings, and creating production-ready solutions that scale.
          </p>

          <p className="text-gray-600 leading-relaxed">
            I&apos;m skilled at collaborating across teams, leading feature development, 
            optimizing performance, and delivering secure, maintainable code. I hold a 
            B.E. in Computer Engineering from LJ University with a CGPA of 9.05.
          </p>

          <div className="pt-4">
            <a
              href="#work"
              className="inline-flex items-center text-accent-primary font-display font-semibold hover:text-accent-secondary transition-colors"
            >
              See my featured work
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
