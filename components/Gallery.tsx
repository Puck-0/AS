"use client";
import {useEffect,useRef,useState} from "react";import {createPortal} from "react-dom";import {motion} from "motion/react";
import {useTx} from "@/lib/i18n";
const b=process.env.NEXT_PUBLIC_BASE_PATH||"";
const SHADOW="shadow-[0_30px_60px_-18px_rgba(0,0,0,.9),0_0_0_1px_rgba(185,195,207,.16)]";
/* Hero gallery: fills the project's 16:9 hero box (same size as before) and loops forever.
   Landscape projects: one full image per slide. Phone projects: 3 phones, the centre one larger.
   Left / right buttons, swipe, arrow keys and tapping a side phone all work. */
export default function Gallery({shots,name,landscape,ratio}:{shots:string[];name:string;landscape?:boolean;ratio?:string}){
const t=useTx(),n=shots.length,[i,setI]=useState(0),sx=useRef<number|null>(null),[open,setOpen]=useState(false);
const rep=n>1&&n<6?Math.ceil(6/n):1,slots=Array.from({length:n*rep},(_,k)=>k%n),m=slots.length;
const go=(d:number)=>setI(v=>((v+d)%m+m)%m);
const off=(k:number)=>{let d=((k-i)%m+m)%m;if(d>m/2)d-=m;return d};
useEffect(()=>{if(!open)return;const k=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false);if(e.key==="ArrowLeft")go(-1);if(e.key==="ArrowRight")go(1)};const ov=document.body.style.overflow;document.body.style.overflow="hidden";window.addEventListener("keydown",k);return()=>{window.removeEventListener("keydown",k);document.body.style.overflow=ov}},[open]);
const swipe=(e:React.TouchEvent)=>{if(sx.current===null)return;const d=e.changedTouches[0].clientX-sx.current;sx.current=null;if(Math.abs(d)>40)go(d>0?-1:1)};
const arrow="absolute top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center border border-ti/30 bg-black/65 text-ti backdrop-blur transition hover:border-ti hover:bg-ti hover:text-void active:scale-95 md:h-11 md:w-11";
const ease="transition-[transform,opacity,filter] duration-[900ms] ease-[cubic-bezier(.45,.05,.25,1)] motion-reduce:transition-none";
return <div dir="ltr" role="region" aria-roledescription="carousel" aria-label={name} tabIndex={0} onKeyDown={e=>{if(open)return;if(e.key==="ArrowLeft")go(-1);if(e.key==="ArrowRight")go(1)}}
onTouchStart={e=>{sx.current=e.touches[0].clientX}} onTouchEnd={e=>{if(sx.current===null)return;const d=e.changedTouches[0].clientX-sx.current;sx.current=null;if(Math.abs(d)>40)go(d>0?-1:1)}}
className="absolute inset-0 select-none overflow-hidden bg-graphite outline-none">
<div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(141,170,198,.22),transparent_66%)]"/>
{slots.map((s,k)=>{const o=off(k),a=Math.abs(o),c=Math.max(-2,Math.min(2,o)),alt=`${name} screenshot ${s+1}`;
if(landscape)return <img key={k} src={b+shots[s]} alt={alt} aria-hidden={o!==0||undefined} loading={a<=1?"eager":"lazy"} draggable={false} onClick={()=>{if(o===0)setOpen(true)}} style={{cursor:o===0?"zoom-in":"default",transform:`translateX(${Math.max(-1,Math.min(1,o))*100}%)`,opacity:a<=1?1:0}} className={`absolute inset-0 h-full w-full object-cover ${ease}`}/>;
const vis=a<=1;
return <div key={k} aria-hidden={!vis||undefined} onClick={()=>{if(o===0)setOpen(true);else if(vis)go(o)}}
style={{left:"50%",aspectRatio:ratio??"600/1067",transform:`translateX(calc(-50% + ${c} * 108%)) scale(${a===0?1:a===1?.8:.6})`,opacity:a<=1?1:0,filter:a===0?"none":"brightness(.72)",zIndex:a===0?2:1,pointerEvents:vis?"auto":"none",cursor:o===0?"zoom-in":"pointer"}}
className={`absolute top-[8%] h-[84%] overflow-hidden rounded-[9%/5%] border-[3px] border-[#15171c] bg-void ${SHADOW} ${ease}`}>
<img src={b+shots[s]} alt={alt} loading="lazy" draggable={false} className="h-full w-full object-cover object-top"/></div>})}
<div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-1/4 bg-gradient-to-t from-void/80 to-transparent"/>
{n>1&&<><button type="button" aria-label={t("gprev")} onClick={()=>go(-1)} className={arrow+" left-2 md:left-4"}>←</button><button type="button" aria-label={t("gnext")} onClick={()=>go(1)} className={arrow+" right-2 md:right-4"}>→</button>
<p aria-live="polite" className="absolute inset-x-0 bottom-2 z-20 text-center text-xs text-warm/80 md:text-sm">{(i%n)+1} / {n}</p></>}
{open&&createPortal(<div role="dialog" aria-modal="true" aria-label={name} dir="ltr" onClick={()=>setOpen(false)} onTouchStart={e=>{sx.current=e.touches[0].clientX}} onTouchEnd={swipe} className="fixed inset-0 z-[200] grid place-items-center bg-black/95">
<motion.img key={i} src={b+shots[slots[i]]} alt={`${name} screenshot ${slots[i]+1}`} draggable={false} onClick={e=>e.stopPropagation()} initial={{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} transition={{duration:.6,ease:[.45,.05,.25,1]}} className="max-h-full max-w-full select-none object-contain px-14 py-14 md:px-24"/>
<button type="button" autoFocus aria-label={t("gclose")} onClick={e=>{e.stopPropagation();setOpen(false)}} className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center border border-ti/30 bg-black/65 text-lg text-ti transition hover:border-ti hover:bg-ti hover:text-void md:right-6 md:top-6">✕</button>
{n>1&&<><button type="button" aria-label={t("gprev")} onClick={e=>{e.stopPropagation();go(-1)}} className={arrow+" !fixed left-2 md:left-6"}>←</button><button type="button" aria-label={t("gnext")} onClick={e=>{e.stopPropagation();go(1)}} className={arrow+" !fixed right-2 md:right-6"}>→</button>
<p aria-live="polite" className="absolute inset-x-0 bottom-3 text-center text-sm text-warm/80">{(i%n)+1} / {n}</p></>}
</div>,document.body)}
</div>}
