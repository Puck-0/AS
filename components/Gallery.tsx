"use client";
import {useRef,useState} from "react";
import {useTx} from "@/lib/i18n";
const b=process.env.NEXT_PUBLIC_BASE_PATH||"";
/* 3-up infinite carousel: centre image is larger, side images are smaller.
   Buttons (left / right), swipe, keyboard arrows and tapping a side image all work, and it loops forever. */
export default function Gallery({shots,name,landscape,ratio}:{shots:string[];name:string;landscape?:boolean;ratio?:string}){
const t=useTx(),n=shots.length,[i,setI]=useState(0),sx=useRef<number|null>(null);
const rep=n>1&&n<6?Math.ceil(6/n):1,slots=Array.from({length:n*rep},(_,k)=>k%n),m=slots.length;
const [rw,rh]=(ratio??"600/1067").split("/").map(Number),r=landscape?719/1280:rh/rw;
const go=(d:number)=>setI(v=>((v+d)%m+m)%m);
const off=(k:number)=>{let d=((k-i)%m+m)%m;if(d>m/2)d-=m;return d};
const pad=landscape?`calc(var(--w) * ${r.toFixed(4)} + 1.5rem)`:`calc(var(--w) * ${r.toFixed(4)} + 12px)`;
const arrow="absolute top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 md:h-11 md:w-11 place-items-center border border-ti/30 bg-black/65 text-ti backdrop-blur transition hover:border-ti hover:bg-ti hover:text-void active:scale-95";
return <div dir="ltr" role="region" aria-roledescription="carousel" aria-label={name} tabIndex={0} onKeyDown={e=>{if(e.key==="ArrowLeft")go(-1);if(e.key==="ArrowRight")go(1)}}
onTouchStart={e=>{sx.current=e.touches[0].clientX}} onTouchEnd={e=>{if(sx.current===null)return;const d=e.changedTouches[0].clientX-sx.current;sx.current=null;if(Math.abs(d)>40)go(d>0?-1:1)}}
className="relative mx-auto w-full select-none overflow-hidden py-6 outline-none [--w:66%] [--s:91] md:[--w:38%] md:[--s:93]">
<div className="relative w-full" style={{height:0,paddingBottom:pad}}>
{slots.map((s,k)=>{const o=off(k),a=Math.abs(o),c=Math.max(-2,Math.min(2,o)),vis=a<=1;
return <div key={k} aria-hidden={!vis||undefined} onClick={()=>{if(o!==0&&vis)go(o)}}
style={{left:"50%",width:"var(--w)",transform:`translateX(calc(-50% + ${c} * var(--s) * 1%)) scale(${a===0?1:a===1?.75:.6})`,opacity:a===0?1:a===1?.55:0,zIndex:a===0?10:a===1?5:0,pointerEvents:vis?"auto":"none",cursor:o!==0?"pointer":"default"}}
className="absolute top-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none">
{landscape
?<div className="overflow-hidden border border-ti/25 bg-[#0b0d10] shadow-[0_30px_60px_-30px_rgba(0,0,0,.9)]"><div aria-hidden className="flex h-6 items-center gap-1.5 border-b border-ti/15 bg-elev px-3"><i className="h-1.5 w-1.5 rounded-full bg-ti/30"/><i className="h-1.5 w-1.5 rounded-full bg-ti/30"/><i className="h-1.5 w-1.5 rounded-full bg-ti/30"/></div><img src={b+shots[s]} alt={`${name} screenshot ${s+1}`} loading="lazy" draggable={false} width={1280} height={719} className="block aspect-[1280/719] w-full object-cover"/></div>
:<div className="relative rounded-[28px] border border-ti/25 bg-[#0b0d10] p-[6px] shadow-[0_30px_60px_-30px_rgba(0,0,0,.9),inset_0_1px_0_rgba(255,255,255,.08)]"><span aria-hidden className="absolute left-1/2 top-[11px] z-10 h-[5px] w-14 -translate-x-1/2 rounded-full bg-black/80"/><div className="overflow-hidden rounded-[22px] bg-graphite"><img src={b+shots[s]} alt={`${name} screenshot ${s+1}`} loading="lazy" draggable={false} width={600} height={rh/rw*600} style={{aspectRatio:ratio??"600/1067"}} className="w-full object-cover object-top"/></div></div>}
</div>})}
</div>
{n>1&&<><button type="button" aria-label={t("gprev")} onClick={()=>go(-1)} className={arrow+" left-2 md:left-4"}>←</button><button type="button" aria-label={t("gnext")} onClick={()=>go(1)} className={arrow+" right-2 md:right-4"}>→</button></>}
<p aria-live="polite" className="mt-4 text-center text-sm text-muted">{(i%n)+1} / {n}</p>
</div>}
