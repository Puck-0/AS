"use client";
import {useEffect} from "react";import {zTile} from "./Zellij";
// Mouse-only decoration for ONE tile field (the one whose svg carries data-hover). The whole motif under the pointer, an eight-pointed star
// together with its eight small kites, takes a glaze colour of its own (star in the colour, kites in a deeper shade of it) and fades back
// when the pointer moves on. Each motif always gets the same colour. The colour is also published as --zc on the enclosing <section>,
// so words in that section (class zc-word) can follow it. The pattern is one SVG pattern, so the motif is found by geometry and a
// coloured copy of it is drawn on top.
const COL:[string,string][]=[["#3A82D6","#16355F"],["#27B5AE","#0D4D4A"],["#35A874","#134A32"],["#EDB93A","#6B4D0B"],["#D9653A","#6B2A12"],["#C23D5A","#561224"],["#EFE6CC","#6A614A"],["#6DB2E6","#1E4A70"]];
type G=SVGGElement&{_t?:number};type St={cur:string|null;els:Map<string,G>};
const NS="http://www.w3.org/2000/svg";
const inside=(x:number,y:number,p:number[][])=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
const hash=(s:string)=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
export default function ZHover(){
useEffect(()=>{
 if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
 const rm=matchMedia("(prefers-reduced-motion:reduce)").matches,FADE=rm?300:1400;
 const state=new WeakMap<SVGSVGElement,St>();let px=-1,py=-1,raf=0,mouse=false;
 const fade=(st:St,key:string|null)=>{if(!key)return;const el=st.els.get(key);if(!el)return;
  el.style.transition=`opacity ${FADE}ms ease-out`;el.style.opacity="0";window.clearTimeout(el._t);
  el._t=window.setTimeout(()=>{el.remove();if(st.els.get(key)===el)st.els.delete(key)},FADE+80)};
 const run=()=>{raf=0;
  document.querySelectorAll<SVGSVGElement>(".zl svg[data-hover]").forEach(svg=>{
   let st=state.get(svg);if(!st){st={cur:null,els:new Map()};state.set(svg,st)}
   const sec=svg.closest("section") as HTMLElement|null;
   const r=svg.getBoundingClientRect(),x=px-r.left,y=py-r.top;
   if(!mouse||x<0||y<0||x>r.width||y>r.height){if(st.cur){fade(st,st.cur);st.cur=null}sec?.style.removeProperty("--zc");return}
   const a=+(svg.dataset.a||0),oy=+(svg.dataset.oy||0),{P,polys,oct,per}=zTile(a),W=P*2;
   const i=Math.floor(x/W),j=Math.floor((y-oy)/W),u=x-i*W,v=y-oy-j*W;
   let hit:{k:number;sx:number;sy:number}|null=null;
   for(const sx of[0,W]){for(const sy of[0,W]){for(let k=0;k<polys.length;k++)if(inside(u+sx,v+sy,polys[k].xy)){hit={k,sx,sy};break}if(hit)break}if(hit)break}
   if(!hit||hit.k>=oct){if(st.cur){fade(st,st.cur);st.cur=null}return}
   const o=Math.floor(hit.k/per),tx=i*W-hit.sx,ty=oy+j*W-hit.sy,cx=tx+Math.floor(o/3)*P,cy=ty+(o%3)*P,key=Math.round(cx)+":"+Math.round(cy);
   if(st.cur===key)return;
   fade(st,st.cur);st.cur=key;
   const [base,deep]=COL[hash(key)%COL.length];
   sec?.style.setProperty("--zc",base);
   let el=st.els.get(key);
   if(!el){el=document.createElementNS(NS,"g") as G;el.setAttribute("transform",`translate(${tx} ${ty})`);el.style.opacity="0";
    for(let n=0;n<per;n++){const pl=document.createElementNS(NS,"polygon");pl.setAttribute("points",polys[o*per+n].pts);pl.setAttribute("fill",n?deep:base);el.appendChild(pl)}
    (svg.querySelector("g.zl-hl")||svg).appendChild(el);st.els.set(key,el);void el.getBoundingClientRect()}
   window.clearTimeout(el._t);el.style.transition="opacity .18s ease-out";el.style.opacity=".92"});
 };
 const move=(e:PointerEvent)=>{mouse=e.pointerType==="mouse";px=e.clientX;py=e.clientY;if(!raf)raf=requestAnimationFrame(run)};
 const leave=()=>{mouse=false;if(!raf)raf=requestAnimationFrame(run)};
 addEventListener("pointermove",move,{passive:true});document.documentElement.addEventListener("pointerleave",leave);
 return()=>{removeEventListener("pointermove",move);document.documentElement.removeEventListener("pointerleave",leave);if(raf)cancelAnimationFrame(raf)}},[]);
return null}
