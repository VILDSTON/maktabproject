"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import TeacherNavbar from "@/components/TeacherNavbar";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { initialFeedback, initialReminders } from "@/lib/data";
import { getLocale } from "@/lib/i18n";
import { KEYS, getStored } from "@/lib/storage";

export default function TeacherHomePage() {
  const { user, logout } = useAuth();
  const { t, lang, setLang } = useLanguage();
  const router = useRouter();
  const [feedback, setFeedback] = useState([]);
  const [activeReminder, setActiveReminder] = useState(null);

  useEffect(() => {
    setFeedback(getStored(KEYS.feedback, initialFeedback));
    const reminders = getStored(KEYS.reminders, initialReminders);
    const mine = reminders.filter(
      (r) =>
        !r.completed &&
        (r.teacherId === user?.teacherId ||
          r.teacherName?.includes(user?.name?.split(" ")[0]))
    );
    setActiveReminder(mine[0] || reminders.find((r) => !r.completed) || null);
  }, [user]);

  const links = [
    { href: "/teacher", label: t.home },
    { href: "/teacher/feedback", label: t.sendFeedback },
  ];

  return (
    <div className="page-bg">
      <TeacherNavbar
        userName={user?.name}
        subject={user?.subject}
        links={links}
        t={t}
        lang={lang}
        onLangChange={setLang}
        onLogout={() => {
          logout();
          router.push("/login");
        }}
      />

      <main className="mx-auto max-w-3xl space-y-6 px-4 py-4">
        {activeReminder && (
          <div
            role="alert"
            className="rounded-2xl border-2 border-primary-400 bg-gradient-to-r from-emerald-50 to-white p-4 shadow-soft dark:border-primary-600 dark:from-emerald-950/60 dark:to-slate-900"
          >
            <p className="text-sm font-bold uppercase tracking-wide text-primary-700 dark:text-primary-400">
              🔔 {t.reminderAlert}
            </p>
            <p className="mt-2 font-medium text-slate-800 dark:text-slate-100">{activeReminder.message}</p>
            <Link
              href="/teacher/feedback"
              className="mt-3 inline-block text-sm font-semibold text-primary-600 underline dark:text-primary-400"
            >
              {t.sendFeedback} →
            </Link>
          </div>
        )}

        <section>
          <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">{t.feedback}</h2>
          <div className="space-y-3">
            {feedback.length === 0 ? (
              <p className="text-sm text-slate-400 dark:text-slate-500">{t.noData}</p>
            ) : (
              feedback.map((item) => (
                <article key={item.id} className="card">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {t.from}: {item.from}
                    </span>
                    <time className="shrink-0 text-xs text-slate-400 dark:text-slate-500">
                      {new Date(item.timestamp).toLocaleString(getLocale(lang))}
                    </time>
                  </div>
                  <p className="text-sm font-medium text-primary-600 dark:text-primary-400">
                    {t.lesson}: {item.lesson}
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm text-slate-600 dark:text-slate-300">
                    {item.message}
                  </p>
                </article>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
