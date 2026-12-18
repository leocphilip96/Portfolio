import { useEffect, useState } from 'react';
import { resumeData } from './data/resume';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Projects from './components/Projects';
import Skills from './components/Skills';
import About from './components/About';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="page-shell">
      <div className="bg-glow" aria-hidden="true" />
      <Navbar
        name={resumeData.personal.name}
        initials={resumeData.personal.initials}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero personal={resumeData.personal} summary={resumeData.summary} />
        <Marquee />
        <Projects projects={resumeData.projects} />
        <Skills categories={resumeData.skillCategories} />
        <About
          summary={resumeData.summary}
          softSkills={resumeData.softSkills}
          interests={resumeData.interests}
          location={resumeData.personal.location}
        />
        <Education
          education={resumeData.education}
          certifications={resumeData.certifications}
        />
        <Contact personal={resumeData.personal} />
      </main>

      <Footer personal={resumeData.personal} />
    </div>
  );
}
