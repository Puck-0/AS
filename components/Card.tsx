"use client";
import Link from "next/link";import {motion} from "motion/react";import {Project,P} from "@/lib/data";import {Art} from "./Art";import {T} from "@/lib/i18n";
export default function Card({p,cls=""}:{p:Project;cls?:string}){const i=P.indexOf(p);
return <Link href={`/projects/${p.slug}`} className={`group block ${cls}`}>
<motion.div initial={{clipPath:"inset(0 0 100% 0)"}} whileInView={{clipPath:"inset(0 0 0% 0)"}} viewport={{once:true}} transition={{duration:.9,ease:[.2,.7,.2,1]}} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--mx",e.clientX-r.left+"px");e.currentTarget.style.setProperty("--my",e.clientY-r.top+"px")}} className={`relative overflow-hidden border border-ti/15 shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)] ${p.wide?"aspect-[16/10]":"aspect-[4/5]"}`}>
<div className="absolute inset-0 transition duration-[900ms] ease-lux group-hover:scale-[1.05]"><Art i={i}/></div>
<span className="absolute start-3 top-3 bg-void/70 px-2 py-0.5 text-[11px] text-ti"><T k="demo"/></span>
<div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{background:"radial-gradient(340px circle at var(--mx,50%) var(--my,30%),rgba(185,195,207,.18),transparent 60%)"}}/><div className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent opacity-80"/></motion.div>
<h3 className="display mt-4 text-3xl transition group-hover:text-ti">{p.name}</h3><p className="text-sm text-arctic">{p.cat} · {p.tech}</p></Link>}
