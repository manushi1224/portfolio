import React from "react";
import FadeUp from "../ui/FadeUp";

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: "Full Stack Developer",
      company: "200OK Solutions",
      period: "April 2025 – Present",
      duration: "Current",
      description: "Building scalable e-commerce and platform solutions using Go, React, Node.js, and SQL. Leading feature development and designing REST APIs for complex product ecosystems.",
      achievements: [
        "Built scalable Go services for retailer onboarding and RSS product feed parsing into MySQL databases",
        "Led a sub-team to develop semantic search-driven website using Go, React, and RESTful APIs",
        "Implemented API integrations between Go services, React, and Laravel for seamless communication",
        "Collaborated on performance optimization, data flow improvements, and secure backend architecture",
      ],
      skills: ["Go", "React", "REST APIs", "MySQL", "Semantic Search", "Node.js"],
    },
    {
      id: 2,
      role: "Full Stack Developer (Trainee)",
      company: "200OK Solutions",
      period: "November 2023 – March 2025",
      duration: "1.5 years",
      description: "Completed intensive full-stack training while building production projects. Mastered modern tech stack including Next.js, React, Node.js, MongoDB, and SQL.",
      achievements: [
        "Built 2-3 full-stack projects including Employee Management System, Blog Web App, and Chat Application",
        "Boosted website performance by 30% through optimized load times and enhanced responsiveness",
        "Gained hands-on experience with Next.js, GraphQL, JWT authentication, and real-time features",
        "Developed role-based access control and advanced scheduling features for guest booking systems",
      ],
      skills: ["Next.js", "React", "Node.js", "MongoDB", "GraphQL", "Socket.io"],
    },
  ];

  return (
    <section className="container-md">
      <div className="mb-12">
        <h2 className="text-4xl lg:text-5xl font-display font-bold text-black mb-2">
          Experience
        </h2>
        <div className="w-16 h-1 bg-accent-primary rounded-full"></div>
      </div>

      <div className="space-y-12">
        {experiences.map((experience) => (
          <div key={experience.id} className="relative">
            {/* Timeline line (hidden on mobile) */}
            <div className="hidden md:absolute left-0 top-8 w-px h-full bg-gray-200"></div>

            {/* Timeline dot (hidden on mobile) */}
            <div className="hidden md:block absolute left-[-9px] top-8 w-5 h-5 bg-accent-primary rounded-full border-4 border-white"></div>

            {/* Content */}
            <FadeUp>
              <div className="md:ml-12 p-6 border border-gray-200 rounded-2xl hover:border-accent-primary hover:shadow-lg transition-all duration-300 bg-white">
              <div className="mb-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-2xl font-display font-bold text-black">
                    {experience.role}
                  </h3>
                  <span className="text-sm font-mono text-gray-500 mt-2 md:mt-0">
                    {experience.period}
                  </span>
                </div>
                <p className="text-lg text-accent-primary font-semibold">
                  {experience.company}
                </p>
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">
                {experience.description}
              </p>

              {/* Achievements */}
              <div className="mb-6">
                <h4 className="text-sm font-display font-bold text-black uppercase tracking-wide mb-3">
                  Key Achievements
                </h4>
                <ul className="space-y-2">
                  {experience.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-600">
                      <span className="text-accent-primary font-bold mt-1">
                        →
                      </span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {experience.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              </div>
            </FadeUp>
          </div>
        ))}
      </div>

      {/* Additional note */}
      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-gray-600">
          I&apos;m actively seeking opportunities to work on AI-integrated products, 
          semantic search systems, and scalable backend architectures. Feel free to reach 
          out if you&apos;d like to discuss potential collaborations or have any questions about my experience.
        </p>
      </div>
    </section>
  );
};

export default Experience;
