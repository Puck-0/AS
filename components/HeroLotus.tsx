"use client";
import {useRef} from "react";
// Pre-rendered metal lotus: identical quality on every device. "screen" blending drops the black backdrop.
const b=process.env.NEXT_PUBLIC_BASE_PATH||"";
export default function HeroLotus(){const r=useRef<HTMLDivElement>(null);
const move=(x:number,y:number)=>{const e=r.current;if(!e||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
e.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*5}deg)`};
return <div className="lotus" onPointerMove={e=>{const q=e.currentTarget.getBoundingClientRect();move((e.clientX-q.left)/q.width-.5,(e.clientY-q.top)/q.height-.5)}} onPointerLeave={()=>move(0,0)}>
<div ref={r} className="lotus-tilt"><img className="lotus-img" src={`${b}/lotus.webp`} srcSet={`${b}/lotus-small.webp 800w, ${b}/lotus.webp 1440w`} sizes="(max-width:1023px) 100vw, 620px" width={1440} height={1200} alt="" fetchPriority="high" draggable={false}/></div></div>}
