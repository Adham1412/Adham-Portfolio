import { useEffect, useState } from 'react';

export type NavSectionId = 'home' | 'projects' | 'about' | 'contact';

const SECTION_IDS: NavSectionId[] = ['home', 'projects', 'about', 'contact'];

export function useActiveSection(): NavSectionId {
  const [active, setActive] = useState<NavSectionId>('home');

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY + windowHeight >= docHeight - 80) {
        setActive((prev) => (prev === 'contact' ? prev : 'contact'));
        return;
      }

      const offset = 140;
      let current: NavSectionId = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }

      setActive((prev) => (prev === current ? prev : current));
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return active;
}
