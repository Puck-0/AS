// Five original architectural compositions (doorway, fan of blades, stepped slabs, portal + halo, diagonal plane) sharing one material language.
export function Art({i}:{i:number}){const v=i%5,id=`a${i}`,u=(k:string)=>`url(#${id}${k})`,slit="opacity-70 transition-opacity duration-700 ease-out group-hover:opacity-100";
return <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
<defs>
<linearGradient id={`${id}m`} x1="0" x2="1"><stop offset="0" stopColor="#1a1d23"/><stop offset=".38" stopColor="#e8edf3"/><stop offset=".48" stopColor="#8995a4"/><stop offset=".7" stopColor="#262b33"/><stop offset="1" stopColor="#0d0f13"/></linearGradient>
<linearGradient id={`${id}c`} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#262a32"/><stop offset="1" stopColor="#0e1013"/></linearGradient>
<linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".6"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
<radialGradient id={`${id}g`} cx={[.5,.7,.3,.5,.75][v]} cy=".15" r=".9"><stop stopColor="#8DAAC6" stopOpacity=".32"/><stop offset="1" stopColor="#8DAAC6" stopOpacity="0"/></radialGradient>
<radialGradient id={`${id}v`} cx=".5" cy=".5" r=".75"><stop offset=".55" stopOpacity="0"/><stop offset="1" stopOpacity=".72"/></radialGradient>
<linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#B9C3CF" stopOpacity=".2"/><stop offset="1" stopColor="#B9C3CF" stopOpacity="0"/></linearGradient>
<filter id={`${id}n`}><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed={i+3}/><feColorMatrix values="0 0 0 0 .8 0 0 0 0 .85 0 0 0 0 .9 0 0 0 .55 0"/></filter>
<filter id={`${id}x`} x="-60%" y="-20%" width="220%" height="140%"><feGaussianBlur stdDeviation="8"/></filter></defs>
<rect width="400" height="500" fill="#0a0c0f"/><rect width="400" height="500" fill={u("g")}/>
<polygon points="260,0 400,0 400,320 110,500" fill={u("b")} className="opacity-[.07] transition-opacity duration-700 group-hover:opacity-[.16]"/>
{v===0&&<><polygon points="36,40 176,70 176,430 36,458" fill={u("c")}/><polygon points="224,70 364,36 364,462 224,430" fill={u("c")}/><g className={slit}><rect x="166" y="70" width="68" height="362" fill="#fff" filter={u("x")}/><rect x="190" y="70" width="20" height="362" fill="#fff"/></g><line x1="176" y1="70" x2="176" y2="430" stroke="#fff" strokeOpacity=".8"/><line x1="224" y1="70" x2="224" y2="430" stroke="#fff" strokeOpacity=".5"/></>}
{v===1&&<>{[0,1,2,3,4,5,6].map(k=><rect key={k} x="186" y={70+k*3} width="28" height="350" fill={u("m")} opacity={.22+k*.12} transform={`rotate(${-32+k*10.5} 200 428)`}/>)}<g className={slit}><line x1="200" y1="70" x2="200" y2="428" stroke="#8DAAC6" strokeWidth="1.2"/><circle cx="200" cy="428" r="4" fill="#fff" filter={u("x")}/></g></>}
{v===2&&<>{[0,1,2,3].map(k=><g key={k}><polygon points={`${60+k*40},${380-k*70} ${200+k*40},${380-k*70} ${232+k*40},${360-k*70} ${92+k*40},${360-k*70}`} fill="#cfd7e0" opacity=".45"/><rect x={60+k*40} y={380-k*70} width="140" height="50" fill={u("c")}/><rect x={60+k*40} y={380-k*70} width="140" height="1.2" fill="#fff" opacity=".75"/></g>)}<rect className={slit} x="30" y="430" width="340" height="1.6" fill="#fff"/></>}
{v===3&&<><circle cx="200" cy="250" r="150" fill="none" stroke="#B9C3CF" strokeOpacity=".5" strokeWidth=".8"/><path d="M110 440V200a90 90 0 0 1 180 0v240Z" fill={u("c")} stroke="#B9C3CF" strokeOpacity=".35"/><g className={slit}><path d="M150 440V210a50 50 0 0 1 100 0v230Z" fill="#fff" filter={u("x")} opacity=".85"/><path d="M175 440V215a25 25 0 0 1 50 0v225Z" fill="#fff"/></g></>}
{v===4&&<><polygon points="50,432 240,60 344,100 344,432" fill={u("m")}/><polygon points="240,60 344,100 344,432 300,432 300,118" fill="#090A0C" opacity=".55"/><g className={slit}><line x1="50" y1="432" x2="240" y2="60" stroke="#fff" strokeWidth="1.6"/></g></>}
<rect y="430" width="400" height="70" fill={u("f")}/><line y1="430" y2="430" x2="400" stroke="#B9C3CF" strokeOpacity=".18"/>
<rect width="400" height="500" filter={u("n")} opacity=".14" style={{mixBlendMode:"overlay"}}/><rect width="400" height="500" fill={u("v")}/></svg>}
