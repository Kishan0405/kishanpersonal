import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import VanillaTilt from 'vanilla-tilt';
import { personalInfo } from '../data/personalData';

const taglines = [
  "Biotechnology & AI Enthusiast • Bridging Science & Technology",
  "Passionate about Web Development & Generative AI",
  "Interests in Plant & Environmental Biotechnology",
  "Always ready to Learn and Grow",
  "From Biology Labs to Digital Code",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const }
  }
};

export default function About() {
  const [currentTagline, setCurrentTagline] = useState(taglines[0]);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        const nextIndex = (taglines.indexOf(currentTagline) + 1) % taglines.length;
        setCurrentTagline(taglines[nextIndex]);
        setFade(true);
      }, 600);
    }, 5000);
    return () => clearInterval(interval);
  }, [currentTagline]);

  useEffect(() => {
    const tiltElement = document.querySelector('.profile-tilt') as HTMLElement | null;
    if (tiltElement) {
      VanillaTilt.init(tiltElement, {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.3,
        scale: 1.03,
        transition: true,
        gyroscope: true,
      });
    }
  }, []);

  return (
    <section id="about" className="relative flex items-center pt-8 md:pt-16 pb-16 md:pb-20 px-6 sm:px-8 lg:px-12 overflow-hidden">
      <div className="absolute top-1/4 left-1/12 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none dark:block hidden" />
      <div className="absolute bottom-10 right-1/12 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none dark:block hidden" />

      <div className="max-w-7xl mx-auto w-full flex flex-col md:grid md:grid-cols-12 gap-8 md:gap-16 items-center relative z-10">

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex justify-center md:justify-end order-1 md:order-2 md:col-span-5"
        >
          <div className="relative group">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full blur-lg opacity-40 group-hover:opacity-65 transition duration-1000 group-hover:duration-200 animate-pulse pointer-events-none" />

            <div
              className="profile-tilt w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white dark:border-gray-900 shadow-2xl relative transition-transform duration-200"
            >
              <img
                src={personalInfo.photo}
                alt={personalInfo.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center md:text-left space-y-6 order-2 md:order-1 md:col-span-7"
        >
          <motion.h1
            variants={itemVariants}
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900 dark:text-white"
          >
            Hi, I am <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-blue-300">{personalInfo.name}</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-blue-600 dark:text-blue-400 font-semibold"
          >
            {personalInfo.role}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className={`text-lg md:text-xl text-yellow-600 dark:text-yellow-300 max-w-xl mx-auto md:mx-0 leading-relaxed font-medium transition-opacity duration-600 ${fade ? 'opacity-100' : 'opacity-0'
              }`}
          >
            {currentTagline}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-700 dark:text-gray-300 max-w-xl mx-auto md:mx-0 leading-relaxed"
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-4 pt-2 text-center md:text-left"
          >
            <div className="p-3.5 rounded-2xl bg-white/60 dark:bg-gray-900/40 border border-gray-200/50 dark:border-blue-900/20 shadow-xs backdrop-blur-xs hover:border-blue-500/30 transition-colors">
              <h4 className="text-2xl md:text-3xl font-extrabold text-blue-600 dark:text-blue-400">3rd Year</h4>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 font-semibold uppercase tracking-wider">B.Tech Student</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/60 dark:bg-gray-900/40 border border-gray-200/50 dark:border-blue-900/20 shadow-xs backdrop-blur-xs hover:border-blue-500/30 transition-colors">
              <h4 className="text-2xl md:text-3xl font-extrabold text-blue-600 dark:text-blue-400">90%+</h4>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 font-semibold uppercase tracking-wider">AI Skill Level</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/60 dark:bg-gray-900/40 border border-gray-200/50 dark:border-blue-900/20 shadow-xs backdrop-blur-xs hover:border-blue-500/30 transition-colors">
              <h4 className="text-2xl md:text-3xl font-extrabold text-blue-600 dark:text-blue-400">3+ Core</h4>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 font-semibold uppercase tracking-wider">Web Projects</p>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="pt-6"
          >
            <a
              href={personalInfo.cvLink}
              download
              className="inline-block px-8 py-4 bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold text-lg rounded-full shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              DOWNLOAD RESUME
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}