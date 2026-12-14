"use client";
import {useEffect} from "react";
// If a page fails to load (most often an old cached script after a new deploy), reload once by itself; if it still fails, show a button instead of a bare error.
export default function Error({error,reset}:{error:Error&{digest?:string};reset:()=>void}){
useEffect(()=>{console.error(error);
 try{const stale=/ChunkLoad|Loading chunk|dynamically imported|module script|Failed to fetch/i.test(error.name+" "+error.message);
  if(stale&&!sessionStorage.getItem("reloaded")){sessionStorage.setItem("reloaded","1");location.reload()}}catch{}},[error]);
return <main className="mx-auto grid min-h-[70vh] max-w-[640px] place-content-center gap-6 px-6 text-center">
<h1 className="display text-4xl">Something went wrong</h1>
<p className="text-muted">The page could not load. Try again; if it persists, reload with Ctrl+Shift+R.</p>
<div className="flex justify-center gap-3"><button type="button" className="btn" onClick={()=>{try{sessionStorage.removeItem("reloaded")}catch{}location.reload()}}>Reload</button><a className="btn ghost" href="./">Home</a></div></main>}
