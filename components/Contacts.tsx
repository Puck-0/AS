"use client";
import {CONTACTS} from "@/lib/config";import {T} from "@/lib/i18n";
export default function Contacts({row="flex min-h-11 items-center justify-between gap-4"}:{row?:string}){
return <>{CONTACTS.map(([n,u])=><li key={n} className={row}>{u?<a href={u} target={u.startsWith("http")?"_blank":undefined} rel="noopener noreferrer" className="flex w-full items-center justify-between gap-4 text-warm transition hover:text-ti"><span>{n}</span><span className="arrow" aria-hidden>→</span></a>:<><span>{n}</span><span className="text-xs opacity-60"><T k="soon"/></span></>}</li>)}</>}
