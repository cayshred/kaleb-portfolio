import { Database, Globe, Server, Smartphone } from "lucide-react";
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
