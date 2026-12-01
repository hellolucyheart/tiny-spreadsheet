import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e1='#VALUE!',e2='#DIV/0!',e3='#REF!',e4='#NAME?',e5='#N/A',e6='#NUM!';
const E=c=>({e:c}),J=v=>v!==null&&typeof v==='object'&&typeof v.e==='string',fi=x=>isFinite(x)?x:E(e6);
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function K(s){const o=[];let a=0;while(a<s.length){if(!s.slice(a).trim())break;RX.lastIndex=a;const m=RX.exec(s);if(!m)throw 0;a=RX.lastIndex;let g=0;while(m[++g]===undefined);const t=m[g];o.push(g===1?[0,+t]:g===2?[0,t.slice(1,-1).replaceAll('""','"')]:g===3?[1,t.replaceAll('$','')]:g===4?[2,t.toUpperCase()]:[3,t])}return o}
let T,Q,N,gt;
const Z=v=>Q<N&&T[Q][0]===3&&T[Q][1]===v;
const X=v=>{if(!Z(v))throw 0;Q++};
const B=(n,ps,f)=>()=>{let a=n();while(Q<N&&T[Q][0]===3&&ps.includes(T[Q][1])){const o=T[Q++][1];a=f(o,a,n())}return a};
const ar=(o,a,b)=>{const x=tN(a);if(J(x))return x;const y=tN(b);if(J(y))return y;return o==='+'?fi(x+y):o==='-'?fi(x-y):o==='*'?fi(x*y):y===0?E(e2):fi(x/y)};
const pw=(o,a,b)=>{const x=tN(a);if(J(x))return x;const y=tN(b);if(J(y))return y;if(x===0&&y===0)return E(e6);if(x===0&&y<0)return E(e2);const p=Math.pow(x,y);return isNaN(p)?E(e6):fi(p)};
const cc=(o,a,b)=>{const s=tT(a);if(J(s))return s;const t=tT(b);return J(t)?t:s+t};
const cp=(o,a,b)=>{if(J(a))return a;if(J(b))return b;const q=od(a,b);return{'=':q===0,'<>':q!==0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[o]};
const SL=()=>{const s=Q;let d=0;while(Q<N){const z=T[Q];if(z[0]===3){if(z[1]==='(')d++;else if(z[1]===')'){if(d===0)break;d--}else if(z[1]===','&&d===0)break}Q++}return[s,Q]};
const evA=a=>{const i=Q,n=N;Q=a[0];N=a[1];const v=C();Q=i;N=n;return v};
const rf=a=>a[1]-a[0]===1&&T[a[0]][0]===1?T[a[0]][1]:null;
const rc=s=>{if(!s)return null;const[a,b]=s.split(':');const p=A(a);if(!b)return[p[0],p[1],p[0],p[1]];const q=A(b);return[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]};
const R=()=>{const z=T[Q++];if(!z)throw 0;if(z[0]===0)return z[1];
if(z[0]===1){const q=rc(z[1]);return q[0]===q[2]&&q[1]===q[3]?gt(q[0],q[1]):E(e1)}
if(z[0]===2){if(Z('(')){Q++;const a=[];if(!Z(')')){a.push(SL());while(Z(',')){Q++;a.push(SL())}}X(')');return FN(z[1],a)}if(z[1]==='TRUE'||z[1]==='FALSE')return z[1]==='TRUE';return E(e4)}
if(z[1]==='('){const e=C();X(')');return e}throw 0};
const U=()=>{if(Z('-')){Q++;const v=U(),x=tN(v);return J(x)?x:x===0?0:-x}return R()};
const Y=()=>{let a=U();while(Z('%')){Q++;const x=tN(a);a=J(x)?x:x/100}return a};
const W=B(Y,['^'],pw),D=B(W,['*','/'],ar),S=B(D,['+','-'],ar),H=B(S,['&'],cc),C=B(H,['=','<>','<','>','<=','>='],cp);
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(J(v))return v;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);return m===null?E(e1):m[2]==='%'?+m[1]/100:+m[1]};
const tT=v=>{if(typeof v==='string')return v;if(v===null)return'';if(J(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+(+v.toPrecision(15))};
const tB=v=>{if(typeof v==='boolean')return v;if(J(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E(e1)};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const od=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const q=rk(a),w=rk(b);if(q!==w)return q<w?-1:1;if(q===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(rf(x));if(q){for(const v of al(q)){if(J(v))return v;if(typeof v==='number')o.push(v)}}else{const v=tN(evA(x));if(J(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||J(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(o<=0)f=k;else break}return f};
const wh=v=>J(v)?v:Math.trunc(v),wn=a=>wh(tN(evA(a)));
const sd=(a,l)=>{const t=tT(evA(a[0]));if(J(t))return t;const n=a.length===2?wn(a[1]):1;if(J(n))return n;return l?t.slice(0,n):t.slice(-n)};
const pt=(a,k)=>{let s=tN(evA(a[0]));if(J(s))return s;s=Math.floor(s);const D=new Date(EP+s*DM);return[D.getUTCFullYear(),D.getUTCMonth()+1,D.getUTCDate()][k]};
const ag=(a,k)=>{const x=nm(a);if(J(x))return x;let s=0,m=x.length?x[0]:0;for(const v of x){s+=v;if(k===2&&v<m)m=v;if(k===3&&v>m)m=v}return k===0?fi(s):k===1?x.length?fi(s/x.length):E(e2):m};
const EP=Date.UTC(1899,11,30),DM=864e5;
const G={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(rf(x));if(q){for(const v of al(q))if(typeof v==='number')n++;continue}const v=evA(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&!J(tN(v))))n++}return n},
IF:a=>{const c=tB(evA(a[0]));if(J(c))return c;return c?evA(a[1]):a.length===3?evA(a[2]):false},
VLOOKUP:a=>{const v=evA(a[0]);if(J(v))return v;if(v===null)return E(e5);const q=rc(rf(a[1]));if(!q)return E(e1);const c=wn(a[2]);if(J(c))return c;const p=a.length===4?tB(evA(a[3])):true;if(J(p))return p;if(c>q[2]-q[0]+1)return E(e3);const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E(e5):gt(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rc(rf(a[0]));if(!q)return E(e1);let r=wn(a[1]);if(J(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(J(c))return c}if(r<1||c<1)return E(e1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(e3);return gt(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=evA(a[0]);if(J(v))return v;if(v===null)return E(e5);const q=rc(rf(a[1]));if(!q)return E(e1);let t=1;if(a.length===3){t=wn(a[2]);if(J(t))return t}const k=lk(v,al(q),t);return k<0?E(e5):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(rf(x));for(const v of q?al(q):[evA(x)]){const t=tT(v);if(J(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=tT(evA(a[0]));return J(t)?t:t.length},
DATE:a=>{const p=a.map(wn),bad=p.find(J);if(bad)return bad;const[y,m,d]=p;if(y<1900||y>9999)return E(e6);return(Date.UTC(y,m-1,d)-EP)/DM},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const FN=(n,a)=>{const f=G[n];return f===undefined?E(e4):f(a)};
function V(text){const L={},odr=[];
for(const line of text.split('\n')){if(!line)continue;const b=line.indexOf('\t'),ref=line.slice(0,b),c=ref.charCodeAt(0)-64,r=+ref.slice(1),s=line.slice(b+1),f=s[0]==='=';
const v=f?undefined:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const x={ref,c,r,f,t:f?K(s.slice(1)):null,v};L[r*32+c]=x;if(f)odr.push(x)}
for(const x of odr){const s=new Set();for(const z of x.t)if(z[0]===1){const q=rc(z[1]);for(const g of odr)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])s.add(g)}x.dp=[...s]}
const ci=new Set();
for(const x of odr){const seen=new Set([x]),st=[...x.dp];while(st.length){const w=st.pop();if(w===x){ci.add(x);break}if(seen.has(w))continue;seen.add(w);for(const y of w.dp)st.push(y)}}
gt=(c,r)=>{const x=L[r*32+c];if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return E('#CIRC!');if(x.v===undefined){const t0=T,i0=Q,n0=N;T=x.t;Q=0;N=T.length;const v=C();T=t0;Q=i0;N=n0;x.v=v===null?0:v}return x.v};
const fm=v=>J(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):''+(v===0?0:v);
return odr.map(x=>x.ref+'\t'+fm(gt(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const text=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',V(text))}
