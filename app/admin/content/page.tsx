import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import AdminSectionFilter from "@/components/admin-section-filter";
import AdminProfileMenu from "@/components/admin-profile-menu";
import { serviceIcons, socialIcons, techIcons } from "@/components/portfolio/data";
import { Award, BarChart3, BriefcaseBusiness, Code2, Crown, Download, FolderKanban, Globe, Home, Layers3, Mail, Palette, Pencil, RefreshCw, Search, Settings as SettingsIcon, Share2, Star, Trash2, Trophy, UserRound, Users, Wrench, Zap } from "lucide-react";
export const dynamic="force-dynamic";
async function requireAdmin(){const s=await auth();if(!s?.user)redirect("/admin/login");}
function done(){revalidatePath("/admin/content");revalidatePath("/");redirect("/admin/content?saved=1");}
const SETTINGS:[string,string][]=[
["name","Your name"],["role","Job title / role"],["availability","Availability badge"],
["heroDescription","Hero description"],["aboutText","About me text"],["email","Contact email"],
["location","Location"],["contactIntro","Contact intro"],["footerText","Footer text"],
["statProjects","Stat: projects (3+)"],["statYears","Stat: years (1+)"],["statDegree","Stat: degree (BSc)"],
["dashboardProjects","Dashboard: Total Projects (blank = real count)"],["dashboardVisitors","Dashboard: Total Visitors"],["dashboardMessages","Dashboard: Messages (blank = real count)"],["dashboardRating","Dashboard: Average Rating"],["primaryButton","Primary button text"],["secondaryButton","Secondary button text"],["aboutTitle","About title"],["accentColor","Primary color (#AE93B5)"]];
const DEFAULTS:Record<string,string>={name:"Kaleb Worku",role:"Full-Stack Developer",availability:"Available for new opportunities",
heroDescription:"I build modern, scalable and secure web applications with a passion for clean code and great user experiences.",
aboutText:"I'm a Computer Science graduate from Arba Minch University, specializing in full-stack development. I love solving real-world problems with technology, and I'm always eager to learn new things.",
email:"calebworku01@gmail.com",location:"Addis Ababa, Ethiopia",contactIntro:"Let's work together! Feel free to reach out.",
footerText:"Building a better digital future together",statProjects:"3+",statYears:"1+",statDegree:"BSc",dashboardProjects:"",dashboardVisitors:"125K+",dashboardMessages:"",dashboardRating:"4.9",primaryButton:"View My Projects",secondaryButton:"Contact Me",aboutTitle:"About Me",accentColor:"#AE93B5"};
async function seed(){"use server";await requireAdmin();
 for(const [k,v] of Object.entries(DEFAULTS)) await prisma.siteSetting.upsert({where:{key:k},update:{},create:{key:k,value:v}});
 if(await prisma.project.count()===0)await prisma.project.createMany({data:[
  {title:"Fitness Tracker App",description:"Track workouts & nutrition",tags:"Next.js, TS, Tailwind",sortOrder:1},
  {title:"Expense Tracker",description:"Manage your money smartly",tags:"React, TS, Prisma",sortOrder:2},
  {title:"Portfolio Website",description:"My personal portfolio",tags:"Next.js, TS, Framer",sortOrder:3}]});
 if(await prisma.skill.count()===0)await prisma.skill.createMany({data:[
  {name:"Next.js / React",level:95,sortOrder:1},{name:"TypeScript",level:90,sortOrder:2},{name:"Node.js",level:85,sortOrder:3},
  {name:"PostgreSQL",level:80,sortOrder:4},{name:"Tailwind CSS",level:90,sortOrder:5},{name:"UI/UX Design",level:85,sortOrder:6}]});
 if(await prisma.socialLink.count()===0)await prisma.socialLink.createMany({data:[
  {label:"Instagram",href:"https://instagram.com/cashredd",icon:"instagram",sortOrder:1},
  {label:"Telegram",href:"https://t.me/cayshred",icon:"telegram",sortOrder:2},
  {label:"GitHub",href:"https://github.com/cayshred",icon:"github",sortOrder:3},
  {label:"LinkedIn",href:"https://www.linkedin.com/in/kalebworku",icon:"linkedin",sortOrder:4}]});
 if(await prisma.techItem.count()===0)await prisma.techItem.createMany({data:[
  {name:"Next.js",icon:"nextjs",color:"currentColor",sortOrder:1},{name:"TypeScript",icon:"typescript",color:"#3178c6",sortOrder:2},
  {name:"React",icon:"react",color:"#61dafb",sortOrder:3},{name:"Tailwind CSS",icon:"tailwind",color:"#38bdf8",sortOrder:4},
  {name:"Node.js",icon:"nodejs",color:"#5fa04e",sortOrder:5},{name:"PostgreSQL",icon:"postgresql",color:"#4169e1",sortOrder:6},
  {name:"Prisma",icon:"prisma",color:"currentColor",sortOrder:7},{name:"Docker",icon:"docker",color:"#2496ed",sortOrder:8},
  {name:"Git",icon:"git",color:"#f05032",sortOrder:9},{name:"Vercel",icon:"vercel",color:"currentColor",sortOrder:10}]});
 if(await prisma.serviceItem.count()===0)await prisma.serviceItem.createMany({data:[
  {title:"Web Applications",description:"Modern, scalable and secure web apps with clean code and great user experience.",tags:"Next.js, TypeScript, Tailwind CSS",icon:"globe",sortOrder:1},
  {title:"Mobile Applications",description:"Cross-platform mobile apps for Android and iOS from one codebase.",tags:"React Native, Expo, TypeScript",icon:"smartphone",sortOrder:2},
  {title:"Backend APIs",description:"Server logic, API endpoints and form handling for web and mobile apps.",tags:"Next.js API, Node.js",icon:"server",sortOrder:3},
  {title:"Database & Storage",description:"PostgreSQL with Prisma ORM, Supabase Storage for profile pictures and media, and SQLite for offline food and workout records.",tags:"PostgreSQL, Prisma, Supabase, SQLite",icon:"database",sortOrder:4}]});
 if(await prisma.experienceItem.count()===0)await prisma.experienceItem.createMany({data:[
  {period:"2021 – 2025",title:"BSc in Computer Science",place:"Arba Minch University",sortOrder:1},
  {period:"2024 – Present",title:"Web Developer",place:"Freelance",sortOrder:2},
  {period:"2024 – Present",title:"IS Officer",place:"Commercial Bank of Ethiopia",sortOrder:3}]});
 done();}
