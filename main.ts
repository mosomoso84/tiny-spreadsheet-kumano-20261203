import{mkdirSync as k,readdirSync as d,readFileSync as p,writeFileSync as w}from"node:fs";import{join as j}from"node:path";
const I=process.env.MAKEFUN_INPUT_DIR??"/input",O=process.env.MAKEFUN_OUTPUT_DIR??"/output",H=Math.floor,tN=v=>typeof v=="number",tS=v=>typeof v=="string",tB=v=>typeof v=="boolean",Z=25569;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const D={e:"#DIV/0!"},V={e:"#VALUE!"},FR={e:"#REF!"},NM={e:"#NAME?"},NA={e:"#N/A"},NU={e:"#NUM!"},CI={e:"#CIRC!"};
const X=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+Z,Y=n=>{const a=new Date((n-Z)*864e5).toISOString().slice(0,10).split("-");return[+a[0],+a[1],+a[2]]};
function P(f,nm){const ts=[];T.lastIndex=0;let m;for(;(m=T.exec(f));)ts.push(m);
 let i=0;const op=v=>ts[i]?.[5]==v,bn=(x,os)=>()=>{let a=x();while(ts[i]&&os.includes(ts[i][5]))a=["b",ts[i++][5],a,x()];return a},
  rc=s=>{s=s.replaceAll("$","");return[s.charCodeAt(0)-64,+s.slice(1)]};
 const pr=()=>{const c=ts[i++];if(c[1])return["l",+c[1]];if(c[2])return["l",c[2].slice(1,-1).replaceAll('""','"')];
  if(c[3]){const p=c[3].split(":"),a=rc(p[0]),b=p[1]?rc(p[1]):a;
   if(!p[1]){nm.push(a);return["r",a[0],a[1]]}
   nm.push([Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]);return["g",nm[nm.length-1]]}
  if(c[4]){const g=c[4].toUpperCase(),ag=[];if(!op("("))return g=="TRUE"?["l",true]:g=="FALSE"?["l",false]:["v"];
   for(i++;!op(")");op(",")&&i++)ag.push(cm());i++;return["f",g,ag]}
  const e=cm();i++;return e};
 const un=()=>op("-")||op("+")?["n",ts[i++][5],un()]:pr(),pc=()=>{let a=un();for(;op("%");i++)a=["p",a];return a};
 let cm=pc;for(const os of[["^"],["*","/"],["+","-"],["&"],["=","<>","<",">","<=",">="]]){const g0=cm;cm=bn(g0,os)}return cm()}
