const STACK_GROUPS = [
  {
    title: "Languages & Frontend",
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
          Tools and technologies I use in production across frontend interfaces, backend services, and AI-powered search.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {STACK_GROUPS.map((group) => (
          <div
            key={group.title}
            className="p-6 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors duration-200 bg-white space-y-4"
          >
            <h3 className="text-xl font-display font-bold text-black">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-md font-medium text-gray-800 bg-gray-50 text-sm border border-gray-200 hover:border-accent-primary hover:text-accent-primary hover:bg-accent-primary/[0.04] transition-colors duration-150 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 pt-8 border-t border-gray-200">
        <p className="text-gray-700 text-sm leading-relaxed max-w-3xl">
          <span className="font-semibold text-black">Core focus:</span>{" "}
          Production TypeScript/React frontends, Go and FastAPI backend services,
          SQL query optimization, and practical AI systems including RAG and semantic search.
        </p>
      </div>
    </section>
  );
};

export default TechStack;
