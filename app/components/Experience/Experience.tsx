import React from "react";
import { GraduationCap, MapPin } from "lucide-react";

const EXPERIENCES = [
  {
    id: 1,
    role: "Full-Stack Developer",
    company: "200OK Solutions",
    location: "Ahmedabad, Gujarat",
    period: "June 2025 – Present",
    description:
      "Building and maintaining production web platforms, Go backend services, data ingestion pipelines, and AI-powered applications across multiple client products.",
    achievements: [
      "AI Floorplan Automation Platform: Led frontend development of an interactive DWG/DXF boundary editor using React, TypeScript, Konva.js, Zustand, and TanStack Query, integrated with FastAPI and Supabase/PostgreSQL feedback persistence.",
      "Personalized Shopping Platform: Built Go retailer onboarding and product feed ingestion processing ~500,000 product records across 30 retailers into MySQL, and led a sub-team on semantic-search product discovery.",
      "Centralized News Aggregation Platform: Engineered a multi-client RSS ingestion platform with Go, Gin, GORM, Goose migrations, JWT/HTTP-only cookie auth, RBAC, and a React 19 + TypeScript + Redux Toolkit admin portal.",
      "RAG Chatbot & Performance: Deployed a Retrieval-Augmented Generation chatbot for the company website, explored AI agent workflows, and optimized complex SQL queries to resolve production bottlenecks.",
    ],
    skills: ["Go", "React 19", "TypeScript", "FastAPI", "MySQL", "PostgreSQL", "Supabase", "RAG"],
  },
  {
    id: 2,
    role: "Full-Stack Developer (Trainee)",
    company: "200OK Solutions",
    location: "Ahmedabad, India",
    period: "November 2023 – May 2025",
    description:
      "Completed hands-on full-stack development across Next.js, React, Node.js, Express, MongoDB, and SQL while contributing to client hospitality software.",
    achievements: [
      "Built Employee Management, Blog, and Chat applications covering frontend workflows, backend APIs, authentication, and database operations.",
      "Improved website performance by 30% through frontend optimization, faster load times, and responsive design.",
      "Guest Booking & Activity Management System: Built customer booking and itinerary workflows alongside an admin portal for bookings, facilities, revenue reporting, RBAC, and real-time notifications.",
    ],
    skills: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB", "SQL", "GraphQL"],
  },
] as const;

const Experience = () => {
  return (
    <section className="container-md">
      <div className="mb-12">
        <h2 className="text-4xl lg:text-5xl font-display font-bold text-black mb-3">
          Experience
        </h2>
        <p className="text-gray-700 text-lg max-w-2xl">
          3 years shipping production full-stack software, backend pipelines, and AI-enabled products.
        </p>
      </div>

      <div className="space-y-10">
        {EXPERIENCES.map((experience, index) => {
          const isLast = index === EXPERIENCES.length - 1;
          return (
            <div key={experience.id} className="relative">
              {/* Timeline line (suppressed after final entry) */}
              {!isLast && (
                <div
                  className="hidden md:block absolute left-0 top-8 bottom-[-2.5rem] w-px bg-gray-300"
                  aria-hidden="true"
                />
              )}

              {/* Timeline dot */}
              <div
                className="hidden md:block absolute left-[-9px] top-8 w-5 h-5 bg-accent-primary rounded-full border-4 border-gray-50"
                aria-hidden="true"
              />

              {/* Card */}
              <article className="md:ml-10 p-6 md:p-8 border border-gray-200 rounded-xl bg-white">
                <div className="mb-4">
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-1">
                    <h3 className="text-2xl font-display font-bold text-black">
                      {experience.role}
                    </h3>
                    <span className="text-sm font-mono text-gray-600">
                      {experience.period}
                    </span>
                  </div>
                  <p className="text-base text-accent-primary font-semibold">
                    {experience.company}{" "}
                    <span className="text-gray-600 font-normal">· {experience.location}</span>
                  </p>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  {experience.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-xs font-mono font-bold text-gray-800 uppercase tracking-wider mb-3">
                    Key Contributions
                  </h4>
                  <ul className="space-y-2.5">
                    {experience.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-700 text-sm leading-relaxed">
                        <span className="text-accent-primary font-bold flex-shrink-0 mt-0.5" aria-hidden="true">
                          →
                        </span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-gray-100 text-gray-800 text-xs rounded-md font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          );
        })}
      </div>

      {/* Education */}
      <div className="mt-14 pt-12 border-t border-gray-200">
        <h3 className="text-2xl lg:text-3xl font-display font-bold text-black mb-6">
          Education
        </h3>
        <div className="p-6 md:p-7 rounded-xl border border-gray-200 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent-primary/10 text-accent-primary flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-lg md:text-xl font-display font-bold text-black">
                B.E. in Computer Engineering
              </h4>
              <p className="text-base font-medium text-gray-800 mt-0.5">
                L.J. University
              </p>
              <p className="inline-flex items-center gap-1.5 text-sm text-gray-600 mt-1">
                <MapPin className="w-3.5 h-3.5 text-gray-500" aria-hidden="true" />
                <span>Ahmedabad, India</span>
              </p>
            </div>
          </div>

          <span className="inline-flex items-center self-start sm:self-center px-3.5 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-xs font-mono font-semibold text-gray-700 whitespace-nowrap">
            2021 – 2025
          </span>
        </div>
      </div>
    </section>
  );
};

export default Experience;
