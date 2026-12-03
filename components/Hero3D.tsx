"use client";
import {Canvas,useFrame} from "@react-three/fiber";import {Environment,Lightformer,PerformanceMonitor,MeshReflectorMaterial,Sparkles} from "@react-three/drei";
import {EffectComposer,Bloom,Vignette,Noise,ToneMapping,N8AO} from "@react-three/postprocessing";
import {ToneMappingMode} from "postprocessing";
import {useMemo,useRef,useState} from "react";import * as THREE from "three";
// Half-twisted titanium ribbon (rounded-rect section) closing on itself, with a dark monolith and a halo behind.
function ribbon(M:number,N:number){const R=2.15,W=1,Th=.2,n=3.2,pos=new Float32Array((M+1)*N*3),idx:number[]=[];
for(let i=0;i<=M;i++){const u=i/M*Math.PI*2,h=u/2,ch=Math.cos(h),sh=Math.sin(h);for(let j=0;j<N;j++){const p=j/N*Math.PI*2,cp=Math.cos(p),sp=Math.sin(p),a=Math.sign(cp)*Math.abs(cp)**(2/n)*W,b=Math.sign(sp)*Math.abs(sp)**(2/n)*Th,rr=R+a*ch-b*sh,k=(i*N+j)*3;pos[k]=rr*Math.cos(u);pos[k+1]=rr*Math.sin(u);pos[k+2]=a*sh+b*ch}}
for(let i=0;i<M;i++)for(let j=0;j<N;j++){const a=i*N+j,b=i*N+(j+1)%N,c=(i+1)*N+j,d=(i+1)*N+(j+1)%N;idx.push(a,c,b,b,c,d)}
const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
const nm=g.attributes.normal as THREE.BufferAttribute;for(let j=0;j<N;j++){const p=j,q=M*N+(j+N/2)%N,v=new THREE.Vector3(nm.getX(p)+nm.getX(q),nm.getY(p)+nm.getY(q),nm.getZ(p)+nm.getZ(q)).normalize();nm.setXYZ(p,v.x,v.y,v.z);nm.setXYZ(q,v.x,v.y,v.z)}return g}
function Sculpture({mobile}:{mobile:boolean}){const en=useRef(0),g=useRef<THREE.Group>(null!),r=useRef<THREE.Mesh>(null!);const geo=useMemo(()=>ribbon(mobile?160:360,mobile?28:44),[mobile]);
const rm=typeof window!=="undefined"&&matchMedia("(prefers-reduced-motion:reduce)").matches;
useFrame(({pointer,clock})=>{if(rm){g.current.scale.setScalar(1);return}const t=clock.elapsedTime;en.current+=(1-en.current)*.035;g.current.scale.setScalar(.8+.2*en.current);g.current.rotation.y=-.35+Math.sin(t*.4)*.25+pointer.x*.5;g.current.rotation.x=.2-pointer.y*.25;r.current.rotation.z=t*.2});
return <group ref={g}><mesh ref={r} geometry={geo}><meshPhysicalMaterial color="#eef2f7" metalness={1} roughness={.06} clearcoat={1} clearcoatRoughness={.02} envMapIntensity={1.9}/></mesh>
<mesh position={[0,.2,-1.6]}><boxGeometry args={[1.5,5.6,.35]}/><meshStandardMaterial color="#0b0d11" metalness={.7} roughness={.45}/></mesh>
<mesh position={[0,.2,-2.2]}><torusGeometry args={[3.9,.012,8,200]}/><meshBasicMaterial color="#B9C3CF"/></mesh></group>}
function Fallback(){return <div className="flex h-full items-center justify-center"><svg width="320" height="320" viewBox="0 0 100 100" fill="none" stroke="#B9C3CF" strokeWidth=".4"><ellipse cx="50" cy="50" rx="38" ry="22" transform="rotate(-20 50 50)"/><ellipse cx="50" cy="50" rx="38" ry="14" transform="rotate(25 50 50)"/><rect x="43" y="14" width="14" height="72"/></svg></div>}
const L:[number[],number[],number,string][]=[[[0,8,1],[16,1.4,1],14,"#fff"],[[-8,0,3],[1.2,14,1],12,"#fff"],[[7,1,5],[1,10,1],9,"#dfe9ff"],[[3,-5,6],[7,7,1],3.5,"#6f8cff"],[[-4,2,-8],[8,3,1],3,"#ffe2c8"],[[0,-6,2],[14,1,1],4,"#aab6c4"],[[0,3,9],[10,.6,1],5,"#fff"]];
export default function Hero3D(){const[mobile]=useState(()=>innerWidth<860),hi=mobile?1.25:1.75,[dpr,setDpr]=useState(hi);
const ok=useMemo(()=>{try{const c=document.createElement("canvas");return !!(c.getContext("webgl2")||c.getContext("webgl"))}catch{return false}},[]);
if(!ok)return <Fallback/>;
const fx=<><Bloom intensity={.42} luminanceThreshold={.86} luminanceSmoothing={.25} mipmapBlur/><Vignette offset={.28} darkness={.82}/><Noise opacity={.035}/><ToneMapping mode={ToneMappingMode.AGX}/></>;
return <Canvas flat dpr={dpr} camera={{position:[0,0,17],fov:28}} gl={{antialias:false,powerPreference:"high-performance"}}>
<color attach="background" args={["#090A0C"]}/><PerformanceMonitor onDecline={()=>setDpr(1)} onIncline={()=>setDpr(hi)}/>
<Environment resolution={mobile?256:512}>{L.map(([p,s,i,c],k)=><Lightformer key={k} form="rect" position={p as [number,number,number]} scale={s as [number,number,number]} intensity={i} color={c} target={[0,0,0]}/>)}<Lightformer form="ring" color="#8DAAC6" intensity={3} scale={9} position={[0,0,-7]} target={[0,0,0]}/></Environment>
<Sculpture mobile={mobile}/>
{!mobile&&<Sparkles count={40} scale={[12,8,6]} size={1.3} speed={.2} color="#B9C3CF" opacity={.5}/>}
{!mobile&&<mesh rotation-x={-Math.PI/2} position={[0,-3.3,0]}><planeGeometry args={[40,40]}/><MeshReflectorMaterial blur={[400,100]} resolution={512} mixBlur={1} mixStrength={45} roughness={1} depthScale={1} color="#0a0b0e" metalness={.5} mirror={0}/></mesh>}
{mobile?<EffectComposer multisampling={0}>{fx}</EffectComposer>:<EffectComposer multisampling={0}><N8AO aoRadius={1.2} intensity={2} distanceFalloff={1}/>{fx}</EffectComposer>}</Canvas>}
