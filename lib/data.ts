// Real projects only. Add a project: append an entry here and its text keys (`<slug>_tag|badge|ov|ch|so|status|f1..fN`) in lib/extra.ts (en, fr, ar).
// `image` (a real screenshot in /public/projects) replaces the icon tile when provided.
export type Cat="websites"|"webapps"|"mobile"|"desktop"|"tools"|"experiments";
export type Project={slug:string;name:string;cat:Cat;tech:string[];stack:string[];features:number;wide?:boolean;icon?:string;image?:string;link?:string};
export const P:Project[]=[
{slug:"margins",name:"Margins",cat:"mobile",wide:true,features:6,icon:"/projects/margins-icon.png",
 tech:["React","TypeScript","Capacitor"],
 stack:["React 18","TypeScript","Vite","Capacitor 8","epub.js","PDF.js","IndexedDB","Zustand","Supabase","GitHub Actions"]}];
