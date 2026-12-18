import blogBreeze from "@/app/assets/blogbreeze.png";
import chatify from "@/app/assets/chatify.png";
import ems from "@/app/assets/ems.png";
import greenThumb from "@/app/assets/green-thumb.png";
import pinlist from "@/app/assets/pinlist.png";
import { CalendarCheck, ExternalLink } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ArchitectureDiagram, DiagramVariant } from "./ArchitectureDiagram";

interface Project {
  id: string;
  title: string;
  description: string;
  image?: StaticImageData;
  diagram?: DiagramVariant;
  github?: string;
  liveDemo?: string;
  tags: string[];
  highlights: string[];
  category: "featured" | "professional" | "other";
  metric?: string;
  isProfessional?: boolean;
}

const projects: Project[] = [
  // FEATURED PERSONAL PROJECTS
  {
    id: "pinlist",
    category: "featured",
    title: "Pinlist",
    description:
      "A personal wishlist PWA for saving products from any store, sorting wishes by priority with drag-and-drop, and sharing curated lists via clean public links.",
    image: pinlist,
    liveDemo: "https://pin-list.vercel.app/",
    github: "https://github.com/manushi1224/pin-list",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "PWA", "Tailwind CSS"],
    highlights: [
      "Automatic product link previews, custom categories, and drag-and-drop priority sorting with @dnd-kit",
      "Public wishlist sharing with category filters, optional price hiding, visitor comments, and dynamic Open Graph previews",
      "Installable offline-ready PWA secured with Supabase Auth, Row Level Security, and Storage",
    ],
  },
  {
    id: "blog-breeze",
    category: "featured",
    title: "Blog Breeze",
    description:
      "A full-stack blogging platform built with Next.js, GraphQL, and a headless CMS featuring secure authentication and dynamic article routing.",
    image: blogBreeze,
    liveDemo: "https://blogbreeze-graphql.vercel.app/",
    github: "https://github.com/manushi1224/graphql-blogapp",
    tags: ["Next.js", "GraphQL", "Headless CMS", "JWT"],
    highlights: [
      "JWT-based authentication and session management across protected routes",
      "Dynamic routing for individual blog posts backed by GraphQL queries",
      "Optimized API request handling through Next.js API routes",
    ],
  },
  {
    id: "greenthumb",
    category: "featured",
    title: "GreenThumb",
    description:
      "A full-stack plant storefront and discovery web app exploring Go REST APIs, structured MySQL catalogs, and semantic search recommendations.",
    image: greenThumb,
    liveDemo: "https://green-thumb-seven.vercel.app/",
    github: "https://github.com/manushi1224/green-thumb",
    tags: ["Go", "React", "REST APIs", "MySQL", "Semantic Search"],
    highlights: [
      "Go REST services for catalog ingestion, filtering, and search endpoints",
      "Semantic search workflow for natural-language plant discovery",
      "Responsive React storefront connected to structured MySQL schemas",
    ],
  },

  // SELECTED PROFESSIONAL WORK (200OK SOLUTIONS — ANONYMIZED)
  {
    id: "ai-floorplan-platform",
    category: "professional",
    diagram: "floorplan",
    title: "AI Floorplan Automation Platform",
    metric: "Frontend Lead · AI + Canvas",
    description:
      "AI-powered platform for detecting and reviewing apartment unit boundaries from DWG/DXF architectural drawings with interactive human-in-the-loop editing.",
    tags: ["React", "TypeScript", "Konva.js", "Zustand", "TanStack Query", "FastAPI", "Supabase"],
    highlights: [
      "Led frontend architecture and built interactive canvas-based boundary editing with Konva.js, Zustand, and TanStack Query",
      "Integrated FastAPI services via defined API contracts and persisted user-verified AI corrections in PostgreSQL/Supabase",
    ],
  },
  {
    id: "personalized-shopping-platform",
    category: "professional",
    diagram: "shopping",
    title: "Personalized Shopping Platform",
    metric: "~500,000 Products · 30 Retailers",
    description:
      "Personalized e-commerce platform combining automated retailer onboarding, high-volume product feed ingestion, and semantic-search product discovery.",
    tags: ["Go", "React", "Laravel", "REST APIs", "MySQL", "Semantic Search"],
    highlights: [
      "Built Go backend services ingesting ~500,000 product records across 30 retailers into structured MySQL tables",
      "Led a sub-team building semantic-search product discovery and integrated REST APIs across Go, React, and Laravel",
    ],
  },
  {
    id: "news-aggregation-platform",
    category: "professional",
    diagram: "news",
    title: "Centralized News Aggregation Platform",
    metric: "Multi-Client · Automated RSS",
    description:
      "Full-stack news aggregation platform with configurable external RSS feed ingestion, role-based access control, and a modern admin portal.",
    tags: ["Go", "Gin", "GORM", "React 19", "TypeScript", "Redux Toolkit", "MySQL", "Goose"],
    highlights: [
      "Built Go/Gin/GORM REST APIs with JWT + HTTP-only cookie auth, bcrypt hashing, RBAC, and Goose migrations",
      "Built a React 19 + TypeScript admin portal with Redux Toolkit and paginated CRUD, search, filtering, and sorting",
    ],
  },
  {
    id: "rag-chatbot",
    category: "professional",
    diagram: "rag",
    title: "Company RAG Chatbot & AI Workflows",
    metric: "Production RAG · SQL Optimization",
    description:
      "Retrieval-Augmented Generation chatbot deployed for the company website alongside internal AI agent workflow experiments and backend query tuning.",
    tags: ["RAG", "AI APIs", "Semantic Search", "Vector Embeddings", "SQL"],
    highlights: [
      "Built and deployed a RAG chatbot integrating AI APIs and contextual retrieval to answer visitor queries accurately",
      "Debugged and optimized complex SQL queries and backend service logic to remove production bottlenecks",
    ],
  },

  // OTHER PROJECTS
  {
    id: "booking-system",
    category: "other",
    title: "Guest Booking & Activity Management System",
    description:
      "Customer-facing activity booking and guest itinerary platform paired with an admin portal for facilities, scheduling, and revenue reporting.",
    tags: ["Full-Stack", "RBAC", "Real-Time Notifications"],
    highlights: [
      "Developed customer workflows for browsing activities, reserving slots, and managing itineraries",
      "Implemented role-based access control, scheduling workflows, and real-time guest/staff notifications",
    ],
    isProfessional: true,
  },
  {
    id: "chatify",
    category: "other",
    title: "Chatify — Real-Time Chat Application",
    description:
      "Real-time communication app with instant messaging, friend requests, live notifications, and peer-to-peer video calling.",
    image: chatify,
    github: "https://github.com/manushi1224/chatify",
    tags: ["MERN", "Socket.io", "Peer.js", "MongoDB"],
    highlights: [
      "Instant messaging and live notifications with Socket.io",
      "Peer-to-peer video calling built with Peer.js",
    ],
  },
  {
    id: "ems",
    category: "other",
    title: "Employee Management System",
    description:
      "Full-stack employee directory and administration platform with role-based access control and structured database operations.",
    image: ems,
    github: "https://github.com/manushi1224/employee-management-system",
    tags: ["Full-Stack", "CRUD", "RBAC"],
    highlights: [
      "Employee directory, profile workflows, and management controls",
      "Role-based access control and authenticated backend APIs",
    ],
  },
];

const GithubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const Projects = () => {
  const featuredProjects = projects.filter((p) => p.category === "featured");
  const professionalProjects = projects.filter((p) => p.category === "professional");
  const otherProjects = projects.filter((p) => p.category === "other");

  return (
    <section className="container-md">
      {/* ========================================
          FEATURED PROJECTS
          ======================================== */}
      <div className="mb-20">
        <div className="mb-12">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-black mb-3">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl">
            Live full-stack applications you can open and test — built with Next.js, TypeScript, Supabase, and Go.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => {
            const isLeadFeatured = featuredProjects.length % 2 === 1 && index === 0;
            return (
              <article
                key={project.id}
                className={`h-full flex flex-col ${
                  isLeadFeatured ? "lg:col-span-2 lg:grid lg:grid-cols-12" : ""
                } group rounded-xl overflow-hidden border border-paper-border hover:border-gray-300 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg bg-white`}
              >
                {project.image && (
                  <div
                    className={`relative aspect-video overflow-hidden ${
                      isLeadFeatured
                        ? "lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-[24rem] bg-[#120b08]"
                        : "bg-gray-100"
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={`${project.title} application preview`}
                      fill
                      sizes={isLeadFeatured ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 50vw"}
                      className={`${
                        isLeadFeatured ? "object-contain" : "object-cover"
                      } group-hover:scale-[1.03] transition-transform duration-300`}
                    />
                  </div>
                )}

                <div
                  className={`p-7 flex flex-col flex-grow ${
                    isLeadFeatured ? "lg:col-span-5 lg:p-8" : ""
                  }`}
                >
                  <h3 className="text-2xl lg:text-3xl font-display font-bold text-black mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-700 mb-5 leading-relaxed text-base flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-paper text-gray-800 text-xs font-mono rounded border border-paper-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ul className="mb-6 space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed">
                        <span className="text-accent-primary font-bold flex-shrink-0 mt-0.5" aria-hidden="true">
                          ✓
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-paper-border mt-auto">
                    {project.liveDemo && (
                      <Link
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-accent-primary text-white font-display font-semibold rounded-lg hover:bg-accent-secondary hover:text-white transition-colors text-sm"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    )}
                    {project.github && (
                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code on GitHub`}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-black text-black font-display font-semibold rounded-lg hover:bg-black hover:text-white transition-colors text-sm"
                      >
                        <GithubIcon />
                        <span>GitHub</span>
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* ========================================
          SELECTED PROFESSIONAL WORK — WITH ARCHITECTURE SCHEMATICS
          ======================================== */}
      {professionalProjects.length > 0 && (
        <div className="mb-20 pt-14 border-t border-paper-border">
          <div className="mb-10">
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-black mb-2">
              Selected Professional Work
            </h2>
            <p className="text-gray-700 text-base max-w-2xl">
              Production systems shipped at 200OK Solutions — illustrated through their real data flows and architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {professionalProjects.map((project) => (
              <article
                key={project.id}
                className="h-full flex flex-col rounded-xl border border-paper-border overflow-hidden bg-white"
              >
                {project.diagram && (
                  <ArchitectureDiagram variant={project.diagram} compact />
                )}

                <div className="p-6 md:p-7 flex flex-col flex-grow">
                  {project.metric && (
                    <p className="text-xs font-mono text-accent-primary font-semibold uppercase tracking-wide mb-2">
                      {project.metric}
                    </p>
                  )}

                  <h3 className="text-xl lg:text-2xl font-display font-bold text-black mb-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-700 text-sm mb-4 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-paper text-gray-800 text-xs font-mono rounded border border-paper-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-paper-border">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed">
                        <span className="text-accent-primary font-bold flex-shrink-0 mt-0.5" aria-hidden="true">
                          →
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ========================================
          OTHER PROJECTS
          ======================================== */}
      {otherProjects.length > 0 && (
        <div className="pt-14 border-t border-paper-border">
          <div className="mb-10">
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-black mb-2">
              Other Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project) => (
              <article
                key={project.id}
                className="h-full flex flex-col rounded-xl border border-paper-border overflow-hidden bg-white"
              >
                {project.image ? (
                  <div className="relative aspect-video overflow-hidden bg-gray-100">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-video overflow-hidden bg-paper border-b border-paper-border flex flex-col items-center justify-center p-6">
                    <div className="w-11 h-11 rounded-xl bg-white border border-paper-border flex items-center justify-center text-accent-primary mb-2.5">
                      <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-700">
                      Hospitality &amp; Booking
                    </span>
                  </div>
                )}

                <div className="p-5 flex flex-col flex-grow">
                  {project.isProfessional && (
                    <span className="inline-block w-fit mb-2 px-2 py-0.5 bg-paper text-gray-700 border border-paper-border text-xs font-mono uppercase rounded">
                      Client Project
                    </span>
                  )}

                  <h3 className="text-lg font-display font-bold text-black mb-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-700 text-sm mb-4 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-paper text-gray-700 text-xs font-mono rounded border border-paper-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.github ? (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto pt-3 border-t border-paper-border inline-flex items-center gap-1.5 text-accent-primary text-sm font-display font-semibold hover:text-accent-secondary transition-colors"
                    >
                      <GithubIcon />
                      <span>View on GitHub</span>
                    </Link>
                  ) : (
                    <p className="mt-auto pt-3 border-t border-paper-border text-xs font-mono text-gray-600">
                      {project.isProfessional ? "Client Project · Private Codebase" : "Private Repository"}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
