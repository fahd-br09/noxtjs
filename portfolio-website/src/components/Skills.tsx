const skills = [
  {
    category: "Frontend",
    technologies: [
      "React", "Next.js", "TypeScript", "JavaScript", 
      "HTML5", "CSS3", "Tailwind CSS", "Sass"
    ]
  },
  {
    category: "Backend",
    technologies: [
      "Node.js", "Express.js", "Python", "Django", 
      "REST APIs", "GraphQL", "JWT", "OAuth"
    ]
  },
  {
    category: "Database",
    technologies: [
      "MongoDB", "PostgreSQL", "MySQL", "Redis", 
      "Prisma", "Mongoose", "SQL", "NoSQL"
    ]
  },
  {
    category: "Tools & Others",
    technologies: [
      "Git", "Docker", "AWS", "Vercel", 
      "Jest", "Cypress", "Webpack", "Vite"
    ]
  }
];

export default function Skills() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Skills & Technologies</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Here are the technologies and tools I work with to bring ideas to life.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skillGroup, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">
                {skillGroup.category}
              </h3>
              <div className="space-y-2">
                {skillGroup.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full mr-2 mb-2"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}