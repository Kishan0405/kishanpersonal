import { useState, useEffect } from 'react';
import Navbar from './Components/Navbar';
import About from './Components/About';
import Skills from './Components/Skills';
import Projects from './Components/Projects';
import Education from './Components/Education';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import DetailedProjectsPage from './Components/DetailedProjectsPage';
import { ThemeProvider } from './ThemeContext';
import FloatingActions from './Components/FloatingActions';

function App() {
  const [currentPage, setCurrentPage] = useState<string>(() => {
    const hash = window.location.hash;
    if (hash === '#/projects-detailed') return 'projects-detailed';
    return 'home';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/projects-detailed') {
        setCurrentPage('projects-detailed');
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (currentPage === 'home') {
      const hash = window.location.hash;
      if (hash && hash.startsWith('#') && hash !== '#/' && !hash.startsWith('#/')) {
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        window.scrollTo(0, 0);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [currentPage]);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white pt-20 md:pt-24 transition-colors duration-300">
        <Navbar />
        <main>
          {currentPage === 'home' && (
            <>
              <About />
              <Skills />
              <Projects />
              <Education />
              <Contact />
            </>
          )}
          {currentPage === 'projects-detailed' && <DetailedProjectsPage />}
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </ThemeProvider>
  );
}

export default App;