// Original architectural composition: metallic slab, shadowed side plane, light slit, floor reflection. Varies per project.
export function Art({i}:{i:number}){const x=40+i*26,k=i*9;return <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
<defs><linearGradient id={`m${i}`} x1="0" x2="1"><stop offset="0" stopColor="#23272e"/><stop offset=".42" stopColor="#dfe5ec"/><stop offset=".5" stopColor="#7a8594"/><stop offset="1" stopColor="#12141a"/></linearGradient>
<radialGradient id={`l${i}`} cx={.25+i*.12} cy=".15" r=".8"><stop stopColor="#8DAAC6" stopOpacity=".28"/><stop offset="1" stopColor="#8DAAC6" stopOpacity="0"/></radialGradient>
<linearGradient id={`f${i}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#B9C3CF" stopOpacity=".22"/><stop offset="1" stopColor="#B9C3CF" stopOpacity="0"/></linearGradient></defs>
<rect width="400" height="500" fill="#0c0e12"/><rect width="400" height="500" fill={`url(#l${i})`}/>
<polygon points="230,110 340,92 340,395 230,410" fill="#14171d" stroke="#292D34"/><line x1="230" y1="110" x2="230" y2="410" stroke="#B9C3CF" strokeOpacity=".7"/>
<g transform={`translate(${x} 0)`}><polygon points={`0,${70+k} 150,${40+k} 150,${410} 0,${440}`} fill={`url(#m${i})`}/><polygon points={`150,${40+k} 188,${52+k} 188,${402} 150,410`} fill="#090A0C"/><line x1="0" y1={70+k} x2="150" y2={40+k} stroke="#F0EEE9" strokeOpacity=".8"/></g>
<rect y="428" width="400" height="72" fill={`url(#f${i})`}/><line y1="428" y2="428" x2="400" stroke="#292D34"/></svg>}
