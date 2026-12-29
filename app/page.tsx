import { ArrowRight, Mail, MapPin, Send } from "lucide-react";
import FadeIn from "@/components/fade-in";
const techStack = [
  "Next.js",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Docker",
  "Git",
  "React Native",
   "Expo",
   "Supabase",
   "SQLite",
  "Vercel",
];

const skills = [
  { name: "Next.js / React", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "Node.js", level: 85 },
  { name: "PostgreSQL", level: 80 },
  { name: "Tailwind CSS", level: 90 },
  { name: "UI/UX Design", level: 85 },
];

const projects = [
  {
    title: "Fitness Tracker App",
    description: "Track workouts & nutrition",
    tags: ["Next.js", "TS", "Tailwind"],
  },
  {
    title: "Expense Tracker",
    description: "Manage your money smartly",
    tags: ["React", "TS", "Prisma"],
  },
  {
    title: "Portfolio Website",
    description: "My personal portfolio",
    tags: ["Next.js", "TS", "Framer"],
  },
];
const services = [
  {
    title: "Web Applications",
    description:
      "Modern, scalable and secure web apps with clean code and great user experience.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Mobile Applications",
    description:
      "Cross-platform mobile apps for Android and iOS from one codebase.",
    tags: ["React Native", "Expo", "TypeScript"],
  },
  {
    title: "Backend APIs",
    description:
      "Server logic, API endpoints and form handling for web and mobile apps.",
    tags: ["Next.js API", "Node.js"],
  },
  {
    title: "Database & Storage",
    description:
      "PostgreSQL with Prisma ORM, Supabase Storage for profile pictures and media, and SQLite for offline food and workout records.",
    tags: ["PostgreSQL", "Prisma", "Supabase", "SQLite"],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050510] text-white">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-[#050510]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-lg font-bold">
            Kaleb Worku
          </a>
          <div className="hidden gap-6 text-sm font-medium text-zinc-300 sm:flex">
            <a href="#home" className="text-fuchsia-400">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>
<FadeIn>
      <section
        id="home"
        className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2"
      >
        <div>
          <p className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-300">
            ● Available for new opportunities
          </p>
          <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-fuchsia-500 via-violet-500 to-sky-400 bg-clip-text text-transparent">
              Kaleb Worku
            </span>{" "}
            👋
          </h1>
          <h2 className="mt-4 text-2xl font-semibold">Full-Stack Developer</h2>
          <p className="mt-4 max-w-xl text-lg text-zinc-400">
            I build modern, scalable and secure web applications with a passion
            for clean code and great user experiences.
          </p>
          <div className="mt-8 flex gap-3">
           <a
           href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-sky-500 px-6 py-3 text-sm font-medium"
>
             View My Projects
                  <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium"
            >
              Contact Me
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="flex h-72 w-72 items-center justify-center rounded-full border-4 border-violet-500/60 bg-gradient-to-br from-violet-600/30 to-sky-500/20 text-6xl font-bold shadow-[0_0_80px_rgba(139,92,246,0.45)]">
            KW
          </div>
        </div>
      </section>
</FadeIn>

<FadeIn>
      <section className="mx-auto max-w-6xl px-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="font-semibold">Tech Stack</h2>
          <p className="text-sm text-zinc-400">Technologies I work with:</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
</FadeIn>

<FadeIn>
      <section id="about" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-bold">About Me</h2>
        <p className="mt-4 max-w-2xl text-zinc-400">
          I&apos;m a Computer Science graduate from Arba Minch University,
          specializing in full-stack development. I love solving real-world
          problems with technology, and I&apos;m always eager to learn new
          things.
        </p>
      </section>
</FadeIn>

<FadeIn>
<section id="services" className="mx-auto max-w-6xl px-6 pb-24">
  <h2 className="text-3xl font-bold">What I Do</h2>
  <div className="mt-8 grid gap-4 sm:grid-cols-2">
    {services.map((service) => (
      <div
        key={service.title}
        className="rounded-2xl border border-white/10 bg-white/5 p-6"
      >
        <h3 className="font-semibold">{service.title}</h3>
        <p className="mt-2 text-sm text-zinc-400">
          {service.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-violet-400/30 px-3 py-1 text-xs text-violet-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
</section>
</FadeIn>

<FadeIn>
      <section id="skills" className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-3xl font-bold">My Skills</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between text-sm">
                <span>{skill.name}</span>
                <span className="text-zinc-400">{skill.level}%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-white/10">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-sky-400"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
</FadeIn>

<FadeIn>
      <section id="projects" className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-3xl font-bold">My Projects</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-violet-400/30 px-3 py-1 text-xs text-violet-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
</FadeIn> 
 
 <FadeIn>
      <section id="experience" className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-3xl font-bold">Experience &amp; Education</h2>
        <div className="mt-8 space-y-6 border-l border-violet-500/40 pl-6">
          <div>
            <p className="text-sm text-zinc-400">2021 – 2025</p>
            <h3 className="font-semibold">BSc in Computer Science</h3>
            <p className="text-sm text-zinc-400">Arba Minch University</p>
          </div>
          <div>
            <p className="text-sm text-zinc-400">2025 – Present</p>
            <h3 className="font-semibold">Full-Stack Developer</h3>
            <p className="text-sm text-zinc-400">Freelance / Office</p>
          </div>
        </div>
      </section>
</FadeIn>

<FadeIn>
      <section id="contact" className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-3xl font-bold">Contact Me</h2>
        <p className="mt-4 text-zinc-400">
          Let&apos;s work together! Feel free to reach out.
        </p>
        <p className="mt-2 flex items-center gap-2 text-zinc-300">
  <Mail className="h-4 w-4 text-violet-400" />
  calebworku01@gmail.com
</p>
<p className="flex items-center gap-2 text-zinc-300">
  <MapPin className="h-4 w-4 text-violet-400" />
  Addis Ababa, Ethiopia
</p>
       <a
  href="mailto:calebworku01@gmail.com"
  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-sky-500 px-6 py-3 text-sm font-medium"
>
  Send Message
  <Send className="h-4 w-4" />
</a>
      </section>
</FadeIn>

      <footer className="border-t border-white/10 py-6 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} Kaleb Worku. All rights reserved.
      </footer>
    </main>
  );
}