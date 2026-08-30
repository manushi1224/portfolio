import blogBreeze from "@/app/assets/blogbreeze.png";
import bookthetic from "@/app/assets/bookthetic.png";
import chatify from "@/app/assets/chatify.png";
import ems from "@/app/assets/ems.png";
import greenThumb from "@/app/assets/green-thumb.png";
import Image from "next/image";
import Link from "next/link";

interface Project {
  id: string;
  title: string;
  description: string;
  image: any;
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
    github: "https://blogbreeze-graphql.vercel.app/",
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
    github: "https://green-thumb-seven.vercel.app/",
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
    image: ems,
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
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col group rounded-2xl overflow-hidden border border-gray-200 hover:border-accent-primary transition-all duration-300 hover:shadow-2xl bg-white"
            >
              {/* Large Project Image */}
              <div className="relative aspect-video overflow-hidden bg-gray-100 h-96">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-75 transition-all duration-300"
                  >
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg
                        fill="white"
                        viewBox="0 0 92 92"
                        className="w-20 h-20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          clipRule="evenodd"
                          d="m45.6097 21.0479c-14.2184 0-25.7347 11.4704-25.7347 25.6323 0 11.3423 7.3666 20.9224 17.5961 24.3187 1.2867.2243 1.7693-.5447 1.7693-1.2176 0-.6087-.0322-2.6273-.0322-4.774-6.4658 1.1855-8.1386-1.57-8.6533-3.0118-.2895-.7369-1.5441-3.0118-2.6378-3.6205-.9007-.4807-2.1875-1.6661-.0322-1.6982 2.0266-.032 3.4742 1.8584 3.9567 2.6273 2.3162 3.8769 6.0155 2.7875 7.4953 2.1147.2251-1.6661.9007-2.7875 1.6406-3.4283-5.726-.6408-11.7093-2.8516-11.7093-12.656 0-2.7875.9972-5.0944 2.6378-6.8887-.2574-.6408-1.1581-3.2681.2573-6.7926 0 0 2.1553-.6728 7.0771 2.6274 2.0587-.5768 4.2462-.8651 6.4336-.8651 2.1875 0 4.3749.2883 6.4337.8651 4.9218-3.3323 7.0771-2.6274 7.0771-2.6274 1.4154 3.5245.5146 6.1518.2573 6.7926 1.6406 1.7943 2.6378 4.0691 2.6378 6.8887 0 9.8364-6.0155 12.0152-11.7414 12.656.9328.801 1.737 2.3389 1.737 4.742 0 3.4283-.0321 6.1838-.0321 7.0488 0 .6729.4825 1.4739 1.7692 1.2176 10.1652-3.3963 17.5318-13.0084 17.5318-24.3187 0-14.1619-11.5163-25.6323-25.7347-25.6323z"
                          fillRule="evenodd"
                        />
                      </svg>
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
                <div className="flex gap-3 pt-6 border-t border-gray-200">
                  {project.github && (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-3 bg-accent-primary text-white font-display font-semibold rounded-lg hover:bg-accent-secondary hover:text-white transition-colors text-center text-base"
                    >
                      GitHub
                    </Link>
                  )}
                  {project.liveDemo && (
                    <Link
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-3 border-2 border-accent-primary text-accent-primary font-display font-semibold rounded-lg hover:bg-accent-primary hover:text-white transition-colors text-center text-base"
                    >
                      Live Demo
                    </Link>
                  )}
                </div>
              </div>
            </div>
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
            {professionalProjects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col group p-7 rounded-xl border border-gray-200 hover:border-accent-primary transition-all duration-300 hover:shadow-lg bg-white"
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
            {otherProjects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col group rounded-lg border border-gray-200 hover:border-accent-primary transition-all duration-300 overflow-hidden hover:shadow-md bg-white"
              >
                {/* Image */}
                {project.image && (
                  <div className="relative aspect-video overflow-hidden bg-gray-100">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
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
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
