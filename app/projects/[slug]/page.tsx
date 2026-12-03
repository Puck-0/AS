import {P} from "@/lib/data";import Case from "./Case";
export const dynamicParams=false;
export function generateStaticParams(){return P.map(p=>({slug:p.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <Case slug={slug}/>}
