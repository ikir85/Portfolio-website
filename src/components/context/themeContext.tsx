import React, { ReactNode, useEffect, useState } from "react";

const STORAGE_KEY = "riki-portfolio-theme";

interface MyContextType {
  theme: string;
  toggleTheme: () => void;
}

interface Props {
  children: ReactNode;
}

export const ThemeContext = React.createContext<MyContextType>({
  theme: "light",
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: Props) => {
  /** Initialize from localStorage, fallback to system preference */
  const [theme, setTheme] = useState<string>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  /** Sync <html> class and localStorage whenever theme changes */
  useEffect(() => {
    const html = document.querySelector("html");
    if (!html) return;
    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
