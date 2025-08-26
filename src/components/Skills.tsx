import React from 'react';
import { motion } from 'framer-motion';

interface Skill {
  name: string;
  icon: string;
  category: string;
}

const Skills: React.FC = () => {
  const skills: Skill[] = [
    // Full-stack Development
    { name: "PHP", icon: "🐘", category: "Full-stack Development" },
    { name: "JavaScript", icon: "🟨", category: "Full-stack Development" },
    { name: "React", icon: "⚛️", category: "Full-stack Development" },
    { name: "Node.js", icon: "🟢", category: "Full-stack Development" },
    { name: "TypeScript", icon: "📘", category: "Full-stack Development" },
    
    // Frontend
    { name: "HTML", icon: "🌐", category: "Frontend" },
    { name: "CSS", icon: "🎨", category: "Frontend" },
    { name: "TailwindCSS", icon: "🎯", category: "Frontend" },
    
    // Database
    { name: "MySQL", icon: "🗄️", category: "Database" },
    { name: "MongoDB", icon: "🍃", category: "Database" },
    
    // IoT Systems
    { name: "ESP8266", icon: "🔌", category: "IoT Systems" },
    { name: "ESP32", icon: "⚡", category: "IoT Systems" },
    
    // Debugging & Optimization
    { name: "Debugging", icon: "🔍", category: "Debugging & Optimization" },
    { name: "System Performance", icon: "⚡", category: "Debugging & Optimization" },
    { name: "Error Resolution", icon: "🛠️", category: "Debugging & Optimization" },
    
    // Project Development
    { name: "End-to-End Development", icon: "🚀", category: "Project Development" },
    { name: "Solution Development", icon: "💡", category: "Project Development" },
  ];

  const categories = ["Full-stack Development", "Frontend", "Database", "IoT Systems", "Debugging & Optimization", "Project Development"];

  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute inset-0 hologram-effect opacity-30"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold mb-6 font-orbitron">
            MY <span className="gradient-text animate-pulse-neon">SKILLS</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-16">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-cyan-400 mb-8 text-center font-orbitron tracking-wider">
                {category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 perspective-3d">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05, rotateY: 10, rotateX: 5 }}
                      className="futuristic-card group text-center cursor-pointer card-3d"
                    >
                      <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300" style={{ transformStyle: 'preserve-3d' }}>{skill.icon}</div>
                      <h4 className="text-white font-semibold group-hover:text-cyan-400 transition-colors duration-300">{skill.name}</h4>
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl font-bold text-cyan-400 mb-8 font-orbitron tracking-wider">
            WHAT I'M LEARNING
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { name: "Next.js", icon: "⚡" },
              { name: "Python", icon: "🐍" },
              { name: "Docker", icon: "🐳" },
              { name: "AWS", icon: "☁️" },
            ].map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect rounded-xl p-4 text-center border border-cyan-400/30 hover:neon-glow transition-all duration-300"
              >
                <div className="text-3xl mb-2">{skill.icon}</div>
                <h4 className="text-gray-300 text-sm font-semibold">{skill.name}</h4>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
