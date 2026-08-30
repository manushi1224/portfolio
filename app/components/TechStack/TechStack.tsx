const TechStack = () => {
  const categories = {
    frontend: [
      { name: "React.js" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Bootstrap" },
    ],
    backend: [
      { name: "Node.js" },
      { name: "Go" },
      { name: "Express.js" },
      { name: "GraphQL" },
      { name: "REST APIs" },
      { name: "Gin" },
    ],
    database: [
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "GORM" },
      { name: "Redis" },
    ],
    tools: [
      { name: "Docker" },
      { name: "Git" },
      { name: "CI/CD" },
      { name: "Vercel" },
      { name: "Goose Migrations" },
    ],
    languages: [
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Go" },
      { name: "Python" },
      { name: "Java" },
      { name: "HTML/CSS" },
    ],
    aiSearch: [
      { name: "Semantic Search" },
      { name: "Vector Embeddings" },
      { name: "AI APIs" },
      { name: "RAG (Retrieval-Augmented Generation)" },
    ],
  };

  return (
    <section className="container-md">
      <div className="mb-12">
        <h2 className="text-4xl lg:text-5xl font-display font-bold text-black mb-2">
          Tech Stack
        </h2>
        <p className="text-gray-600 text-lg mb-6">
          Technologies I work with to build scalable, production-ready applications
        </p>
        <div className="w-16 h-1 bg-accent-primary rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        {/* Frontend */}
        <div className="space-y-4">
          <h3 className="text-xl font-display font-bold text-black flex items-center gap-2">
            <span className="w-1 h-6 bg-accent-primary rounded-full"></span>
            Frontend
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.frontend.map((tech) => (
              <span
                key={tech.name}
                className={`px-4 py-2 rounded-lg font-medium text-gray-700 text-sm border border-gray-200 hover:border-accent-primary hover:text-accent-primary transition-all`}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        {/* Backend */}
        <div className="space-y-4">
          <h3 className="text-xl font-display font-bold text-black flex items-center gap-2">
            <span className="w-1 h-6 bg-accent-highlight rounded-full"></span>
            Backend
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.backend.map((tech) => (
              <span
                key={tech.name}
                className={`px-4 py-2 rounded-lg font-medium text-gray-700 text-sm border border-gray-200 hover:border-accent-primary hover:text-accent-primary transition-all`}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        {/* Database */}
        <div className="space-y-4">
          <h3 className="text-xl font-display font-bold text-black flex items-center gap-2">
            <span className="w-1 h-6 bg-accent-success rounded-full"></span>
            Database
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.database.map((tech) => (
              <span
                key={tech.name}
                className={`px-4 py-2 rounded-lg font-medium text-gray-700 text-sm border border-gray-200 hover:border-accent-primary hover:text-accent-primary transition-all`}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="space-y-4">
          <h3 className="text-xl font-display font-bold text-black flex items-center gap-2">
            <span className="w-1 h-6 bg-accent-primary rounded-full"></span>
            Languages
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.languages.map((tech) => (
              <span
                key={tech.name}
                className={`px-4 py-2 rounded-lg font-medium text-gray-700 text-sm border border-gray-200 hover:border-accent-primary hover:text-accent-primary transition-all`}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="space-y-4">
          <h3 className="text-xl font-display font-bold text-black flex items-center gap-2">
            <span className="w-1 h-6 bg-accent-secondary rounded-full"></span>
            Tools & DevOps
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.tools.map((tech) => (
              <span
                key={tech.name}
                className={`px-4 py-2 rounded-lg font-medium text-gray-700 text-sm border border-gray-200 hover:border-accent-primary hover:text-accent-primary transition-all`}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        {/* AI & Search */}
        <div className="space-y-4">
          <h3 className="text-xl font-display font-bold text-black flex items-center gap-2">
            <span className="w-1 h-6 bg-accent-primary rounded-full"></span>
            AI & Search
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.aiSearch.map((tech) => (
              <span
                key={tech.name}
                className={`px-4 py-2 rounded-lg font-medium text-gray-700 text-sm border border-gray-200 hover:border-accent-primary hover:text-accent-primary transition-all`}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Proficiency Note */}
      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-gray-600 text-sm">
          <span className="font-semibold text-black">Focus areas:</span> I&apos;m particularly passionate about 
          semantic search, vector embeddings, and scalable backend systems. My expertise spans full-stack 
          development with a strong foundation in both modern frontend frameworks and backend architectures.
        </p>
      </div>
    </section>
  );
};

export default TechStack;
