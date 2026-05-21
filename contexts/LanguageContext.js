"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { KEYS, getStored, setStored } from "@/lib/storage";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("uz");

  useEffect(() => {
    setLang(getStored(KEYS.lang, "uz"));
  }, []);

  const changeLang = (code) => {
    setLang(code);
    setStored(KEYS.lang, code);
  };

  const t = useTranslation(lang);

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
