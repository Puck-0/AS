// "Desert Rose": procedural 12-fold metal sculpture (Z-up, metres). No external assets.
type V=[number,number,number];
export type Part={position:Float32Array,normal:Float32Array,color:Float32Array};
export const SYMMETRY=12;
const FACETS=11,PLATINUM:V=[.62,.60,.57],SILVER:V=[.91,.90,.88],CHAMPAGNE:V=[.83,.66,.40],ROSE:V=[.86,.53,.42];
// root radius, half length, half width, half thickness, elevation, roll, angular offset, fold, curl, height
export const TIERS=[
[.030,.074,.052,.0050,-8,68,0,.012,.010,-.010],[.028,.065,.048,.0047,14,52,.5,.011,.012,0],
[.024,.056,.043,.0044,32,70,0,.010,-.009,.006],[.020,.046,.037,.0040,50,48,.5,.008,.009,.012],
[.012,.036,.030,.0036,66,74,.25,.006,-.006,.016],[.006,.026,.022,.0030,78,55,.75,.004,.004,.020],
[.026,.054,.040,.0042,-34,62,.5,.009,-.008,-.012],[.016,.038,.030,.0036,-58,74,0,.006,.006,-.016]];
const add=(...v:V[]):V=>v.reduce((a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]]);
const mul=(a:V,s:number):V=>[a[0]*s,a[1]*s,a[2]*s];
const sub=(a:V,b:V)=>add(a,mul(b,-1));
const cross=(a:V,b:V):V=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=(a:V)=>mul(a,1/(Math.hypot(...a)||1));
const mix=(a:V,b:V,t:number)=>add(a,mul(sub(b,a),t));
const smooth=(a:number,b:number,x:number)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
function tone(p:V,fold:number){const r=Math.hypot(p[0],p[1],p[2]*.8);let c=mix(PLATINUM,SILVER,smooth(.08,.17,r));
c=mix(c,CHAMPAGNE,.85*(1-smooth(.025,.115,r)));return mix(c,ROSE,.75*fold*(1-smooth(.05,.14,r)))}
type Face={i:number[],flat:boolean};
function build(v:V[],c:V[],faces:Face[]):Part{const sum:V[]=v.map(()=>[0,0,0]);
const fn=faces.map(f=>{const[a,b,d]=f.i.map(k=>v[k]);let n=cross(sub(b,a),sub(d,a));if(f.i.length===4)n=cross(sub(d,a),sub(v[f.i[3]],b));
if(!f.flat)f.i.forEach(k=>sum[k]=add(sum[k],n));return unit(n)});
const P:number[]=[],N:number[]=[],C:number[]=[];
faces.forEach((f,k)=>{for(let t=1;t<f.i.length-1;t++)for(const j of[f.i[0],f.i[t],f.i[t+1]]){P.push(...v[j]);N.push(...(f.flat?fn[k]:unit(sum[j])));C.push(...c[j])}});
return{position:new Float32Array(P),normal:new Float32Array(N),color:new Float32Array(C)}}
export function blade(tier:number[],rings:number,perFacet:number):Part{
const[r0,a,b,thick,elev,roll,,fold,curl,height]=tier,e=elev*Math.PI/180,g=roll*Math.PI/180;
const grow:V=[Math.cos(e),0,Math.sin(e)],up:V=[-Math.sin(e),0,Math.cos(e)],width=add([0,Math.cos(g),0],mul(up,Math.sin(g)));
const normal=unit(cross(grow,width)),centre=add(mul(grow,r0+a*.62),[0,0,height]),seg=FACETS*perFacet,step=2*Math.PI/FACETS,band=Math.round(rings*.75);
const point=(i:number,j:number,s:number):V=>{const rho=i/rings,th=2*Math.PI*j/seg,out=Math.cos(step/2)/Math.cos((th%step)-step/2)*1.035;
const ct=Math.cos(th),u=rho*out*ct,w=rho*out*Math.sin(th)*(1+.1*ct),tip=1+.1*Math.max(0,ct)**6,m=(u+1)/2;
const bend=fold*Math.sin(w*Math.PI*.95)*(.35+.65*m)+curl*Math.max(0,m)**2.4;
const half=thick*Math.max(0,1-rho*rho)**.85*(1+.1*(Math.floor(rho*5)%2)*(1-rho));
return add(centre,mul(grow,u*a*tip),mul(width,w*b),mul(normal,bend+s*half))};
const v:V[]=[],c:V[]=[],faces:Face[]=[];
const vert=(i:number,j:number,s:number)=>{const p=point(i,j,s);v.push(p);c.push(tone(p,(s>0?1:.35)*(1-i/rings*.7)));return v.length-1};
const range=(n:number)=>Array.from({length:n},(_,k)=>k);
const rim=range(seg).map(j=>vert(rings,j,0));
for(const s of[1,-1]){const mid=vert(0,0,s),R=range(rings-1).map(i=>range(seg).map(j=>vert(i+1,j,s)));R.push(rim);
const put=(i:number[],flat:boolean)=>faces.push({i:s>0?i:i.reverse(),flat});
for(let j=0;j<seg;j++){const k=(j+1)%seg;put([mid,R[0][j],R[0][k]],false);
for(let i=0;i<R.length-1;i++)put([R[i][j],R[i+1][j],R[i+1][k],R[i][k]],i>=band)}}
return build(v,c,faces)}
export function core():Part{const cols=SYMMETRY*4,prof=[[.010,-.026],[.026,-.014],[.034,0],[.030,.014],[.020,.025],[.009,.031]];
const v:V[]=[],faces:Face[]=[],put=(...i:number[])=>faces.push({i,flat:true});
prof.forEach(([r,z],i)=>{for(let j=0;j<cols;j++){const t=2*Math.PI*(j+.5*(i%2))/cols,s=r*(1+.16*(j%4===0?1:j%4===2?-.4:0));v.push([s*Math.cos(t),s*Math.sin(t),z])}});
for(let i=0;i<prof.length-1;i++)for(let j=0;j<cols;j++){const k=(j+1)%cols,p=i*cols,q=p+cols;
if(i%2===0){put(p+j,p+k,q+j);put(p+k,q+k,q+j)}else{put(p+j,p+k,q+k);put(p+j,q+k,q+j)}}
const bot=v.length,top=bot+1,last=(prof.length-1)*cols;v.push([0,0,-.031],[0,0,.037]);
for(let j=0;j<cols;j++){const k=(j+1)%cols;put(bot,k,j);put(top,last+j,last+k)}
return build(v,v.map(p=>tone(p,.6)),faces)}
