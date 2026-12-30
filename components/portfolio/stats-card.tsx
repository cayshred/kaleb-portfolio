import {
  GraduationCap,
  Trophy,
  Users,
} from "lucide-react";
import { defaultSettings, type SiteSettings } from "./data";
export default function StatsCard({ visible, settings = defaultSettings }: { visible: boolean; settings?: SiteSettings }) {
  return (
            <article className={`${visible ? "" : "hidden"} grid grid-cols-3 items-center gap-3 rounded-3xl border border-[var(--accent)]/35 bg-gradient-to-br from-[var(--grad-1)] via-[var(--grad-2)] to-[var(--grad-3)] p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.35)]`}>
              <div>
                <Trophy className="mx-auto h-9 w-9 text-[var(--heading)]" />
                <p className="mt-3 text-3xl font-black">{settings.statProjects}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Projects Completed
                </p>
              </div>
              <div>
                <Users className="mx-auto h-9 w-9 text-[var(--heading)]" />
                <p className="mt-3 text-3xl font-black">{settings.statYears}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Years Experience
                </p>
              </div>
              <div>
                <GraduationCap className="mx-auto h-9 w-9 text-[var(--heading)]" />
                <p className="mt-3 text-3xl font-black">{settings.statDegree}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">Degree</p>
              </div>
            </article>
  );
}
