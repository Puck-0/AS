"use client";
import {useEffect,useRef} from "react";
// Pre-rendered metal lotus living behind the hero headline: floats, sways, catches a passing light, follows pointer and scroll.
const b=process.env.NEXT_PUBLIC_BASE_PATH||"";
export default function HeroLotus(){const r=useRef<HTMLDivElement>(null);
useEffect(()=>{const e=r.current;if(!e||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
let x=0,y=0,cx=0,cy=0,id=0;
const move=(p:PointerEvent)=>{x=p.clientX/innerWidth-.5;y=p.clientY/innerHeight-.5};
const tick=()=>{cx+=(x-cx)*.05;cy+=(y-cy)*.05;
e.style.transform=`translate3d(${cx*26}px,${cy*18+Math.min(scrollY,900)*.18}px,0) perspective(900px) rotateY(${cx*12}deg) rotateX(${-cy*8}deg)`;id=requestAnimationFrame(tick)};
addEventListener("pointermove",move,{passive:true});id=requestAnimationFrame(tick);
return()=>{removeEventListener("pointermove",move);cancelAnimationFrame(id)}},[]);
const mask=`url(${b}/lotus-small.webp)`;
return <div className="lotus" aria-hidden><div ref={r} className="lotus-tilt"><div className="lotus-body">
<img className="lotus-img" src={`${b}/lotus.webp`} srcSet={`${b}/lotus-small.webp 800w, ${b}/lotus.webp 1440w`} sizes="(max-width:1023px) 135vw, 960px" width={1440} height={1200} alt="" fetchPriority="high" draggable={false}/>
<span className="lotus-light" style={{maskImage:mask,WebkitMaskImage:mask}}/></div></div></div>}
