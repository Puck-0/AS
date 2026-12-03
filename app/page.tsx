"use client";
import dynamic from "next/dynamic";import Link from "next/link";
import {T} from "@/lib/i18n";import {P} from "@/lib/data";import Card from "@/components/Card";import {Reveal} from "@/components/Reveal";
const Hero3D=dynamic(()=>import("@/components/Hero3D"),{ssr:false,loading:()=><div/>});
const W="mx-auto max-w-[1280px] px-5 md:px-10";
export default function Home(){return <>
<section className={`${W} grid min-h-[calc(100svh-68px)] items-center gap-4 pb-16 lg:grid-cols-[1.05fr_1fr]`}>
<div><p className="eyebrow mb-8">Independent digital studio</p><h1 className="display text-[clamp(50px,7.4vw,118px)]"><T k="h1"/></h1><p className="lead mt-8 text-muted"><T k="hp"/></p>
<div className="mt-10 flex flex-wrap gap-3"><Link href="/projects" className="btn"><T k="explore"/></Link><Link href="/contact" className="btn ghost"><T k="start"/></Link></div></div>
<div className="relative h-[46vh] [mask-image:radial-gradient(ellipse_closest-side,#000_70%,transparent)] lg:h-[72vh]" role="img" aria-label="Titanium ribbon sculpture"><Hero3D/></div></section>
<section className={`${W} sec hair grid gap-12 lg:grid-cols-[5fr_7fr]`}><Reveal><h2 className="display text-[clamp(38px,5vw,76px)]"><T k="ih"/></h2></Reveal><Reveal d={.12}><p className="lead"><T k="ip"/></p></Reveal></section>
<section className={`${W} pb-[clamp(88px,13vw,190px)]`}><div className="mb-14 flex items-end justify-between"><h2 className="display text-[clamp(38px,5vw,76px)]"><T k="fh"/></h2><Link href="/projects" className="text-sm text-ti"><T k="view"/> →</Link></div>
<div className="grid gap-x-8 gap-y-16 md:grid-cols-12">{P.slice(0,4).map((p,i)=><Reveal key={p.slug} className={p.wide?"md:col-span-7":"md:col-span-5"} d={i%2*.1}><div className={i%2?"md:mt-24":""}><Card p={p}/></div></Reveal>)}</div></section>
<section className="sec hair"><div className={W}><h2 className="display mb-14 text-[clamp(38px,5vw,76px)]"><T k="sh"/></h2>
{[1,2,3,4].map(i=><Reveal key={i} d={i*.05}><Link href="/services" className="group grid gap-3 border-t border-ti/10 py-7 transition duration-300 hover:border-ti/40 md:grid-cols-[1fr_4fr_5fr] md:items-baseline"><span className="idx">0{i}</span><h3 className="display text-3xl transition duration-300 group-hover:translate-x-1 group-hover:text-ti"><T k={"s"+i}/></h3><p className="text-muted"><T k={"d"+i}/></p></Link></Reveal>)}</div></section>
<section className="sec hair"><div className={`${W} grid gap-14 lg:grid-cols-[4fr_8fr]`}><h2 className="display text-[clamp(38px,5vw,76px)]"><T k="ah"/></h2>
<div><p className="display mb-14 text-[clamp(26px,3vw,44px)] text-warm/90"><T k="ap"/></p><div className="grid gap-5 md:grid-cols-3">{[1,2,3].map(i=><Reveal key={i} d={i*.08}><div className="surface h-full p-7"><span className="idx">0{i}</span><h3 className="display mt-6 text-3xl"><T k={"p"+i}/></h3><p className="mt-3 text-sm text-muted"><T k={"pd"+i}/></p></div></Reveal>)}</div></div></div></section>
<section className="sec hair"><div className={W}><span className="idx"><T k="demo"/></span><p className="display mt-8 max-w-4xl text-[clamp(28px,3.8vw,56px)]"><T k="tn"/></p><Link href="/testimonials" className="mt-10 inline-block text-sm text-ti"><T k="testimonials"/> →</Link></div></section>
<section className="sec hair"><div className={W}><h2 className="display text-[clamp(48px,9vw,140px)]"><T k="ct"/></h2><Link href="/contact" className="btn mt-10"><T k="start"/></Link></div></section></>}
