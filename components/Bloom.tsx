"use client";
import {useEffect,useRef,useState,type CSSProperties,type KeyboardEvent} from "react";
import Link from "next/link";import {motion} from "motion/react";
import {T,useTx} from "@/lib/i18n";import {P,K} from "@/lib/data";import {BLOOM,NEUTRAL,KEY} from "@/lib/bloom";import {EASE,DUR} from "@/lib/motion";
// ---- geometry: 8-fold rosette on a -200..200 viewBox, centre at 0,0, petal 0 points up. All numbers are deterministic (SSR-safe).
const f=(n:number)=>Math.round(n*100)/100;
const pt=(r:number,d:number):[number,number]=>{const a=(d-90)*Math.PI/180;return[r*Math.cos(a),r*Math.sin(a)]};
const q=(r:number,d:number)=>pt(r,d).map(f).join(",");
const G=Array.from({length:8},(_,k)=>{const d=k*45,e=d+22.5;
const [x1,y1]=pt(34,d-21),[x2,y2]=pt(192,d-21),[x3,y3]=pt(192,d+21),[x4,y4]=pt(34,d+21),[dx,dy]=pt(8,d);
return{
 L:[q(44,d-10),q(92,d-18),q(172,d),q(44,d)].join(" "),
 R:[q(44,d),q(172,d),q(92,d+18),q(44,d+10)].join(" "),
 edge:[q(44,d-10),q(92,d-18),q(172,d),q(92,d+18),q(44,d+10)].join(" "),
 inlay:[q(68,d-5),q(102,d-8.5),q(148,d),q(102,d+8.5),q(68,d+5)].join(" "),
 kite:[q(66,e),q(106,e-4),q(140,e),q(106,e+4)].join(" "),
 hit:`M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A192 192 0 0 1 ${f(x3)} ${f(y3)}L${f(x4)} ${f(y4)}A34 34 0 0 0 ${f(x1)} ${f(y1)}Z`,
 dx:f(dx)+"px",dy:f(dy)+"px"}});
const RING=Array.from({length:32},(_,i)=>q(i%2?178:191,i*11.25)).join(" ");
// ---- crystals: deterministic positions around the flower, a few adopt the active tint.
const CR=Array.from({length:28},(_,i)=>{const a=i*2.399963,r=.56+.44*((i*.618)%1);
return{l:f(50+r*52*Math.cos(a)),t:f(50+r*52*Math.sin(a)),s:f(3+(i%4)*1.3),du:16+(i*7)%14,de:-((i*3)%20),dx:((i*37)%41)-20,dy:14+(i*13)%30,tint:i%4===0}});
export default function Bloom(){
const t=useTx();
const [hover,setHover]=useState<number|null>(null),[sel,setSel]=useState<number|null>(null),[eng,setEng]=useState(false),[off,setOff]=useState(false);
const timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined),root=useRef<HTMLDivElement>(null),refs=useRef<(SVGGElement|null)[]>([]);
const active=hover??sel,S=active!==null?BLOOM[active]:null;
const rel=S?.cat?P.find(p=>p.cat===S.cat):undefined;
useEffect(()=>{const e=root.current;if(!e)return;const io=new IntersectionObserver(([x])=>setOff(!x.isIntersecting));io.observe(e);return()=>io.disconnect()},[]);
useEffect(()=>()=>clearTimeout(timer.current),[]);
const n=BLOOM.length;
function key(e:KeyboardEvent,i:number){
 if(e.key==="Enter"||e.key===" "){e.preventDefault();setSel(s=>s===i?null:i);return}
 const step=e.key==="ArrowRight"||e.key==="ArrowDown"?1:e.key==="ArrowLeft"||e.key==="ArrowUp"?-1:0;if(!step)return;
 e.preventDefault();const j=(i+step+n)%n;setSel(j);refs.current[j]?.focus()}
