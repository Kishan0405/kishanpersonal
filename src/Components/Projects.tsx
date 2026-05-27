import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "My New Personal Portfolio",
    description: "The latest iteration of my personal website, built with a focus on modern design, performance, and responsiveness.",
    tech: ["PHP", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/Kishan0405",
    external: "#/",
    screenshot: "Projects/portfolio.png",
  },
  {
    title: "QuizzletMaster Search",
    description: "A dedicated, high-performance search engine for the QuizzletMaster platform, enhancing user experience with quick quiz and topic searching.",
    tech: ["Tailwind", "PHP", "Python"],
    github: "https://github.com/Kishan0405",
    external: "#/projects-detailed",
    screenshot: "Projects/quizzletmastersearch.png",
  },
  {
    title: "QuizzletMaster",
    description: "An innovative online quiz platform developed in India, offering a seamless and engaging interactive quiz experience for users worldwide.",
    tech: ["PHP", "JavaScript", "Education"],
    github: "https://github.com/Kishan0405",
    external: "#/projects-detailed",
    screenshot: "Projects/quizzlet-master.png",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const }
  }
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 px-6 bg-gradient-to-b from-gray-100 to-gray-55 dark:from-gray-900 dark:to-gray-950 transition-colors duration-300 overflow-hidden">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none dark:block hidden" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none dark:block hidden" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-center mb-4 text-gray-900 dark:text-white">FEATURED PROJECTS</h2>
          <p className="text-center text-blue-600 dark:text-blue-500 mb-12 font-semibold">
            Explore some of my recent work, showcasing web development and biotechnology-focused skills
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="group flex flex-col bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1.5"
            >
              <div className="h-56 relative overflow-hidden bg-gray-100 dark:bg-gray-800">
                {project.screenshot ? (
                  <>
                    <img
                      src={project.screenshot}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-blue-50 dark:bg-blue-900/20 text-blue-400 font-medium">
                    Image Unavailable
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm leading-relaxed flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-250 dark:border-gray-700 text-xs rounded-md font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-lg transition-all duration-300 font-medium text-sm cursor-pointer hover:shadow-md"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  )}

                  {project.external && (
                    <a
                      href={project.external}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/30 dark:hover:bg-blue-800/50 text-blue-700 dark:text-blue-300 rounded-lg transition-all duration-300 font-medium text-sm cursor-pointer hover:shadow-md"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Project
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}