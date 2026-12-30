import {
  ArrowRight,
  UserRound,
} from "lucide-react";
import { defaultSettings, type Section, type SiteSettings } from "./data";

export default function AboutCard({ visible, goTo, settings = defaultSettings }: { visible: boolean; goTo: (section: Section) => void; settings?: SiteSettings }) {
  return (
            <article
              id="about"
              className={`${visible ? "" : "hidden"} relative min-h-[340px] overflow-hidden rounded-3xl border border-[var(--accent)]/25 bg-[var(--card-bg)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]`}
            >
              <div className="absolute -bottom-16 -right-10 h-64 w-80 rotate-[-8deg] rounded-[2rem] bg-[var(--accent)]/20 blur-3xl" />

              <div className="relative z-10 max-w-[78%]">
                <h2 className="flex items-center gap-3 text-2xl font-bold">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent)]/15 text-[var(--accent-text)]">
                    <UserRound className="h-5 w-5" />
                  </span>
                  {settings.aboutTitle}
                </h2>

                <p className="mt-5 leading-7 text-[var(--muted)]">
                  {settings.aboutText}
                </p>

                <button
                  type="button"
                  onClick={() => goTo("experience")}
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/45 px-5 py-2.5 text-sm font-semibold transition hover:bg-[var(--accent)] hover:text-[#17101f]"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="absolute -bottom-4 right-3 hidden w-48 rotate-[-7deg] sm:block">
                <div className="rounded-t-2xl border border-[var(--accent)]/40 bg-[var(--code)] p-3 shadow-2xl">
                  <div className="mb-3 flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                    <span className="h-2 w-2 rounded-full bg-[#d8c7de]" />
                    <span className="h-2 w-2 rounded-full bg-[#7e6396]" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-3/4 rounded bg-[var(--accent)]/70" />
                    <div className="h-2 w-full rounded bg-white/20" />
                    <div className="h-2 w-2/3 rounded bg-white/20" />
                    <div className="h-2 w-5/6 rounded bg-[var(--accent)]/45" />
                    <div className="h-2 w-1/2 rounded bg-white/20" />
                  </div>
                  <p className="mt-4 font-mono text-[10px] text-[var(--accent-text)]">
                    {`<${(settings.name||"").replace(/\s+/g,"")} />`}
                  </p>
                </div>
                <div className="h-3 rounded-b-2xl bg-gradient-to-r from-[#7e6396] to-[var(--accent)]" />
              </div>
            </article>
  );
}
