import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const EC=['#VALUE!','#NUM!','#N/A','#REF!','#DIV/0!','#CIRC!','#NAME?'],Q=i=>{throw{e:EC[i]}},H=x=>isFinite(x)?x:Q(1);
const EP=-25569;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|([A-Za-z_$][A-Za-z0-9_.$:]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let P1,P2,P3,P4;
const nx=()=>{if(!P1.slice(P2).trim())P3=null;else{R.lastIndex=P2;const m=R.exec(P1);if(!m)Q(0);P2=R.lastIndex;P3=m[1]!==undefined?['n',+m[1]]:m[2]!==undefined?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?['w',m[3]]:['o',m[4]]}};
const o=v=>P3?.[0]=='o'&&P3[1]==v;
const x=v=>o(v)?nx():Q(0);
const B2=(n,ops)=>()=>{let a=n();while(P3?.[0]=='o'&&ops.includes(P3[1]))a=['b',P3[1],a,(nx(),n())];return a};
const k=()=>{const e=P3;nx();if(e===null)Q(0);
if(e[0]=='n'||e[0]=='s')return['l',e[1]];
if(e[0]=='w'){const w=e[1].toUpperCase();if(o('(')){nx();const a=[];if(!o(')')){a.push(j());while(o(',')){nx();a.push(j())}}x(')');return['f',w,a]}if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];
const m=/^\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?$/.exec(e[1]);
if(m){const a=+m[2],b=m[3]?+m[4]:a,c=m[1].charCodeAt(0)-64,d=m[3]?m[3].charCodeAt(0)-64:c,n=['g',c,a,d,b];P4.push(n);return n}
return['w',w]}
if(e[1]=='('){const a=j();x(')');return a}throw 0};
const u=()=>o('-')||o('+')?['u',P3[1],(nx(),u())]:k();
const y=()=>{let a=u();for(;o('%');nx())a=['c',a];return a};
let j=y;for(const q of['^','*/','+-','&','=<><><=>='])j=B2(j,q);
function p(a){P1=a;P2=0;P4=[];nx();const e=j();if(P3!==null)Q(0);return e}
function W(text){const L=[],M=[];
for(const line of text.split('\n')){if(line==='')continue;const[r,s]=line.split('\t'),c={ref:r,c:r.charCodeAt(0)-64,r:+r.slice(1),f:s[0]=='='};if(c.f){c.a=p(s.slice(1));c.d=P4}else c.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:isNaN(+s)?s:+s;L.push(c);M[c.r*32+c.c]=c}
const f=L.filter(x=>x.f);
for(const x of f){const o=[];for(const e of x.d)for(const h of f)if(h.c>=e[1]&&h.c<=e[3]&&h.r>=e[2]&&h.r<=e[4])o.push(h);x.e=o}
for(const x of f){const s=new Set(),q=x.e;let i=0;while(i<q.length){const g=q[i++];if(g===x){x.y=1;break}s.has(g)||(s.add(g),q.push(...g.e))}}
const V=(c,r)=>{const x=M[r*32+c]||{v:null};if(!x.f)return x.v;if(x.y)Q(5);if(x.v===undefined){try{x.v=ev(x.a)}catch(e){x.v=e}x.v??=0}if(x.v?.e)throw x.v;return x.v};
const U0=(c,r)=>{try{return V(c,r)}catch(e){return e}};
const ev=n=>{const k=n[0];
if(k=='l')return n[1];if(k=='g')return n[1]==n[3]&&n[2]==n[4]?V(n[1],n[2]):Q(0);if(k=='w')Q(6);
if(k=='u'){const v=ev(n[2]);return n[1]=='+'?v:-S(v)||0}
if(k=='c')return S(ev(n[1]))/100;
if(k=='f')return typeof J[n[1]]=='function'?J[n[1]](n[2]):Q(6);
return B(n[1],ev(n[2]),ev(n[3]))};
const U=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const S=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?+v:(m=>m?m[2]=='%'?+m[1]/100:+m[1]:Q(0))(U.exec(v));
const K=n=>''+ +n.toPrecision(15);
const X=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):K(v);
const B0=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:Q(0);
const q=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Df={number:0,string:''};
const O=(a,b)=>{a??=Df[typeof b]??false;b??=Df[typeof a]??false;const e=q(a),f=q(b);if(e!==f)return e<f?-1:1;if(e==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const h=n=>n[0]=='g'?n:null;
const L2=(q,G)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o};
const A4=(a,f)=>{const o=[];for(const n of a){const g=h(n);if(g!==null)o.push(...L2(g,V).filter(v=>typeof v=='number'));else o.push(S(ev(n)))}return f(o)};
const l0=(v,l,e)=>{let f=-1,k=-1;for(const x of l){k++;if(x===null||x?.e||q(x)!==q(v))continue;const o=O(x,v);if(!e){if(!o)return k}else if(e>0?o<=0:o>=0)f=k;else break}return f};
const g0=n=>S(ev(n))|0,c1=(a,b,c)=>{if(a.length<b||a.length>c)Q(0)};
const S2=x=>x.reduce((s,v)=>s+v,0);
const J={
SUM:a=>A4(a,x=>H(S2(x))),
AVERAGE:a=>A4(a,x=>x.length?H(S2(x)/x.length):Q(4)),
MIN:a=>A4(a,x=>x.length?Math.min(...x):0),
MAX:a=>A4(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const e of a){const g=h(e);if(g!==null){for(const v of L2(g,U0))if(typeof v=='number')n++;continue}let v=null;try{v=ev(e)}catch{}if(v!==null&&(typeof v!='string'||U.test(v)))n++}return n},
IF:a=>{c1(a,2,3);return B0(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{c1(a,3,4);const v=ev(a[0]);if(v===null)Q(2);const g=h(a[1]);if(g===null)Q(0);const c=g0(a[2]);const y=a.length===4?B0(ev(a[3])):true;if(c<1)Q(0);if(c>g[3]-g[1]+1)Q(3);const k=l0(v,L2([0,g[1],g[2],g[1],g[4]],U0),y);if(k<0)Q(2);return V(g[1]+c-1,g[2]+k)},
INDEX:a=>{c1(a,2,3);const g=h(a[0]);if(g===null)Q(0);let r=g0(a[1]);let c=1;if(a.length===3)c=g0(a[2]);else if(g[2]===g[4]&&g[3]>g[1])c=r,r=1;if(r<1||c<1)Q(0);if(r>g[4]-g[2]+1||c>g[3]-g[1]+1)Q(3);return V(g[1]+c-1,g[2]+r-1)},
MATCH:a=>{c1(a,2,3);const v=ev(a[0]);if(v===null)Q(2);const g=h(a[1]);if(g===null)Q(0);let e=1;if(a.length===3)e=g0(a[2]);if(g[2]!==g[4]&&g[1]!==g[3])Q(2);const k=l0(v,L2(g,U0),e);return k<0?Q(2):k+1},
CONCAT:a=>{let s='';for(const e of a){const g=h(e);for(const v of g!==null?L2(g,V):[ev(e)])s+=X(v)}return s},
LEFT:a=>z(a,true),RIGHT:a=>z(a,false),
LEN:a=>{c1(a,1,1);return X(ev(a[0])).length},
DATE:a=>{c1(a,3,3);const[y,m,d]=a.map(g0);if(y<1900||y>9999)Q(1);const o=y*12+(m-1),u=o/12|0,s=Date.UTC(u,o-u*12,1)/864e5+d-1-EP;if(s<61||s>2958465)Q(1);return s},
YEAR:a=>w0(a,0),MONTH:a=>w0(a,1),DAY:a=>w0(a,2)};
function z(a,l){c1(a,1,2);const t=X(ev(a[0]));const n=a[1]?g0(a[1]):1;if(n<0)Q(0);return l?t.slice(0,n):n===0?'':t.slice(-n)}
function w0(a,k){c1(a,1,1);let n=g0(a[0]);if(n<61||n>2958465)Q(1);const t=new Date((n+EP)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
function B(o,a,b){if(o=='&')return X(a)+X(b);
if('=<><><=>='.includes(o)){const e=O(a,b);return{'=':e==0,'<>':e!=0,'<':e<0,'>':e>0,'<=':e<=0,'>=':e>=0}[o]}
const x=S(a),y=S(b);const r={'+':x+y,'-':x-y,'*':x*y}[o];if(r!==undefined)return H(r);
if(o=='/')return y===0?Q(4):H(x/y);
!x&&(!y?Q(1):y<0?Q(4):0);const p=x**y;return p!=p?Q(1):H(p)}
const Y2=v=>v?.e??(typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v??0));
return f.map(x=>x.ref+'\t'+Y2(U0(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I)){const a=I+'/'+id,b=O+'/'+id;mkdirSync(b,{recursive:true});writeFileSync(b+'/values.txt',W(readFileSync(a+'/workbook.txt','utf8')))}
