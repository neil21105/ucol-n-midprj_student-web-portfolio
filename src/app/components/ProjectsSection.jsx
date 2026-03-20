import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'motion/react';

export function ProjectsSection() {
  const projects = [
    {
      title: 'Google Oath Login',
      description: '',
      technologies: [],
      type: 'Project',
      link: 'https://drive.google.com/file/d/1IhPfYf8OHwMOR6327B0ygL6PN4yqZ6vh/view?usp=sharing',
    },
    
    {
      title: 'Sort and Search',
      description: 'A system that will sort and search data.',
      technologies: [],
      type: 'Project',
      link: 'https://drive.google.com/drive/folders/1DChXVvUBGy0etwJUzG00iFpl_PvNFdoQ?usp=sharing',
    },
  ];

  return (
    <section id="projects" className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.h2 
          className="text-2xl md:text-3xl text-center mb-8 md:mb-10 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-5 md:p-6 hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg md:text-xl text-gray-900 dark:text-white">{project.title}</h3>
                <span className="text-xs px-2 md:px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-[#1877f2] rounded-full whitespace-nowrap ml-2">
                  {project.type}
                </span>
              </div>

              <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 md:gap-2 text-xs md:text-sm text-[#1877f2] hover:underline"
                  >
                    <ExternalLink size={16} />
                    <span>View Project</span>
                  </a>
                ) : (
                  <>
                    
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}