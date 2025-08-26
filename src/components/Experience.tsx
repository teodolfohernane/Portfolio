import React from 'react';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "Software Developer",
      company: "Asset Transport LLC",
      period: "June 2025 – Sept 2025",
      status: "Current",
      description: "System development, debugging, and optimization of transport management solutions.",
      type: "Full-time"
    },
    {
      title: "Internship",
      company: "Property Management Office, SEAIT",
      period: "Aug 2024 – Dec 2025",
      status: "Completed",
      description: "Inventory management, data encoding, and record keeping responsibilities.",
      type: "Internship"
    },
    {
      title: "Academic Project",
      company: "Elderly Fall Detection",
      period: "September 2024 – May 2025",
      status: "Completed",
      description: "IoT system with fall detection capabilities and SMS alert functionality.",
      type: "Project"
    }
  ];

  return (
    <section id="experience" className="section-padding relative">
      <div className="hologram-effect"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="futuristic-title mb-4">
            <span className="gradient-text animate-pulse-neon">EXPERIENCE</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey in software development and system management
          </p>
        </motion.div>

                    <div className="space-y-8 perspective-3d">
              {experiences.map((experience, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="futuristic-card group card-3d"
                >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <h3 className="text-2xl font-bold gradient-text font-orbitron">
                      {experience.title}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      experience.status === 'Current' 
                        ? 'bg-green-500/20 text-green-400 border border-green-400/30' 
                        : 'bg-blue-500/20 text-blue-400 border border-blue-400/30'
                    }`}>
                      {experience.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-4 text-cyan-400 font-semibold">
                    <span className="text-lg">{experience.company}</span>
                    <span className="text-sm bg-cyan-500/20 px-2 py-1 rounded border border-cyan-400/30">
                      {experience.type}
                    </span>
                  </div>
                  
                  <p className="text-gray-300 leading-relaxed">
                    {experience.description}
                  </p>
                </div>
                
                <div className="lg:text-right">
                  <div className="text-cyan-400 font-mono text-sm bg-black/30 px-4 py-2 rounded border border-cyan-400/30">
                    {experience.period}
                  </div>
                </div>
              </div>
              
              {/* Animated border effect */}
              <div className="absolute inset-0 rounded-lg border border-cyan-400/20 group-hover:border-cyan-400/50 transition-all duration-300"></div>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>

        {/* Timeline connector */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          whileInView={{ opacity: 1, scaleY: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-cyan-400/50 via-purple-400/50 to-cyan-400/50"
          style={{ top: '20%', height: '60%' }}
        ></motion.div>
      </div>
    </section>
  );
};

export default Experience;
