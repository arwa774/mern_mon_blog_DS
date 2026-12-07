import { createContext, useState, useEffect } from 'react';

// Étape 1 : créer le contexte, une seule fois, en dehors de tout composant
export const ThemeContext = createContext(null);

// Étape 2 : le fournisseur garde l'état et le partage avec tous ses enfants
export function ThemeProvider({ children }) {
  // Thème persistant : relu depuis localStorage au démarrage
  const [theme, setTheme] = useState(() => localStorage.getItem('app_theme') || 'light');

  useEffect(() => {
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
