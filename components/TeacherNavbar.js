"use client";

import Link from "next/link";
import NavbarControls from "./NavbarControls";

export default function TeacherNavbar({
  userName,
  subject,
  links = [],
  onLogout,
  t,
  lang,
  onLangChange,
}) {
  return (
    <header className="nav-header">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-slate-900 dark:text-white">{userName}</p>
          <p className="truncate text-sm text-primary-600 dark:text-primary-400">{subject}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <NavbarControls lang={lang} onLangChange={onLangChange} t={t} />
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700 dark:bg-primary-900/50 dark:text-primary-300">
            {userName?.charAt(0) || "T"}
          </div>
        </div>
      </div>
      <nav className="flex gap-2 overflow-x-auto border-t border-emerald-100 px-4 py-2 dark:border-emerald-900/50">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="nav-link-active whitespace-nowrap">
            {link.label}
          </Link>
        ))}
        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            className="whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 dark:text-red-400"
          >
            {t.logout}
          </button>
        )}
      </nav>
    </header>
  );
}
