import FadeIn from "@/components/fade-in";
import { defaultServices, serviceIcons } from "./data";

export default function Services({ items = defaultServices }: { items?: {title:string;description:string;tags:string[];icon:string}[] }) {
  const services = items.length ? items : defaultServices;
  return (
        <FadeIn>
          <section id="services" className="mt-14">
            <div className="mb-7 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                Services
              </p>
              <h2 className="mt-2 text-4xl font-black">What I Do</h2>
              <p className="mx-auto mt-3 max-w-2xl text-[var(--muted)]">
                Web, mobile, backend and database work for real products.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => {
                const Icon = serviceIcons[service.icon] || serviceIcons.code;

                return (
                  <article
                    key={service.title}
                    className="rounded-3xl border border-[var(--accent)]/25 bg-[var(--card-bg)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)] transition hover:-translate-y-1 hover:border-[var(--accent)]/60"
                  >
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--accent)]/15 text-[var(--heading)]">
                      <Icon className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
                    <p className="mt-3 leading-7 text-[var(--muted)]">
                      {service.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--accent)]/30 px-3 py-1 text-xs font-medium text-[var(--heading)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </FadeIn>
  );
}
