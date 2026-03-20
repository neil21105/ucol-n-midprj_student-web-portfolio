import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Award, Target } from 'lucide-react';
import { motion } from 'motion/react';
import profileImage from '../../assets/bc359f0b397646ea95a0991d7c4a732238bfd941.png';

export function HeroSection() {
  return (
    <section id="about" className="pt-20 md:pt-24 pb-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Profile Card */}
        <motion.div 
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 md:p-8 mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            {/* Profile Photo */}
            <motion.div 
              className="flex-shrink-0"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <ImageWithFallback
                src={profileImage}
                alt="Profile"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-gray-100 dark:border-gray-700 shadow-lg"
              />
            </motion.div>

            {/* Personal Information */}
            <motion.div 
              className="flex-1 text-center md:text-left"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h1 className="text-2xl md:text-3xl mb-2 text-gray-900 dark:text-white">Nathanniel R. Ucol</h1>
              <p className="text-base md:text-lg text-[#1877f2] font-semibold mb-4">BSIT - 3A</p>
              <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed max-w-2xl">
                Welcome to my portfolio! I'm passionate about creating innovative solutions and continuously 
                learning new technologies. I love turning complex problems into simple, beautiful, and 
                intuitive designs. When I'm not coding, you'll find me exploring new tech trends and 
                contributing to open-source projects.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Interests & Goals */}
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {/* Biggest Accomplishment */}
          <motion.div 
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-5 md:p-6 hover:shadow-lg transition-shadow"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                <Award className="text-[#1877f2]" size={24} />
              </div>
              <h2 className="text-lg md:text-xl text-gray-900 dark:text-white">Biggest Accomplishment</h2>
            </div>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              
            </p>
          </motion.div>

          {/* Area of Interest */}
          <motion.div 
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-5 md:p-6 hover:shadow-lg transition-shadow"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                <Target className="text-[#1877f2]" size={24} />
              </div>
              <h2 className="text-lg md:text-xl text-gray-900 dark:text-white">Area of Interest</h2>
            </div>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
              I'm particularly interested in <strong>Augmented Reality (AR)</strong> and <strong>AI/Machine Learning</strong>.
            </p>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm also exploring mobile game development and interested in creating 
              cross-platform solutions that reach a wider audience.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}