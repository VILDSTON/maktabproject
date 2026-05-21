"use client";

import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

export default function NavbarControls({ lang, onLangChange, t }) {
  return (
    <div className="flex items-center gap-2">
      <LanguageSwitcher lang={lang} onChange={onLangChange} />
      <ThemeToggle t={t} />
    </div>
  );
}
