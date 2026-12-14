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
{open&&createPortal(<Lightbox src={b+shots[slots[i]]} alt={`${name} screenshot ${slots[i]+1}`} i={i} n={n} cur={(i%n)+1} onClose={()=>setOpen(false)} go={go} arrow={arrow} t={t}/>,document.body)}
</div>}

/* Fullscreen viewer: pinch / wheel / double-tap (double-click) zoom, drag to pan, swipe to change image. */
function Lightbox({src,alt,i,n,cur,onClose,go,arrow,t}:{src:string;alt:string;i:number;n:number;cur:number;onClose:()=>void;go:(d:number)=>void;arrow:string;t:(k:string)=>string}){
const [v,setV]=useState({z:1,x:0,y:0,anim:false}),vr=useRef(v),img=useRef<HTMLImageElement>(null),ptr=useRef(new Map<number,{x:number;y:number}>()),last=useRef({t:0,x:0,y:0}),pin=useRef(0),mv=useRef(false),multi=useRef(false),st=useRef({x:0,y:0});
const set=(z:number,x:number,y:number,anim=false)=>{const el=img.current;let mx=0,my=0;if(el&&el.naturalWidth){const vw=window.innerWidth,vh=window.innerHeight,f=Math.min(vw/el.naturalWidth,vh/el.naturalHeight);mx=Math.max(0,(el.naturalWidth*f*z-vw)/2);my=Math.max(0,(el.naturalHeight*f*z-vh)/2)}const nv={z,x:Math.max(-mx,Math.min(mx,x)),y:Math.max(-my,Math.min(my,y)),anim};vr.current=nv;setV(nv)};
const zoomAt=(cx:number,cy:number,nz:number,anim=false)=>{const {z,x,y}=vr.current;nz=Math.max(1,Math.min(6,nz));const rx=cx-window.innerWidth/2,ry=cy-window.innerHeight/2,k=nz/z;set(nz,rx-(rx-x)*k,ry-(ry-y)*k,anim)};
useEffect(()=>{set(1,0,0)},[i]);
const down=(e:React.PointerEvent)=>{e.currentTarget.setPointerCapture(e.pointerId);ptr.current.set(e.pointerId,{x:e.clientX,y:e.clientY});st.current={x:e.clientX,y:e.clientY};mv.current=false;if(vr.current.anim)set(vr.current.z,vr.current.x,vr.current.y,false);if(ptr.current.size>=2){multi.current=true;const [p,q]=[...ptr.current.values()];pin.current=Math.hypot(p.x-q.x,p.y-q.y)}};
const move=(e:React.PointerEvent)=>{const prev=ptr.current.get(e.pointerId);if(!prev)return;const cur={x:e.clientX,y:e.clientY};ptr.current.set(e.pointerId,cur);if(ptr.current.size>=2){const [p,q]=[...ptr.current.values()],d=Math.hypot(p.x-q.x,p.y-q.y);if(pin.current)zoomAt((p.x+q.x)/2,(p.y+q.y)/2,vr.current.z*d/pin.current);pin.current=d;mv.current=true}else{if(Math.abs(cur.x-st.current.x)+Math.abs(cur.y-st.current.y)>8)mv.current=true;if(vr.current.z>1){const {z,x,y}=vr.current;set(z,x+cur.x-prev.x,y+cur.y-prev.y)}}};
const up=(e:React.PointerEvent)=>{if(!ptr.current.has(e.pointerId))return;ptr.current.delete(e.pointerId);pin.current=0;if(ptr.current.size>0)return;if(multi.current){multi.current=false;return}
const dx=e.clientX-st.current.x,dy=e.clientY-st.current.y;
if(mv.current){if(vr.current.z===1&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))go(dx>0?-1:1);return}
const now=Date.now(),l=last.current;if(now-l.t<300&&Math.hypot(e.clientX-l.x,e.clientY-l.y)<40){vr.current.z>1?set(1,0,0,true):zoomAt(e.clientX,e.clientY,2.5,true);last.current={t:0,x:0,y:0}}else last.current={t:now,x:e.clientX,y:e.clientY}};
const cancel=(e:React.PointerEvent)=>{ptr.current.delete(e.pointerId);pin.current=0;if(ptr.current.size===0)multi.current=false};
const stop=(e:React.SyntheticEvent)=>e.stopPropagation();
return <div role="dialog" aria-modal="true" aria-label={alt} dir="ltr" onTouchStart={stop} onTouchEnd={stop} onKeyDown={stop} className="fixed inset-0 z-[200] touch-none select-none bg-black">
<motion.div key={i} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.6,ease:[.45,.05,.25,1]}} className="absolute inset-0" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel} onWheel={e=>zoomAt(e.clientX,e.clientY,vr.current.z*(e.deltaY<0?1.2:1/1.2))} style={{touchAction:"none",cursor:v.z>1?"grab":"zoom-in"}}>
<img ref={img} src={src} alt={alt} draggable={false} className="h-full w-full object-contain" style={{transform:`translate(${v.x}px,${v.y}px) scale(${v.z})`,transition:v.anim?"transform .3s cubic-bezier(.25,.1,.25,1)":"none",willChange:"transform"}}/>
</motion.div>
<button type="button" autoFocus aria-label={t("gclose")} onClick={onClose} className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center border border-ti/30 bg-black/65 text-lg text-ti transition hover:border-ti hover:bg-ti hover:text-void md:right-6 md:top-6">✕</button>
{n>1&&<><button type="button" aria-label={t("gprev")} onClick={()=>go(-1)} className={arrow+" !fixed left-2 md:left-6"}>←</button><button type="button" aria-label={t("gnext")} onClick={()=>go(1)} className={arrow+" !fixed right-2 md:right-6"}>→</button></>}
<p aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-sm text-warm/80">{cur} / {n}</p>
</div>}
