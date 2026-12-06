"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, GraduationCap, Globe2, BookOpen, MessageCircle, MapPin } from "lucide-react";

const universities = [
 { name:"University of Delhi",city:"Delhi",type:"Central university",slug:"university-of-delhi" },
 { name:"Jawaharlal Nehru University",city:"New Delhi",type:"Central university",slug:"jawaharlal-nehru-university" },
 { name:"Banaras Hindu University",city:"Varanasi",type:"Central university",slug:"banaras-hindu-university" },
 { name:"Jamia Millia Islamia",city:"New Delhi",type:"Central university",slug:"jamia-millia-islamia" },
 { name:"Amity University Noida",city:"Noida",type:"Private university",slug:"amity-university-noida" },
];
const courses = ["MBA","B.Tech","LLB","BBA","MBBS","M.Sc.","BCA","MA"];
export default function MobilePreview(){
 const [mode,setMode]=useState<"universities"|"courses">("universities");
 const [query,setQuery]=useState("");
 const [focused,setFocused]=useState(false);
 const matches=useMemo(()=>mode==="universities"?universities.filter(u=>(u.name+" "+u.city).toLowerCase().includes(query.toLowerCase())):courses.filter(c=>c.toLowerCase().includes(query.toLowerCase())),[mode,query]);
 return <div className="min-h-screen bg-[#FAFBFD] text-[#142B50]">
  <section className="mx-auto max-w-6xl px-5 pb-14 pt-12 md:pt-20">
   <div className="max-w-2xl">
    <p className="mb-4 text-xs font-semibold uppercase tracking-[.24em] text-[#0878D8]">Your education journey, thoughtfully guided</p>
    <h1 className="text-[clamp(3rem,8vw,6rem)] font-semibold leading-[1.06] tracking-[-.055em]">Navigate<br/><span className="text-[#0878D8]">Your Future.</span></h1>
    <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 md:text-lg">Explore courses and universities in India and abroad, with clear information and personalised admission guidance.</p>
   </div>
   <div className="relative z-10 mt-9 max-w-2xl rounded-[1.6rem] border border-slate-200 bg-white p-4 shadow-[0_18px_65px_rgba(20,43,80,.08)] md:p-6">
    <div className="mb-4 flex gap-2" role="tablist" aria-label="Search type">
     {(["universities","courses"] as const).map(m=><button key={m} role="tab" aria-selected={mode===m} onClick={()=>{setMode(m);setQuery("");setFocused(false)}} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${mode===m?"bg-[#142B50] text-white":"bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{m==="universities"?"Universities":"Courses"}</button>)}
    </div>
    <label htmlFor="ac-search" className="mb-2 block text-sm font-medium">What would you like to explore?</label>
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 focus-within:border-blue-500"><Search className="h-5 w-5 text-[#0878D8]"/><input id="ac-search" autoComplete="off" value={query} onFocus={()=>setFocused(true)} onChange={e=>{setQuery(e.target.value);setFocused(true)}} placeholder={mode==="universities"?"Search university name or city":"Search MBA, B.Tech, LLB..."} className="min-w-0 flex-1 py-4 text-base outline-none"/></div>
    {focused&&query.trim()&&<div className="mt-2 max-h-64 overflow-auto rounded-xl border border-slate-100 bg-white shadow-lg" role="listbox">
     {matches.length===0?<p className="p-4 text-sm text-slate-500">No matches in the sample directory.</p>:matches.slice(0,6).map(item=>{const name=typeof item==="string"?item:item.name;return <Link key={name} href={mode==="universities"?"/admissioncruise-3-preview/universities":"/admissioncruise-3-preview/courses"} className="flex items-center justify-between border-b border-slate-100 px-4 py-3 text-sm hover:bg-blue-50"><span>{name}{typeof item!=="string"&&<span className="block text-xs text-slate-500">{item.city} · {item.type}</span>}</span><ArrowRight className="h-4 w-4"/></Link>})}
    </div>}
    <p className="mt-3 text-xs text-slate-500">Preview suggestions use a small sample directory. Full profiles and verified fees will be connected during development.</p>
   </div>
   <Link href="/admissioncruise-3-preview/counselling" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0878D8] hover:underline"><MessageCircle className="h-4 w-4"/> Speak to an admission expert <ArrowRight className="h-4 w-4"/></Link>
  </section>
  <section id="preview-courses" className="bg-white px-5 py-14"><div className="mx-auto max-w-6xl">
   <div className="mb-7 flex items-end justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#0878D8]">Find your direction</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Explore your next step</h2></div></div>
   <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{[{name:"Undergraduate",desc:"Bachelor's programmes",icon:GraduationCap,url:"/admissioncruise-3-preview/courses"},{name:"Postgraduate",desc:"Master's programmes",icon:BookOpen,url:"/courses"},{name:"Study in India",desc:"Discover universities",icon:MapPin,url:"/admissioncruise-3-preview/universities"},{name:"Study Abroad",desc:"Global opportunities",icon:Globe2,url:"/admissioncruise-3-preview/counselling"}].map(({name,desc,icon:Icon,url})=><Link key={name} href={url} className="group rounded-2xl border border-slate-200 bg-[#FAFBFD] p-5 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"><Icon className="mb-8 h-7 w-7 text-[#0878D8]"/><h3 className="font-semibold">{name}</h3><p className="mt-1 text-xs text-slate-500">{desc}</p><ArrowRight className="mt-5 h-4 w-4 transition group-hover:translate-x-1"/></Link>)}</div>
  </div></section>
  <section id="preview-universities" className="mx-auto max-w-6xl px-5 py-14"><div className="mb-7 flex items-end justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#0878D8]">Discover possibilities</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Explore universities</h2></div><Link href="/admissioncruise-3-preview/universities" className="text-sm font-semibold text-[#0878D8]">View all →</Link></div>
  <div className="grid gap-4 md:grid-cols-3">{universities.slice(0,3).map(u=><Link key={u.name} href="/universities" className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-md"><div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50"><GraduationCap className="text-[#0878D8]"/></div><h3 className="font-semibold">{u.name}</h3><p className="mt-2 text-sm text-slate-500">{u.city} · {u.type}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0878D8]">Explore information <ArrowRight className="h-4 w-4"/></span></Link>)}</div>
  <p className="mt-5 text-xs text-slate-500">University names are informational examples; no official partnership is implied.</p></section>
  <section id="preview-counselling" className="bg-[#142B50] px-5 py-14 text-white"><div className="mx-auto max-w-6xl"><h2 className="max-w-xl text-3xl font-semibold tracking-tight">A clearer path to your next chapter.</h2><p className="mt-3 max-w-lg text-blue-100">Understand your options, eligibility and application process with personalised guidance.</p><Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#142B50]">Get free counselling <ArrowRight className="h-4 w-4"/></Link></div></section>
 </div>;
}