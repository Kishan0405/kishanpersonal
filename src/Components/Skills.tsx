import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Technical Skills",
    skills: [
      { name: "Biotechnology Lab (Overall)", level: 70 },
      { name: "Analytical & Bioprocess Techniques", level: 85 },
      { name: "Microbiology & Life Science Related", level: 65 },
      { name: "Coding", level: 60 },
      { name: "Data Analysis", level: 85 },
      { name: "AI Integration", level: 90 },
      { name: "MS Word & PowerPoint", level: 95 },
    ]
  },
  {
    title: "Programming & Dev",
    skills: [
      { name: "HTML/CSS", level: 40 },
      { name: "JavaScript", level: 25 },
      { name: "PHP", level: 40 },
      { name: "Python", level: 30 },
      { name: "Vibe-Coder", level: 90 },
      { name: "Free Hosting & Managing", level: 99 },
    ]
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Leadership", level: 90 },
      { name: "Problem Solving", level: 85 },
      { name: "Eager to Learn", level: 85 },
      { name: "Communication", level: 40 },
      { name: "Adaptability", level: 95 },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 px-6 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 transition-colors duration-300 overflow-hidden">
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none dark:block hidden" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl pointer-events-none dark:block hidden" />

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-5xl font-bold text-center mb-4 text-gray-900 dark:text-white">SKILLS</h2>
        <p className="text-center text-blue-600 dark:text-blue-500 mb-16 max-w-2xl mx-auto font-semibold">
          Let me showcase my skills and expertise that I have developed over the years.
        </p>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 items-start">
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="card !bg-white/80 dark:!bg-gray-900/60 p-6 md:p-8 flex flex-col gap-6 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1.5 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-150 dark:border-blue-900/20 pb-3">
                {category.title}
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-semibold">
                      <span className="text-gray-700 dark:text-gray-300">{skill.name}</span>
                      <span className="text-blue-600 dark:text-blue-450">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 dark:bg-gray-800/80 rounded-full overflow-hidden border border-gray-200/10 dark:border-gray-700/20">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-600 via-blue-500 to-blue-450 rounded-full relative overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}