"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { KEYS, getStored, setStored } from "@/lib/storage";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = getStored(KEYS.theme, "light");
    setTheme(stored);
    document.documentElement.classList.toggle("dark", stored === "dark");
    setReady(true);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    setStored(KEYS.theme, next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  const setThemeMode = (mode) => {
    setTheme(mode);
    setStored(KEYS.theme, mode);
    document.documentElement.classList.toggle("dark", mode === "dark");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setThemeMode, ready }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
