import { memo, useEffect, useState } from 'react';
import { Clock, FolderKanban, Home, Mail, User } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { PERSONAL_CONFIG } from '../data/personal';
import type { NavSectionId } from '../hooks/useActiveSection';
import { useTheme } from '../hooks/useTheme';
import { useI18n } from '../i18n';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

function formatClock(date: Date): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

const LiveClockButton = memo(function LiveClockButton({
  title,
  onClick,
}: {
  title: string;
  onClick: () => void;
}) {
  const [timeText, setTimeText] = useState(() => formatClock(new Date()));

  useEffect(() => {
    const updateClock = () => setTimeText(formatClock(new Date()));
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={`${title}: ${timeText}`}
      className="mx-auto md:mx-0 inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 sm:px-2 h-7 sm:h-8 font-mono-code text-[10px] sm:text-[11px] font-semibold tabular-nums text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      <Clock
        className="hidden min-[400px]:inline w-2.5 h-2.5 sm:w-3 sm:h-3 text-[var(--accent)] shrink-0"
        aria-hidden="true"
      />
      <span>{timeText}</span>
    </button>
  );
});

interface NavbarProps {
  activeSection: NavSectionId;
}

export function Navbar({ activeSection }: NavbarProps) {
  const { t } = useI18n();
  const { resetToAuto } = useTheme();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const navItems: { id: NavSectionId; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'projects', label: t.nav.projects, icon: FolderKanban },
    { id: 'about', label: t.nav.about, icon: User },
    { id: 'contact', label: t.nav.contact, icon: Mail },
  ];

  const scrollToSection = (id: NavSectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Bar: Mobile compact (h-12) and Desktop 3-zone contract (h-16) */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-header)] backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto flex h-12 md:h-16 max-w-6xl items-center justify-between gap-2 md:gap-4 lg:gap-8 px-3 sm:px-6 lg:px-8">
          {/* Zone 1: Brand avatar logo + wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="group inline-flex items-center gap-2 text-sm sm:text-base md:text-lg font-extrabold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0"
          >
            <span className="relative h-7 w-7 md:h-8 md:w-8 rounded-full overflow-hidden border border-[var(--border-strong)] shrink-0">
              <img
                src={PERSONAL_CONFIG.portraitUrl}
                alt={t.a11y.authorPhotoAlt}
                width={32}
                height={32}
                className="h-full w-full object-cover object-[50%_54%] scale-[1.35] origin-[50%_52%] grayscale transition-transform duration-200 group-hover:scale-[1.42]"
              />
            </span>
            <span>
              ADHAM<span className="text-[var(--accent)]">.</span>
            </span>
          </a>

          {/* Zone 2: Desktop single-line navigation links */}
          <nav
            aria-label={t.a11y.primaryNav}
            className="hidden md:flex items-center gap-4 lg:gap-7"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Compact Live Clock + Language selector + 2-mode Theme toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-1 md:flex-initial justify-end shrink-0">
            <LiveClockButton title={t.a11y.autoThemeClock} onClick={resetToAuto} />

            <LanguageSwitcher idPrefix="top" />
            <ThemeToggle />
          </div>
        </div>

        {/* Modern subtle scroll-progress hairline */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-[var(--accent)]"
        />
      </header>

      {/* Mobile Bottom Navigation Bar: 4 compact destinations */}
      <nav
        aria-label={t.a11y.mobileNav}
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--bg-header)] backdrop-blur-md pb-safe transition-colors duration-200"
      >
        <div className="grid grid-cols-4 h-14">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors duration-150 ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] rounded-full bg-[var(--accent)]"
                  />
                )}
                <Icon className="w-[19px] h-[19px]" strokeWidth={isActive ? 2.2 : 1.75} />
                <span className="text-[10px] font-medium tracking-tight leading-none whitespace-nowrap">
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
