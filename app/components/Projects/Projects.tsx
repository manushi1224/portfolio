import blogBreeze from "@/app/assets/blogbreeze.png";
import chatify from "@/app/assets/chatify.png";
import ems from "@/app/assets/ems.png";
import greenThumb from "@/app/assets/green-thumb.png";
import { CalendarCheck, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import FadeUp from "../ui/FadeUp";

interface Project {
  id: string;
  title: string;
  description: string;
  image?: any;
  github?: string;
  liveDemo?: string;
  tags: string[];
  highlights: string[];
  category: "featured" | "professional" | "other";
  isProfessional?: boolean;
}

const projects: Project[] = [
  // FEATURED PROJECTS — EXACTLY 2
  {
    id: "blog-breeze",
    category: "featured",
    title: "Blog Breeze",
    description: "A modern full-stack blogging platform with dynamic content management, secure authentication, and a responsive reading experience.",
    image: blogBreeze,
    liveDemo: "https://blogbreeze-graphql.vercel.app/",
    github: "https://github.com/manushi1224/graphql-blogapp",
    tags: ["Next.js", "GraphQL", "Headless CMS", "JWT"],
    highlights: [
      "Secure JWT-based authentication and session management",
      "Dynamic routes for individual blog posts",
      "Seamless sign-in/sign-out functionality",
    ],
  },
  {
    id: "greenthumb",
    category: "featured",
    title: "GreenThumb",
    description: "A scalable e-commerce solution with semantic search-driven product discovery, intelligent recommendation systems, and automated data ingestion.",
    image: greenThumb,
    liveDemo: "https://green-thumb-seven.vercel.app/",
    github: "https://github.com/manushi1224/green-thumb",
    tags: ["Go", "React", "REST APIs", "MySQL", "Semantic Search"],
    highlights: [
      "Built scalable Go services for product data ingestion and processing",
      "Designed and implemented semantic search for intelligent product discovery",
      "Engineered data flow and backend architecture for high-performance operations",
    ],
  },

  // SELECTED PROFESSIONAL WORK — EXACTLY 2
  {
    id: "ecommerce-platform",
    category: "professional",
    title: "Personalized E-commerce Platform",
    description: "A scalable personalized shopping platform focused on product discovery, retailer data ingestion, and semantic search.",
    image: greenThumb,
    tags: ["Go", "React", "REST APIs", "MySQL", "Semantic Search", "AI"],
    highlights: [
      "Built scalable Go services for retailer onboarding and product-feed ingestion",
      "Integrated Go services with React and backend modules through REST APIs",
      "Contributed to semantic-search-driven product discovery experience",
    ],
  },
  {
    id: "news-aggregation",
    category: "professional",
    title: "News Aggregation & Management Platform",
    description: "A multi-client news aggregation platform that automatically collects content from external RSS sources and provides an administrative interface for managing and organizing aggregated content.",
    image: blogBreeze,
    tags: ["Go", "Gin", "React", "TypeScript", "MySQL", "GORM", "JWT"],
    highlights: [
      "Built automated RSS ingestion services for configurable external sources",
      "Developed secure REST APIs using Go and Gin with JWT authentication",
      "Implemented React + TypeScript admin portal with CRUD, search, filtering, and pagination",
    ],
  },

  // OTHER PROJECTS — EXACTLY 3
  {
    id: "chatify",
    category: "other",
    title: "Chatify — Real-Time Chat Application",
    description: "A real-time communication application with instant messaging, friend requests, notifications, and peer-to-peer video calling.",
    image: chatify,
    github: "https://github.com/manushi1224/chatify",
    tags: ["MERN", "Socket.io", "Peer.js", "MongoDB"],
    highlights: [
      "Real-time messaging with Socket.io",
      "Peer-to-peer video calling using Peer.js",
    ],
  },
  {
    id: "ems",
    category: "other",
    title: "Employee Management System",
    description: "A comprehensive employee management platform with role-based access control and administrative features.",
    image: ems,
    tags: ["Full-Stack", "CRUD Operations", "Database Design"],
    highlights: [
      "Implemented employee directory and management features",
      "Built role-based access control and authorization",
    ],
  },
  {
    id: "booking-system",
    category: "other",
    title: "Guest Booking & Activity Management System",
    description: "A customer-facing booking and itinerary management platform designed for hospitality operations.",
    tags: ["Full-Stack", "Real-Time", "Database Design"],
    highlights: [
      "Built customer booking and activity scheduling interface",
      "Implemented admin management portal with role-based access control",
    ],
    isProfessional: true,
  },
];

const Projects = () => {
  const featuredProjects = projects.filter((p) => p.category === "featured");
  const professionalProjects = projects.filter((p) => p.category === "professional");
  const otherProjects = projects.filter((p) => p.category === "other");

  return (
    <section className="container-md">
      {/* ========================================
          FEATURED PROJECTS — LARGE CARDS
          ======================================== */}
      <div className="mb-24">
        <div className="mb-14">
          <h2 className="text-5xl lg:text-6xl font-display font-bold text-black mb-3">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600">
            My most accomplished work, demonstrating full-stack expertise
          </p>
          <div className="w-20 h-1.5 bg-accent-primary rounded-full mt-5"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {featuredProjects.map((project, index) => (
            <FadeUp key={project.id} delayMs={index * 60} className="h-full">
              <div
                className="h-full flex flex-col group rounded-2xl overflow-hidden border border-gray-200 hover:border-accent-primary transition-all duration-300 hover:shadow-2xl bg-white"
              >
              {/* Large Project Image */}
              <div className="relative aspect-video overflow-hidden bg-gray-100 h-96">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {(project.liveDemo || project.github) && (
                  <Link
                    href={(project.liveDemo || project.github)!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} ${project.liveDemo ? "live demo" : "on GitHub"}`}
                    className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-65 transition-all duration-300"
                  >
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-display font-semibold text-sm shadow-lg">
                      <ExternalLink className="w-4 h-4" />
                      <span>{project.liveDemo ? "Open Live Demo" : "View on GitHub"}</span>
                    </div>
                  </Link>
                )}
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-3xl font-display font-bold text-black mb-3 group-hover:text-accent-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-700 mb-5 leading-relaxed text-base flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-full border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Highlights with Checkmarks */}
                <div className="mb-7 space-y-2.5">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-base text-gray-700">
                      <span className="text-accent-primary font-bold flex-shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex items-center gap-3 pt-6 border-t border-gray-200">
                  {project.liveDemo && (
                    <Link
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-accent-primary text-white font-display font-semibold rounded-lg hover:bg-accent-secondary hover:text-white transition-colors text-center text-base"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  )}
                  {project.github && (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      title="View on GitHub"
                      className="inline-flex items-center justify-center p-3 border-2 border-black text-black rounded-lg hover:bg-black hover:text-white transition-colors"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        />
                      </svg>
                    </Link>
                  )}
                </div>
              </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* ========================================
          SELECTED PROFESSIONAL WORK — MEDIUM CARDS
          ======================================== */}
      {professionalProjects.length > 0 && (
        <div className="mb-24 pt-12 border-t border-gray-300">
          <div className="mb-12">
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-black mb-2">
              Selected Professional Work
            </h2>
            <p className="text-gray-600 text-base">
              Production-grade systems built for real-world applications
            </p>
            <div className="w-16 h-1 bg-accent-highlight rounded-full mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {professionalProjects.map((project, index) => (
              <FadeUp key={project.id} delayMs={index * 60} className="h-full">
                <div
                  className="h-full flex flex-col group p-7 rounded-xl border border-gray-200 hover:border-accent-primary transition-all duration-300 hover:shadow-lg bg-white"
                >
                {/* Professional Label */}
                <div className="mb-3">
                  <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold uppercase tracking-wide rounded">
                    Professional Project
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-display font-bold text-black mb-2 group-hover:text-accent-primary transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-700 text-sm mb-4 leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-gray-50 text-gray-700 text-xs font-medium rounded border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Highlights with Arrow Icons */}
                <div className="space-y-2">
                  {project.highlights.slice(0, 2).map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <span className="text-accent-primary font-bold flex-shrink-0 mt-0.5">
                        →
                      </span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      )}

      {/* ========================================
          OTHER PROJECTS — COMPACT CARDS
          ======================================== */}
      {otherProjects.length > 0 && (
        <div className="pt-12 border-t border-gray-300">
          <div className="mb-12">
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-black mb-2">
              Other Projects
            </h2>
            <div className="w-16 h-1 bg-accent-secondary rounded-full mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <FadeUp key={project.id} delayMs={index * 60} className="h-full">
                <div
                  className="h-full flex flex-col group rounded-lg border border-gray-200 hover:border-accent-primary transition-all duration-300 overflow-hidden hover:shadow-md bg-white"
                >
                {/* Image or Branded Placeholder */}
                {project.image ? (
                  <div className="relative aspect-video overflow-hidden bg-gray-100">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-gray-50 via-white to-orange-50 border-b border-gray-100 flex flex-col items-center justify-center p-6">
                    <div
                      className="absolute inset-0 opacity-[0.07]"
                      style={{
                        backgroundImage:
                          "radial-gradient(#000000 1px, transparent 1px)",
                        backgroundSize: "16px 16px",
                      }}
                    />
                    <div className="relative z-10 flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 shadow-sm flex items-center justify-center text-accent-primary group-hover:scale-105 group-hover:border-accent-primary transition-all duration-300">
                        <CalendarCheck className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-gray-500 bg-white/90 px-2.5 py-1 rounded-full border border-gray-200">
                        Hospitality &amp; Itinerary
                      </span>
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="p-5 flex flex-col flex-grow">
                  {/* Professional Label */}
                  {project.isProfessional && (
                    <div className="mb-2">
                      <span className="inline-block px-1.5 py-0.5 bg-gray-100 text-gray-600 text-xs font-semibold uppercase rounded">
                        Professional
                      </span>
                    </div>
                  )}

                  <h4 className="text-lg font-display font-bold text-black mb-1.5 group-hover:text-accent-primary transition-colors">
                    {project.title}
                  </h4>

                  <p className="text-gray-600 text-sm mb-3 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-gray-50 text-gray-600 text-xs font-medium rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* GitHub Link */}
                  {project.github && (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-primary text-sm font-display font-semibold hover:text-accent-secondary transition-colors inline-flex items-center"
                    >
                      View on GitHub
                      <svg className="ml-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  )}
                </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
