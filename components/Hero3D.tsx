"use client";
import {Canvas,useFrame} from "@react-three/fiber";
import {Environment,Lightformer,PerformanceMonitor,MeshReflectorMaterial,Sparkles} from "@react-three/drei";
import {EffectComposer,Bloom,Vignette,Noise,ToneMapping,N8AO} from "@react-three/postprocessing";
import {ToneMappingMode} from "postprocessing";
import {useEffect,useMemo,useRef,useState} from "react";import * as THREE from "three";
import {SYMMETRY,TIERS,blade,core,type Part} from "@/lib/rose";
// "Desert Rose": 8 tiers of faceted metal blades around a dense core (geometry in lib/rose.ts).
function geometry(p:Part){const g=new THREE.BufferGeometry();
for(const k of["position","normal","color"] as const)g.setAttribute(k,new THREE.BufferAttribute(p[k],3));return g}
function Rose({mobile}:{mobile:boolean}){const g=useRef<THREE.Group>(null!),spin=useRef<THREE.Group>(null!),en=useRef(0);
const rm=typeof window!=="undefined"&&matchMedia("(prefers-reduced-motion:reduce)").matches;
const{blades,nucleus,material}=useMemo(()=>({blades:TIERS.map(t=>geometry(blade(t,mobile?12:20,mobile?4:6))),nucleus:geometry(core()),
material:new THREE.MeshPhysicalMaterial({vertexColors:true,metalness:1,roughness:.16,clearcoat:.5,clearcoatRoughness:.05,envMapIntensity:1.35})}),[mobile]);
useEffect(()=>()=>{blades.forEach(b=>b.dispose());nucleus.dispose();material.dispose()},[blades,nucleus,material]);
useFrame(({pointer},dt)=>{const o=g.current;if(rm){o.scale.setScalar(1);return}
en.current+=(1-en.current)*.04;const k=en.current;o.scale.setScalar(.88+.12*k);o.position.y=(1-k)*-.6;
spin.current.rotation.z+=Math.min(dt,.05)*.12;
o.rotation.y+=((pointer.x*.3)-o.rotation.y)*.05;o.rotation.x+=((-pointer.y*.15)-o.rotation.x)*.05});
const step=2*Math.PI/SYMMETRY;
return <group ref={g}><group position={[0,.15,0]} rotation={[.7,0,0]}><group rotation={[-Math.PI/2,0,0]} scale={17}><group ref={spin}>
{TIERS.map((t,i)=>Array.from({length:SYMMETRY},(_,n)=><mesh key={i+"-"+n} geometry={blades[i]} material={material} rotation={[0,0,(n+t[6])*step]}/>))}
<mesh geometry={nucleus} material={material}/></group></group></group></group>}
function Fallback(){return <div className="flex h-full items-center justify-center"><img src={`${process.env.NEXT_PUBLIC_BASE_PATH||""}/desert-rose.webp`} alt="" className="h-auto max-h-full w-full max-w-[560px] object-contain"/></div>}
const L:[number[],number[],number,string][]=[[[0,8,1],[16,1.4,1],12,"#fff"],[[-8,0,3],[1.2,14,1],14,"#ffebdb"],[[7,1,5],[1,10,1],10,"#dfe9ff"],[[3,-5,6],[7,7,1],2.5,"#6f8cff"],[[0,-6,2],[14,1,1],3,"#aab6c4"],[[0,3,9],[10,.6,1],4,"#fff"]];
export default function Hero3D(){const[mobile]=useState(()=>innerWidth<860),hi=mobile?1.25:1.75,[dpr,setDpr]=useState(hi);
const ok=useMemo(()=>{try{const c=document.createElement("canvas");return !!(c.getContext("webgl2")||c.getContext("webgl"))}catch{return false}},[]);
if(!ok)return <Fallback/>;
const fx=<><Bloom intensity={.5} luminanceThreshold={.9} luminanceSmoothing={.2} mipmapBlur/><Vignette offset={.28} darkness={.85}/><Noise opacity={.035}/><ToneMapping mode={ToneMappingMode.AGX}/></>;
return <Canvas flat dpr={dpr} camera={{position:[0,.5,15.5],fov:28}} gl={{antialias:false,powerPreference:"high-performance"}}>
<color attach="background" args={["#090A0C"]}/><PerformanceMonitor onDecline={()=>setDpr(1)} onIncline={()=>setDpr(hi)}/>
<Environment resolution={mobile?256:512}>{L.map(([p,s,i,c],k)=><Lightformer key={k} form="rect" position={p as [number,number,number]} scale={s as [number,number,number]} intensity={i} color={c} target={[0,0,0]}/>)}</Environment>
<Rose mobile={mobile}/>
{!mobile&&<Sparkles count={50} scale={[12,8,6]} size={1.2} speed={.15} color="#B9C3CF" opacity={.45}/>}
{!mobile&&<mesh rotation-x={-Math.PI/2} position={[0,-3.2,0]}><planeGeometry args={[40,40]}/><MeshReflectorMaterial blur={[400,100]} resolution={512} mixBlur={1} mixStrength={40} roughness={1} depthScale={1} color="#0a0b0e" metalness={.5} mirror={0}/></mesh>}
{mobile?<EffectComposer multisampling={0}>{fx}</EffectComposer>:<EffectComposer multisampling={0}><N8AO aoRadius={1.4} intensity={2} distanceFalloff={1}/>{fx}</EffectComposer>}</Canvas>}
