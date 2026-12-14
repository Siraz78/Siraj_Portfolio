import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { EngineeringSection } from './components/EngineeringSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { CtaFooter } from './components/CtaFooter';

export function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const sectionIds = ['home', 'projects', 'about', 'skills'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)] antialiased">
      <Navbar
        activeSection={activeSection}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        onOpenContact={() => setContactOpen(true)}
      />
      <main>
        <Hero onOpenContact={() => setContactOpen(true)} />
        <ProjectsSection />
        <EngineeringSection />
        <AboutSection />
        <SkillsSection />
      </main>
      <CtaFooter
        contactOpen={contactOpen}
        onOpenContact={() => setContactOpen(true)}
        onCloseContact={() => setContactOpen(false)}
      />
    </div>
  );
}

export default App;
