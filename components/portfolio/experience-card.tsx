import { BriefcaseBusiness } from "lucide-react";
import { defaultExperience } from "./data";
export default function ExperienceCard({ visible, items = defaultExperience }: { visible: boolean; items?: {period:string;title:string;place:string}[] }) {
  const list = items.length ? items : defaultExperience;
  return (
            <article
              id="experience"
              className={`${visible ? "" : "hidden"} rounded-3xl border border-[var(--accent)]/25 bg-[var(--card-bg)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]`}
            >
              <h2 className="flex items-center gap-3 text-2xl font-bold">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent)]/15 text-[var(--accent-text)]">
                  <BriefcaseBusiness className="h-5 w-5" />
                </span>
                Experience &amp; Education
              </h2>

              <div className="relative ml-3 mt-8 space-y-10 border-l border-[var(--accent)]/35 pl-8">
                {list.map((item) => (
                  <div key={item.period + item.title} className="relative">
                    <span className="absolute -left-[39px] top-1 h-3.5 w-3.5 rounded-full bg-[var(--accent)] shadow-[0_0_18px_rgba(174,147,181,0.8)]" />
                    <p className="text-sm font-medium text-[var(--muted)]">{item.period}</p>
                    <h3 className="mt-1 font-bold">{item.title}</h3>
                    <p className="text-sm text-[var(--muted)]">{item.place}</p>
                  </div>
                ))}
              </div>
            </article>
  );
}
