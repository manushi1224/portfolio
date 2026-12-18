const STACK_GROUPS = [
  {
    title: "Languages & Frontend",
    role: "Interactive UI, canvas workflows, and type-safe web apps",
    items: [
      "TypeScript",
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "Redux Toolkit",
      "Zustand",
      "TanStack Query",
      "Konva.js",
    ],
  },
  {
    title: "Backend & APIs",
    role: "High-throughput services, feed ingestion, and clean API contracts",
    items: [
      "Go",
      "Gin",
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "Java",
      "REST APIs",
      "GraphQL",
    ],
  },
  {
    title: "Databases & DevOps",
    role: "Relational modeling, migrations, query tuning, and deployment",
    items: [
      "MySQL",
      "PostgreSQL",
      "Supabase",
      "MongoDB",
      "GORM",
      "Goose Migrations",
      "Docker",
      "Git & GitHub",
      "CI/CD",
      "Vercel",
    ],
  },
  {
    title: "AI, Search & Platform",
    role: "Contextual retrieval, semantic discovery, and installable PWAs",
    items: [
      "RAG",
      "Semantic Search",
      "Vector Embeddings",
      "AI APIs",
      "PWA (Serwist)",
      "Row Level Security",
    ],
  },
] as const;

const TechStack = () => {
  return (
    <section className="container-md">
      <div className="mb-12">
        <h2 className="text-4xl lg:text-5xl font-display font-bold text-black mb-3">
          Tech Stack
        </h2>
        <p className="text-gray-700 text-lg max-w-2xl">
          Production tools organized by architecture layer — from browser state and canvas rendering to Go ingestion services and AI retrieval.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STACK_GROUPS.map((group) => (
          <div
            key={group.title}
            className="p-6 md:p-7 rounded-xl border border-paper-border hover:border-gray-300 transition-colors duration-200 bg-paper/50 flex flex-col justify-between gap-5"
          >
            <div>
              <h3 className="text-xl font-display font-bold text-black mb-1">
                {group.title}
              </h3>
              <p className="text-sm text-gray-600">{group.role}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.items.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-md font-medium text-gray-800 bg-white text-sm border border-paper-border hover:border-accent-primary hover:text-accent-primary hover:bg-accent-primary/[0.04] transition-colors duration-150 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
