import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution built with Next.js, Stripe, and MongoDB",
    image: "/project1-placeholder.svg",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Stripe"],
    githubUrl: "https://github.com/yourusername/ecommerce",
    liveUrl: "https://your-ecommerce-demo.com",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates",
    image: "/project2-placeholder.svg",
    technologies: ["React", "Node.js", "Socket.io", "PostgreSQL"],
    githubUrl: "https://github.com/yourusername/taskmanager",
    liveUrl: "https://your-taskmanager-demo.com",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "A responsive weather dashboard with location-based forecasts",
    image: "/project3-placeholder.svg",
    technologies: ["React", "OpenWeather API", "Chart.js", "CSS3"],
    githubUrl: "https://github.com/yourusername/weather-dashboard",
    liveUrl: "https://your-weather-demo.com",
  },
  {
    id: 4,
    title: "Blog Platform",
    description: "A modern blog platform with markdown support and SEO optimization",
    image: "/project4-placeholder.svg",
    technologies: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/yourusername/blog-platform",
    liveUrl: "https://your-blog-demo.com",
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">My Projects</h1>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Here are some of the projects I've worked on. Each project represents 
          a unique challenge and learning opportunity.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}