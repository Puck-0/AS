"use client";
import {useState} from "react";import {T,useTx} from "@/lib/i18n";
export default function Contact(){const t=useTx(),[e,setE]=useState<Record<string,boolean>>({}),[ok,setOk]=useState(false);
const f=(x:string)=>"w-full border bg-graphite px-4 py-3 outline-none transition focus:border-ti "+(e[x]?"border-red-300/60":"border-steel");
return <div className="mx-auto grid max-w-[1280px] gap-16 px-5 py-20 md:px-10 lg:grid-cols-2"><div><h1 className="display text-[clamp(48px,8vw,120px)]"><T k="ct"/></h1><p className="mt-8 text-muted">Email · WhatsApp · LinkedIn · GitHub · Instagram: to be added.</p></div>
<form noValidate className="grid gap-5 self-start" onSubmit={ev=>{ev.preventDefault();const d=new FormData(ev.currentTarget),r:Record<string,boolean>={};["name","email","msg"].forEach(k=>{r[k]=!String(d.get(k)||"").trim()});setE(r);setOk(!Object.values(r).some(Boolean))}}>
<p className="border border-dashed border-steel p-3 text-sm text-arctic"><T k="prev"/></p>
{[["name","text"],["email","email"]].map(([k,ty])=><div key={k}><label htmlFor={k} className="mb-1 block text-sm text-muted">{t(k)}</label><input id={k} name={k} type={ty} aria-invalid={!!e[k]} className={f(k)}/>{e[k]&&<p className="mt-1 text-sm text-red-300">{t("need")}</p>}</div>)}
<div><label htmlFor="msg" className="mb-1 block text-sm text-muted">{t("msg")}</label><textarea id="msg" name="msg" rows={5} aria-invalid={!!e.msg} className={f("msg")}/>{e.msg&&<p className="mt-1 text-sm text-red-300">{t("need")}</p>}</div>
<button className="btn self-start">{t("send")}</button>{ok&&<p role="status" className="text-sm text-arctic">{t("prev")}</p>}</form></div>}
