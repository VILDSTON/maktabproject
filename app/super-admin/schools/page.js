"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SuperAdminNavbar from "@/components/SuperAdminNavbar";
import Modal from "@/components/Modal";
import ToggleSwitch from "@/components/ToggleSwitch";
import StatusBadge from "@/components/StatusBadge";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { initialSchools } from "@/lib/data";
import { KEYS, getStored, setStored } from "@/lib/storage";

export default function SchoolsPage() {
  const { logout } = useAuth();
  const { t, lang, setLang } = useLanguage();
  const router = useRouter();
  const [schools, setSchools] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    address: "",
    adminEmail: "",
    adminPassword: "",
    adminName: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const stored = getStored(KEYS.schools, null);
    if (!stored) {
      setStored(KEYS.schools, initialSchools);
      setSchools(initialSchools);
    } else {
      setSchools(stored);
    }
  }, []);

  const saveSchools = (updated) => {
    setSchools(updated);
    setStored(KEYS.schools, updated);
  };

  const resetForm = () => {
    setForm({ name: "", address: "", adminEmail: "", adminPassword: "", adminName: "" });
    setEditId(null);
    setError("");
  };

  const openAdd = () => {
    resetForm();
    setModalOpen(true);
  };

  const openEdit = (school) => {
    setEditId(school.id);
    setForm({
      name: school.name,
      address: school.address,
      adminEmail: school.adminEmail,
      adminPassword: school.adminPassword || "",
      adminName: school.adminName,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.address || !form.adminEmail || !form.adminPassword) {
      setError(t.validationRequired);
      return;
    }

    if (editId) {
      saveSchools(
        schools.map((s) =>
          s.id === editId
            ? {
                ...s,
                name: form.name,
                address: form.address,
                adminEmail: form.adminEmail,
                adminPassword: form.adminPassword,
                adminName: form.adminName || s.adminName,
              }
            : s
        )
      );
    } else {
      const newSchool = {
        id: String(Date.now()),
        name: form.name,
        address: form.address,
        adminEmail: form.adminEmail,
        adminPassword: form.adminPassword,
        adminName: form.adminName || form.adminEmail.split("@")[0],
        classesCount: 0,
        teachersCount: 0,
        status: "active",
        entryStatus: "open",
      };
      saveSchools([...schools, newSchool]);
    }
    setModalOpen(false);
    resetForm();
  };

  const toggleStatus = (id) => {
    saveSchools(
      schools.map((s) =>
        s.id === id
          ? { ...s, status: s.status === "active" ? "blocked" : "active" }
          : s
      )
    );
  };

  const toggleEntry = (id) => {
    saveSchools(
      schools.map((s) =>
        s.id === id
          ? { ...s, entryStatus: s.entryStatus === "open" ? "closed" : "open" }
          : s
      )
    );
  };

  const deleteSchool = (id) => {
    if (confirm(t.confirmDeleteSchool)) {
      saveSchools(schools.filter((s) => s.id !== id));
    }
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="page-bg">
      <SuperAdminNavbar t={t} lang={lang} onLangChange={setLang} onLogout={handleLogout} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t.schools}</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">{t.controlPanel}</p>
          </div>
          <button type="button" onClick={openAdd} className="btn-primary">
            + {t.addSchool}
          </button>
        </div>

        <div className="surface overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="table-head">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{t.schoolName}</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{t.address}</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{t.adminName}</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{t.classesTeachers}</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{t.status}</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{t.entry}</th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{t.actions}</th>
              </tr>
            </thead>
            <tbody>
              {schools.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-400 dark:text-slate-500">
                    {t.noData}
                  </td>
                </tr>
              ) : (
                schools.map((school) => (
                  <tr
                    key={school.id}
                    className="group table-row"
                  >
                    <td className="px-4 py-3 font-medium dark:text-white">{school.name}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{school.address}</td>
                    <td className="px-4 py-3 dark:text-slate-200">{school.adminName}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      {school.classesCount} / {school.teachersCount}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <ToggleSwitch
                          checked={school.status === "active"}
                          onChange={() => toggleStatus(school.id)}
                          labelOn={t.active}
                          labelOff={t.blocked}
                        />
                        <StatusBadge
                          active={school.status === "active"}
                          labelOn={t.active}
                          labelOff={t.blocked}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <ToggleSwitch
                          checked={school.entryStatus === "open"}
                          onChange={() => toggleEntry(school.id)}
                          labelOn={t.entryOpen}
                          labelOff={t.entryClosed}
                        />
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {school.entryStatus === "open" ? t.entryOpen : t.entryClosed}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => openEdit(school)}
                          className="rounded-lg bg-emerald-50 px-2 py-1 text-xs font-medium text-primary-700 hover:bg-emerald-100 dark:bg-emerald-900/40 dark:text-emerald-300"
                        >
                          {t.edit}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteSchool(school.id)}
                          className="rounded-lg bg-red-50 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-100 dark:bg-red-900/40 dark:text-red-300"
                        >
                          {t.delete}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>

      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          resetForm();
        }}
        title={editId ? t.edit : t.addSchool}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">{t.schoolName}</label>
            <input
              className="input-field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">{t.address}</label>
            <input
              className="input-field"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium dark:text-slate-200">{t.emailLogin}</label>
            <input
              type="email"
              className="input-field"
              value={form.adminEmail}
              onChange={(e) => setForm({ ...form, adminEmail: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">{t.schoolAdminPassword}</label>
            <input
              type="password"
              className="input-field"
              value={form.adminPassword}
              onChange={(e) => setForm({ ...form, adminPassword: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">{t.adminName}</label>
            <input
              className="input-field"
              value={form.adminName}
              onChange={(e) => setForm({ ...form, adminName: e.target.value })}
              placeholder={t.autoAdminName}
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex gap-2">
            <button type="submit" className="btn-primary flex-1">
              {t.submit}
            </button>
            <button
              type="button"
              onClick={() => {
                setModalOpen(false);
                resetForm();
              }}
              className="btn-secondary flex-1"
            >
              {t.cancel}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
