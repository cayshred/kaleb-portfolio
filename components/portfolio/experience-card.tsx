import {
  BriefcaseBusiness,
} from "lucide-react";
export default function ExperienceCard({ visible }: { visible: boolean }) {
  return (
            <article
              id="experience"
              className={`${visible ? "" : "hidden"} rounded-3xl border border-[#ae93b5]/25 bg-[var(--card-bg)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]`}
            >
              <h2 className="flex items-center gap-3 text-2xl font-bold">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#ae93b5]/15 text-[var(--accent-text)]">
                  <BriefcaseBusiness className="h-5 w-5" />
                </span>
                Experience &amp; Education
              </h2>

              <div className="relative ml-3 mt-8 space-y-10 border-l border-[#ae93b5]/35 pl-8">
                <div className="relative">
                  <span className="absolute -left-[39px] top-1 h-3.5 w-3.5 rounded-full bg-[#ae93b5] shadow-[0_0_18px_rgba(174,147,181,0.8)]" />
                  <p className="text-sm font-medium text-[var(--muted)]">
                    2022 – 2025
                  </p>
                  <h3 className="mt-1 font-bold">BSc in Computer Science</h3>
                  <p className="text-sm text-[var(--muted)]">
                    Arba Minch University
                  </p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[39px] top-1 h-3.5 w-3.5 rounded-full bg-[#ae93b5] shadow-[0_0_18px_rgba(174,147,181,0.8)]" />
                  <p className="text-sm font-medium text-[var(--muted)]">
                    2024 – Present
                  </p>
                  <h3 className="mt-1 font-bold">Web Developer</h3>
                  <p className="text-sm text-[var(--muted)]">Freelance</p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[39px] top-1 h-3.5 w-3.5 rounded-full bg-[#ae93b5] shadow-[0_0_18px_rgba(174,147,181,0.8)]" />
                  <p className="text-sm font-medium text-[var(--muted)]">
                    2025 – Present
                  </p>
                  <h3 className="mt-1 font-bold">IS Officer</h3>
                  <p className="text-sm text-[var(--muted)]">
                    Commercial Bank of Ethiopia
                  </p>
                </div>
              </div>
            </article>
  );
}
