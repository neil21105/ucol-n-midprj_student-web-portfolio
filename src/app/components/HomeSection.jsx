import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function HomeSection() {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 pt-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl mb-4 md:mb-6 text-gray-900 dark:text-white"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Hi, I'm <span className="text-[#1877f2]">Nathanniel R. Ucol</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-3xl text-gray-600 dark:text-gray-300 mb-8 md:mb-12 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            A passionate developer building the future, one line of code at a time
          </motion.p>
          
          <motion.p 
            className="text-lg md:text-xl text-[#1877f2] font-semibold mb-8 md:mb-12 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            BSIT - 3A
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 md:mb-16 px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button
              onClick={scrollToAbout}
              className="px-8 py-3 bg-[#1877f2] text-white rounded-lg hover:bg-[#166fe5] transition-all hover:scale-105 shadow-md w-full sm:w-auto"
            >
              Explore My Work
            </button>
            <a
              href="mailto:your.email@example.com"
              className="px-8 py-3 bg-white dark:bg-gray-800 text-[#1877f2] dark:text-[#1877f2] border-2 border-[#1877f2] rounded-lg hover:bg-[#1877f2] hover:text-white transition-all hover:scale-105 shadow-md w-full sm:w-auto"
            >
              Get In Touch
            </a>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-4 md:gap-6 text-gray-700 dark:text-gray-300 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div 
              className="text-center"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-2xl md:text-3xl font-semibold text-[#1877f2]">5+</div>
              <div className="text-sm md:text-base text-gray-600 dark:text-gray-400">Projects</div>
            </motion.div>
            <motion.div 
              className="text-center"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-2xl md:text-3xl font-semibold text-[#1877f2]">10+</div>
              <div className="text-sm md:text-base text-gray-600 dark:text-gray-400">Technologies</div>
            </motion.div>
            <motion.div 
              className="text-center"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-2xl md:text-3xl font-semibold text-[#1877f2]">3+</div>
              <div className="text-sm md:text-base text-gray-600 dark:text-gray-400">Years Learning</div>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.button
          onClick={scrollToAbout}
          className="mt-12 md:mt-16 text-gray-400 dark:text-gray-500 hover:text-[#1877f2] transition-colors"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          aria-label="Scroll down"
        >
          <ChevronDown size={40} />
        </motion.button>
      </div>
    </section>
  );
}