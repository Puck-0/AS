"use client";
import dynamic from "next/dynamic";import Link from "next/link";
import {T} from "@/lib/i18n";import {P} from "@/lib/data";import Card from "@/components/Card";import {Reveal} from "@/components/Reveal";
const Hero3D=dynamic(()=>import("@/components/Hero3D"),{ssr:false,loading:()=><div/>});
export default function Home(){return <>
<section className="mx-auto grid min-h-[calc(100svh-68px)] max-w-[1280px] items-center gap-4 px-5 pb-16 md:px-10 lg:grid-cols-[1.05fr_1fr]">
<div><h1 className="display text-[clamp(48px,7.2vw,112px)]"><T k="h1"/></h1><p className="mt-7 max-w-md text-muted"><T k="hp"/></p>
<div className="mt-9 flex flex-wrap gap-3"><Link href="/projects" className="btn"><T k="explore"/></Link><Link href="/contact" className="btn ghost"><T k="start"/></Link></div></div>
<div className="relative h-[46vh] [mask-image:radial-gradient(ellipse_closest-side,#000_70%,transparent)] lg:h-[70vh]" role="img" aria-label="Titanium ribbon sculpture"><Hero3D/></div></section>
<section className="mx-auto grid max-w-[1280px] gap-12 px-5 py-32 md:px-10 lg:grid-cols-[5fr_7fr]"><Reveal><h2 className="display text-[clamp(36px,5vw,72px)]"><T k="ih"/></h2></Reveal><Reveal d={.15}><p className="max-w-xl text-xl text-warm/80"><T k="ip"/></p></Reveal></section>
<section className="mx-auto max-w-[1280px] px-5 pb-32 md:px-10"><h2 className="display mb-12 text-[clamp(36px,5vw,72px)]"><T k="fh"/></h2>
<div className="grid gap-x-8 gap-y-16 md:grid-cols-12">{P.slice(0,4).map((p,i)=><Reveal key={p.slug} className={p.wide?"md:col-span-7":"md:col-span-5"} d={i%2*.1}><div className={i%2?"md:mt-20":""}><Card p={p}/></div></Reveal>)}</div></section>
<section className="border-t border-steel py-32"><div className="mx-auto max-w-[1280px] px-5 md:px-10"><h2 className="display text-[clamp(44px,8vw,120px)]"><T k="ct"/></h2><Link href="/contact" className="btn mt-8"><T k="start"/></Link></div></section></>}
