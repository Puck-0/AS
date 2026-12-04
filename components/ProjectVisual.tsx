import type {Project} from "@/lib/data";
const b=process.env.NEXT_PUBLIC_BASE_PATH||"";
// Real assets only: a screenshot when provided, otherwise the project's app icon on a lit graphite panel.
export default function ProjectVisual({p}:{p:Project}){
return <div className="absolute inset-0 overflow-hidden bg-graphite">
<div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_28%,rgba(141,170,198,.24),transparent_66%)]"/>
{p.image?<img src={b+p.image} alt="" className="absolute inset-0 h-full w-full object-cover"/>
:p.icon?<div className="absolute inset-0 grid place-items-center"><img src={b+p.icon} alt="" width={512} height={512} className="w-[34%] max-w-[220px] rounded-[22%] shadow-[0_40px_80px_-20px_rgba(0,0,0,.95),0_0_0_1px_rgba(185,195,207,.18)]"/></div>
:<div className="display absolute inset-0 grid place-items-center text-6xl text-ti/80">{p.mark??p.name}</div>}
<div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-void/70 to-transparent"/></div>}
