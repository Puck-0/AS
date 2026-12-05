import type {Cat} from "./data";
// Digital Bloom: one petal per service (s1..s7, names and descriptions already translated in lib/i18n + lib/extra).
// c = ceramic enamel colour (inlay), t = lighter tint for edges, particles and text so it reads on the near-black page.
// To add a service: add its s/d keys to the dictionaries, append an entry here (up to 8 petals fit the geometry).
// cat = the project category shown as a "related project" link, when one exists.
export type Svc={n:number;c:string;t:string;cat?:Cat};
export const BLOOM:Svc[]=[
{n:1,c:"#304B91",t:"#7FA2EE",cat:"websites"},   // cobalt
{n:2,c:"#4D9588",t:"#7EC8B8",cat:"webapps"},    // turquoise
{n:3,c:"#B88C38",t:"#E0C070",cat:"mobile"},     // Tlemcen ochre
{n:4,c:"#6B4F86",t:"#A98BC6"},                  // manganese
{n:5,c:"#D6CFB8",t:"#EFE9D6"},                  // porcelain ivory
{n:6,c:"#547A55",t:"#8DBE8D"},                  // jade
{n:7,c:"#A5573A",t:"#E08A63"}];                 // terracotta
export const NEUTRAL="#B9C3CF";
export const KEY="bloom:svc";
