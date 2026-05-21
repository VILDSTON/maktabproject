"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthTopBar from "@/components/AuthTopBar";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { ROLES, SUPER_ADMIN_CREDENTIALS, initialSchools, initialTeachers } from "@/lib/data";
import { KEYS, getStored } from "@/lib/storage";

const roleRoutes = {
  [ROLES.SUPER_ADMIN]: "/super-admin/schools",
  [ROLES.ADMIN]: "/admin/teachers",
  [ROLES.TEACHER]: "/teacher",
};

export default function LoginPage() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (email === SUPER_ADMIN_CREDENTIALS.email && password === SUPER_ADMIN_CREDENTIALS.password) {
      login({ role: ROLES.SUPER_ADMIN, email, name: "Super Admin" });
      router.push(roleRoutes[ROLES.SUPER_ADMIN]);
      return;
    }

    const schools = getStored(KEYS.schools, initialSchools);
    const school = schools.find((s) => s.adminEmail === email && s.adminPassword === password);
    if (school && school.status === "active") {
      login({
        role: ROLES.ADMIN,
        email,
        name: school.adminName,
        schoolId: school.id,
        schoolName: school.name,
      });
      router.push(roleRoutes[ROLES.ADMIN]);
      return;
    }

    const teachers = getStored(KEYS.teachers, initialTeachers);
    const teacher = teachers.find((tch) => tch.email === email && tch.password === password);
    if (teacher) {
      login({
        role: ROLES.TEACHER,
        email,
        name: `${teacher.firstName} ${teacher.lastName}`,
        teacherId: teacher.id,
        subject: teacher.subject,
        classId: teacher.classId,
      });
      router.push(roleRoutes[ROLES.TEACHER]);
      return;
    }

    setError(t.loginError);
  };

  return (
    <div className="auth-bg relative">
      <AuthTopBar />
      <div className="card w-full max-w-md border-emerald-100 shadow-soft">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-2xl dark:bg-primary-900/50">
            🏫
          </div>
          <h1 className="text-2xl font-bold text-primary-700 dark:text-primary-400">{t.appName}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.login}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
              {t.email}
            </label>
            <input
              type="email"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
              {t.password}
            </label>
            <input
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
          <button type="submit" className="btn-primary w-full">
            {t.login}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
          {t.register}?{" "}
          <Link href="/register" className="font-medium text-primary-600 hover:underline dark:text-primary-400">
            {t.register}
          </Link>
        </p>

        <div className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3 text-xs text-slate-600 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-slate-400">
          <p className="mb-1 font-semibold text-primary-800 dark:text-primary-300">{t.demoAccounts}:</p>
          <p>{t.demoSuperAdmin}: superadmin@maktab.uz / admin123</p>
          <p>{t.demoSchoolAdmin}: admin@school15.uz / school123</p>
          <p>{t.demoTeacher}: jasur@school15.uz / teacher123</p>
        </div>
      </div>
    </div>
  );
}
