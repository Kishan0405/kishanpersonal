import { motion } from 'framer-motion';
import { GraduationCap, School, Calendar, BookOpen, Award } from 'lucide-react';

const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    major: "Biotechnology Engineering",
    school: "N M A M Institute of Technology, Nitte",
    period: "2023 - Present",
    grade: "8.71 CGPA",
    description: "Deep-diving into biological sciences, analytical techniques, and computational systems. Actively exploring ways to bridge biology with web development and generative AI solutions.",
    icon: <GraduationCap className="w-6 h-6" />,
  },
  {
    degree: "Pre-University Course (PUC)",
    major: "PCMB Stream",
    school: "S V H PU College Innanje, Udupi",
    period: "2021 - 2023",
    grade: "86.66%",
    description: "Built a solid foundational understanding of scientific principles, focusing on Physics, Chemistry, Mathematics, and Biology.",
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    degree: "Senior Secondary Leaving Certificate (SSLC)",
    major: "Secondary Education",
    school: "S V H High School, Innanje, Udupi",
    period: "2018 - 2021",
    grade: "78.72%",
    description: "Excellence in elementary science, mathematics, and foundational engineering/technology interest workshops.",
    icon: <Award className="w-6 h-6" />,
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-20 px-6 bg-gradient-to-b from-gray-55 to-gray-100 dark:from-gray-950 dark:to-gray-900 transition-colors duration-300 overflow-x-hidden">
      <div className="absolute top-1/3 left-1/12 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none dark:block hidden" />
      <div className="absolute bottom-10 right-1/12 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none dark:block hidden" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900 dark:text-white">EDUCATION</h2>
          <p className="text-center text-blue-600 dark:text-blue-500 mb-8 font-semibold">
            My academic journey over the years, showcasing my dedication to learning and growth.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 -translate-x-px top-8 bottom-8 w-0.5 bg-gradient-to-b from-blue-500/35 via-blue-500/35 to-blue-500/0" />

          <div className="space-y-12">
            {education.map((edu, index) => (
              <div 
                key={index} 
                className={`relative flex flex-col md:flex-row items-stretch md:items-center md:justify-between ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-8 w-10 h-10 rounded-full bg-white dark:bg-gray-900 border-2 border-blue-500 items-center justify-center z-10 shadow-lg shadow-blue-500/20 group hover:scale-110 transition-transform duration-300">
                  <div className="text-blue-600 dark:text-blue-400">
                    {edu.icon}
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                  className="w-full md:w-[45%] card !bg-white/80 dark:!bg-gray-900/60 p-6 md:p-8 flex flex-col justify-between group hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
                >
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      
                      <div className="space-y-1.5 flex-grow">
                        <div className="flex items-center gap-3">
                          <div className="flex md:hidden w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-650 dark:text-blue-400 items-center justify-center shrink-0 border border-blue-100/50 dark:border-blue-900/30">
                            {edu.icon}
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                            {edu.degree}
                          </h3>
                        </div>
                        
                        <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                          {edu.major}
                        </p>
                        <p className="text-blue-600 dark:text-blue-455 font-semibold flex items-center gap-1.5 text-sm">
                          <School className="w-4 h-4" />
                          {edu.school}
                        </p>
                      </div>
                      
                      <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 shrink-0">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-900/35 text-blue-800 dark:text-blue-300">
                          <Calendar className="w-3 h-3 mr-1" />
                          {edu.period}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-850/30">
                          {edu.grade}
                        </span>
                      </div>

                    </div>
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50 text-gray-650 dark:text-gray-300 text-sm leading-relaxed">
                    {edu.description}
                  </div>
                </motion.div>

                <div className="hidden md:block w-[45%]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}