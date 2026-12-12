"use client";
import {useEffect,useRef} from "react";
// Mouse-only extras (never on touch screens): a soft ring that follows the pointer and grows over links and buttons,
// a light that follows the pointer inside .surface cards, and buttons marked data-magnet that lean towards the pointer.
// The normal system cursor stays visible.
const HOT='a[href],button,select,input,textarea,label,summary,[role="button"],[tabindex]:not([tabindex="-1"])';
export default function Fx(){
const ring=useRef<HTMLDivElement>(null);
useEffect(()=>{
 if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
 const el=ring.current!,reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,root=document.documentElement;
 let x=0,y=0,rx=0,ry=0,raf=0,seen=false;
 const loop=()=>{rx+=(x-rx)*.22;ry+=(y-ry)*.22;el.style.transform=`translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;raf=Math.abs(x-rx)+Math.abs(y-ry)>.2?requestAnimationFrame(loop):0};
 const resetMagnets=()=>document.querySelectorAll<HTMLElement>("[data-magnet]").forEach(m=>{m.style.removeProperty("--mg-x");m.style.removeProperty("--mg-y")});
 const move=(e:PointerEvent)=>{if(e.pointerType!=="mouse")return;
  x=e.clientX;y=e.clientY;if(!seen){seen=true;rx=x;ry=y;el.classList.add("on")}
  if(!raf)raf=requestAnimationFrame(loop);
  const t=e.target as Element|null;
  el.classList.toggle("big",!!t?.closest?.(HOT));
  const s=t?.closest?.(".surface") as HTMLElement|null;
  if(s){const r=s.getBoundingClientRect();s.style.setProperty("--sx",x-r.left+"px");s.style.setProperty("--sy",y-r.top+"px")}
  if(!reduce)document.querySelectorAll<HTMLElement>("[data-magnet]").forEach(m=>{
   const r=m.getBoundingClientRect(),dx=x-(r.left+r.width/2),dy=y-(r.top+r.height/2);
   if(Math.abs(dx)<r.width/2+60&&Math.abs(dy)<r.height/2+60){m.style.setProperty("--mg-x",Math.max(-9,Math.min(9,dx*.22))+"px");m.style.setProperty("--mg-y",Math.max(-7,Math.min(7,dy*.3))+"px")}
   else{m.style.removeProperty("--mg-x");m.style.removeProperty("--mg-y")}})};
 const out=()=>{el.classList.remove("on");seen=false;resetMagnets()};
 addEventListener("pointermove",move,{passive:true});root.addEventListener("mouseleave",out);
 return()=>{removeEventListener("pointermove",move);root.removeEventListener("mouseleave",out);cancelAnimationFrame(raf)}},[]);
return <div ref={ring} className="cur" aria-hidden/>}
