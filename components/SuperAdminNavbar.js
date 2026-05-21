"use client";

import Link from "next/link";
import NavbarControls from "./NavbarControls";

export default function SuperAdminNavbar({ t, lang, onLangChange, onLogout }) {
  return (
    <header className="nav-header">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/super-admin/schools" className="text-lg font-bold text-primary-700 dark:text-primary-400">
          {t.appName}
        </Link>
        <nav className="flex items-center gap-3">
          <Link href="/super-admin/schools" className="nav-link hidden sm:inline">
            {t.schools}
          </Link>
          <NavbarControls lang={lang} onLangChange={onLangChange} t={t} />
          {onLogout && (
            <button type="button" onClick={onLogout} className="btn-secondary text-xs">
              {t.logout}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