function B(txt){const A=new Map,G=[];
 for(const l of txt.split("\n")){if(!l)continue;let[r,s]=l.split("\t");const c=r.charCodeAt(0)-64;r=+r.slice(1);
  if(s[0]=="="){const nm=[],o={c,r,i:G.length,nm,ast:P(s.slice(1),nm)};G.push(o);A.set(r*32+c,o)}
  else A.set(r*32+c,{v:s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s})}
 const dp=G.map(o=>{const s=new Set;for(const n of o.nm){if(n.length==2){const g=A.get(n[1]*32+n[0]);if(g?.i!=null)s.add(g.i)}else for(let j=0;j<G.length;j++){const h=G[j];if(h.c>=n[0]&&h.c<=n[2]&&h.r>=n[1]&&h.r<=n[3])s.add(j)}}return[...s]}),cc=new Set;
 for(let k=0;k<G.length;k++){const st=[...dp[k]],se=new Set;while(st.length){const x=st.pop();if(x==k){cc.add(k);break}if(!se.has(x)){se.add(x);st.push(...dp[x])}}}
 const q=v=>typeof v=="object"&&v!==null&&v.e!=null,NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const N=v=>{if(tN(v))return v;if(v===null)return 0;if(q(v))throw v;if(tB(v))return v?1:0;const m=NR.exec(v);if(!m)throw V;return+m[1]/(m[2]?100:1)},
  S=v=>{if(tS(v))return v;if(v===null)return"";if(q(v))throw v;if(tB(v))return v?"TRUE":"FALSE";return String(Number(v.toPrecision(15)))},
  Q=v=>{if(tB(v))return v;if(q(v))throw v;if(v===null)return false;if(tN(v))return v!==0;if(/^(true|false)$/i.test(v))return v.toUpperCase()=="TRUE";throw V};
 const RK=v=>tN(v)?0:tS(v)?1:2,nl=v=>tN(v)?0:tS(v)?"":false;
 const OD=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=nl(b);else b=nl(a)}
  const x=RK(a),y=RK(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}
  return Math.sign(Number(a)-Number(b))};
 const LK=(v,ls,g)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];
   if(x===null||v===null||q(x)||q(v)||RK(x)!=RK(v))continue;const o=OD(x,v);
   if(g===0){if(o===0)return k}else if(g===1?o<=0:o>=0)f=k;else break}return f};
 const R=n=>n[0]=="g"?n[1]:n[0]=="r"?[n[1],n[2],n[1],n[2]]:null,
  L=g=>{const o=[];for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)o.push(C(c,r));return o},
  wh=Math.trunc,t=(a,l,h)=>a.length>=l&&a.length<=h,i=x=>Number.isFinite(x)?x:NU,MM=f=>a=>{const x=u(a);return x.length?f(...x):0};
 const u=a=>{const out=[];for(const x of a){const g=R(x);
   if(g)for(const v of L(g)){if(q(v))throw v;if(tN(v))out.push(v)}else out.push(N(E(x)))}return out};
 function SD(a,g){if(!t(a,1,2))return V;const s=S(E(a[0])),n=a.length==2?wh(N(E(a[1]))):1;if(n<0)return V;
  return g?s.slice(0,n):n===0?"":s.slice(-n)}
 function PT(a,g){if(!t(a,1,1))return V;const n=H(N(E(a[0])));if(n<61||n>2958465)throw NU;return Y(n)[g]}
 const U={SUM:a=>i(u(a).reduce((s,y)=>s+y,0)),
  AVERAGE:a=>{const x=u(a);if(!x.length)return D;return i(x.reduce((s,y)=>s+y,0)/x.length)},
  MIN:MM(Math.min),MAX:MM(Math.max),
  COUNT:a=>{let n=0;for(const x of a){const g=R(x);
    if(g){for(const v of L(g))if(tN(v))n++;continue}
   const v=E(x);if(tN(v))n++;else if(tB(v)||tS(v)){try{N(v);n++}catch{}}}return n},
  IF:a=>{if(!t(a,2,3))return V;return Q(E(a[0]))?E(a[1]):a.length==3?E(a[2]):false},
  VLOOKUP:a=>{if(!t(a,3,4))return V;const v=E(a[0]);if(q(v))throw v;const g=R(a[1]);if(!g)return V;
   const c2=wh(N(E(a[2]))),ap=a.length==4?Q(E(a[3])):true;if(c2<1)return V;if(c2>g[2]-g[0]+1)return FR;
   const ks=L([g[0],g[1],g[0],g[3]]),k=LK(v,ks,ap?1:0);return k<0?NA:C(g[0]+c2-1,g[1]+k)},
  INDEX:a=>{if(!t(a,2,3))return V;const g=R(a[0]);if(!g)return V;let r=wh(N(E(a[1]))),c=1;
   if(a.length==3)c=wh(N(E(a[2])));else if(g[1]==g[3]&&g[0]<g[2]){c=r;r=1}
   return r<1||c<1?V:r>g[3]-g[1]+1||c>g[2]-g[0]+1?FR:C(g[0]+c-1,g[1]+r-1)},
  MATCH:a=>{if(!t(a,2,3))return V;const v=E(a[0]);if(q(v))throw v;const g=R(a[1]);if(!g)return V;let f=1;
   if(a.length==3)f=Math.sign(wh(N(E(a[2]))));if(g[1]!=g[3]&&g[0]!=g[2])return NA;const k=LK(v,L(g),f);return k<0?NA:k+1},
  CONCAT:a=>{let s="";for(const x of a)for(const v of R(x)?L(R(x)):[E(x)])s+=S(v);return s},
  LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
  LEN:a=>{if(!t(a,1,1))return V;return S(E(a[0])).length},
  DATE:a=>{if(!t(a,3,3))return V;const p=a.map(x=>wh(N(E(x))));if(p[0]<1900||p[0]>9999)return NU;
   const mo=p[0]*12+p[1]-1,y=H(mo/12),s=X(y,mo-y*12+1,1)+p[2]-1;if(s<61||s>2958465)return NU;return s},
  YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
 function E(n){const k=n[0];if(k=="l")return n[1];if(k=="r")return C(n[1],n[2]);if(k=="g")throw V;if(k=="v")throw NM;
  if(k=="n"){const v=E(n[2]);if(n[1]=="+")return v;const x=N(v);return x===0?0:-x}
  if(k=="p")return N(E(n[1]))/100;
  if(k=="f"){const f=U[n[1]];if(!f)throw NM;return f(n[2])}
  return BO(n[1],E(n[2]),E(n[3]))}
 function BO(o,a,b){if(o=="&")return S(a)+S(b);
  if(!"+-*/^".includes(o)){if(q(a))throw a;if(q(b))throw b;const r=OD(a,b);
   return o=="<>"?r!=0:o[0]=="<"?(r<0||o.length>1&&r==0):o[0]==">"?(r>0||o.length>1&&r==0):r==0}
  const x=N(a),y=N(b);
  if(o=="+")return i(x+y);if(o=="-")return i(x-y);if(o=="*")return i(x*y);
  if(o=="/"){if(y===0)throw D;return i(x/y)}
  if(x===0&&y===0)throw NU;if(x===0&&y<0)throw D;
  const p=Math.pow(x,y);if(Number.isNaN(p))throw NU;return i(p)}
 function C(c,r){const x=A.get(r*32+c);if(!x)return null;if(x.i==null)return x.v;if(cc.has(x.i))return CI;
  if(x.v===undefined){let z=E(x.ast);x.v=z===null?0:z}return x.v}
 const FM=v=>q(v)?v.e:tB(v)?(v?"TRUE":"FALSE"):tS(v)?JSON.stringify(v):String(v);
 return G.map(o=>{const r=String.fromCharCode(64+o.c)+o.r;let s;try{s=FM(C(o.c,o.r))}catch(x){s=x.e}return r+"\t"+s+"\n"}).join("")}
for(const id of d(I).sort()){k(j(O,id),{recursive:true});w(j(O,id,"values.txt"),B(p(j(I,id,"workbook.txt"),"utf8")))}
