"use client";
import {T} from "@/lib/i18n";import Link from "next/link";
export default function Services(){return <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-10"><h1 className="display text-[clamp(52px,9vw,140px)]"><T k="services"/></h1>
<div className="mt-16">{[1,2,3,4,5,6,7].map(i=><div key={i} className="group grid gap-3 border-t border-steel py-8 transition duration-500 ease-lux hover:border-ti md:grid-cols-[3fr_5fr_2fr] md:items-baseline"><h2 className="display text-3xl"><T k={"s"+i}/></h2><p className="text-muted"><T k={"d"+i}/></p><Link href="/contact" className="text-sm text-ti"><T k="start"/> →</Link></div>)}</div></div>}
