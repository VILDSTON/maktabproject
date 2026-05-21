"use client";

import NavbarControls from "./NavbarControls";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AuthTopBar() {
  const { t, lang, setLang } = useLanguage();

  return (
    <div className="fixed right-4 top-4 z-50">
      <NavbarControls lang={lang} onLangChange={setLang} t={t} />
    </div>
  );
}
