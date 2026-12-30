import {
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import ContactForm from "@/components/contact-form";
import { defaultSettings, defaultSocial, socialIcons, type SiteSettings, type Theme } from "./data";

export default function ContactCard({ visible, theme, settings = defaultSettings, social = defaultSocial }: { visible: boolean; theme: Theme; settings?: SiteSettings; social?: {label:string;href:string;icon:string}[] }) {
  return (
            <article
              id="contact"
              className={`${visible ? "" : "hidden"} relative overflow-hidden rounded-3xl border border-[var(--accent)]/25 bg-[var(--card-bg)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]`}
            >
              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[var(--accent)]/20 blur-3xl" />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="flex items-center gap-3 text-2xl font-bold">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent)]/15 text-[var(--accent-text)]">
                        <Send className="h-5 w-5" />
                      </span>
                      Contact Me
                    </h2>
                    <p className="mt-3 text-[var(--muted)]">
                      {settings.contactIntro}
                    </p>
                  </div>

                  <div className="relative hidden h-24 w-32 shrink-0 sm:block">
                    <div className="absolute inset-x-2 top-5 h-16 rotate-[-5deg] rounded-2xl bg-gradient-to-br from-[#d8c7de] to-[#7e6396] shadow-[0_18px_40px_rgba(174,147,181,0.35)]" />
                    <div className="absolute left-1/2 top-2 h-20 w-24 -translate-x-1/2 rotate-[8deg] rounded-b-[2rem] border-b-4 border-r-4 border-[var(--accent)]/60" />
                    <Mail className="absolute left-1/2 top-9 h-9 w-9 -translate-x-1/2 text-[#17101f]" />
                  </div>
                </div>

                <div className="mt-5 space-y-3 text-[var(--text)]">
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-3 hover:text-[var(--text)]"
                  >
                    <Mail className="h-5 w-5 text-[var(--accent)]" />
                    {settings.email}
                  </a>
                  <p className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-[var(--accent)]" />
                    {settings.location}
                  </p>
                </div>

                <div className="mt-6">
                  <div
                    className={
                      theme === "light"
                        ? "[&_input]:bg-white [&_input]:text-[#241a30] [&_textarea]:bg-white [&_textarea]:text-[#241a30] [&_label]:text-[#241a30]"
                        : ""
                    }
                  >
                    <ContactForm />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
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
                        className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--accent)]/30 bg-[var(--surface)] transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#17101f]"
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    );
                  })}
                  <a
                    href={`mailto:${settings.email}`}
                    aria-label="Email Kaleb Worku"
                    title="Email"
                    className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--accent)]/30 bg-[var(--surface)] transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#17101f]"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </article>
  );
}
