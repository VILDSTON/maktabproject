"use client";

import Link from "next/link";
import NavbarControls from "./NavbarControls";

export default function AdminNavbar({
  schoolName,
  lang,
  onLangChange,
  t,
  links = [],
  userName,
  onLogout,
}) {
  return (
    <header className="nav-header">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4">
          <span className="text-lg font-bold text-primary-700 dark:text-primary-400">{schoolName}</span>
          <nav className="hidden gap-4 sm:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <NavbarControls lang={lang} onLangChange={onLangChange} t={t} />
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700 dark:bg-primary-900/50 dark:text-primary-300"
            title={t.profile}
          >
            {userName?.charAt(0) || "A"}
          </div>
          {onLogout && (
            <button type="button" onClick={onLogout} className="btn-secondary text-xs">
              {t.logout}
            </button>
          )}
        </div>
      </div>
      {links.length > 0 && (
        <nav className="flex gap-2 overflow-x-auto border-t border-emerald-100 px-4 py-2 dark:border-emerald-900/50 sm:hidden">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link-active whitespace-nowrap">
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
