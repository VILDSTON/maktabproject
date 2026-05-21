"use client";

import { languages } from "@/lib/i18n";

export default function LanguageSwitcher({ lang, onChange }) {
  return (
    <div className="flex items-center gap-0.5 rounded-xl border border-emerald-200 bg-white p-1 dark:border-emerald-800 dark:bg-slate-800">
      {languages.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => onChange(l.code)}
          title={l.label}
          className={`rounded-lg px-2 py-1 text-base transition ${
            lang === l.code
              ? "bg-primary-100 ring-2 ring-primary-500 dark:bg-primary-900/50 dark:ring-primary-400"
              : "hover:bg-emerald-50 dark:hover:bg-slate-700"
          }`}
        >
          {l.flag}
        </button>
      ))}
    </div>
  );
}
