import { Code2, Wrench } from 'lucide-react';
import { motion } from 'motion/react';

export function SkillsSection() {
  const programmingLanguages = [
    { name: 'HTML/CSS', level: 'Basic' },
    { name: 'JavaScript', level: 'Basic' },
    { name: 'PHP', level: 'Basic' },
    { name: 'Java', level: 'Basic' },
    { name: 'Python', level: 'Basic' },
    { name: 'SQL', level: 'Basic' },
  ];

  const toolsAndFrameworks = [
    { name: 'VS Code', category: 'IDE' },
    { name: 'Git', category: 'Version Control' },
    { name: 'XAMPP', category: 'Development' },
    { name: 'phpMyAdmin', category: 'Database Tool' },
    { name: 'MySQL', category: 'Database' },
    { name: 'React', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Tailwind CSS', category: 'Styling' },
    { name: 'Figma', category: 'Design' },
  ];

  return (
    <section id="skills" className="py-12 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.h2 
          className="text-2xl md:text-3xl text-center mb-8 md:mb-10 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Skills & Technologies
        </motion.h2>

        {/* Programming Languages */}
        <motion.div 
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 md:p-8 mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
              <Code2 className="text-[#1877f2]" size={24} />
            </div>
            <h3 className="text-lg md:text-xl text-gray-900 dark:text-white">Programming Languages</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {programmingLanguages.map((lang, index) => (
              <motion.div
                key={lang.name}
                className="p-3 md:p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 hover:border-[#1877f2] transition-colors cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: "0 4px 12px rgba(24, 119, 242, 0.15)" }}
              >
                <div className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">{lang.name}</div>
                <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400">{lang.level}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tools & Frameworks */}
        <motion.div 
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 md:p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
              <Wrench className="text-[#1877f2]" size={24} />
            </div>
            <h3 className="text-lg md:text-xl text-gray-900 dark:text-white">Tools & Frameworks</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {toolsAndFrameworks.map((tool, index) => (
              <motion.div
                key={tool.name}
                className="p-3 md:p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 hover:border-[#1877f2] transition-colors cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: "0 4px 12px rgba(24, 119, 242, 0.15)" }}
              >
                <div className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">{tool.name}</div>
                <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400">{tool.category}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}