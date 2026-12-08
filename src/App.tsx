import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { GalaxyCanvas } from './components/GalaxyCanvas';
import { Navbar } from './components/Navbar';
import { ClosingTourModal } from './components/ClosingTourModal';
import { IntroTourModal } from './components/IntroTourModal';
import { ProjectTourAgent } from './components/ProjectTourAgent';
import { useActiveSection } from './hooks/useActiveSection';
import { ProjectTourProvider } from './hooks/useProjectTour';
import { ThemeProvider, useTheme } from './hooks/useTheme';
import { I18nProvider, useI18n } from './i18n';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { CreativeEducationSection } from './sections/CreativeEducationSection';
import { ExpertiseSection } from './sections/ExpertiseSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { StackSection } from './sections/StackSection';

function PortfolioShell() {
  const activeSection = useActiveSection();
  const { theme } = useTheme();
  const { t } = useI18n();
  const isGlass = theme === 'glass';

  return (
    <div
      className={`relative min-h-dvh text-[var(--text-primary)] flex flex-col transition-colors duration-200 ${
        isGlass ? 'bg-transparent' : 'bg-[var(--bg-canvas)]'
      }`}
    >
      {/* Animated Spiral Galaxy Canvas active strictly in Glass mode */}
      {isGlass && <GalaxyCanvas />}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-fg)]"
      >
        {t.a11y.skipToContent}
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" className="relative z-10 flex-1 overflow-x-clip">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <ExpertiseSection />
        <StackSection />
        <CreativeEducationSection />
        <ContactSection />
      </main>

      <Footer />

      <IntroTourModal />
      <ClosingTourModal />
      <ProjectTourAgent />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <I18nProvider>
          <ProjectTourProvider>
            <PortfolioShell />
          </ProjectTourProvider>
        </I18nProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
