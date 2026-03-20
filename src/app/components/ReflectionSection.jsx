import { BookOpen, Lightbulb, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function ReflectionSection() {
  return (
    <section id="reflection" className="py-12 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.h2
          className="text-2xl md:text-3xl text-center mb-8 md:mb-10 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Reflection
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          <motion.div
            className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow-md"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="text-[#1877f2]" size={24} />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">What I learned</h3>
            </div>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              In Full-stack and React, I learned component-driven architecture, state management, hooks, 
              routing, RESTful API integration, and deployment flows. I also gained confidence using 
              modern UI tooling like Tailwind CSS and motion-based interactions.
            </p>
          </motion.div>

          <motion.div
            className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow-md"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="text-[#1877f2]" size={24} />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">What I want next</h3>
            </div>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              I want to deepen knowledge in server-side frameworks, microservices, authentication best 
              practices, CI/CD pipelines, and advanced AI/ML integration in web applications.
            </p>
          </motion.div>

          <motion.div
            className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow-md"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-[#1877f2]" size={24} />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Reflection Summary</h3>
            </div>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              This portfolio demonstrates my capability to craft a React application with clear content structure, 
              responsive UI, and personal narrative - following the assignment rubric for authenticity, design, 
              and technical understanding.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
