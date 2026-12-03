"use client";
import {X} from "./extra";import {MotionConfig} from "motion/react";import {createContext,useContext,useEffect,useState,ReactNode} from "react";
export type L="en"|"fr"|"ar";
export const D:Record<L,Record<string,string>>={
en:{home:"Home",projects:"Projects",services:"Services",about:"About",testimonials:"Testimonials",contact:"Contact",start:"Start a project",explore:"Explore projects",
h1:"Digital products, shaped with precision.",hp:"An independent studio designing and building websites, applications and AI-powered tools.",
ih:"Quiet interfaces. Careful engineering.",ip:"One person, one standard. Every project is designed and built by the same hands, from first sketch to final deploy.",
fh:"Selected work",demo:"Demo content",sh:"What I build",ct:"Let’s talk about your project",
s1:"Web design & development",s2:"Web applications",s3:"Mobile apps",s4:"UI/UX design",s5:"Custom software",s6:"AI integration & automation",s7:"Maintenance & support",
d1:"Fast, considered websites built around your content.",d2:"Interactive products with solid architecture.",d3:"Apps for phones, designed for touch.",d4:"Interfaces shaped through iteration.",d5:"Tools built around the way you work.",d6:"Practical AI wired into your workflow.",d7:"Updates, fixes and monitoring after launch.",
tn:"Sample text to preview the layout. Not a real review.",abp:"I run an independent digital studio. I care about the details people feel but rarely notice. Real biography details will be added here.",
name:"Name",email:"Email",msg:"Project description",send:"Preview send",need:"This field is required.",prev:"Preview only: this form does not send messages yet."},
fr:{home:"Accueil",projects:"Projets",services:"Services",about:"À propos",testimonials:"Témoignages",contact:"Contact",start:"Démarrer un projet",explore:"Voir les projets",
h1:"Des produits numériques, façonnés avec précision.",hp:"Un studio indépendant qui conçoit et réalise sites web, applications et outils dotés d’IA.",
ih:"Des interfaces discrètes. Une ingénierie soignée.",ip:"Une personne, une exigence. Chaque projet est conçu et réalisé par les mêmes mains, du premier croquis à la mise en ligne.",
fh:"Sélection",demo:"Contenu de démonstration",sh:"Ce que je construis",ct:"Parlons de votre projet",
s1:"Design et développement web",s2:"Applications web",s3:"Applications mobiles",s4:"Design UI/UX",s5:"Logiciels sur mesure",s6:"Intégration d’IA et automatisation",s7:"Maintenance et support",
d1:"Des sites rapides, pensés autour de votre contenu.",d2:"Des produits interactifs à l’architecture solide.",d3:"Des apps mobiles pensées pour le toucher.",d4:"Des interfaces affinées par itérations.",d5:"Des outils adaptés à votre façon de travailler.",d6:"Une IA concrète dans votre flux de travail.",d7:"Mises à jour, corrections et suivi après lancement.",
tn:"Texte d’exemple pour visualiser la mise en page. Ce n’est pas un vrai avis.",abp:"Je dirige un studio numérique indépendant. Je soigne les détails que l’on ressent sans les remarquer. La vraie biographie sera ajoutée ici.",
name:"Nom",email:"E-mail",msg:"Description du projet",send:"Aperçu d’envoi",need:"Ce champ est obligatoire.",prev:"Aperçu seulement : ce formulaire n’envoie pas encore de message."},
ar:{home:"الرئيسية",projects:"المشاريع",services:"الخدمات",about:"من أنا",testimonials:"الآراء",contact:"تواصل",start:"ابدأ مشروعًا",explore:"استكشف المشاريع",
h1:"منتجات رقمية مصاغة بدقة.",hp:"استوديو مستقل يصمّم ويبني المواقع والتطبيقات وأدوات الذكاء الاصطناعي.",
ih:"واجهات هادئة. هندسة متقنة.",ip:"شخص واحد ومعيار واحد. كل مشروع يُصمَّم ويُبنى بالأيدي نفسها، من أول رسم إلى النشر.",
fh:"أعمال مختارة",demo:"محتوى تجريبي",sh:"ما أبنيه",ct:"لنتحدث عن مشروعك",
s1:"تصميم وتطوير المواقع",s2:"تطبيقات الويب",s3:"تطبيقات الجوال",s4:"تصميم الواجهات",s5:"حلول برمجية مخصصة",s6:"دمج الذكاء الاصطناعي والأتمتة",s7:"الصيانة والدعم",
d1:"مواقع سريعة مبنية حول محتواك.",d2:"منتجات تفاعلية ببنية متينة.",d3:"تطبيقات للهواتف مصممة للمس.",d4:"واجهات تتطور عبر التجريب.",d5:"أدوات تناسب طريقة عملك.",d6:"ذكاء اصطناعي عملي في سير عملك.",d7:"تحديثات وإصلاحات ومتابعة بعد الإطلاق.",
tn:"نص تجريبي لمعاينة التصميم. ليس رأيًا حقيقيًا.",abp:"أدير استوديو رقميًا مستقلًا. أهتم بالتفاصيل التي يشعر بها الناس دون أن يلحظوها. ستُضاف هنا السيرة الحقيقية.",
name:"الاسم",email:"البريد الإلكتروني",msg:"وصف المشروع",send:"معاينة الإرسال",need:"هذا الحقل مطلوب.",prev:"معاينة فقط: هذا النموذج لا يرسل رسائل بعد."}};
export const tr=(l:L,k:string)=>X[l][k]??D[l][k]??X.en[k]??D.en[k];
const C=createContext<{l:L;set:(l:L)=>void}>({l:"en",set:()=>{}});
export const useL=()=>useContext(C);
export function Providers({children}:{children:ReactNode}){const[l,set]=useState<L>("en");
useEffect(()=>{document.documentElement.lang=l;document.body.classList.toggle("ar",l==="ar")},[l]);
return <C.Provider value={{l,set}}><MotionConfig reducedMotion="user">{children}</MotionConfig></C.Provider>}
// Text-level bidi only: the page itself is never switched to RTL.
export function T({k,className}:{k:string;className?:string}){const{l}=useL();const ar=l==="ar";
return <span className={className} dir={ar?"rtl":undefined} style={ar?{unicodeBidi:"isolate",textAlign:"left",display:"block"}:undefined}>{tr(l,k)}</span>}
export const useTx=()=>{const{l}=useL();return (k:string)=>tr(l,k)};
