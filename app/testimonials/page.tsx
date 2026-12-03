"use client";
import {T} from "@/lib/i18n";
export default function Testimonials(){return <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-10"><h1 className="display text-[clamp(52px,9vw,140px)]"><T k="testimonials"/></h1>
{[1,2].map(i=><div key={i} className="mt-14 border-t border-steel pt-10"><span className="border border-steel px-2 py-0.5 text-xs text-muted"><T k="demo"/></span><p className="display mt-6 max-w-3xl text-[clamp(26px,3.4vw,46px)]"><T k="tn"/></p></div>)}</div>}