function go(){try{if(sel!==null)sessionStorage.setItem(KEY,String(BLOOM[sel].n));else sessionStorage.removeItem(KEY)}catch{}}
const paused=eng||sel!==null;
const heading=S?<T k={"s"+S.n}/>:<T k="ct"/>,body=S?<T k={"d"+S.n}/>:<T k="bh"/>;
return <div ref={root} className={`bloom relative grid gap-x-12 gap-y-10 lg:grid-cols-[6fr_5fr] lg:grid-rows-[auto_auto] ${off?"off":""}`}>
<div className="lg:col-start-1 lg:row-start-1 lg:self-end"><p className="eyebrow mb-8"><T k="cta2"/></p>
<h2 className="display min-h-[2.1em] text-[clamp(40px,6.6vw,108px)] lg:min-h-[3em]"><motion.span key={active??"d"} className="block" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:DUR.fast,ease:EASE}}>{heading}</motion.span></h2></div>
<div className="relative mx-auto aspect-square w-[min(86vw,540px)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:w-full lg:max-w-[560px]" onPointerEnter={e=>{if(e.pointerType==="mouse")setEng(true)}} onPointerLeave={e=>{if(e.pointerType==="mouse")setEng(false)}}>
<div aria-hidden className="pointer-events-none absolute -inset-[12%]" style={{"--bt":S?S.t:NEUTRAL} as CSSProperties}>{CR.map((c,i)=><i key={i} className={`bc ${c.tint?"tint":""}`} style={{left:c.l+"%",top:c.t+"%",width:c.s,height:c.s,"--du":c.du+"s","--de":c.de+"s","--x":c.dx+"px","--y":c.dy+"px"} as CSSProperties}/>)}</div>
<svg viewBox="-200 -200 400 400" role="radiogroup" aria-label={t("pt")} className={`bloom-spin relative h-full w-full touch-manipulation ${paused?"paused":""}`}>
<defs>
<linearGradient id="bl-l" gradientUnits="userSpaceOnUse" x1="-170" y1="-170" x2="170" y2="170"><stop offset="0" stopColor="#F1F3F6"/><stop offset=".3" stopColor="#A7AEB9"/><stop offset=".65" stopColor="#5B626D"/><stop offset="1" stopColor="#2E333A"/></linearGradient>
<linearGradient id="bl-r" gradientUnits="userSpaceOnUse" x1="-170" y1="-170" x2="170" y2="170"><stop offset="0" stopColor="#7C838E"/><stop offset=".5" stopColor="#3A3F47"/><stop offset="1" stopColor="#1C1F25"/></linearGradient>
<radialGradient id="bl-c" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#DDE1E7"/><stop offset=".55" stopColor="#7B828D"/><stop offset="1" stopColor="#23272D"/></radialGradient>
</defs>
<polygon points={RING} fill="none" stroke="rgba(185,195,207,.22)" strokeWidth=".8" aria-hidden/>
{G.map((g,k)=><polygon key={"k"+k} points={g.kite} fill="#0D0F13" stroke="rgba(185,195,207,.12)" strokeWidth=".6" aria-hidden/>)}
{G.map((g,k)=>{const sv=BLOOM[k];
 if(!sv)return <g key={k} aria-hidden><polygon points={g.L} fill="url(#bl-l)" opacity=".5"/><polygon points={g.R} fill="url(#bl-r)" opacity=".5"/><polygon points={g.edge} className="bp-edge"/></g>;
 const on=hover===k||(hover===null&&sel===k),isSel=sel===k;
 return <g key={k} ref={el=>{refs.current[k]=el}} role="radio" aria-checked={isSel} aria-label={t("s"+sv.n)} tabIndex={(sel??0)===k?0:-1}
  className={`bp-petal ${on?"on":""} ${isSel?"sel":""}`} style={{"--pc":sv.c,"--pt":sv.t,"--dx":g.dx,"--dy":g.dy} as CSSProperties}
  onPointerEnter={e=>{if(e.pointerType!=="mouse")return;clearTimeout(timer.current);timer.current=setTimeout(()=>setHover(k),70)}}
  onPointerLeave={()=>{clearTimeout(timer.current);setHover(null)}}
  onClick={()=>setSel(s=>s===k?null:k)} onKeyDown={e=>key(e,k)}>
  <polygon points={g.L} fill="url(#bl-l)"/><polygon points={g.R} fill="url(#bl-r)"/>
  <polygon points={g.inlay} className="bp-inlay"/><polygon points={g.edge} className="bp-edge"/>
  <path d={g.hit} fill="transparent"/></g>})}
<g aria-hidden><circle r="36" fill="url(#bl-c)" stroke="rgba(185,195,207,.35)" strokeWidth=".8"/>
<rect x="-15" y="-15" width="30" height="30" fill="none" stroke="rgba(9,10,12,.55)" strokeWidth="1.1"/><rect x="-15" y="-15" width="30" height="30" fill="none" stroke="rgba(9,10,12,.55)" strokeWidth="1.1" transform="rotate(45)"/></g>
</svg></div>
<div className="lg:col-start-1 lg:row-start-2 lg:self-start"><p className="lead min-h-[5.2em] text-muted" aria-hidden={!S}>{body}</p>
<p className="sr-only" aria-live="polite">{sel!==null?t("s"+BLOOM[sel].n):""}</p>
{rel&&<Link href={`/projects/${rel.slug}`} className="mt-6 inline-flex items-baseline gap-3 text-sm text-ti"><span className="eyebrow !text-[10px]"><T k="projects"/></span><T k={K(rel)+"_name"}/><span className="arrow" aria-hidden>→</span></Link>}
<div><Link href="/contact" onClick={go} className="btn mt-10"><T k="start"/></Link></div></div>
</div>}
