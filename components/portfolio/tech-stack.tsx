import { Layers3 } from "lucide-react";
import FadeIn from "@/components/fade-in";
import { defaultTech, techIcons } from "./data";

export default function TechStack({ items = defaultTech }: { items?: {name:string;icon:string;color:string}[] }) {
  const techStack = items.length ? items : defaultTech;
  return (
        <FadeIn>
          <section className="grid overflow-hidden rounded-3xl border border-[var(--accent)]/25 bg-[var(--card-bg)] shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur sm:grid-cols-2 lg:grid-cols-[1.35fr_repeat(10,1fr)]">
            <div className="flex items-center gap-4 border-b border-[var(--accent)]/15 p-5 lg:border-b-0 lg:border-r">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--accent)]/15 text-[var(--accent-text)]">
                <Layers3 className="h-6 w-6" />
              </span>
              <div>
                <h2 className="font-bold">Tech Stack</h2>
                <p className="text-sm text-[var(--muted)]">
                  Technologies I work with:
                </p>
              </div>
            </div>

            {techStack.map((tech) => {
              const Icon = techIcons[tech.icon] || techIcons.nextjs;

              return (
                <div
                  key={tech.name}
                  className="flex min-h-24 flex-col items-center justify-center gap-2 border-b border-r border-[var(--accent)]/10 p-3 text-center last:border-r-0 lg:border-b-0"
                >
                  <Icon
                    aria-label={tech.name}
                    className="h-9 w-9"
                    style={{ color: tech.color }}
                  />
                  <span className="text-xs font-medium text-[var(--muted)]">
                    {tech.name}
                  </span>
                </div>
              );
            })}
          </section>
        </FadeIn>
  );
}
