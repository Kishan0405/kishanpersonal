import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "My New Personal Portfolio",
    tags: ["PHP", "Tailwind CSS", "JavaScript", "Responsive Design"],
    description: "My latest personal website involves the use of PHP, HTML, CSS, JS and Tailwind. The project showcases all my projects, internships and contact. All the contents of the website are the same as the details listed in LinkedIn profile. This project is a great example of my skills in web development and design using my creative logic skills and Vibe-Coding (Mainly Generative AI based coding).",
    demoLink: "#/",
    codeLink: "https://github.com/Kishan0405",
    image: "Projects/portfolio.png"
  },
  {
    title: "QuizzletMaster Search",
    tags: ["Gareeb logon ka search engine", "Tailwind", "PHP", "HTML/JS", "Python"],
    description: "Gareeb logon ka search engine QuizzletMaster Search will be a dedicated, high-performance search engine built for the QuizzletMaster platform. This engine service enhances user experience by allowing quick and efficient searching of quizzes and topics, demonstrating my skills in building specialized, functional tools. Search Clicks are limited for 500 Clicks is much than enough for a single user.",
    demoLink: "#/projects-detailed",
    codeLink: "https://github.com/Kishan0405",
    image: "Projects/quizzletmastersearch.png"
  },
  {
    title: "QuizzletMaster",
    tags: ["PHP", "JavaScript", "Bootstrap", "Tailwind", "Education", "Free Quizzes", "Free Quiz Creation", "Online Learning"],
    description: "QuizzletMaster is an innovative online quiz platform proudly developed in India by Kishan Raj. QuizzletMaster always provide a seamless, engaging and interactive quiz experience for users worldwide, whether you are here to learn, challenge others or create your own educational content.",
    demoLink: "#/projects-detailed",
    codeLink: "https://github.com/Kishan0405",
    image: "Projects/quizzlet-master.png"
  },
  {
    title: "Special BOX UI E-Commerce Platform",
    tags: ["E-commerce", "PHP", "HTML", "HTML/CSS"],
    description: "A limited functional e-commerce platform designed using PHP, HTML, CSS and JS. This project shows the importance of UI/UX design in e-commerce, focusing on user experience and product presentation. It includes features like product listing, categories, cart, wishlist and buy feature. Admin can add, delete or customize the orders etc. This project is hosted on a free hosting solution. The project is incomplete and later on in upcoming future I will make it the part of QuizzletMaster platform.",
    demoLink: "#/projects-detailed",
    codeLink: "https://github.com/Kishan0405",
    image: "Projects/ecommerce.png"
  },
  {
    title: "My Previous First designed Personal Website",
    tags: ["Portfolio", "PHP", "HTML", "CSS", "Beginner"],
    description: "One of my first major personal website, this website served as a foundational learning experience using HTML, CSS, JS and PHP in addition with using Generative AI as coding helper. This personal website helped me to understand the web technologies and free hosting solutions.",
    demoLink: "#/projects-detailed",
    codeLink: "https://github.com/Kishan0405",
    image: "Projects/portfolio.png"
  }
];

export default function DetailedProjectsPage() {
  const navigateToHome = () => {
    window.location.hash = '';
  };

  return (
    <div className="relative min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300 overflow-hidden">
      <div className="absolute top-1/4 left-1/12 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none dark:block hidden" />
      <div className="absolute bottom-10 right-1/12 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none dark:block hidden" />

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <button
          onClick={navigateToHome}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 bg-white/80 dark:bg-gray-900/60 border border-gray-200 dark:border-blue-900/30 rounded-xl hover:border-blue-500/30 transition-all duration-300 cursor-pointer shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-center mb-4 text-gray-900 dark:text-white">
            MY PROJECTS
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            A collection of my work as projects, from early learning experiences to AI based applications. Each project represents a step and experience in vibe-coding helps as a web developer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="card !bg-white/80 dark:!bg-gray-900/60 p-0 overflow-hidden flex flex-col justify-between group hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-1.5 transition-all duration-300 rounded-3xl"
            >
              <div className="h-64 w-full relative overflow-hidden bg-gray-100 dark:bg-gray-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "Projects/portfolio.png";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6 md:p-8 flex flex-col flex-grow justify-between gap-6">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1 bg-blue-50/50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-100/30 dark:border-blue-900/20 text-xs rounded-full font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex gap-4 pt-4 border-t border-gray-100 dark:border-blue-950/20">
                  <a
                    href={project.demoLink}
                    className="flex-grow inline-flex items-center justify-center gap-2 py-3 px-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow inline-flex items-center justify-center gap-2 py-3 px-5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-semibold rounded-2xl border border-gray-200 dark:border-gray-700 transition-all duration-300 cursor-pointer"
                  >
                    <Github className="w-4 h-4" />
                    View Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
