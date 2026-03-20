import { User, Code, Briefcase, Home, Menu, X, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);
  
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };
  
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4">
        <nav className="flex items-center justify-between">
          <motion.div 
            className="text-lg md:text-xl font-semibold text-[#1877f2]"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            My Portfolio
          </motion.div>
          
          <div className="flex items-center gap-3">
            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-3 md:gap-6">
              <button
                onClick={() => scrollToSection('home')}
                className="flex items-center gap-1 md:gap-2 text-gray-700 dark:text-gray-300 hover:text-[#1877f2] dark:hover:text-[#1877f2] transition-colors px-2 md:px-0"
              >
                <Home size={18} />
                <span className="text-sm md:text-base">Home</span>
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="flex items-center gap-1 md:gap-2 text-gray-700 dark:text-gray-300 hover:text-[#1877f2] dark:hover:text-[#1877f2] transition-colors px-2 md:px-0"
              >
                <User size={18} />
                <span className="text-sm md:text-base">About</span>
              </button>
              <button
                onClick={() => scrollToSection('skills')}
                className="flex items-center gap-1 md:gap-2 text-gray-700 dark:text-gray-300 hover:text-[#1877f2] dark:hover:text-[#1877f2] transition-colors px-2 md:px-0"
              >
                <Code size={18} />
                <span className="text-sm md:text-base">Skills</span>
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="flex items-center gap-1 md:gap-2 text-gray-700 dark:text-gray-300 hover:text-[#1877f2] dark:hover:text-[#1877f2] transition-colors px-2 md:px-0"
              >
                <Briefcase size={18} />
                <span className="text-sm md:text-base">Projects</span>
              </button>
              <button
                onClick={() => scrollToSection('reflection')}
                className="flex items-center gap-1 md:gap-2 text-gray-700 dark:text-gray-300 hover:text-[#1877f2] dark:hover:text-[#1877f2] transition-colors px-2 md:px-0"
              >
                <Moon size={18} />
                <span className="text-sm md:text-base">Reflection</span>
              </button>
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="text-gray-700 dark:text-gray-300 hover:text-[#1877f2] dark:hover:text-[#1877f2] transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 dark:text-gray-300 hover:text-[#1877f2] dark:hover:text-[#1877f2] transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-2 py-4 border-t border-gray-100 dark:border-gray-700 mt-3">
                <button
                  onClick={() => scrollToSection('home')}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-[#1877f2] dark:hover:text-[#1877f2] hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors px-4 py-3 rounded-lg text-left"
                >
                  <Home size={20} />
                  <span>Home</span>
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-[#1877f2] dark:hover:text-[#1877f2] hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors px-4 py-3 rounded-lg text-left"
                >
                  <User size={20} />
                  <span>About</span>
                </button>
                <button
                  onClick={() => scrollToSection('skills')}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-[#1877f2] dark:hover:text-[#1877f2] hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors px-4 py-3 rounded-lg text-left"
                >
                  <Code size={20} />
                  <span>Skills</span>
                </button>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-[#1877f2] dark:hover:text-[#1877f2] hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors px-4 py-3 rounded-lg text-left"
                >
                  <Briefcase size={20} />
                  <span>Projects</span>
                </button>
                <button
                  onClick={() => scrollToSection('reflection')}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-[#1877f2] dark:hover:text-[#1877f2] hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors px-4 py-3 rounded-lg text-left"
                >
                  <Moon size={20} />
                  <span>Reflection</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}