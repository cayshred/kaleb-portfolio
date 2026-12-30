import { Code2, Database, Globe, Server, Smartphone } from "lucide-react";
import {
  SiDocker,
  SiGit,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTelegramPlane,
} from "react-icons/fa";

export type Theme = "dark" | "light";

export type Section =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "contact";

export const navItems: { label: string; id: Section }[] = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export const techStack = [
  { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "React", icon: SiReact, color: "#61dafb" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
  { name: "Prisma", icon: SiPrisma, color: "currentColor" },
  { name: "Docker", icon: SiDocker, color: "#2496ed" },
  { name: "Git", icon: SiGit, color: "#f05032" },
  { name: "Vercel", icon: SiVercel, color: "currentColor" },
];

export const projects = [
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

export const skills = [
  { name: "Next.js / React", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "Node.js", level: 85 },
  { name: "PostgreSQL", level: 80 },
  { name: "Tailwind CSS", level: 90 },
  { name: "UI/UX Design", level: 85 },
];

export const services = [
  {
    icon: Globe,
    title: "Web Applications",
    description:
      "Modern, scalable and secure web apps with clean code and great user experience.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Cross-platform mobile apps for Android and iOS from one codebase.",
    tags: ["React Native", "Expo", "TypeScript"],
  },
  {
    icon: Server,
    title: "Backend APIs",
    description:
      "Server logic, API endpoints and form handling for web and mobile apps.",
    tags: ["Next.js API", "Node.js"],
  },
  {
    icon: Database,
    title: "Database & Storage",
    description:
      "PostgreSQL with Prisma ORM, Supabase Storage for profile pictures and media, and SQLite for offline food and workout records.",
    tags: ["PostgreSQL", "Prisma", "Supabase", "SQLite"],
  },
];

export const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/cashredd",
    icon: FaInstagram,
  },
  {
    label: "Telegram",
    href: "https://t.me/cayshred",
    icon: FaTelegramPlane,
  },
  {
    label: "GitHub",
    href: "https://github.com/cayshred",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kalebworku",
    icon: FaLinkedinIn,
  },
];

export type SiteSettings = Record<string,string>;
export const defaultSettings: SiteSettings = {
  name:"Kaleb Worku", role:"Full-Stack Developer",
  heroDescription:"I build modern, scalable and secure web applications with a passion for clean code and great user experiences.",
  availability:"Available for new opportunities",
  aboutText:"I'm a Computer Science graduate from Arba Minch University, specializing in full-stack development. I love solving real-world problems with technology, and I'm always eager to learn new things.",
  email:"calebworku01@gmail.com", location:"Addis Ababa, Ethiopia",
  contactIntro:"Let's work together! Feel free to reach out.",
  footerText:"Building a better digital future together",
  statProjects:"3+", statYears:"1+", statDegree:"BSc", primaryButton:"View My Projects", secondaryButton:"Contact Me", aboutTitle:"About Me", accentColor:"#AE93B5",
};
export const techIcons: Record<string,any> = {
  nextjs:SiNextdotjs, typescript:SiTypescript, react:SiReact, tailwind:SiTailwindcss,
  nodejs:SiNodedotjs, postgresql:SiPostgresql, prisma:SiPrisma, docker:SiDocker, git:SiGit, vercel:SiVercel,
};
export const socialIcons: Record<string,any> = {
  instagram:FaInstagram, telegram:FaTelegramPlane, github:FaGithub, linkedin:FaLinkedinIn,
};
export const serviceIcons: Record<string,any> = {
  globe:Globe, smartphone:Smartphone, server:Server, database:Database, code:Code2,
};
export const defaultTech = [
  {name:"Next.js",icon:"nextjs",color:"currentColor"},{name:"TypeScript",icon:"typescript",color:"#3178c6"},
  {name:"React",icon:"react",color:"#61dafb"},{name:"Tailwind CSS",icon:"tailwind",color:"#38bdf8"},
  {name:"Node.js",icon:"nodejs",color:"#5fa04e"},{name:"PostgreSQL",icon:"postgresql",color:"#4169e1"},
  {name:"Prisma",icon:"prisma",color:"currentColor"},{name:"Docker",icon:"docker",color:"#2496ed"},
  {name:"Git",icon:"git",color:"#f05032"},{name:"Vercel",icon:"vercel",color:"currentColor"},
];
export const defaultSocial = [
  {label:"Instagram",href:"https://instagram.com/cashredd",icon:"instagram"},
  {label:"Telegram",href:"https://t.me/cayshred",icon:"telegram"},
  {label:"GitHub",href:"https://github.com/cayshred",icon:"github"},
  {label:"LinkedIn",href:"https://www.linkedin.com/in/kalebworku",icon:"linkedin"},
];
export const defaultServices = services.map(s=>({title:s.title,description:s.description,tags:s.tags,icon:s.title.includes("Mobile")?"smartphone":s.title.includes("Backend")?"server":s.title.includes("Database")?"database":"globe"}));
export const defaultExperience = [
  {period:"2021 – 2025",title:"BSc in Computer Science",place:"Arba Minch University"},
  {period:"2024 – Present",title:"Web Developer",place:"Freelance"},
  {period:"2024 – Present",title:"IS Officer",place:"Commercial Bank of Ethiopia"},
];
