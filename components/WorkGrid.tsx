"use client";
import {AnimatePresence,motion} from "motion/react";import type {Project} from "@/lib/data";import Card from "./Card";import {EASE} from "@/lib/motion";
// Work is laid out in two columns: wide (landscape) projects on the left, tall ones on the right. The right column stays in view while the
// left one scrolls past, so a short column never leaves a hole. With only one kind of project it falls back to a plain two-column grid.
const item=(p:Project)=><motion.div layout key={p.slug} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.97}} transition={{duration:.4,ease:EASE}}><Card p={p}/></motion.div>;
export default function WorkGrid({items}:{items:Project[]}){
const L=items.filter(p=>p.wide),R=items.filter(p=>!p.wide);
if(!L.length||!R.length)return <div className="grid items-start gap-x-8 gap-y-16 md:grid-cols-2"><AnimatePresence mode="popLayout">{items.map(item)}</AnimatePresence></div>;
return <div className="grid gap-x-8 gap-y-16 md:grid-cols-12 md:items-start">
<div className="flex flex-col gap-16 md:col-span-7"><AnimatePresence mode="popLayout">{L.map(item)}</AnimatePresence></div>
<div className="flex flex-col gap-16 md:sticky md:top-28 md:col-span-5"><AnimatePresence mode="popLayout">{R.map(item)}</AnimatePresence></div></div>}
