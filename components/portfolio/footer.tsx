import { defaultSettings, type SiteSettings } from "./data";
export default function Footer({ settings = defaultSettings }: { settings?: SiteSettings }) {
  return (
        <footer className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[var(--accent)]/20 py-7 text-sm text-[var(--muted)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.name}. All rights reserved.
          </p>
          <p>
            {settings.footerText}{" "}
            <span className="text-[var(--accent)]">♥</span>
          </p>
        </footer>
  );
}
