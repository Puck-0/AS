// Real projects only. Add a project: append an entry here and its text keys (`<slug>_tag|badge|ov|ch|so|status|f1..fN`) in lib/extra.ts (en, fr, ar).
// `image` (a real screenshot in /public/projects) replaces the icon tile when provided.
export type Cat="websites"|"webapps"|"mobile"|"desktop"|"tools"|"experiments";
export type Project={slug:string;name:string;cat:Cat;tech:string[];stack:string[];features:number;wide?:boolean;icon?:string;image?:string;mark?:string;link?:string;shots?:string[];download?:string;ratio?:string};
export const P:Project[]=[
{slug:"margins",name:"Margins",cat:"mobile",wide:true,features:6,icon:"/projects/margins-icon.png",download:"https://github.com/iagamere/MMargins/releases/download/latest/Margins.apk",shots:["/projects/margins-1.webp","/projects/margins-2.webp","/projects/margins-3.webp","/projects/margins-4.webp","/projects/margins-5.webp","/projects/margins-6.webp","/projects/margins-7.webp","/projects/margins-8.webp"],
 tech:["React","TypeScript","Capacitor"],
 stack:["React 18","TypeScript","Vite","Capacitor 8","epub.js","PDF.js","IndexedDB","Zustand","Supabase","GitHub Actions"]},
{slug:"req-calculator",name:"REQ Calculator",cat:"webapps",features:7,shots:["/projects/req-1.webp","/projects/req-2.webp"],ratio:"600/1277",mark:"REQ",link:"https://abdelsalameselimane-cloud.github.io/A/",
 tech:["JavaScript","Firebase"],
 stack:["HTML","CSS","JavaScript","Firebase","XLSX / CSV export"]}];

// Text keys use underscores (req_calculator_name) while URLs use hyphens (req-calculator).
export const K=(p:Project)=>p.slug.replace(/-/g,"_");
