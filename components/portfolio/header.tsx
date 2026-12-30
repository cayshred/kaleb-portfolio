import {
  Download,
  Moon,
  Sun,
} from "lucide-react";
import { defaultSettings, navItems, type Section, type SiteSettings, type Theme } from "./data";

export default function Header({
  activeSection,
  goTo,
  theme,
  toggleTheme,
  settings = defaultSettings,
}: {
  activeSection: Section;
  goTo: (section: Section) => void;
  theme: Theme;
  toggleTheme: () => void;
  settings?: SiteSettings;
}) {
  return (
    <>
        <header className="fixed inset-x-0 top-0 z-50 mx-auto flex w-full max-w-[1500px] items-center justify-between gap-4 border-b border-[var(--accent)]/15 bg-[var(--header-bg)] px-4 py-4 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6 lg:px-10">
          <button type="button" onClick={() => goTo("home")} className="flex items-center gap-3 text-left">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--accent)] text-2xl font-black text-[#17101f] shadow-[0_0_28px_rgba(174,147,181,0.35)]">
              {(settings.name||'K').charAt(0)}
            </span>
            <span className="text-lg font-bold tracking-tight sm:text-xl">
              {settings.name}
            </span>
          </button>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[var(--muted)] lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(item.id)}
                className={
                  activeSection === item.id
                    ? "border-b-2 border-[var(--accent)] pb-2 text-[var(--heading)]"
                    : "border-b-2 border-transparent pb-2 transition hover:text-[var(--text)]"
                }
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? "Switch to day mode" : "Switch to night mode"}
                title={theme === "dark" ? "Day mode" : "Night mode"}
                className="grid h-11 w-11 place-items-center rounded-full border border-[var(--accent)]/50 transition hover:bg-[var(--accent)] hover:text-[#17101f]"
              >
                {theme === "dark" ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </button>
            <a
              href="/Kaleb-Worku-CV.pdf"
              download="Kaleb-Worku-CV.pdf"
              className="flex items-center gap-2 rounded-full border border-[var(--accent)]/50 px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--accent)] hover:text-[#17101f] sm:px-5"
            >
              Download CV
              <Download className="h-4 w-4" />
            </a>
            </div>
          </div>
        </header>

        <nav className="fixed inset-x-0 top-[73px] z-40 flex gap-1 overflow-x-auto border-b border-[var(--accent)]/15 bg-[var(--header-bg)] px-4 py-2 backdrop-blur-xl sm:px-6 lg:hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(item.id)}
              className={
                activeSection === item.id
                  ? "shrink-0 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[#17101f]"
                  : "shrink-0 rounded-full px-4 py-2 text-sm font-medium text-[var(--muted)] transition hover:bg-[var(--surface)]"
              }
            >
              {item.label}
            </button>
          ))}
        </nav>
    </>
  );
}
