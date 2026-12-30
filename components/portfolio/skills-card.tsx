import {
  BarChart3,
} from "lucide-react";
import { skills as defaultSkills } from "./data";
type SkillItem={name:string;level:number};

export default function SkillsCard({ visible, items }: { visible: boolean; items?: SkillItem[] }) {
  const skills = items && items.length ? items : defaultSkills;
  return (
            <article
              id="skills"
              className={`${visible ? "" : "hidden"} rounded-3xl border border-[var(--accent)]/25 bg-[var(--card-bg)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]`}
            >
              <h2 className="flex items-center gap-3 text-2xl font-bold">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent)]/15 text-[var(--accent-text)]">
                  <BarChart3 className="h-5 w-5" />
                </span>
                My Skills
              </h2>

              <div className="mt-7 space-y-5">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                      <span className="font-medium text-[var(--text)]">
                        {skill.name}
                      </span>
                      <span className="text-[var(--accent-text)]">{skill.level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[var(--border-soft)]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#7e6396] via-[var(--accent)] to-[#d8c7de]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>
  );
}
