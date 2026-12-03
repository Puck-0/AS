"use client";
import {useState} from "react";import {P} from "@/lib/data";import Card from "@/components/Card";import {T} from "@/lib/i18n";
export default function Projects(){const cats=["All",...Array.from(new Set(P.map(p=>p.cat)))],[f,setF]=useState("All");
return <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-10"><h1 className="display text-[clamp(52px,9vw,140px)]"><T k="projects"/></h1>
<div className="my-10 flex flex-wrap gap-2" role="group">{cats.map(c=><button key={c} aria-pressed={f===c} onClick={()=>setF(c)} className={`border px-4 py-2 text-xs transition duration-300 ${f===c?"border-ti bg-ti text-void":"border-steel text-muted hover:border-ti"}`}>{c}</button>)}</div>
<div className="grid gap-x-8 gap-y-16 md:grid-cols-12">{P.filter(p=>f==="All"||p.cat===f).map((p,i)=><div key={p.slug} className={p.wide?"md:col-span-7":"md:col-span-5"}><div className={i%2?"md:mt-16":""}><Card p={p}/></div></div>)}</div></div>}
