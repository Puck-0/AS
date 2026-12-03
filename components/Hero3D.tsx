"use client";
import {Canvas,useFrame} from "@react-three/fiber";
import {Environment,Lightformer,PerformanceMonitor,MeshReflectorMaterial,Sparkles} from "@react-three/drei";
import {EffectComposer,Bloom,Vignette,Noise,ToneMapping,N8AO} from "@react-three/postprocessing";
import {ToneMappingMode} from "postprocessing";
import {useMemo,useRef,useState} from "react";import * as THREE from "three";
// "The Aperture": a brushed-titanium monolith with an arched doorway of light, a thin halo behind it and a hairline light edge.
// Built procedurally (Shape + Extrude), no external assets.
function Monolith({mobile}:{mobile:boolean}){const g=useRef<THREE.Group>(null!),en=useRef(0);
const rm=typeof window!=="undefined"&&matchMedia("(prefers-reduced-motion:reduce)").matches;
const geo=useMemo(()=>{const w=1.5,h=3.1,r=.62,cy=-.35,s=new THREE.Shape();
s.moveTo(-w,-h);s.lineTo(-r,-h);s.lineTo(-r,cy);s.absarc(0,cy,r,Math.PI,0,true);s.lineTo(r,-h);s.lineTo(w,-h);s.lineTo(w,h);s.lineTo(-w,h);s.closePath();
const e=new THREE.ExtrudeGeometry(s,{depth:.8,bevelEnabled:true,bevelThickness:.05,bevelSize:.04,bevelSegments:mobile?2:4,curveSegments:mobile?24:64});e.translate(0,0,-.4);return e},[mobile]);
useFrame(({pointer,clock})=>{const o=g.current;if(rm){o.scale.setScalar(1);return}
en.current+=(1-en.current)*.04;const t=clock.elapsedTime,k=en.current;o.scale.setScalar(.88+.12*k);o.position.y=(1-k)*-.6;
o.rotation.y+=((-.5+Math.sin(t*.3)*.12+pointer.x*.3)-o.rotation.y)*.05;o.rotation.x+=((-pointer.y*.06)-o.rotation.x)*.05});
return <group ref={g}>
<mesh geometry={geo}><meshPhysicalMaterial color="#aeb8c4" metalness={1} roughness={.36} clearcoat={.45} clearcoatRoughness={.22} envMapIntensity={1.5}/></mesh>
<mesh position={[0,-.7,-.36]}><planeGeometry args={[1.18,4.8]}/><meshBasicMaterial color="#f4f8ff" toneMapped={false}/></mesh>
<mesh position={[-1.5,0,.45]}><boxGeometry args={[.025,6.2,.02]}/><meshBasicMaterial color="#ffffff" toneMapped={false}/></mesh>
<mesh position={[2.7,-.9,-1.5]}><boxGeometry args={[1.1,4.4,.5]}/><meshStandardMaterial color="#12151a" metalness={.85} roughness={.32}/></mesh>
<mesh position={[-2.8,-1.7,-.9]}><boxGeometry args={[.8,2.6,.4]}/><meshStandardMaterial color="#12151a" metalness={.85} roughness={.32}/></mesh>
<mesh position={[0,.25,-1.4]}><torusGeometry args={[3.9,.012,8,240]}/><meshBasicMaterial color="#dfe9ff" toneMapped={false}/></mesh></group>}
function Fallback(){return <div className="flex h-full items-center justify-center"><svg width="260" height="320" viewBox="0 0 100 124" fill="none" stroke="#B9C3CF" strokeWidth=".5"><path d="M20 118V10h60v108H62V62a12 12 0 0 0-24 0v56Z"/><circle cx="50" cy="56" r="40" opacity=".5"/><path d="M42 118V62a8 8 0 0 1 16 0v56" stroke="#fff" opacity=".8"/></svg></div>}
const L:[number[],number[],number,string][]=[[[0,8,1],[16,1.4,1],12,"#fff"],[[-8,0,3],[1.2,14,1],14,"#fff"],[[7,1,5],[1,10,1],10,"#dfe9ff"],[[3,-5,6],[7,7,1],2.5,"#6f8cff"],[[0,-6,2],[14,1,1],3,"#aab6c4"],[[0,3,9],[10,.6,1],4,"#fff"]];
export default function Hero3D(){const[mobile]=useState(()=>innerWidth<860),hi=mobile?1.25:1.75,[dpr,setDpr]=useState(hi);
const ok=useMemo(()=>{try{const c=document.createElement("canvas");return !!(c.getContext("webgl2")||c.getContext("webgl"))}catch{return false}},[]);
if(!ok)return <Fallback/>;
const fx=<><Bloom intensity={.5} luminanceThreshold={.9} luminanceSmoothing={.2} mipmapBlur/><Vignette offset={.28} darkness={.85}/><Noise opacity={.035}/><ToneMapping mode={ToneMappingMode.AGX}/></>;
return <Canvas flat dpr={dpr} camera={{position:[0,.5,15.5],fov:28}} gl={{antialias:false,powerPreference:"high-performance"}}>
<color attach="background" args={["#090A0C"]}/><PerformanceMonitor onDecline={()=>setDpr(1)} onIncline={()=>setDpr(hi)}/>
<Environment resolution={mobile?256:512}>{L.map(([p,s,i,c],k)=><Lightformer key={k} form="rect" position={p as [number,number,number]} scale={s as [number,number,number]} intensity={i} color={c} target={[0,0,0]}/>)}</Environment>
<Monolith mobile={mobile}/>
{!mobile&&<Sparkles count={50} scale={[12,8,6]} size={1.2} speed={.15} color="#B9C3CF" opacity={.45}/>}
{!mobile&&<mesh rotation-x={-Math.PI/2} position={[0,-3.2,0]}><planeGeometry args={[40,40]}/><MeshReflectorMaterial blur={[400,100]} resolution={512} mixBlur={1} mixStrength={40} roughness={1} depthScale={1} color="#0a0b0e" metalness={.5} mirror={0}/></mesh>}
{mobile?<EffectComposer multisampling={0}>{fx}</EffectComposer>:<EffectComposer multisampling={0}><N8AO aoRadius={1.4} intensity={2} distanceFalloff={1}/>{fx}</EffectComposer>}</Canvas>}
