import Link from "next/link";
import ProjectCard from "./ProjectCard";

const featuredProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with payment integration and admin dashboard",
    image: "/project1-placeholder.svg",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Stripe"],
    githubUrl: "https://github.com/yourusername/ecommerce",
    liveUrl: "https://your-ecommerce-demo.com",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative task management with real-time updates and team features",
    image: "/project2-placeholder.svg",
    technologies: ["React", "Node.js", "Socket.io", "PostgreSQL"],
    githubUrl: "https://github.com/yourusername/taskmanager",
    liveUrl: "https://your-taskmanager-demo.com",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Featured Projects</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          A selection of my recent work that showcases my skills and passion for development.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        
        <div className="text-center">
          <Link
            href="/projects"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}