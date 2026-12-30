"use client";
import { useEffect } from "react";
export default function AdminSectionFilter(){
 useEffect(()=>{
  const apply=()=>{
   const hash=window.location.hash.replace("#","");
   const panels=[...document.querySelectorAll<HTMLElement>("[data-admin-panel]")];
   const showAll=!hash||hash==="dashboard";
   panels.forEach(p=>{
     const show=showAll||p.id===hash||(hash==="settings"&&(p.id==="settings"||p.id==="theme"));
     p.style.display=show?"":"none";
     p.style.width=showAll?"":"100%";
     p.style.minHeight=showAll?"":"calc(100vh - 190px)";
     if(!showAll&&show&&p.tagName==="DETAILS"){(p as HTMLDetailsElement).open=true;}
   });
   document.querySelectorAll<HTMLElement>("[data-admin-row]").forEach(row=>{
     const kids=[...row.querySelectorAll<HTMLElement>("[data-admin-panel]")];
     row.style.display=kids.some(k=>k.style.display!=="none")?"":"none";
     row.style.gridTemplateColumns=showAll?"":"1fr";
   });
   const stats=document.getElementById("admin-stats");
   if(stats)stats.style.display=showAll?"":"none";
   document.querySelectorAll<HTMLElement>("[data-admin-nav]").forEach(a=>{
     const active=(a.getAttribute("href")==="#"+(hash||"dashboard"));
     a.style.background=active?"linear-gradient(to right,rgba(174,147,181,.45),rgba(174,147,181,.15))":"";
     a.style.color=active?"#fff":"";
   });
   if(!showAll)window.scrollTo({top:0,behavior:"smooth"});
  };
  apply();window.addEventListener("hashchange",apply);
  const banner=document.getElementById("saved-banner");
  let timer:number|undefined;
  if(banner){
    timer=window.setTimeout(()=>{
      banner.style.transition="opacity .5s";banner.style.opacity="0";
      window.setTimeout(()=>banner.remove(),550);
      const url=new URL(window.location.href);url.searchParams.delete("saved");
      window.history.replaceState(null,"",url.toString());
    },3000);
  }
  return()=>{window.removeEventListener("hashchange",apply);if(timer)window.clearTimeout(timer);};
 },[]);
 return null;
}
