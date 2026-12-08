import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type Theme = 'glass' | 'light';

const THEME_STORAGE_KEY = 'adham_portfolio_theme';
const THEME_PHASE_STORAGE_KEY = 'adham_portfolio_theme_phase';

export function getAutoThemeForHour(hour: number): Theme {
  return hour >= 6 && hour < 18 ? 'light' : 'glass';
}

interface ThemeContextValue {
  theme: Theme;
  isAuto: boolean;
  toggleTheme: () => void;
  setTheme: (next: Theme) => void;
  resetToAuto: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveInitialState(): { theme: Theme; isAuto: boolean } {
  if (typeof window === 'undefined') return { theme: 'glass', isAuto: true };
  const autoTheme = getAutoThemeForHour(new Date().getHours());
  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const savedPhase = window.localStorage.getItem(THEME_PHASE_STORAGE_KEY);
    if ((savedTheme === 'light' || savedTheme === 'glass') && savedPhase === autoTheme) {
      return { theme: savedTheme, isAuto: savedTheme === autoTheme };
    }
    window.localStorage.removeItem(THEME_STORAGE_KEY);
    window.localStorage.removeItem(THEME_PHASE_STORAGE_KEY);
  } catch {
    // Ignore storage read errors
  }
  return { theme: autoTheme, isAuto: true };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const initial = resolveInitialState();
  const [theme, setThemeState] = useState<Theme>(initial.theme);
  const [isAuto, setIsAuto] = useState<boolean>(initial.isAuto);

  const setTheme = useCallback((next: Theme) => {
    const currentAuto = getAutoThemeForHour(new Date().getHours());
    setThemeState(next);
    if (next === currentAuto) {
      setIsAuto(true);
      try {
        window.localStorage.removeItem(THEME_STORAGE_KEY);
        window.localStorage.removeItem(THEME_PHASE_STORAGE_KEY);
      } catch {
        // Ignore storage write errors
      }
    } else {
      setIsAuto(false);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
        window.localStorage.setItem(THEME_PHASE_STORAGE_KEY, currentAuto);
      } catch {
        // Ignore storage write errors
      }
    }
  }, []);

  const resetToAuto = useCallback(() => {
    const currentAuto = getAutoThemeForHour(new Date().getHours());
    setThemeState(currentAuto);
    setIsAuto(true);
    try {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
      window.localStorage.removeItem(THEME_PHASE_STORAGE_KEY);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'glass' ? 'light' : 'glass');
  }, [theme, setTheme]);

  // Automatically sync theme when clock crosses day (06:00) or night (18:00)
  useEffect(() => {
    let lastAutoPhase = getAutoThemeForHour(new Date().getHours());

    const checkSchedule = () => {
      const nextAuto = getAutoThemeForHour(new Date().getHours());
      if (isAuto) {
        if (nextAuto !== theme) {
          setThemeState(nextAuto);
        }
      } else if (nextAuto !== lastAutoPhase) {
        // Day/night boundary crossed: resume automatic clock-driven theme
        setThemeState(nextAuto);
        setIsAuto(true);
        try {
          window.localStorage.removeItem(THEME_STORAGE_KEY);
          window.localStorage.removeItem(THEME_PHASE_STORAGE_KEY);
        } catch {
          // Ignore storage write errors
        }
      }
      lastAutoPhase = nextAuto;
    };

    const interval = window.setInterval(checkSchedule, 15000);
    return () => window.clearInterval(interval);
  }, [isAuto, theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'glass');
    if (theme === 'glass') {
      root.classList.add('glass');
    }

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'light' ? '#F7F8FC' : '#03050E');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, isAuto, toggleTheme, setTheme, resetToAuto }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
