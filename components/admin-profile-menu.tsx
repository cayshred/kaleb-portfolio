"use client";
import { useEffect, useRef, useState } from "react";
import { Download, Globe, Home, LogOut, Mail, Moon, Settings, Sun } from "lucide-react";
export default function AdminProfileMenu({name,email,signOutAction,placement}:{name:string;email:string;signOutAction:()=>Promise<void>;placement:"top"|"bottom"}){
 const [open,setOpen]=useState(false);
 const [light,setLight]=useState(false);
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
   const saved=window.localStorage.getItem("kaleb-admin-theme");
   if(saved==="light"){setLight(true);document.documentElement.classList.add("admin-light");}
   const close=(e:MouseEvent)=>{if(ref.current&&!ref.current.contains(e.target as Node))setOpen(false);};
   document.addEventListener("mousedown",close);
   return()=>document.removeEventListener("mousedown",close);
 },[]);
 const toggleTheme=()=>{
   const next=!light;setLight(next);
   document.documentElement.classList.toggle("admin-light",next);
   window.localStorage.setItem("kaleb-admin-theme",next?"light":"dark");
 };
 const item="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-medium hover:bg-white/10";
 return <div ref={ref} className="relative">
  <style>{`
   html.admin-light main{background:#f6f1f8!important;color:#241a30!important}
   html.admin-light main aside{background:#fff!important;border-color:rgba(174,147,181,.35)!important}
   html.admin-light main details,html.admin-light main [class*="bg-[#17111f]"]{background:rgba(255,255,255,.94)!important;color:#241a30!important}
   html.admin-light main .text-white{color:#241a30!important}
   html.admin-light main [class*="text-white/"]{color:#5d4c6b!important}
   html.admin-light main input,html.admin-light main textarea,html.admin-light main select{background:#fff!important;color:#241a30!important;border-color:rgba(36,26,48,.18)!important}
  `}</style>
  <button type="button" onClick={()=>setOpen(!open)} className={placement==="bottom"?"flex w-full items-center gap-3 rounded-2xl px-1 py-1 text-left hover:bg-white/5":"block"} aria-label="Profile menu">
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src="/kaleb-real.webp" alt={name} className="h-11 w-11 shrink-0 rounded-full object-cover object-top"/>
   {placement==="bottom"&&<span><span className="block text-sm font-bold">{name}</span><span className="block text-xs opacity-60">Admin</span><span className="block text-xs font-semibold text-emerald-400">● Online</span></span>}
  </button>
  {open&&<div className={`absolute z-50 w-64 overflow-hidden rounded-3xl border border-[#AE93B5]/35 bg-[#241a30] text-white shadow-2xl ${placement==="bottom"?"bottom-full left-0 mb-2":"right-0 top-full mt-2"}`}>
   <div className="border-b border-white/10 px-4 py-3"><p className="font-bold">{name}</p><p className="truncate text-xs text-white/60">{email}</p></div>
   <a href="#dashboard" onClick={()=>setOpen(false)} className={item}><Home className="h-5 w-5"/>Dashboard</a>
   <a href="/" className={item}><Globe className="h-5 w-5"/>View Website</a>
   <a href="#messages" onClick={()=>setOpen(false)} className={item}><Mail className="h-5 w-5"/>Contact Messages</a>
   <a href="#settings" onClick={()=>setOpen(false)} className={item}><Settings className="h-5 w-5"/>Settings</a>
   <a href="/api/admin/export" className={item}><Download className="h-5 w-5"/>Export Messages</a>
   <button type="button" onClick={toggleTheme} className={item}>{light?<Moon className="h-5 w-5"/>:<Sun className="h-5 w-5"/>}{light?"Dark Mode":"Light Mode"}</button>
   <form action={signOutAction} className="border-t border-white/10">
    <button className={item+" text-red-200"}><LogOut className="h-5 w-5"/>Logout</button>
   </form>
  </div>}
 </div>;
}
