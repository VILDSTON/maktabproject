"use client";

const KEYS = {
  user: "maktab_user",
  schools: "maktab_schools",
  teachers: "maktab_teachers",
  reminders: "maktab_reminders",
  feedback: "maktab_feedback",
  lang: "maktab_lang",
  theme: "maktab_theme",
};

export function getStored(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function setStored(key, value) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export { KEYS };
