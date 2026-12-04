"use client";
import Link from "next/link";import {notFound} from "next/navigation";
import {P} from "@/lib/data";import ProjectVisual from "@/components/ProjectVisual";import Card from "@/components/Card";import {T,useTx} from "@/lib/i18n";import {Reveal} from "@/components/Reveal";
export default function Case({slug}:{slug:string}){const t=useTx(),p=P.find(x=>x.slug===slug);if(!p)notFound();const rel=P.filter(x=>x!==p).slice(0,3);
return <div className="mx-auto max-w-[1280px] px-5 pb-32 pt-16 md:px-10"><Link href="/projects" className="text-sm text-muted transition hover:text-ti"><span className="arrow" aria-hidden>←</span> <T k="projects"/></Link>
<h1 className="display mt-8 text-[clamp(60px,12vw,190px)]">{p.name}</h1><p className="lead mt-4 text-warm/85"><T k={p.slug+"_tag"}/></p><p className="mt-4 text-sm text-arctic"><T k={"c_"+p.cat}/> · <T k={p.slug+"_badge"}/></p>
<div className="relative my-14 aspect-[16/9] overflow-hidden border border-ti/15"><ProjectVisual p={p}/></div>
<div className="grid gap-12 md:grid-cols-3">{(["ov","ch","so"] as const).map((k,n)=><Reveal key={k} d={n*.06}><div className="border-t border-ti/15 pt-6"><span className="idx">0{n+1}</span><h2 className="display mt-4 text-4xl"><T k={k}/></h2><p className="mt-3 text-muted"><T k={p.slug+"_"+k}/></p></div></Reveal>)}</div>
<h2 className="display mb-8 mt-28 text-4xl"><T k="ft"/></h2><ul>{Array.from({length:p.features},(_,i)=><Reveal key={i}><li className="grid gap-3 border-t border-ti/10 py-5 md:grid-cols-[1fr_11fr]"><span className="idx">0{i+1}</span><p className="text-warm/85"><T k={`${p.slug}_f${i+1}`}/></p></li></Reveal>)}</ul>
<div className="hair mt-20 grid gap-10 pt-12 md:grid-cols-2"><div><h2 className="display text-4xl"><T k="tc"/></h2><ul className="mt-6 flex flex-wrap gap-2">{p.stack.map(x=><li key={x} className="border border-ti/15 px-3 py-1.5 font-mono text-xs text-muted">{x}</li>)}</ul></div>
<div><p className="text-muted"><T k={p.slug+"_status"}/></p>{p.link?<a href={p.link} target="_blank" rel="noopener noreferrer" className="btn mt-6">{t("lp")}</a>:<p className="mt-4 text-sm text-muted"><T k="nolive"/></p>}</div></div>
{rel.length>0&&<><h2 className="display mb-8 mt-28 text-5xl"><T k="rel"/></h2><div className="grid gap-8 md:grid-cols-3">{rel.map(x=><Card key={x.slug} p={x}/>)}</div></>}</div>}
