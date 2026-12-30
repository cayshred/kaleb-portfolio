import {
  ArrowRight,
  ArrowUpRight,
  FolderKanban,
} from "lucide-react";
import { projects, type Section } from "./data";

export default function ProjectsCard({ visible, goTo }: { visible: boolean; goTo: (section: Section) => void }) {
  return (
            <article
              id="projects"
              className={`${visible ? "" : "hidden"} rounded-3xl border border-[#ae93b5]/25 bg-[var(--card-bg)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]`}
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="flex items-center gap-3 text-2xl font-bold">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#ae93b5]/15 text-[var(--accent-text)]">
                    <FolderKanban className="h-5 w-5" />
                  </span>
                  My Projects
                </h2>
                <button
                  type="button"
                  onClick={() => goTo("projects")}
                  className="flex items-center gap-1 text-sm font-medium text-[var(--accent-text)] hover:text-[var(--text)]"
                >
                  View All
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {projects.map((project, index) => (
                  <div
                    key={project.title}
                    className="overflow-hidden rounded-2xl border border-[#ae93b5]/20 bg-[#100b17]"
                  >
                    <div className="relative h-32 overflow-hidden bg-gradient-to-br from-[var(--grad-1)] via-[#17111f] to-[#0b0810]">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(174,147,181,0.45),transparent_45%)]" />

                      {index === 0 && (
                        <div className="absolute bottom-0 left-1/2 h-28 w-16 -translate-x-1/2 rounded-t-[1.4rem] border border-[#d8c7de]/50 bg-[var(--code)] p-2 shadow-2xl">
                          <div className="mx-auto mb-2 h-1 w-7 rounded bg-white/30" />
                          <p className="text-center text-[10px] font-bold text-[var(--heading)]">
                            8,432
                          </p>
                          <p className="text-center text-[8px] text-[var(--muted)]">
                            steps
                          </p>
                          <div className="mx-auto mt-2 h-9 w-9 rounded-full border-4 border-[#ae93b5] border-t-transparent" />
                        </div>
                      )}

                      {index === 1 && (
                        <div className="absolute inset-x-4 bottom-4 top-5 rounded-xl border border-[#d8c7de]/35 bg-[#f5f0f7] p-3 shadow-2xl">
                          <div className="mb-3 h-2 w-1/2 rounded bg-[#ae93b5]" />
                          <div className="flex h-14 items-end gap-2">
                            <span
                              className="w-4 rounded-t bg-[#c9bdd1]"
                              style={{ height: "35%" }}
                            />
                            <span
                              className="w-4 rounded-t bg-[#ae93b5]"
                              style={{ height: "65%" }}
                            />
                            <span
                              className="w-4 rounded-t bg-[#7e6396]"
                              style={{ height: "50%" }}
                            />
                            <span
                              className="w-4 rounded-t bg-[#ae93b5]"
                              style={{ height: "90%" }}
                            />
                            <span
                              className="w-4 rounded-t bg-[#d8c7de]"
                              style={{ height: "72%" }}
                            />
                          </div>
                        </div>
                      )}

                      {index === 2 && (
                        <div className="absolute inset-x-4 bottom-4 top-5 overflow-hidden rounded-xl border border-[#d8c7de]/35 bg-[var(--code)] p-3 shadow-2xl">
                          <p className="text-[10px] font-bold">
                            Hi, I&apos;m{" "}
                            <span className="text-[#ae93b5]">Kaleb Worku</span>
                          </p>
                          <p className="mt-1 text-[8px] text-[var(--muted)]">
                            Full-Stack Developer
                          </p>
                          <div className="absolute bottom-2 right-3 h-14 w-10 rounded-t-full bg-gradient-to-b from-[#d8c7de] to-[#7e6396]" />
                          <div className="mt-3 h-5 w-16 rounded-full bg-[#ae93b5]" />
                        </div>
                      )}
                    </div>

                    <div className="p-4">
                      <h3 className="font-bold leading-snug">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        {project.description}
                      </p>

                      <div className="mt-4 flex items-end justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-[#ae93b5]/30 px-2 py-1 text-[11px] font-medium text-[var(--heading)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--accent-text)]" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
  );
}
