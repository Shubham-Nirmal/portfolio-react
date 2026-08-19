import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { project } from '../../services/information';
import { ExternalLink, Github } from 'lucide-react';
import TiltCard from '../common/TiltCard';

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    setProjects(project);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white dark:from-gray-900 dark:via-black dark:to-gray-900 py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
      {/* Section Header */}
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4 text-gray-900 dark:text-white tracking-tight"
        >
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Featured Projects
          </span>
        </motion.h1>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "80px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto"
        />
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-gray-600 dark:text-gray-300 mt-6 text-lg leading-relaxed"
        >
          A curated selection of my recent work showcasing clean code and thoughtful design
        </motion.p>
      </div>

      {/* Projects Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
      >
        {projects.map((project, index) => (
          <motion.article
            key={index}
            variants={cardVariants}
            whileHover={{ y: -4 }}
            className="group"
          >
            {/* Classic Card Design, with cursor-reactive 3D tilt + glow */}
            <TiltCard className="h-full bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:border-gray-400 dark:group-hover:border-gray-600">

              {/* Project Image */}
              <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-900">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-[1.08]"
                />
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-md text-xs font-medium ${
                    project.status?.toLowerCase() === 'completed'
                      ? 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 border border-green-300 dark:border-green-700/50'
                      : project.status?.toLowerCase() === 'in progress'
                      ? 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300 border border-yellow-300 dark:border-yellow-700/50'
                      : 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-700/50'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                {/* Project Title */}
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-100 transition-colors duration-300">
                  {project.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-gradient-to-r from-cyan-700 to-cyan-600 hover:from-cyan-600 hover:to-cyan-500 text-white px-4 py-2.5 rounded-md font-medium flex items-center justify-center gap-2 text-sm transition-all duration-300 shadow hover:shadow-md"
                  >
                    <ExternalLink size={16} />
                    View Project
                  </motion.a>
                  
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={project.repository}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-600 hover:to-purple-500 text-white px-4 py-2.5 rounded-md font-medium flex items-center justify-center gap-2 text-sm transition-all duration-300 shadow hover:shadow-md"
                  >
                    <Github size={16} />
                    Source
                  </motion.a>
                </div>

                {/* Optional Tech Stack - Uncomment if you have this data */}
                {/* {project.techStack && (
                  <div className="mt-6 pt-6 border-t border-gray-700/50">
                    <p className="text-xs text-gray-400 mb-2">Technologies</p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, i) => (
                        <span 
                          key={i} 
                          className="px-2.5 py-1 bg-gray-700/30 text-gray-300 text-xs rounded border border-gray-600/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )} */}
              </div>
            </TiltCard>
          </motion.article>
        ))}
      </motion.div>

      {/* Subtle Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full" />
        
        {/* Grid Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(to right, #4fd1c5 1px, transparent 1px),
                            linear-gradient(to bottom, #4fd1c5 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>
    </div>
  );
}

export default Projects;