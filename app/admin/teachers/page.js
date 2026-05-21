"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminNavbar from "@/components/AdminNavbar";
import Modal from "@/components/Modal";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { classes, subjects, initialTeachers, initialReminders } from "@/lib/data";
import { KEYS, getStored, setStored } from "@/lib/storage";

export default function TeachersPage() {
  const { user, logout } = useAuth();
  const { t, lang, setLang } = useLanguage();
  const router = useRouter();
  const [teachers, setTeachers] = useState([]);
  const [reminderModal, setReminderModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    subject: "",
    classId: "",
    email: "",
    password: "teacher123",
  });
  const [reminderForm, setReminderForm] = useState({
    classId: "",
    teacherId: "",
    subject: "",
    datetime: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const stored = getStored(KEYS.teachers, null);
    if (!stored) {
      setStored(KEYS.teachers, initialTeachers);
      setTeachers(initialTeachers);
    } else {
      setTeachers(stored);
    }
    const reminders = getStored(KEYS.reminders, null);
    if (!reminders) setStored(KEYS.reminders, initialReminders);
  }, []);

  const saveTeachers = (updated) => {
    setTeachers(updated);
    setStored(KEYS.teachers, updated);
  };

  const handleTeacherSubmit = (e) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.subject || !form.classId) {
      setError(t.validationRequired);
      return;
    }
    setError("");

    if (editId) {
      saveTeachers(
        teachers.map((tch) =>
          tch.id === editId
            ? {
                ...tch,
                firstName: form.firstName,
                lastName: form.lastName,
                subject: form.subject,
                classId: form.classId,
              }
            : tch
        )
      );
      setEditId(null);
    } else {
      const newTeacher = {
        id: String(Date.now()),
        ...form,
        email: form.email || `${form.firstName.toLowerCase()}@school15.uz`,
      };
      saveTeachers([...teachers, newTeacher]);
    }
    setForm({
      firstName: "",
      lastName: "",
      subject: "",
      classId: "",
      email: "",
      password: "teacher123",
    });
  };

  const openEdit = (teacher) => {
    setEditId(teacher.id);
    setForm({
      firstName: teacher.firstName,
      lastName: teacher.lastName,
      subject: teacher.subject,
      classId: teacher.classId,
      email: teacher.email || "",
      password: teacher.password || "teacher123",
    });
  };

  const deleteTeacher = (id) => {
    if (confirm(t.confirmDeleteTeacher)) {
      saveTeachers(teachers.filter((tch) => tch.id !== id));
    }
  };

  const sendReminder = (e) => {
    e.preventDefault();
    if (!reminderForm.classId || !reminderForm.teacherId || !reminderForm.subject || !reminderForm.datetime) {
      setError(t.validationRequired);
      return;
    }
    setError("");

    const teacher = teachers.find((tch) => tch.id === reminderForm.teacherId);
    const reminders = getStored(KEYS.reminders, initialReminders);
    const dt = new Date(reminderForm.datetime);
    const timeStr = dt.toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" });

    const newReminder = {
      id: String(Date.now()),
      classId: reminderForm.classId,
      teacherId: reminderForm.teacherId,
      teacherName: teacher ? `${teacher.firstName} ${teacher.lastName}` : "",
      subject: reminderForm.subject,
      datetime: reminderForm.datetime,
      completed: false,
      message: `Siz bugun ${timeStr} da ${reminderForm.classId} sinfida ${reminderForm.subject} darsiga tahlil uchun kirishingiz kerak`,
    };

    setStored(KEYS.reminders, [...reminders, newReminder]);
    setReminderModal(false);
    setReminderForm({ classId: "", teacherId: "", subject: "", datetime: "" });
  };

  const links = [
    { href: "/admin/teachers", label: t.teachers },
    { href: "/admin/reminders", label: t.reminders },
  ];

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

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t.teachers}</h1>
          <button type="button" onClick={() => setReminderModal(true)} className="btn-primary">
            {t.sendReminder}
          </button>
        </div>

        <div className="card">
          <h2 className="mb-4 font-semibold text-slate-800 dark:text-slate-100">{t.addTeacherClass}</h2>
          <form onSubmit={handleTeacherSubmit} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1 block text-sm font-medium">{t.firstName}</label>
              <input
                className="input-field"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">{t.lastName}</label>
              <input
                className="input-field"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">{t.subject}</label>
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
              <label className="mb-1 block text-sm font-medium">{t.class}</label>
              <select
                className="input-field"
                value={form.classId}
                onChange={(e) => setForm({ ...form, classId: e.target.value })}
                required
              >
                <option value="">{t.selectOption}</option>
                {classes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            {error && <p className="text-sm text-red-600 sm:col-span-2 lg:col-span-4">{error}</p>}
            <div className="sm:col-span-2 lg:col-span-4">
              <button type="submit" className="btn-primary">
                {editId ? t.edit : t.submit}
              </button>
              {editId && (
                <button
                  type="button"
                  className="btn-secondary ml-2"
                  onClick={() => {
                    setEditId(null);
                    setForm({
                      firstName: "",
                      lastName: "",
                      subject: "",
                      classId: "",
                      email: "",
                      password: "teacher123",
                    });
                  }}
                >
                  {t.cancel}
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="surface overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="table-head">
              <tr>
                <th className="px-4 py-3 font-semibold">{t.firstName}</th>
                <th className="px-4 py-3 font-semibold">{t.lastName}</th>
                <th className="px-4 py-3 font-semibold">{t.subject}</th>
                <th className="px-4 py-3 font-semibold">{t.class}</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr
                  key={teacher.id}
                  className="group table-row"
                >
                  <td className="px-4 py-3 dark:text-slate-200">{teacher.firstName}</td>
                  <td className="px-4 py-3 dark:text-slate-200">{teacher.lastName}</td>
                  <td className="px-4 py-3 dark:text-slate-300">{teacher.subject}</td>
                  <td className="px-4 py-3 dark:text-slate-300">{teacher.classId}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2 opacity-0 transition-all duration-200 group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() => openEdit(teacher)}
                        className="rounded-lg bg-emerald-50 px-2 py-1 text-xs font-medium text-primary-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                      >
                        {t.edit}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTeacher(teacher.id)}
                        className="rounded-lg bg-red-50 px-2 py-1 text-xs font-medium text-red-700 dark:bg-red-900/40 dark:text-red-300"
                      >
                        {t.delete}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <Modal isOpen={reminderModal} onClose={() => setReminderModal(false)} title={t.sendReminder}>
        <form onSubmit={sendReminder} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">{t.targetClass}</label>
            <select
              className="input-field"
              value={reminderForm.classId}
              onChange={(e) => setReminderForm({ ...reminderForm, classId: e.target.value })}
              required
            >
              <option value="">{t.selectOption}</option>
              {classes.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">{t.targetTeacher}</label>
            <select
              className="input-field"
              value={reminderForm.teacherId}
              onChange={(e) => setReminderForm({ ...reminderForm, teacherId: e.target.value })}
              required
            >
              <option value="">{t.selectOption}</option>
              {teachers.map((tch) => (
                <option key={tch.id} value={tch.id}>
                  {tch.firstName} {tch.lastName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">{t.whichSubject}</label>
            <select
              className="input-field"
              value={reminderForm.subject}
              onChange={(e) => setReminderForm({ ...reminderForm, subject: e.target.value })}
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
            <label className="mb-1 block text-sm font-medium">{t.time}</label>
            <input
              type="datetime-local"
              className="input-field"
              value={reminderForm.datetime}
              onChange={(e) => setReminderForm({ ...reminderForm, datetime: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            {t.submit}
          </button>
        </form>
      </Modal>
    </div>
  );
}
