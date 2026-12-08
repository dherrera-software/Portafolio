import { useState, useEffect } from 'react';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import {
  PrivateSystemsSection,
  ProjectsSection,
} from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { InteractiveTerminal } from './components/terminal/InteractiveTerminal';

export type PanelId =
  | 'proyectos'
  | 'privados'
  | 'stack'
  | 'experiencia'
  | 'formacion'
  | 'contacto';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<PanelId>('proyectos');

  const navigate = (panel: string) => {
    if (
      panel === 'proyectos' ||
      panel === 'privados' ||
      panel === 'stack' ||
      panel === 'experiencia' ||
      panel === 'formacion' ||
      panel === 'contacto'
    ) {
      setActivePanel(panel);
    }
  };

  // Keyboard shortcut Ctrl+K or Cmd+K to toggle terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="portfolio-app">
      {/* Top Scroll Progress Indicator */}
      <ScrollProgressBar />

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        activePanel={activePanel}
        onNavigate={navigate}
      />

      <main id="main-content">
        <Hero onNavigate={navigate} />

        {/* Contenido conmutable por la navegación superior (Cobalt Bento) */}
        {activePanel === 'proyectos' && <ProjectsSection />}
        {activePanel === 'privados' && <PrivateSystemsSection />}
        {activePanel === 'stack' && <TechStackSection />}
        {activePanel === 'experiencia' && <ExperienceSection />}
        {activePanel === 'formacion' && <EducationSection />}
        {activePanel === 'contacto' && <ContactSection />}
      </main>

      <Footer />

      {/* Interactive Developer Terminal Modal */}
      <InteractiveTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        toggleTheme={toggleTheme}
        onNavigatePanel={navigate}
      />
    </div>
  );
}

export default App;
