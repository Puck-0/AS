"use client";
import Link from "next/link";import {T} from "@/lib/i18n";import {SITE} from "@/lib/config";import Contacts from "./Contacts";import {Frieze,ZFoot,Khatam} from "./Zellij";
const nav=["projects","services","about","testimonials","contact","privacy"].filter(k=>k!=="testimonials"||SITE.showTestimonials);
export default function Footer(){return <footer className="foot-copy relative isolate mt-8 overflow-hidden text-sm text-muted"><ZFoot/><Frieze full/><div className="mx-auto max-w-[1280px] px-5 pb-20 pt-16 md:px-10">
<p className="eyebrow mb-8 flex items-center gap-3"><Khatam className="h-4 w-4 text-ti"/><T k="meta1"/></p>
<p dir="ltr" className="display text-[clamp(56px,13.5vw,208px)] text-warm">AbdElSalame<br/><i className="text-ti md:ps-[12%]">Selimane</i></p>
<div className="mt-16 grid gap-12 border-t border-ti/10 pt-10 md:grid-cols-[6fr_3fr_3fr]"><div><p className="max-w-sm"><T k="fdesc"/></p></div>
<div><p className="eyebrow mb-5"><T k="fn"/></p><ul className="space-y-2">{nav.map(k=><li key={k}><Link href={"/"+k} className="inline-block transition duration-300 hover:translate-x-1 hover:text-ti"><T k={k}/></Link></li>)}</ul></div>
<div><p className="eyebrow mb-5"><T k="fc"/></p><ul className="space-y-1"><Contacts/></ul></div></div>
<div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ti/10 pt-6 text-xs"><p>© 2026 AbdElSalame Selimane</p><p className="eyebrow"><T k="sig"/></p></div></div><Frieze full/></footer>}
