"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminNavbar from "@/components/AdminNavbar";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { initialReminders } from "@/lib/data";
import { getLocale } from "@/lib/i18n";
import { KEYS, getStored, setStored } from "@/lib/storage";

export default function RemindersPage() {
  const { user, logout } = useAuth();
  const { t, lang, setLang } = useLanguage();
  const router = useRouter();
  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    const stored = getStored(KEYS.reminders, null);
    if (!stored) {
      setStored(KEYS.reminders, initialReminders);
      setReminders(initialReminders);
    } else {
      setReminders(stored);
    }
  }, []);

  const toggleComplete = (id) => {
    const updated = reminders.map((r) =>
      r.id === id ? { ...r, completed: !r.completed } : r
    );
    setReminders(updated);
    setStored(KEYS.reminders, updated);
  };

  const completed = reminders.filter((r) => r.completed);
  const uncompleted = reminders.filter((r) => !r.completed);

  const links = [
    { href: "/admin/teachers", label: t.teachers },
    { href: "/admin/reminders", label: t.reminders },
  ];

  const ReminderList = ({ items, isCompleted }) => (
    <ul className="space-y-3">
      {items.length === 0 ? (
        <li className="text-sm text-slate-400">{t.noData}</li>
      ) : (
        items.map((r) => (
          <li
            key={r.id}
            className={`flex items-start justify-between gap-3 rounded-xl border p-4 ${
              isCompleted
                ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                : "border-red-200 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
            }`}
          >
            <div className="min-w-0 flex-1">
              <p className="font-medium">{r.message}</p>
              <p className="mt-1 text-xs opacity-75">
                {r.teacherName} · {r.classId} · {r.subject}
              </p>
              <p className="mt-0.5 text-xs opacity-60">
                {new Date(r.datetime).toLocaleString(getLocale(lang))}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleComplete(r.id)}
              className={`shrink-0 rounded-full p-2 transition ${
                isCompleted
                  ? "bg-green-200 text-green-800 hover:bg-green-300"
                  : "bg-red-200 text-red-800 hover:bg-red-300"
              }`}
              title={isCompleted ? t.markUncompleted : t.markCompleted}
            >
              {isCompleted ? "✅" : "❌"}
            </button>
          </li>
        ))
      )}
    </ul>
  );

  return (
    <div className="page-bg">
      <AdminNavbar
        schoolName={user?.schoolName || t.schoolDefault}
        lang={lang}
        onLangChange={setLang}
        t={t}
        links={links}
        userName={user?.name}
        onLogout={() => {
          logout();
          router.push("/login");
        }}
      />

      <main className="mx-auto max-w-3xl space-y-8 px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t.reminders}</h1>

        <section>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-red-600 dark:text-red-400">
            ❌ {t.uncompleted}
          </h2>
          <ReminderList items={uncompleted} isCompleted={false} />
        </section>

        <section>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-primary-700 dark:text-primary-400">
            ✅ {t.completed}
          </h2>
          <ReminderList items={completed} isCompleted={true} />
        </section>
      </main>
    </div>
  );
}
