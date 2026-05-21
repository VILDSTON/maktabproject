"use client";

import { useTheme } from "@/contexts/ThemeContext";

export default function ThemeToggle({ t }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={theme === "light" ? t.darkMode : t.lightMode}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-200 bg-white text-lg transition hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-800 dark:hover:bg-slate-700"
      aria-label={theme === "light" ? t.darkMode : t.lightMode}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}
