import {P} from "@/lib/data";import Case from "./Case";
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return {title:P.find(p=>p.slug===slug)?.name,robots:{index:false}}} // demo content: not indexed
export function generateStaticParams(){return P.map(p=>({slug:p.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <Case slug={slug}/>}
