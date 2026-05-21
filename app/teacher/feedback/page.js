"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TeacherNavbar from "@/components/TeacherNavbar";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { classes, subjects, initialFeedback } from "@/lib/data";
import { KEYS, getStored, setStored } from "@/lib/storage";

const fieldIcons = {
  pedagogical: "🎓",
  clarity: "📖",
  methodology: "🧠",
  activity: "👥",
  advice: "💡",
};

export default function TeacherFeedbackPage() {
  const { user, logout } = useAuth();
  const { t, lang, setLang } = useLanguage();
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    classId: user?.classId || "6A",
    subject: user?.subject || "",
    pedagogical: "",
    clarity: "",
    methodology: "",
    activity: "",
    advice: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.pedagogical || !form.clarity || !form.classId || !form.subject) {
      setError(t.validationRequired);
      return;
    }
    setError("");

    const feedback = getStored(KEYS.feedback, initialFeedback);
    const newItem = {
      id: String(Date.now()),
      from: user?.name,
      lesson: `${form.classId} — ${form.subject}`,
      message: [
        `${fieldIcons.pedagogical} ${form.pedagogical}`,
        `${fieldIcons.clarity} ${form.clarity}`,
        form.methodology && `${fieldIcons.methodology} ${form.methodology}`,
        form.activity && `${fieldIcons.activity} ${form.activity}`,
        form.advice && `${fieldIcons.advice} ${form.advice}`,
      ]
        .filter(Boolean)
        .join("\n"),
      timestamp: new Date().toISOString(),
    };

    setStored(KEYS.feedback, [newItem, ...feedback]);
    setSubmitted(true);
    setTimeout(() => router.push("/teacher"), 1500);
  };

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

      <main className="mx-auto max-w-2xl px-4 py-4">
        <h1 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">{t.lessonAnalysis}</h1>

        {submitted ? (
          <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center text-primary-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
            {t.feedbackSuccess}
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="card space-y-4">
            <div>
              <label className="mb-1 flex items-center gap-2 text-sm font-medium dark:text-slate-200">
                {t.nameSurname}
              </label>
              <input
                className="input-field bg-emerald-50/50 dark:bg-slate-800"
                value={user?.name || ""}
                readOnly
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium dark:text-slate-200">{t.class}</label>
              <select
                className="input-field"
                value={form.classId}
                onChange={(e) => setForm({ ...form, classId: e.target.value })}
                required
              >
                {classes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium dark:text-slate-200">{t.subject}</label>
              <select
                className="input-field"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required
              >
                <option value="">{t.selectOption}</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 flex items-center gap-2 text-sm font-medium dark:text-slate-200">
                {fieldIcons.pedagogical} {t.pedagogicalSkill}
              </label>
              <textarea
                className="input-field min-h-[80px]"
                value={form.pedagogical}
                onChange={(e) => setForm({ ...form, pedagogical: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="mb-1 flex items-center gap-2 text-sm font-medium dark:text-slate-200">
                {fieldIcons.clarity} {t.lessonClarity}
              </label>
              <input
                className="input-field"
                value={form.clarity}
                onChange={(e) => setForm({ ...form, clarity: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="mb-1 flex items-center gap-2 text-sm font-medium dark:text-slate-200">
                {fieldIcons.methodology} {t.newMethodology}
              </label>
              <input
                className="input-field"
                value={form.methodology}
                onChange={(e) => setForm({ ...form, methodology: e.target.value })}
              />
            </div>

            <div>
              <label className="mb-1 flex items-center gap-2 text-sm font-medium dark:text-slate-200">
                {fieldIcons.activity} {t.studentActivity}
              </label>
              <input
                className="input-field"
                value={form.activity}
                onChange={(e) => setForm({ ...form, activity: e.target.value })}
              />
            </div>

            <div>
              <label className="mb-1 flex items-center gap-2 text-sm font-medium dark:text-slate-200">
                {fieldIcons.advice} {t.additionalAdvice}
              </label>
              <input
                className="input-field"
                value={form.advice}
                onChange={(e) => setForm({ ...form, advice: e.target.value })}
              />
            </div>

            {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

            <button type="submit" className="btn-primary w-full">
              {t.submit}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
