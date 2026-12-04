"use client";
import Link from "next/link";import {notFound} from "next/navigation";
import {P} from "@/lib/data";import {Art} from "@/components/Art";import Card from "@/components/Card";import {T} from "@/lib/i18n";import {Reveal} from "@/components/Reveal";
export default function Case({slug}:{slug:string}){const p=P.find(x=>x.slug===slug);if(!p)notFound();const i=P.indexOf(p);
return <div className="mx-auto max-w-[1280px] px-5 pb-32 pt-16 md:px-10"><Link href="/projects" className="text-sm text-muted transition hover:text-ti"><span className="arrow" aria-hidden>←</span> <T k="projects"/></Link>
<h1 className="display mt-8 text-[clamp(60px,12vw,190px)]">{p.name}</h1><p className="text-arctic">{p.cat} · {p.tech} · <T k="demo"/></p>
<div className="group relative my-14 aspect-[16/9] overflow-hidden border border-ti/15"><div className="absolute inset-0 scale-[1.15]"><Art i={i}/></div></div>
<div className="grid gap-12 md:grid-cols-2">{["ov","ch","so","ft"].map((k,n)=><Reveal key={k} d={n*.06}><div className="border-t border-ti/15 pt-6"><span className="idx">0{n+1}</span><h2 className="display mt-4 text-4xl"><T k={k}/></h2><p className="mt-3 text-muted"><T k="dp"/></p></div></Reveal>)}</div>
<h2 className="display mb-8 mt-28 text-4xl"><T k="gal"/></h2><div className="grid gap-5 md:grid-cols-3">{[1,2,3].map(n=><div key={n} className="group relative aspect-[4/5] overflow-hidden border border-ti/15"><Art i={i+n}/></div>)}</div>
<div className="mt-20 grid gap-8 md:grid-cols-2"><div><h2 className="display text-4xl"><T k="tc"/></h2><p className="mt-3 text-muted">{p.tech}</p></div><div><p className="text-muted"><T k="nolive"/></p></div></div>
<h2 className="display mb-8 mt-28 text-5xl"><T k="rel"/></h2><div className="grid gap-8 md:grid-cols-3">{P.filter(x=>x!==p).slice(0,3).map(x=><Card key={x.slug} p={x}/>)}</div></div>}
