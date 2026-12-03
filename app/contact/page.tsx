"use client";
import {useState} from "react";import {T,useTx} from "@/lib/i18n";
export default function Contact(){const t=useTx(),[e,setE]=useState<Record<string,boolean>>({}),[ok,setOk]=useState(false);
const c=(x:string)=>"w-full border bg-graphite/80 px-4 py-3 outline-none transition duration-300 focus:border-ti focus:bg-elev "+(e[x]?"border-red-300/60":"border-steel");
const L=(k:string,id:string)=><label htmlFor={id} className="mb-1.5 block text-sm text-muted">{t(k)}</label>;
const Er=(k:string)=>e[k]&&<p className="mt-1 text-sm text-red-300" role="alert">{t("need")}</p>;
return <div className="mx-auto grid max-w-[1280px] gap-16 px-5 pb-32 pt-20 md:px-10 lg:grid-cols-[5fr_6fr]"><div><h1 className="display text-[clamp(48px,8vw,124px)]"><T k="ct"/></h1>
<ul className="mt-14 space-y-3 text-muted">{["Email","WhatsApp","LinkedIn","GitHub","Instagram"].map(x=><li key={x} className="flex justify-between border-t border-ti/10 pt-3"><span className="text-warm">{x}</span><span className="text-sm"><T k="soon"/></span></li>)}</ul></div>
<form noValidate className="surface grid gap-5 self-start p-6 md:p-10" onSubmit={ev=>{ev.preventDefault();const d=new FormData(ev.currentTarget),r:Record<string,boolean>={};["name","email","msg"].forEach(k=>{r[k]=!String(d.get(k)||"").trim()});if(!r.email&&!/^\S+@\S+\.\S+$/.test(String(d.get("email"))))r.email=true;setE(r);setOk(!Object.values(r).some(Boolean))}}>
<p className="border border-dashed border-steel p-3 text-sm text-arctic"><T k="prev"/></p>{Object.values(e).some(Boolean)&&<p role="alert" className="border border-red-300/40 p-3 text-sm text-red-300"><T k="errt"/></p>}
<div>{L("name","name")}<input id="name" name="name" autoComplete="name" aria-invalid={!!e.name} className={c("name")}/>{Er("name")}</div>
<div>{L("email","email")}<input id="email" name="email" type="email" autoComplete="email" aria-invalid={!!e.email} className={c("email")}/>{Er("email")}</div>
<div className="grid gap-5 sm:grid-cols-2"><div>{L("pc","pc")}<select id="pc" className={c("pc")}><option>Email</option><option>WhatsApp</option><option>Phone</option></select></div>
<div>{L("pt","pt")}<select id="pt" className={c("pt")}>{[1,2,3,4,5,6,7].map(i=><option key={i}>{t("s"+i)}</option>)}</select></div>
<div>{L("bd","bd")}<select id="bd" className={c("bd")}><option>—</option><option>&lt; 1k</option><option>1k – 5k</option><option>5k +</option></select></div>
<div>{L("tl","tl")}<select id="tl" className={c("tl")}><option>{t("t1")}</option><option>{t("t2")}</option><option>{t("t3")}</option></select></div></div>
<div>{L("msg","msg")}<textarea id="msg" name="msg" rows={5} aria-invalid={!!e.msg} className={c("msg")}/>{Er("msg")}</div>
<div>{L("ex","ex")}<textarea id="ex" rows={3} className={c("ex")}/></div>
<button type="submit" className="btn self-start">{t("send")}</button>{ok&&<p role="status" className="border border-arctic/40 p-3 text-sm text-arctic">{t("okt")}</p>}</form></div>}
