"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  initialSchools,
  initialTeachers,
  initialReminders,
  initialFeedback,
} from "@/lib/data";
import { KEYS, getStored, setStored } from "@/lib/storage";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [lang, setLang] = useState("uz");
  const [schools, setSchools] = useState(initialSchools);
  const [teachers, setTeachers] = useState(initialTeachers);
  const [reminders, setReminders] = useState(initialReminders);
  const [feedback, setFeedback] = useState(initialFeedback);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setUser(getStored(KEYS.user, null));
    setLang(getStored(KEYS.lang, "uz") || "uz");
    setSchools(getStored(KEYS.schools, initialSchools));
    setTeachers(getStored(KEYS.teachers, initialTeachers));
    setReminders(getStored(KEYS.reminders, initialReminders));
    setFeedback(getStored(KEYS.feedback, initialFeedback));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (user) setStored(KEYS.user, user);
    else localStorage.removeItem(KEYS.user);
    setStored(KEYS.lang, lang);
    setStored(KEYS.schools, schools);
    setStored(KEYS.teachers, teachers);
    setStored(KEYS.reminders, reminders);
    setStored(KEYS.feedback, feedback);
  }, [user, lang, schools, teachers, reminders, feedback, hydrated]);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        lang,
        setLang,
        schools,
        setSchools,
        teachers,
        setTeachers,
        reminders,
        setReminders,
        feedback,
        setFeedback,
        hydrated,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
