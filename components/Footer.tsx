"use client";
import Link from "next/link";import {T} from "@/lib/i18n";import {SITE} from "@/lib/config";import Contacts from "./Contacts";
const nav=["projects","services","about","testimonials","contact","privacy"].filter(k=>k!=="testimonials"||SITE.showTestimonials);
export default function Footer(){return <footer className="hair mt-8 overflow-hidden py-16 text-sm text-muted"><div className="mx-auto max-w-[1280px] px-5 md:px-10">
<div className="grid gap-12 md:grid-cols-[6fr_3fr_3fr]"><div><p dir="ltr" className="display text-[clamp(32px,4.4vw,60px)] text-warm rtl:text-right">AbdElSalame <i className="text-ti">Selimane</i></p><p className="mt-4 max-w-sm"><T k="fdesc"/></p></div>
<div><p className="eyebrow mb-5"><T k="fn"/></p><ul className="space-y-2">{nav.map(k=><li key={k}><Link href={"/"+k} className="inline-block transition duration-300 hover:translate-x-1 rtl:hover:-translate-x-1 hover:text-ti"><T k={k}/></Link></li>)}</ul></div>
<div><p className="eyebrow mb-5"><T k="fc"/></p><ul className="space-y-1"><Contacts/></ul></div></div>
<div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ti/10 pt-6 text-xs"><p>© 2026 AbdElSalame Selimane</p><p className="eyebrow"><T k="sig"/></p></div></div></footer>}
