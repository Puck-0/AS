"use client";
import {useEffect} from "react";import {zTile} from "./Zellij";
// Mouse-only decoration for ONE tile field (the svg that carries data-hover). Only the eight-pointed STARS take colour; the small kites,
// diamonds and grout never do. The colour is a soft spot that follows the pointer (eased), so only the part of a star near the pointer is
// coloured: on a star, that star's part; between two stars, each star's part facing the pointer, each in its own glaze colour.
// Each star always has the same colour. The colour of the star the pointer is ON is also published as --zc on the enclosing <section>
// (words with class zc-word follow it); between two stars the word keeps the first star's colour until the pointer reaches the next one.
// The pattern is one SVG pattern, so stars are found by geometry and coloured copies are drawn on top, behind a moving radial mask.
const COL=["#3A82D6","#27B5AE","#35A874","#EDB93A","#D9653A","#C23D5A","#EFE6CC","#6DB2E6"];
const NS="http://www.w3.org/2000/svg";
type St={g:SVGGElement;grad:SVGRadialGradientElement;els:Map<string,SVGPolygonElement>;cx:number;cy:number;in:boolean;cur:string|null;t?:number};
const inside=(x:number,y:number,p:number[][])=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
const hash=(s:string)=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
let uid=0;
const make=(svg:SVGSVGElement):St|null=>{
 const defs=svg.querySelector("defs"),g=svg.querySelector("g.zl-hl") as SVGGElement|null;if(!defs||!g)return null;
 const id="zh"+uid++,grad=document.createElementNS(NS,"radialGradient");grad.setAttribute("id",id+"g");grad.setAttribute("gradientUnits","userSpaceOnUse");
 for(const[o,a]of[[0,1],[.45,.9],[1,0]]){const s=document.createElementNS(NS,"stop");s.setAttribute("offset",String(o));s.setAttribute("stop-color","#fff");s.setAttribute("stop-opacity",String(a));grad.appendChild(s)}
 const mask=document.createElementNS(NS,"mask");mask.setAttribute("id",id+"m");mask.setAttribute("maskUnits","userSpaceOnUse");
 for(const[k,v]of Object.entries({x:"0",y:"0",width:"100%",height:"100%"}))mask.setAttribute(k,v);
 const rect=document.createElementNS(NS,"rect");rect.setAttribute("width","100%");rect.setAttribute("height","100%");rect.setAttribute("fill",`url(#${id}g)`);mask.appendChild(rect);
 defs.appendChild(grad);defs.appendChild(mask);g.setAttribute("mask",`url(#${id}m)`);g.style.opacity="0";
 return {g,grad,els:new Map(),cx:0,cy:0,in:false,cur:null}};
export default function ZHover(){
useEffect(()=>{
 if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
 const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
 const state=new WeakMap<SVGSVGElement,St>();let px=-1,py=-1,raf=0,mouse=false;
 const tick=()=>{raf=0;let again=false;
  document.querySelectorAll<SVGSVGElement>(".zl svg[data-hover]").forEach(svg=>{
   let st=state.get(svg);if(!st){const m=make(svg);if(!m)return;st=m;state.set(svg,st)}
   const sec=svg.closest("section") as HTMLElement|null,r=svg.getBoundingClientRect(),x=px-r.left,y=py-r.top;
   const on=mouse&&x>=0&&y>=0&&x<=r.width&&y<=r.height;
   if(!on){if(st.in){st.in=false;st.cur=null;sec?.style.removeProperty("--zc");const s=st;s.g.style.transition="opacity .5s ease-out";s.g.style.opacity="0";window.clearTimeout(s.t);
     s.t=window.setTimeout(()=>{if(!s.in){s.els.forEach(e=>e.remove());s.els.clear()}},600)}return}
   const a=+(svg.dataset.a||0),oy=+(svg.dataset.oy||0),{P,polys}=zTile(a),R=P*.42;
   if(!st.in){st.in=true;st.cx=x;st.cy=y;window.clearTimeout(st.t);st.g.style.transition="opacity .25s ease-out";st.g.style.opacity="1"}
   else{const k=rm?1:.2;st.cx+=(x-st.cx)*k;st.cy+=(y-st.cy)*k;if(Math.abs(x-st.cx)+Math.abs(y-st.cy)>.4)again=true;else{st.cx=x;st.cy=y}}
   st.grad.setAttribute("cx",String(st.cx));st.grad.setAttribute("cy",String(st.cy));st.grad.setAttribute("r",String(R));
   // stars whose coloured part can show inside the spot
   const want=new Set<string>(),reach=R+P/2;
   for(let m=Math.floor((st.cx-reach)/P);m<=Math.ceil((st.cx+reach)/P);m++)for(let n=Math.floor((st.cy-oy-reach)/P);n<=Math.ceil((st.cy-oy+reach)/P);n++){
    const cx=m*P,cy=oy+n*P;if(Math.hypot(st.cx-cx,st.cy-cy)>reach)continue;
    const key=m+":"+n;want.add(key);
    if(!st.els.has(key)){const pl=document.createElementNS(NS,"polygon");pl.setAttribute("points",polys[0].pts);pl.setAttribute("transform",`translate(${cx} ${cy})`);pl.setAttribute("fill",COL[hash(key)%COL.length]);st.g.appendChild(pl);st.els.set(key,pl)}}
   st.els.forEach((el,key)=>{if(!want.has(key)){el.remove();st.els.delete(key)}});
   // the star the pointer is on (not the eased spot) decides the word colour; between stars the previous colour stays
   const m0=Math.round(x/P),n0=Math.round((y-oy)/P);
   for(let dm=-1;dm<=1;dm++)for(let dn=-1;dn<=1;dn++){const m=m0+dm,n=n0+dn;
    if(inside(x-m*P,y-oy-n*P,polys[0].xy)){const key=m+":"+n;if(key!==st.cur){st.cur=key;sec?.style.setProperty("--zc",COL[hash(key)%COL.length])}}}
  });
  if(again)raf=requestAnimationFrame(tick)};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 const move=(e:PointerEvent)=>{mouse=e.pointerType==="mouse";px=e.clientX;py=e.clientY;kick()};
 const leave=()=>{mouse=false;kick()};
 addEventListener("pointermove",move,{passive:true});document.documentElement.addEventListener("pointerleave",leave);
 return()=>{removeEventListener("pointermove",move);document.documentElement.removeEventListener("pointerleave",leave);if(raf)cancelAnimationFrame(raf)}},[]);
return null}
