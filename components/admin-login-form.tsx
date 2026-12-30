"use client";
import { useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck, Sparkles } from "lucide-react";
function LoginButton(){
 const {pending}=useFormStatus();
 return <button disabled={pending} className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#AE93B5] to-[#7e6396] px-5 py-3.5 font-bold text-white shadow-[0_16px_40px_rgba(174,147,181,0.35)] transition hover:brightness-110 disabled:opacity-60">
  {pending?"Opening dashboard...":"Log in to Dashboard"}<ArrowRight className="h-5 w-5 transition group-hover:translate-x-1"/>
 </button>;
}
export default function AdminLoginForm({action,error}:{action:(fd:FormData)=>Promise<void>;error?:string}){
 const [show,setShow]=useState(false);
 const ref=useRef<HTMLDivElement>(null);
 const move=(e:React.MouseEvent)=>{
   const el=ref.current;if(!el)return;
   const r=el.getBoundingClientRect();
   el.style.setProperty("--mx",`${e.clientX-r.left}px`);
   el.style.setProperty("--my",`${e.clientY-r.top}px`);
 };
 return <main ref={ref} onMouseMove={move} className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b0810] px-4 py-10 text-white">
  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(174,147,181,0.5),transparent_42%),radial-gradient(circle_at_10%_100%,rgba(126,99,150,0.45),transparent_40%)]"/>
  <div className="pointer-events-none absolute inset-0 opacity-70" style={{background:"radial-gradient(520px circle at var(--mx,70%) var(--my,20%),rgba(216,199,222,0.18),transparent 55%)"}}/>
  <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 animate-pulse rounded-full bg-[#AE93B5]/20 blur-3xl"/>
  <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 animate-pulse rounded-full bg-[#7e6396]/30 blur-3xl"/>
  <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#AE93B5]/30 bg-[#17111f]/85 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl lg:grid-cols-[1.05fr_0.95fr]">
   <section className="relative hidden min-h-[620px] overflow-hidden lg:block">
    <div className="absolute inset-0 bg-gradient-to-br from-[#2a1d38] via-[#17111f] to-[#0b0810]"/>
    <div className="absolute -right-24 top-10 h-96 w-96 rounded-full border-[14px] border-[#AE93B5]/35 shadow-[0_0_80px_rgba(174,147,181,0.4)]"/>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/kaleb-real.webp" alt="Kaleb Worku" className="absolute bottom-0 right-0 h-[88%] w-[78%] object-cover object-top [mask-image:linear-gradient(to_left,black_78%,transparent)]"/>
    <div className="relative z-10 p-10">
     <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#AE93B5] text-2xl font-black text-[#17101f]">K</span>
      <div><p className="font-bold">Portfolio Admin</p><p className="text-sm text-white/60">Manage Your Portfolio</p></div></div>
     <h1 className="mt-16 max-w-sm text-5xl font-black leading-tight">Welcome back, <span className="bg-gradient-to-r from-[#d8c7de] to-[#AE93B5] bg-clip-text text-transparent">Kaleb!</span></h1>
     <p className="mt-4 max-w-sm leading-7 text-white/70">Control your name, projects, skills, tech, social links, messages and theme from one beautiful dashboard.</p>
     <div className="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
      <span className="rounded-full border border-[#AE93B5]/40 bg-black/25 px-4 py-2">✦ Full Control</span>
      <span className="rounded-full border border-[#AE93B5]/40 bg-black/25 px-4 py-2">✉ Messages</span>
      <span className="rounded-full border border-[#AE93B5]/40 bg-black/25 px-4 py-2">◐ Themes</span>
     </div>
    </div>
    <p className="absolute bottom-8 left-10 z-10 font-serif text-3xl italic leading-tight">Code.<br/>Build.<br/>Innovate.</p>
   </section>
   <section className="relative p-7 sm:p-10">
    <div className="flex items-center justify-between">
     <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-bold text-emerald-200"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300"/>Portfolio Live</span>
     <Sparkles className="h-6 w-6 text-[#d8c7de]"/>
    </div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/kaleb-real.webp" alt="Kaleb Worku" className="mx-auto mt-7 h-24 w-24 rounded-full border-2 border-[#AE93B5]/60 object-cover object-top shadow-[0_0_40px_rgba(174,147,181,0.45)] lg:hidden"/>
    <h2 className="mt-7 text-4xl font-black">Admin Login</h2>
    <p className="mt-2 text-white/65">Enter your email and password to open your dashboard.</p>
    {error&&<p className="mt-5 rounded-2xl border border-red-400/30 bg-red-500/15 px-4 py-3 text-sm font-medium text-red-200">Wrong email or password. Try again.</p>}
    <form action={action} className="mt-7 space-y-5">
     <label className="block"><span className="mb-2 block text-sm font-semibold">Email</span>
      <span className="relative block"><Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#d8c7de]"/>
      <input name="email" type="email" required autoComplete="email" placeholder="calebworku01@gmail.com" className="w-full rounded-2xl border border-white/15 bg-black/30 py-3.5 pl-12 pr-4 outline-none transition placeholder:text-white/30 focus:border-[#AE93B5] focus:ring-4 focus:ring-[#AE93B5]/20"/></span></label>
     <label className="block"><span className="mb-2 block text-sm font-semibold">Password</span>
      <span className="relative block"><Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#d8c7de]"/>
      <input name="password" type={show?"text":"password"} required autoComplete="current-password" placeholder="Your password" className="w-full rounded-2xl border border-white/15 bg-black/30 py-3.5 pl-12 pr-12 outline-none transition placeholder:text-white/30 focus:border-[#AE93B5] focus:ring-4 focus:ring-[#AE93B5]/20"/>
      <button type="button" onClick={()=>setShow(!show)} aria-label={show?"Hide password":"Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white">{show?<EyeOff className="h-5 w-5"/>:<Eye className="h-5 w-5"/>}</button></span></label>
     <LoginButton/>
    </form>
    <p className="mt-6 flex items-center justify-center gap-2 text-sm text-white/55"><ShieldCheck className="h-5 w-5 text-emerald-300"/>Private admin area. Only you can enter.</p>
    <a href="/" className="mt-4 block text-center text-sm font-semibold text-[#d8c7de] hover:underline">← Back to portfolio</a>
   </section>
  </div>
 </main>;
}
