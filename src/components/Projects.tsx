import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "Point of Sales System",
      description: "A comprehensive POS system for retail businesses with inventory management, sales tracking, and reporting features.",
      technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
      githubUrl: "https://github.com/boyslurp258/pos-system",
      liveUrl: "https://cooltech.infy.uk/",
      image: "/images/projects/cooltech.jpg"
    },
    {
      id: 2,
      title: "Asset Transport CRM",
      description: "Customer relationship management system for transport companies with fleet management and route optimization.",
      technologies: ["PHP", "HTML", "CSS", "JavaScript", "MySQL", "Frameworks"],
      githubUrl: "https://github.com/boyslurp258/asset-transport-crm",
      liveUrl: "http://assettransporttms.com/projectasset/pages/sign-in.php",
      image: "/images/projects/assetlogo.jpg"
    },
    {
      id: 3,
      title: "Elderly Fall Detection System",
      description: "IoT-based system with fall detection capabilities and SMS alert functionality for elderly care.",
      technologies: ["ESP8266", "C++", "Arduino"],
      githubUrl: "https://github.com/boyslurp258/elderly-fall-detection",
      image: "/images/projects/elderly-fall-detection-logo.svg"
    }
  ];

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/10 via-transparent to-purple-900/10"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold mb-6 font-orbitron">
            MY <span className="gradient-text animate-pulse-neon">PROJECTS</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-3d">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="futuristic-card group overflow-hidden card-3d"
            >
              <div className="relative h-48 overflow-hidden rounded-t-xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  style={{ transformStyle: 'preserve-3d' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 text-sm rounded-full border border-cyan-400/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 text-white text-center py-3 px-4 rounded-lg transition-all duration-300 hover:neon-glow font-semibold"
                  >
                    GitHub
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 cyber-button"
                    >
                      <span className="relative z-10">Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