async function saveSettings(fd:FormData){"use server";await requireAdmin();
 for(const [k] of SETTINGS){if(!fd.has(k))continue;const v=String(fd.get(k)||"").trim();
  await prisma.siteSetting.upsert({where:{key:k},update:{value:v},create:{key:k,value:v}});} done();}
function num(fd:FormData,k:string){return Number(fd.get(k)||0);}
function str(fd:FormData,k:string){return String(fd.get(k)||"").trim();}
async function saveProject(fd:FormData){"use server";await requireAdmin();const id=num(fd,"id");
 const data={title:str(fd,"title"),description:str(fd,"description"),tags:str(fd,"tags"),sortOrder:num(fd,"sortOrder")};
 if(data.title){if(id)await prisma.project.update({where:{id},data});else await prisma.project.create({data});}done();}
async function deleteProject(fd:FormData){"use server";await requireAdmin();await prisma.project.delete({where:{id:num(fd,"id")}});done();}
async function saveSkill(fd:FormData){"use server";await requireAdmin();const id=num(fd,"id");
 const data={name:str(fd,"name"),level:Math.max(0,Math.min(100,num(fd,"level"))),sortOrder:num(fd,"sortOrder")};
 if(data.name){if(id)await prisma.skill.update({where:{id},data});else await prisma.skill.create({data});}done();}
async function deleteSkill(fd:FormData){"use server";await requireAdmin();await prisma.skill.delete({where:{id:num(fd,"id")}});done();}
async function saveSocial(fd:FormData){"use server";await requireAdmin();const id=num(fd,"id");
 const data={label:str(fd,"label"),href:str(fd,"href"),icon:str(fd,"icon"),sortOrder:num(fd,"sortOrder")};
 if(data.label&&data.href){if(id)await prisma.socialLink.update({where:{id},data});else await prisma.socialLink.create({data});}done();}
async function deleteSocial(fd:FormData){"use server";await requireAdmin();await prisma.socialLink.delete({where:{id:num(fd,"id")}});done();}
async function saveTech(fd:FormData){"use server";await requireAdmin();const id=num(fd,"id");
 const data={name:str(fd,"name"),icon:str(fd,"icon"),color:str(fd,"color")||"currentColor",sortOrder:num(fd,"sortOrder")};
 if(data.name){if(id)await prisma.techItem.update({where:{id},data});else await prisma.techItem.create({data});}done();}
async function deleteTech(fd:FormData){"use server";await requireAdmin();await prisma.techItem.delete({where:{id:num(fd,"id")}});done();}
async function saveService(fd:FormData){"use server";await requireAdmin();const id=num(fd,"id");
 const data={title:str(fd,"title"),description:str(fd,"description"),tags:str(fd,"tags"),icon:str(fd,"icon"),sortOrder:num(fd,"sortOrder")};
 if(data.title){if(id)await prisma.serviceItem.update({where:{id},data});else await prisma.serviceItem.create({data});}done();}
async function deleteService(fd:FormData){"use server";await requireAdmin();await prisma.serviceItem.delete({where:{id:num(fd,"id")}});done();}
async function saveExperience(fd:FormData){"use server";await requireAdmin();const id=num(fd,"id");
 const data={period:str(fd,"period"),title:str(fd,"title"),place:str(fd,"place"),sortOrder:num(fd,"sortOrder")};
 if(data.title){if(id)await prisma.experienceItem.update({where:{id},data});else await prisma.experienceItem.create({data});}done();}
async function logout(){"use server";await signOut({redirectTo:"/admin/login"});}
async function toggleMessageRead(fd:FormData){"use server";await requireAdmin();const id=num(fd,"id");const m=await prisma.contactMessage.findUnique({where:{id}});if(m)await prisma.contactMessage.update({where:{id},data:{read:!m.read}});done();}
async function deleteMessage(fd:FormData){"use server";await requireAdmin();await prisma.contactMessage.delete({where:{id:num(fd,"id")}});done();}
async function deleteExperience(fd:FormData){"use server";await requireAdmin();await prisma.experienceItem.delete({where:{id:num(fd,"id")}});done();}
const input="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 outline-none focus:border-[#AE93B5]";
const btn="rounded-lg bg-[#AE93B5] px-4 py-2 text-sm font-semibold text-black hover:opacity-90";
const del="rounded-lg border border-red-400/40 px-3 py-2 text-sm font-semibold text-red-200 hover:bg-red-500/15";
const card="rounded-3xl border border-white/10 bg-white/5 p-5";
const addCard="rounded-3xl border border-dashed border-[#AE93B5]/50 p-5";
function IconSelect({name,options,value}:{name:string;options:string[];value?:string}){
 return <select name={name} defaultValue={value} className={input}>{options.map(o=><option key={o} value={o} className="bg-[#1d1429]">{o}</option>)}</select>;}
