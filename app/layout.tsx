import type {Metadata} from "next";
import {Instrument_Serif,Geist,Geist_Mono,IBM_Plex_Sans_Arabic} from "next/font/google";
import "./globals.css";
import {Providers} from "@/lib/i18n";import Nav from "@/components/Nav";import Footer from "@/components/Footer";
const serif=Instrument_Serif({subsets:["latin"],weight:"400",style:["normal","italic"],variable:"--f-serif"});
const sans=Geist({subsets:["latin"],variable:"--f-sans"});
const mono=Geist_Mono({subsets:["latin"],variable:"--f-mono"});
const ar=IBM_Plex_Sans_Arabic({subsets:["arabic"],weight:["300","400","500"],variable:"--f-ar"});
export const metadata:Metadata={title:"AbdElSalame Selimane · Independent Digital Studio"};
export default function Root({children}:{children:React.ReactNode}){
return <html lang="en" className={`${serif.variable} ${sans.variable} ${ar.variable} ${mono.variable}`}><body><Providers><Nav/><main>{children}</main><Footer/></Providers></body></html>}
