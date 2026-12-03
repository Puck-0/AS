"use client";
import Link from "next/link";import {notFound} from "next/navigation";
import {P} from "@/lib/data";import {Art} from "@/components/Art";import Card from "@/components/Card";import {T} from "@/lib/i18n";
export default function Case({slug}:{slug:string}){const p=P.find(x=>x.slug===slug);if(!p)notFound();const i=P.indexOf(p);
return <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-10"><Link href="/projects" className="text-sm text-muted hover:text-ti">← <T k="projects"/></Link>
<h1 className="display mt-6 text-[clamp(56px,10vw,160px)]">{p.name}</h1><p className="text-arctic">{p.cat} · {p.tech} · <T k="demo"/></p>
<div className="relative my-12 aspect-[16/8] overflow-hidden border border-ti/15"><Art i={i}/></div>
<p className="max-w-xl text-muted">Overview, challenge, solution, features and gallery sections: demonstration text. No live URL yet.</p>
<h2 className="display mb-8 mt-24 text-5xl">Related</h2><div className="grid gap-8 md:grid-cols-3">{P.filter(x=>x!==p).slice(0,3).map(x=><Card key={x.slug} p={x}/>)}</div></div>}
