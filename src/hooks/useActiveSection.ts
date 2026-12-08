import { useEffect, useState } from 'react';

export type NavSectionId = 'home' | 'projects' | 'about' | 'contact';

const SECTION_IDS: NavSectionId[] = ['home', 'projects', 'about', 'contact'];

export function useActiveSection(): NavSectionId {
  const [active, setActive] = useState<NavSectionId>('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near the bottom of the page, activate contact
      if (scrollY + windowHeight >= docHeight - 80) {
        setActive('contact');
        return;
      }

      const offset = 140;
      let current: NavSectionId = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop - offset;
        if (scrollY >= top) {
          current = id;
        }
      }

      setActive(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return active;
}
