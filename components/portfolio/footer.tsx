export default function Footer() {
  return (
        <footer className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#ae93b5]/20 py-7 text-sm text-[var(--muted)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} Kaleb Worku. All rights reserved.
          </p>
          <p>
            Building a better digital future together{" "}
            <span className="text-[#ae93b5]">♥</span>
          </p>
        </footer>
  );
}
