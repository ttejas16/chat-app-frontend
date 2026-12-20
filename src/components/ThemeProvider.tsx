import React, { useLayoutEffect, useState, type PropsWithChildren } from 'react';
import { type Theme, type Accent } from './SettingsModal';

type ThemeType = {
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
  accent: Accent;
  setAccent: React.Dispatch<React.SetStateAction<Accent>>;
};

export const ThemeContext = React.createContext<ThemeType | null>(null);

export default function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<Theme>(
    () =>
      (localStorage.getItem('sttacked-theme') as Theme | null) ?? 'charcoal',
  );
  const [accent, setAccent] = useState<Accent>(
    () => (localStorage.getItem('sttacked-accent') as Accent | null) ?? 'blue',
  );

  useLayoutEffect(() => {
    document.documentElement.dataset['theme'] = theme;
    document.documentElement.dataset['accent'] = accent;
    localStorage.setItem('sttacked-theme', theme);
    localStorage.setItem('sttacked-accent', accent);
    return () => {
      delete document.documentElement.dataset['theme'];
      delete document.documentElement.dataset['accent'];
    };
  }, [theme, accent]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, accent, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}
