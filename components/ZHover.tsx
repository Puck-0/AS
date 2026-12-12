"use client";
import {useEffect} from "react";import {zTile} from "./Zellij";
// Mouse-only, purely decorative: the zellij tile under the pointer takes a glaze colour of its own (cobalt, turquoise, emerald, saffron,
// terracotta, crimson, ivory) and fades back once the pointer moves on. Each tile always gets the same colour. The pattern itself is one
// SVG pattern, so the tile is found by geometry and a coloured copy of it is drawn on top.
const COL=["#2F6DB5","#1FA5A0","#2E9467","#E3A92B","#C9572F","#A8344A","#E8DFC8","#5AA0D8"];
type St={cur:string|null;els:Map<string,SVGPolygonElement&{_t?:number}>};
const NS="http://www.w3.org/2000/svg";
const inside=(x:number,y:number,p:number[][])=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
const hash=(s:string)=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
export default function ZHover(){
useEffect(()=>{
 if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
 const rm=matchMedia("(prefers-reduced-motion:reduce)").matches,FADE=rm?300:1600;
 const state=new WeakMap<SVGSVGElement,St>();let px=-1,py=-1,raf=0,mouse=false;
 const fade=(st:St,key:string|null)=>{if(!key)return;const el=st.els.get(key);if(!el)return;
  el.style.transition=`opacity ${FADE}ms ease-out`;el.style.opacity="0";window.clearTimeout(el._t);
  el._t=window.setTimeout(()=>{el.remove();if(st.els.get(key)===el)st.els.delete(key)},FADE+80)};
 const run=()=>{raf=0;
  document.querySelectorAll<SVGSVGElement>(".zl svg[data-a]").forEach(svg=>{
   let st=state.get(svg);if(!st){st={cur:null,els:new Map()};state.set(svg,st)}
   const r=svg.getBoundingClientRect(),x=px-r.left,y=py-r.top;
   if(!mouse||x<0||y<0||x>r.width||y>r.height){if(st.cur){fade(st,st.cur);st.cur=null}return}
   const a=+(svg.dataset.a||0),oy=+(svg.dataset.oy||0),{P,polys}=zTile(a),W=P*2;
   const i=Math.floor(x/W),j=Math.floor((y-oy)/W),u=x-i*W,v=y-oy-j*W;
   let hit:{k:number;sx:number;sy:number}|null=null;
   for(const sx of[0,W]){for(const sy of[0,W]){for(let k=0;k<polys.length;k++)if(inside(u+sx,v+sy,polys[k].xy)){hit={k,sx,sy};break}if(hit)break}if(hit)break}
   if(!hit){if(st.cur){fade(st,st.cur);st.cur=null}return}
   const tx=i*W-hit.sx,ty=oy+j*W-hit.sy,key=hit.k+":"+Math.round(tx)+":"+Math.round(ty);
   if(st.cur===key)return;
   fade(st,st.cur);st.cur=key;
   let el=st.els.get(key);
   if(!el){el=document.createElementNS(NS,"polygon") as SVGPolygonElement&{_t?:number};
    el.setAttribute("points",polys[hit.k].pts);el.setAttribute("transform",`translate(${tx} ${ty})`);
    el.setAttribute("fill",COL[hash(key)%COL.length]);el.style.opacity="0";
    (svg.querySelector("g.zl-hl")||svg).appendChild(el);st.els.set(key,el);void el.getBoundingClientRect()}
   window.clearTimeout(el._t);el.style.transition="opacity .18s ease-out";el.style.opacity=".9"});
 };
 const move=(e:PointerEvent)=>{mouse=e.pointerType==="mouse";px=e.clientX;py=e.clientY;if(!raf)raf=requestAnimationFrame(run)};
 const leave=()=>{mouse=false;if(!raf)raf=requestAnimationFrame(run)};
 addEventListener("pointermove",move,{passive:true});document.documentElement.addEventListener("pointerleave",leave);
 return()=>{removeEventListener("pointermove",move);document.documentElement.removeEventListener("pointerleave",leave);if(raf)cancelAnimationFrame(raf)}},[]);
return null}
