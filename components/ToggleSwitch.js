"use client";

export default function ToggleSwitch({ checked, onChange, labelOn, labelOff }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
        checked ? "bg-primary-500" : "bg-slate-300 dark:bg-slate-600"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-8" : "translate-x-1"
        }`}
      />
      <span className="sr-only">{checked ? labelOn : labelOff}</span>
    </button>
  );
}
