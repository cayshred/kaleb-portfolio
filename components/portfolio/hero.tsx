import {
  ArrowRight,
  Mail,
} from "lucide-react";
import FadeIn from "@/components/fade-in";
import HeroPortrait from "@/components/hero-portrait";
import { defaultSettings, defaultSocial, socialIcons, type Section, type SiteSettings } from "./data";

export default function Hero({ goTo, settings = defaultSettings, social = defaultSocial }: {
  goTo: (section: Section) => void; settings?: SiteSettings;
  social?: {label:string;href:string;icon:string}[];
}) {
  return (
        <FadeIn>
          <section
            id="home"
            className="grid items-center gap-10 pb-8 pt-8 lg:min-h-[620px] lg:grid-cols-[1.05fr_0.95fr] lg:pt-4"
          >
            <div className="max-w-3xl">
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                {settings.availability}
              </p>

              <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-[#7e6396] via-[var(--accent-text)] to-[var(--accent)] bg-clip-text text-transparent">
                  {settings.name}
                </span>{" "}
                👋
              </h1>

              <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
                {settings.role}
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                {settings.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => goTo("projects")}
                  className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[#7e6396] px-7 py-3.5 font-semibold text-white shadow-[0_12px_35px_rgba(174,147,181,0.28)] transition hover:brightness-110"
                >
                  {settings.primaryButton}
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo("contact")}
                  className="flex items-center gap-2 rounded-full border border-[var(--accent)]/45 px-7 py-3.5 font-semibold transition hover:bg-[var(--accent)]/15"
                >
                  <Mail className="h-5 w-5" />
                  {settings.secondaryButton}
                </button>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                {social.map((social) => {
                  const Icon = socialIcons[social.icon] || socialIcons.github;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Kaleb Worku on ${social.label}`}
                      title={social.label}
                      className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--accent)]/30 bg-[var(--surface)] transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#17101f]"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
                <a
                  href={`mailto:${settings.email}`}
                  aria-label="Email Kaleb Worku"
                  title="Email"
                  className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--accent)]/30 bg-[var(--surface)] transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#17101f]"
                >
                  <Mail className="h-5 w-5" />
                </a>
                <span className="mx-1 hidden h-9 w-px bg-[var(--accent)]/30 sm:block" />
                <span className="italic text-[var(--muted)]">Let&apos;s connect!</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[560px]">
              <div className="absolute left-1/2 top-1/2 aspect-square h-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[10px] border-[var(--accent)]/45 shadow-[0_0_70px_rgba(174,147,181,0.35)]" />

              <div className="absolute -left-8 top-16 z-10 hidden -rotate-6 rounded-2xl border border-[var(--accent)]/35 bg-[var(--card-bg)] p-4 font-mono text-[11px] leading-5 text-[var(--accent-text)] shadow-2xl backdrop-blur xl:block">
                <p className="text-[var(--accent)]">const developer = {"{"}</p>
                <p className="pl-4">name: &quot;{settings.name}&quot;,</p>
                <p className="pl-4">
                  stack: [&quot;Next.js&quot;, &quot;React Native&quot;],
                </p>
                <p className="pl-4">focus: &quot;Clean code&quot;</p>
                <p>{"}"};</p>
              </div>

              <div className="absolute -right-4 top-8 z-10 hidden rotate-3 rounded-2xl border border-[var(--accent)]/35 bg-[var(--card-bg)] p-4 font-mono text-[11px] leading-5 text-[var(--accent-text)] shadow-2xl backdrop-blur xl:block">
                <p className="text-[var(--accent)]">function build() {"{"}</p>
                <p className="pl-4">return &quot;Innovate&quot;;</p>
                <p>{"}"}</p>
              </div>

              <div className="relative z-20">
                <HeroPortrait />
              </div>

              <p className="absolute -right-2 bottom-8 z-30 hidden rotate-[-5deg] font-serif text-3xl italic leading-tight text-[var(--text)] xl:block">
                Code.
                <br />
                Build.
                <br />
                Innovate.
              </p>
            </div>
          </section>
        </FadeIn>
  );
}
