"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { ROLES } from "@/lib/data";
import { KEYS, getStored, setStored } from "@/lib/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUser(getStored(KEYS.user, null));
    setReady(true);
  }, []);

  const login = (userData) => {
    setUser(userData);
    setStored(KEYS.user, userData);
  };

  const logout = () => {
    setUser(null);
    setStored(KEYS.user, null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, ready }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export { ROLES };