export default async function ContentPage({searchParams}:{searchParams:Promise<{saved?:string}>}){
 const saved=(await searchParams).saved;
 await requireAdmin();
 const [projects,skills,settingsRows,social,tech,services,experience,messageCount,unreadCount,messages]=await Promise.all([
  prisma.project.findMany({orderBy:[{sortOrder:"asc"},{id:"asc"}]}),
  prisma.skill.findMany({orderBy:[{sortOrder:"asc"},{id:"asc"}]}),
  prisma.siteSetting.findMany(),
  prisma.socialLink.findMany({orderBy:[{sortOrder:"asc"},{id:"asc"}]}),
  prisma.techItem.findMany({orderBy:[{sortOrder:"asc"},{id:"asc"}]}),
  prisma.serviceItem.findMany({orderBy:[{sortOrder:"asc"},{id:"asc"}]}),
  prisma.experienceItem.findMany({orderBy:[{sortOrder:"asc"},{id:"asc"}]}),
  prisma.contactMessage.count(),prisma.contactMessage.count({where:{read:false}}),prisma.contactMessage.findMany({orderBy:{id:"desc"}})]);
 const settings={...DEFAULTS,...Object.fromEntries(settingsRows.map(s=>[s.key,s.value]))};
 const empty=settingsRows.length===0||social.length===0||tech.length===0||services.length===0||experience.length===0;
 const nav:[string,string,any][]=[["Dashboard","#dashboard",Home],["Hero Section","#hero",Pencil],["About Section","#about",UserRound],["Skills","#skills",BarChart3],["Projects","#projects",FolderKanban],["Experience","#experience",BriefcaseBusiness],["Education","#experience",Award],["Services","#services",Wrench],["Tech Stack","#tech",Layers3],["Social Links","#social",Share2],["Contact Messages","#messages",Mail],["Settings","#settings",SettingsIcon]];
 const panel="rounded-3xl border border-[#AE93B5]/25 bg-[#17111f]/90 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)]";
 const label="mb-1 block text-xs font-medium text-white/60";
 return <main className="min-h-screen bg-[#0b0810] text-white"><AdminSectionFilter/>
  <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-[#AE93B5]/20 bg-[#100b17] p-4 lg:flex">
   <div className="flex items-center gap-3 px-1"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#AE93B5] text-2xl font-black text-[#17101f]">{(settings.name||"K").charAt(0)}</span>
   <div><p className="font-bold leading-tight">Portfolio Admin</p><p className="text-xs text-white/50">Manage Your Portfolio</p></div></div>
   <nav className="mt-7 space-y-1">{nav.map(([t,href,Icon],i)=>
    <a key={t} href={href} data-admin-nav className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium ${i===0?"bg-gradient-to-r from-[#AE93B5]/45 to-[#AE93B5]/15 text-white":"text-white/70 hover:bg-white/5 hover:text-white"}`}>
     <span className="flex items-center gap-3"><Icon className="h-5 w-5 shrink-0"/>{t}</span>{t==="Contact Messages"&&unreadCount>0&&<span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold">{unreadCount}</span>}</a>)}</nav>
   <div className="mt-6 rounded-3xl border border-[#AE93B5]/30 bg-[#AE93B5]/10 p-4 text-center">
    <Crown className="mx-auto h-6 w-6 text-[#d8c7de]"/><p className="font-bold">Pro Plan</p><p className="text-xs text-white/60">Unlimited Customization</p>
    <Link href="/" className="mt-3 block rounded-xl bg-[#AE93B5] px-4 py-2 text-sm font-bold text-black">View Website</Link></div>
   <div className="mt-auto pt-4"><AdminProfileMenu name={settings.name} email={settings.email} signOutAction={logout} placement="bottom"/></div>
  </aside>
  <div id="dashboard" className="px-4 py-5 sm:px-6 lg:ml-60">
   <div className="flex flex-wrap items-center justify-between gap-3">
    <span className="relative w-full max-w-md"><Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/50"/><input placeholder="Search anything..." className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-12 pr-5 outline-none focus:border-[#AE93B5]"/></span>
    <div className="flex items-center gap-2">
     <Link href="/" className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold hover:bg-white/10">View Website ↗</Link>
     <a href="#messages" className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 hover:bg-white/10"><Mail className="h-5 w-5"/>{unreadCount>0&&<span className="absolute -right-1 -top-1 rounded-full bg-red-500 px-1.5 text-xs font-bold">{unreadCount}</span>}</a>
     <AdminProfileMenu name={settings.name} email={settings.email} signOutAction={logout} placement="top"/>
    </div>
   </div>
   <nav className="mt-4 flex gap-2 overflow-x-auto lg:hidden">{nav.map(([t,href,Icon])=>
    <a key={t} href={href} className="flex shrink-0 items-center gap-2 rounded-full border border-[#AE93B5]/40 px-4 py-2 text-sm font-semibold"><Icon className="h-4 w-4"/>{t}</a>)}</nav>
   <div className="relative mt-5 overflow-hidden rounded-3xl p-1">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(174,147,181,0.55),transparent_45%),radial-gradient(circle_at_65%_100%,rgba(126,99,150,0.45),transparent_40%)]"/>
    <div className="relative flex flex-wrap items-start justify-between gap-4 p-4">
     <div><h1 className="text-3xl font-black">👋 Welcome back, <span className="text-[#d8c7de]">{(settings.name||"Kaleb").split(" ")[0]}!</span></h1>
     <p className="mt-1 text-white/70">Manage and customize your portfolio easily.</p></div>
     <span className="rounded-full border border-emerald-400/30 bg-black/30 px-4 py-1.5 text-sm font-semibold text-emerald-200">● Portfolio Live ↗</span>
    </div>
   </div>
   <div id="admin-stats" className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {[[FolderKanban,settings.dashboardProjects||projects.length,"Total Projects"],[Users,settings.dashboardVisitors,"Total Visitors"],[Mail,settings.dashboardMessages||messageCount,"Messages"],[Star,settings.dashboardRating,"Average Rating"]].map(([Icon,value,t]:any[])=>
     <div key={String(t)} className={panel+" flex items-center gap-4"}>
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#AE93B5]/20 text-[#d8c7de]"><Icon className="h-7 w-7"/></span>
      <div><p className="text-3xl font-black leading-none">{value}</p><p className="mt-1 text-sm text-white/60">{t}</p></div></div>)}
   </div>
   {saved&&<div id="saved-banner" className="mt-5 rounded-2xl border border-emerald-400/40 bg-emerald-400/10 px-5 py-4 font-semibold text-emerald-200">✓ Saved — changes are saved and show on your portfolio.</div>}
   {empty&&<form action={seed} className="mt-5 rounded-3xl border border-[#AE93B5]/50 bg-[#AE93B5]/10 p-5">
    <p className="mb-3 text-sm">First time: load all current portfolio content into database.</p>
    <button className={btn}>Load all current content</button></form>}


   <div data-admin-row className="mt-5">
    <details id="messages" data-admin-panel className={panel+" scroll-mt-5"}>
     <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden"><span className="flex items-center gap-2"><Mail className="h-5 w-5"/>Contact Messages {unreadCount>0&&<span className="rounded-full bg-red-500 px-2 py-0.5 text-xs">{unreadCount} new</span>}</span><span className="rounded-lg bg-[#AE93B5]/20 px-3 py-1 text-sm text-[#d8c7de]">▾</span></summary>
     <div className="space-y-3">
      {messages.length===0&&<p className="text-white/60">No messages yet.</p>}
      {messages.map(m=><div key={m.id} className={`rounded-2xl border p-4 ${m.read?"border-white/10 bg-black/25":"border-[#AE93B5]/50 bg-[#AE93B5]/10"}`}>
       <div className="flex flex-wrap items-start justify-between gap-3">
        <div><p className="font-bold">{m.name} {!m.read&&<span className="ml-1 rounded-full bg-[#AE93B5] px-2 py-0.5 text-xs font-bold text-black">NEW</span>}</p>
        <p className="text-sm text-[#d8c7de]">{m.email}</p>
        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-white/80">{m.message}</p></div>
        <div className="flex flex-wrap gap-2">
         <details className="relative">
          <summary className="cursor-pointer list-none rounded-lg bg-[#AE93B5] px-3 py-1.5 text-sm font-semibold text-black [&::-webkit-details-marker]:hidden">Reply ▾</summary>
          <div className="absolute right-0 top-full z-20 mt-2 w-52 overflow-hidden rounded-2xl border border-white/15 bg-[#241a30] shadow-2xl">
           <a target="_blank" rel="noreferrer" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(m.email)}&su=${encodeURIComponent("Re: your message to Kaleb Worku")}`} className="block px-4 py-3 text-sm font-medium hover:bg-white/10">✉️ Gmail</a>
           <a target="_blank" rel="noreferrer" href={`https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(m.email)}&subject=${encodeURIComponent("Re: your message to Kaleb Worku")}`} className="block px-4 py-3 text-sm font-medium hover:bg-white/10">📧 Outlook</a>
           <a target="_blank" rel="noreferrer" href={`https://compose.mail.yahoo.com/?to=${encodeURIComponent(m.email)}&subject=${encodeURIComponent("Re: your message to Kaleb Worku")}`} className="block px-4 py-3 text-sm font-medium hover:bg-white/10">💌 Yahoo Mail</a>
           <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your message to Kaleb Worku")}`} className="block px-4 py-3 text-sm font-medium hover:bg-white/10">📱 Default mail app</a>
          </div>
         </details>
         <form action={toggleMessageRead}><input type="hidden" name="id" value={m.id}/><button className="rounded-lg border border-white/15 px-3 py-1.5 text-sm font-semibold hover:bg-white/10">{m.read?"Mark unread":"Mark read"}</button></form>
         <form action={deleteMessage}><input type="hidden" name="id" value={m.id}/><button className={del}>Delete</button></form>
        </div>
       </div>
      </div>)}
     </div>
    </details>
   </div>
   <div data-admin-row className="mt-5 grid gap-5 xl:grid-cols-[1.25fr_1fr]">
    <details id="hero" data-admin-panel className={panel+" scroll-mt-5"} open>
     <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden"><span>▣ Hero Section Editor</span><span className="rounded-lg bg-[#AE93B5]/20 px-3 py-1 text-sm text-[#d8c7de]">▾</span></summary>
     <div className="mb-4 flex items-center justify-between"></div>
     <div className="grid gap-5 md:grid-cols-2">
      <form action={saveSettings} className="space-y-3">
       <label className="block"><span className={label}>Your Name</span><input name="name" defaultValue={settings.name} className={input}/></label>
       <label className="block"><span className={label}>Tagline</span><input name="role" defaultValue={settings.role} className={input}/></label>
       <label className="block"><span className={label}>Availability</span><input name="availability" defaultValue={settings.availability} className={input}/></label>
       <label className="block"><span className={label}>Description</span><textarea name="heroDescription" defaultValue={settings.heroDescription} rows={3} className={input}/></label>
       <label className="block"><span className={label}>Primary Button Text</span><input name="primaryButton" defaultValue={settings.primaryButton} className={input}/></label>
       <label className="block"><span className={label}>Secondary Button Text</span><input name="secondaryButton" defaultValue={settings.secondaryButton} className={input}/></label>
       <button className={btn+" w-full"}>Save Changes</button>
      </form>
      <div className="relative overflow-hidden rounded-3xl border border-[#AE93B5]/30 bg-gradient-to-br from-[#241a30] via-[#17111f] to-[#0b0810] p-5">
       <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">● {settings.availability}</span>
       <h3 className="mt-4 text-2xl font-black">Hi, I&apos;m <span className="text-[#AE93B5]">{settings.name}</span> 👋</h3>
       <p className="mt-1 font-bold">{settings.role}</p>
       <p className="mt-2 max-w-[65%] text-sm leading-6 text-white/70">{settings.heroDescription}</p>
       <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-[#AE93B5] px-4 py-2 text-sm font-bold text-black">{settings.primaryButton} →</span>
        <span className="rounded-full border border-white/25 px-4 py-2 text-sm font-semibold">✉ {settings.secondaryButton}</span></div>
       {/* eslint-disable-next-line @next/next/no-img-element */}
       <img src="/kaleb-real.webp" alt={settings.name} className="absolute bottom-0 right-0 h-[78%] w-[42%] object-cover object-top [mask-image:linear-gradient(to_left,black_75%,transparent)]"/>
      </div>
     </div>
    </details>

    <details id="projects" data-admin-panel className={panel+" scroll-mt-5"} open>
     <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden"><span>▣ Projects Manager</span><span className="rounded-lg bg-[#AE93B5]/20 px-3 py-1 text-sm text-[#d8c7de]">▾</span></summary>
     <div className="mb-4 flex items-center justify-between">
      <a href="#add-project" className="rounded-lg bg-[#AE93B5] px-3 py-1.5 text-sm font-bold text-black">+ Add Project</a></div>
     <div className="grid gap-3 sm:grid-cols-3">
      {projects.map((pr,i)=><div key={pr.id} className="overflow-hidden rounded-2xl border border-white/10 bg-black/25">
       <div className={`grid h-24 place-items-center bg-gradient-to-br ${i%3===0?"from-[#7e6396] to-[#241a30]":i%3===1?"from-[#d8c7de]/70 to-[#7e6396]":"from-[#2a1d38] to-[#0b0810]"} text-4xl`}>{i%3===0?"📱":i%3===1?"📊":"💻"}</div>
       <div className="p-3"><p className="font-bold leading-snug">{pr.title}</p><p className="mt-1 text-xs text-white/60">{pr.description}</p>
        <div className="mt-3 flex items-center justify-between"><span className="text-xs font-semibold text-[#d8c7de]">● Active</span>
        <details><summary className="cursor-pointer text-sm">✏️</summary>
         <form action={saveProject} className="mt-2 space-y-2">
          <input type="hidden" name="id" value={pr.id}/>
          <input name="title" defaultValue={pr.title} className={input}/>
          <input name="description" defaultValue={pr.description} className={input}/>
          <input name="tags" defaultValue={pr.tags} className={input} placeholder="Tags"/>
          <input name="sortOrder" type="number" defaultValue={pr.sortOrder} className={input}/>
          <button className={btn+" w-full"}>Save</button></form>
         <form action={deleteProject} className="mt-2"><input type="hidden" name="id" value={pr.id}/><button className={del+" w-full"}>Delete</button></form>
        </details></div></div></div>)}
     </div>
     <details id="add-project" className="mt-4"><summary className="cursor-pointer font-semibold text-[#d8c7de]">+ Add new project</summary>
      <form action={saveProject} className="mt-3 grid gap-3 sm:grid-cols-2">
       <input name="title" className={input} placeholder="Title"/><input name="tags" className={input} placeholder="Tags, comma separated"/>
       <input name="description" className={input+" sm:col-span-2"} placeholder="Description"/>
       <input name="sortOrder" type="number" defaultValue={projects.length+1} className={input}/>
       <button className={btn}>Add Project</button></form></details>
    </details>
   </div>

   <div data-admin-row className="mt-5 grid gap-5 xl:grid-cols-[1.25fr_0.8fr_0.95fr]">
    <details id="about" data-admin-panel className={panel+" scroll-mt-5"}>
     <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden"><span>◉ About Section Editor</span><span className="rounded-lg bg-[#AE93B5]/20 px-3 py-1 text-sm text-[#d8c7de]">▾</span></summary>
     
     <div className="grid gap-5 md:grid-cols-2">
      <form action={saveSettings} className="space-y-3">
       <label className="block"><span className={label}>About Title</span><input name="aboutTitle" defaultValue={settings.aboutTitle} className={input}/></label>
       <label className="block"><span className={label}>About Description</span><textarea name="aboutText" defaultValue={settings.aboutText} rows={6} className={input}/></label>
       <button className={btn+" w-full"}>Save Changes</button>
      </form>
      <div className="relative overflow-hidden rounded-3xl border border-[#AE93B5]/30 bg-gradient-to-br from-[#241a30] to-[#0b0810] p-5">
       <h3 className="text-xl font-black">{settings.aboutTitle}</h3>
       <p className="mt-2 max-w-[68%] text-sm leading-6 text-white/70">{settings.aboutText}</p>
       <span className="mt-4 inline-block rounded-full bg-[#AE93B5] px-4 py-2 text-sm font-bold text-black">Learn More →</span>
       {/* eslint-disable-next-line @next/next/no-img-element */}
       <img src="/kaleb-real.webp" alt={settings.name} className="absolute bottom-0 right-0 h-[82%] w-[42%] object-cover object-top [mask-image:linear-gradient(to_left,black_75%,transparent)]"/>
      </div>
     </div>
    </details>

    <details id="skills" data-admin-panel className={panel+" scroll-mt-5"}>
     <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden"><span>▥ Skills Manager</span><span className="rounded-lg bg-[#AE93B5]/20 px-3 py-1 text-sm text-[#d8c7de]">▾</span></summary>
     <div className="mb-4 flex items-center justify-between">
      <a href="#add-skill" className="rounded-lg bg-[#AE93B5] px-3 py-1.5 text-sm font-bold text-black">+ Add Skill</a></div>
     <div className="space-y-3">
      {skills.map(sk=><form key={sk.id} action={saveSkill} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1">
       <input type="hidden" name="id" value={sk.id}/><input type="hidden" name="sortOrder" value={sk.sortOrder}/>
       <input name="name" defaultValue={sk.name} className="bg-transparent text-sm font-medium outline-none"/>
       <span className="flex items-center gap-1 text-sm"><input name="level" type="number" min="0" max="100" defaultValue={sk.level} className="w-14 rounded bg-black/30 px-1 py-0.5 text-right outline-none"/>%
       <button title="Save skill" className="text-[#d8c7de]">✓</button></span>
       <div className="col-span-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[#7e6396] to-[#d8c7de]" style={{width:`${sk.level}%`}}/></div>
      </form>)}
     </div>
     <details id="add-skill" className="mt-4"><summary className="cursor-pointer font-semibold text-[#d8c7de]">+ Add new skill</summary>
      <form action={saveSkill} className="mt-3 space-y-2">
       <input name="name" className={input} placeholder="Skill"/>
       <input name="level" type="number" min="0" max="100" defaultValue="80" className={input}/>
       <input name="sortOrder" type="number" defaultValue={skills.length+1} className={input}/>
       <button className={btn+" w-full"}>Add Skill</button></form></details>
    </details>

    <details id="experience" data-admin-panel className={panel+" scroll-mt-5"}>
     <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden"><span>💼 Experience Manager</span><span className="rounded-lg bg-[#AE93B5]/20 px-3 py-1 text-sm text-[#d8c7de]">▾</span></summary>
     <div className="mb-4 flex items-center justify-between">
      <a href="#add-experience" className="rounded-lg bg-[#AE93B5] px-3 py-1.5 text-sm font-bold text-black">+ Add</a></div>
     <div className="relative ml-2 space-y-6 border-l border-[#AE93B5]/40 pl-6">
      {experience.map(e=><div key={e.id} className="relative">
       <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-[#AE93B5] shadow-[0_0_14px_rgba(174,147,181,0.9)]"/>
       <p className="text-sm font-semibold text-[#d8c7de]">{e.period}</p>
       <p className="font-bold">{e.title}</p><p className="text-sm text-white/60">{e.place}</p>
       <details><summary className="cursor-pointer text-xs text-white/50">Edit</summary>
        <form action={saveExperience} className="mt-2 space-y-2">
         <input type="hidden" name="id" value={e.id}/>
         <input name="period" defaultValue={e.period} className={input}/>
         <input name="title" defaultValue={e.title} className={input}/>
         <input name="place" defaultValue={e.place} className={input}/>
         <input name="sortOrder" type="number" defaultValue={e.sortOrder} className={input}/>
         <button className={btn+" w-full"}>Save</button></form>
        <form action={deleteExperience} className="mt-2"><input type="hidden" name="id" value={e.id}/><button className={del+" w-full"}>Delete</button></form>
       </details></div>)}
     </div>
     <details id="add-experience" className="mt-4"><summary className="cursor-pointer font-semibold text-[#d8c7de]">+ Add experience</summary>
      <form action={saveExperience} className="mt-3 space-y-2">
       <input name="period" className={input} placeholder="2024 – Present"/>
       <input name="title" className={input} placeholder="Title"/>
       <input name="place" className={input} placeholder="Company / school"/>
       <input name="sortOrder" type="number" defaultValue={experience.length+1} className={input}/>
       <button className={btn+" w-full"}>Add Experience</button></form></details>
    </details>
   </div>

   <div data-admin-row className="mt-5 grid gap-5 xl:grid-cols-3">
    <details id="settings" data-admin-panel className={panel+" scroll-mt-5"}>
     <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden"><span className="flex items-center gap-2"><SettingsIcon className="h-5 w-5"/>Settings</span><span className="rounded-lg bg-[#AE93B5]/20 px-3 py-1 text-sm text-[#d8c7de]">▾</span></summary>
     
     <div className="mb-4 flex flex-wrap gap-1 text-sm font-medium">
      <span className="rounded-lg bg-[#AE93B5] px-3 py-1.5 font-bold text-black">General</span>
      <a href="#hero" className="rounded-lg px-3 py-1.5 text-white/70 hover:bg-white/5">SEO</a>
      <a href="#social" className="rounded-lg px-3 py-1.5 text-white/70 hover:bg-white/5">Social Links</a>
      <a href="#theme" className="rounded-lg px-3 py-1.5 text-white/70 hover:bg-white/5">Appearance</a>
      <a href="#dashboard" className="rounded-lg px-3 py-1.5 text-white/70 hover:bg-white/5">Advanced</a>
     </div>
     <form action={saveSettings} className="space-y-3">
      {[["email","Contact email"],["location","Location"],["contactIntro","Contact intro"],["footerText","Footer text"],
        ["dashboardProjects","Dashboard projects (blank = real)"],["dashboardVisitors","Dashboard visitors"],
        ["dashboardMessages","Dashboard messages (blank = real)"],["dashboardRating","Dashboard rating"],
        ["statProjects","Site stat projects"],["statYears","Site stat years"],["statDegree","Site stat degree"]].map(([k,t])=>
       <label key={k} className="block"><span className={label}>{t}</span><input name={k} defaultValue={settings[k]} className={input}/></label>)}
      <button className={btn+" w-full"}>Save Settings</button>
     </form>
    </details>
    <details id="theme" data-admin-panel className={panel+" scroll-mt-5"}>
     <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden"><span className="flex items-center gap-2"><Palette className="h-5 w-5"/>Theme Customization</span><span className="rounded-lg bg-[#AE93B5]/20 px-3 py-1 text-sm text-[#d8c7de]">▾</span></summary>
     <form action={saveSettings} className="space-y-3">
      <label className="block"><span className={label}>Primary Color</span>
       <span className="flex items-center gap-3"><input name="accentColor" defaultValue={settings.accentColor} className={input}/>
       <span className="h-10 w-14 shrink-0 rounded-xl border border-white/20" style={{background:settings.accentColor}}/></span></label>
      <div className="flex flex-wrap gap-2">{["#AE93B5","#7c5cff","#ff6b9d","#38bdf8","#34d399","#fb923c"].map(c=>
       <label key={c} title={c} className="cursor-pointer"><input type="radio" name="accentColor" value={c} defaultChecked={settings.accentColor===c} className="peer sr-only"/>
       <span className="block h-8 w-8 rounded-full border-2 border-white/20 peer-checked:border-white peer-checked:ring-2 peer-checked:ring-white/60" style={{background:c}}/></label>)}</div>
      <p className="text-xs text-white/50">Pick a colour, Save Theme, refresh portfolio — buttons, links and highlights change.</p>
      <button className={btn+" w-full"}>Save Theme</button>
     </form>
     <div className="mt-4 h-24 rounded-2xl bg-gradient-to-br from-[#7e6396] via-[#AE93B5] to-[#241a30]"/>
    </details>
    <details id="quick" data-admin-panel className={panel}>
     <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden"><span className="flex items-center gap-2"><Zap className="h-5 w-5"/>Quick Actions</span><span className="rounded-lg bg-[#AE93B5]/20 px-3 py-1 text-sm text-[#d8c7de]">▾</span></summary>
     <div className="grid gap-3 sm:grid-cols-2">
      <Link href="/" className="flex items-center justify-center gap-2 rounded-2xl bg-[#AE93B5]/25 px-4 py-4 text-sm font-bold hover:bg-[#AE93B5]/40"><Globe className="h-5 w-5"/>View Website</Link>
      <a href="/api/admin/export" className="flex items-center justify-center gap-2 rounded-2xl bg-[#AE93B5]/25 px-4 py-4 text-sm font-bold hover:bg-[#AE93B5]/40"><Download className="h-5 w-5"/>Export Data</a>
      <a href="/api/admin/export" className="flex items-center justify-center gap-2 rounded-2xl bg-[#AE93B5]/25 px-4 py-4 text-sm font-bold hover:bg-[#AE93B5]/40"><FolderKanban className="h-5 w-5"/>Backup</a>
      <a href="/admin/content" className="flex items-center justify-center gap-2 rounded-2xl bg-[#AE93B5]/25 px-4 py-4 text-sm font-bold hover:bg-[#AE93B5]/40"><RefreshCw className="h-5 w-5"/>Clear Cache</a>
     </div>
    </details>
   </div>

   <div data-admin-row className="mt-5 grid gap-5 xl:grid-cols-3">
    <details id="social" data-admin-panel className={panel+" scroll-mt-5"}>
     <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden"><span>Social Links</span><span className="rounded-lg bg-[#AE93B5]/20 px-3 py-1 text-sm text-[#d8c7de]">▾</span></summary>
     
     <div className="space-y-3">
      {social.map(so=>{const Icon=socialIcons[so.icon]||Share2;return <div key={so.id} className="rounded-2xl border border-white/10 bg-black/25 p-3">
       <p className="flex items-center gap-2 font-bold capitalize"><Icon className="h-5 w-5 text-[#d8c7de]"/>{so.label}</p><p className="truncate text-xs text-white/50">{so.href}</p>
       <details><summary className="cursor-pointer text-xs text-[#d8c7de]">Edit</summary>
        <form action={saveSocial} className="mt-2 space-y-2">
         <input type="hidden" name="id" value={so.id}/>
         <input name="label" defaultValue={so.label} className={input}/>
         <IconSelect name="icon" value={so.icon} options={["instagram","telegram","github","linkedin"]}/>
         <input name="href" defaultValue={so.href} className={input}/>
         <input name="sortOrder" type="number" defaultValue={so.sortOrder} className={input}/>
         <button className={btn+" w-full"}>Save</button></form>
        <form action={deleteSocial} className="mt-2"><input type="hidden" name="id" value={so.id}/><button className={del+" w-full"}>Delete</button></form>
       </details></div>;})}
     </div>
     <details className="mt-4"><summary className="cursor-pointer font-semibold text-[#d8c7de]">+ Add social link</summary>
      <form action={saveSocial} className="mt-3 space-y-2">
       <input name="label" className={input} placeholder="Label"/>
       <IconSelect name="icon" options={["instagram","telegram","github","linkedin"]}/>
       <input name="href" className={input} placeholder="https://..."/>
       <input name="sortOrder" type="number" defaultValue={social.length+1} className={input}/>
       <button className={btn+" w-full"}>Add Link</button></form></details>
    </details>
    <details id="tech" data-admin-panel className={panel+" scroll-mt-5"}>
     <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden"><span>Tech Stack</span><span className="rounded-lg bg-[#AE93B5]/20 px-3 py-1 text-sm text-[#d8c7de]">▾</span></summary>
     
     <div className="space-y-3">
      {tech.map(t=>{const Icon=techIcons[t.icon]||Code2;return <div key={t.id} className="rounded-2xl border border-white/10 bg-black/25 p-3">
       <p className="flex items-center gap-2 font-bold"><Icon className="h-5 w-5" style={{color:t.color}}/>{t.name}</p><p className="text-xs text-white/50">{t.icon} · {t.color}</p>
       <details><summary className="cursor-pointer text-xs text-[#d8c7de]">Edit</summary>
        <form action={saveTech} className="mt-2 space-y-2">
         <input type="hidden" name="id" value={t.id}/>
         <input name="name" defaultValue={t.name} className={input}/>
         <IconSelect name="icon" value={t.icon} options={["nextjs","typescript","react","tailwind","nodejs","postgresql","prisma","docker","git","vercel"]}/>
         <input name="color" defaultValue={t.color} className={input}/>
         <input name="sortOrder" type="number" defaultValue={t.sortOrder} className={input}/>
         <button className={btn+" w-full"}>Save</button></form>
        <form action={deleteTech} className="mt-2"><input type="hidden" name="id" value={t.id}/><button className={del+" w-full"}>Delete</button></form>
       </details></div>;})}
     </div>
     <details className="mt-4"><summary className="cursor-pointer font-semibold text-[#d8c7de]">+ Add tech</summary>
      <form action={saveTech} className="mt-3 space-y-2">
       <input name="name" className={input} placeholder="Name"/>
       <IconSelect name="icon" options={["nextjs","typescript","react","tailwind","nodejs","postgresql","prisma","docker","git","vercel"]}/>
       <input name="color" defaultValue="currentColor" className={input}/>
       <input name="sortOrder" type="number" defaultValue={tech.length+1} className={input}/>
       <button className={btn+" w-full"}>Add Tech</button></form></details>
    </details>
    <details id="services" data-admin-panel className={panel+" scroll-mt-5"}>
     <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden"><span>Services</span><span className="rounded-lg bg-[#AE93B5]/20 px-3 py-1 text-sm text-[#d8c7de]">▾</span></summary>
     
     <div className="space-y-3">
      {services.map(sv=>{const Icon=serviceIcons[sv.icon]||Wrench;return <div key={sv.id} className="rounded-2xl border border-white/10 bg-black/25 p-3">
       <p className="flex items-center gap-2 font-bold"><Icon className="h-5 w-5 text-[#d8c7de]"/>{sv.title}</p><p className="text-xs leading-5 text-white/50">{sv.description}</p>
       <details><summary className="cursor-pointer text-xs text-[#d8c7de]">Edit</summary>
        <form action={saveService} className="mt-2 space-y-2">
         <input type="hidden" name="id" value={sv.id}/>
         <input name="title" defaultValue={sv.title} className={input}/>
         <IconSelect name="icon" value={sv.icon} options={["globe","smartphone","server","database","code"]}/>
         <textarea name="description" defaultValue={sv.description} rows={3} className={input}/>
         <input name="tags" defaultValue={sv.tags} className={input}/>
         <input name="sortOrder" type="number" defaultValue={sv.sortOrder} className={input}/>
         <button className={btn+" w-full"}>Save</button></form>
        <form action={deleteService} className="mt-2"><input type="hidden" name="id" value={sv.id}/><button className={del+" w-full"}>Delete</button></form>
       </details></div>;})}
     </div>
     <details className="mt-4"><summary className="cursor-pointer font-semibold text-[#d8c7de]">+ Add service</summary>
      <form action={saveService} className="mt-3 space-y-2">
       <input name="title" className={input} placeholder="Title"/>
       <IconSelect name="icon" options={["globe","smartphone","server","database","code"]}/>
       <textarea name="description" rows={3} className={input} placeholder="Description"/>
       <input name="tags" className={input} placeholder="Tags"/>
       <input name="sortOrder" type="number" defaultValue={services.length+1} className={input}/>
       <button className={btn+" w-full"}>Add Service</button></form></details>
    </details>
   </div>
   <div className="pb-8"/>
  </div>
 </main>;
}
