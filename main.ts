import fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const[V,D,G,M,A,U,C]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean',isA=v=>Array.isArray(v);
const X=v=>isS(v)&&v[0]=='#';
const R=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([\w][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function tk(s){const o=[];let m,k;R.lastIndex=0;while(s.slice(R.lastIndex).trim()){m=R.exec(s);if(!m)throw 0;for(k=1;m[k]===undefined;k++);o.push([k-1,k==1?+m[1]:k==2?m[2].slice(1,-1):k==3?m[3].replaceAll('$',''):k==4?m[4].toUpperCase():m[5]]);}return o;}
function wb(text){
 const S={},L=[],F=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t'),[c,r]=cc(ref),x={c,r};
  if(s[0]=='='){x.t=tk(s.slice(1));L.push(ref);F.push(x)}
  else x.v=s[0]=="'"?s.slice(1):{TRUE:!0,FALSE:!1}[s]??(/^-?[\d.]+$/.test(s)?+s:s);
  S[r*32+c]=x;
 }
 const rc=s=>{const p=s.split(':'),a=cc(p[0]),b=p.length>1?cc(p[1]):a;return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];};
 const sc=y=>{const o=[];for(const t of y.t){if(t[0]!=2)continue;const q=rc(t[1]);for(const z of F)if(z.c>=q[0]&&z.c<=q[2]&&z.r>=q[1]&&z.r<=q[3])o.push(z);}return o;};
 const Y=new Set();
 for(const f of F){const sn=new Set,st=[f];while(st.length){const y=st.pop();if(y===f&&sn.size){Y.add(f);break;}if(sn.has(y))continue;sn.add(y);st.push(...sc(y));}}
 let T,J;
 const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const val=v=>isA(v)?v[0]==v[2]&&v[1]==v[3]?w(v[0],v[1]):V:v;
 const N=v=>{v=val(v);if(isN(v))return v;if(v==null)return 0;if(X(v))return v;if(isB(v))return+v;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:V;};
 const W=v=>{v=val(v);if(isS(v))return v;if(v==null)return '';if(isB(v))return v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15);};
 const B=v=>{v=val(v);if(isB(v))return v;if(X(v))return v;if(v==null)return!1;if(isN(v))return v!==0;return(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:V;};
 const K=v=>isN(v)?0:isS(v)?1:2;
 const bl=v=>isN(v)?0:isS(v)?'':!1;
 const Q=(a,b)=>{a=a??bl(b);b=b??bl(a);const x=K(a),y=K(b);if(x!=y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);};
 const w=(c,r)=>{const x=S[r*32+c];if(!x)return null;if(!x.t)return x.v;if(Y.has(x))return C;return x.v??=e(x);};
 const e=x=>{const p=T,q=J;T=x.t;J=0;let v;try{v=val(ex(4))}catch{v=V}T=p;J=q;return v??0;};
 const l=(q,e2)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(e2??q[2]);c++)o.push(w(c,r));return o;};
 const n=s=>{const o=[];for(const a of s)for(const v of isA(a)?l(a):[N(a)]){if(X(v))return v;if(isN(v))o.push(v);}return o;};
 const k=(v,ls,t)=>{let f=-1,j=-1;for(const x of ls){j++;if(x===null||X(x)||K(x)!=K(v))continue;const o=Q(x,v);if(!t){if(o==0)return j;}else if(o*t<=0)f=j;else break;}return f;};
 const h=v=>X(v)?v:v|0,u=x=>isFinite(x)?x:U,ac=(s,a,b)=>{if(s.length<a|s.length>b)throw V},iv=a=>h(N(a));
 const LV=['^','*/','+-','&',['=','<>','<','>','<=','>=']];
 const ex=d=>{let x=d?ex(d-1):un();while(T[J]?.[0]==4&&LV[d].includes(T[J][1])){const o=T[J++][1];x=bn(o,x,d?ex(d-1):un());}return x;};
 const un=()=>{const o=isOp('-')||isOp('+')?T[J++][1]:0;let x=o?un():pr();x=o=='-'?ng(x):o=='+'?val(x):x;while(isOp('%')){J++;if(X(x=N(x)))return x;x/=100;}return x;};
 const isOp=v=>T[J]?.[0]==4&&T[J][1]==v;
 const pr=()=>{
  const x=T[J++];
  if(x[0]<2)return x[1];
  if(x[0]==2)return rc(x[1]);
  if(x[0]==3){
   if(isOp('(')){J++;const a=[];while(!isOp(')')){a.push(ex(4));if(isOp(','))J++;}J++;const f=FN[x[1]];if(!f)return M;return val(f(a));}
   return x[1]=='TRUE'?!0:x[1]=='FALSE'?!1:M;
  }
  const v=ex(4);J++;return v;
 };
 const ng=v=>{const x=N(v);return X(x)?x:x==0?0:-x;};
 const bn=(o,a,b)=>{
  a=val(a);b=val(b);
  if(X(a))return a;
  if(X(b))return b;
  if(o=='&')return W(a)+W(b);
  if(LV[4].includes(o)){const r=Q(a,b);return[r==0,r!=0,r<0,r>0,r<=0,r>=0][LV[4].indexOf(o)];}
  const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
  if(o!='/'&&o!='^')return u({'+':x+y,'-':x-y,'*':x*y}[o]);
  if(o=='/')return y?u(x/y):D;
  if(!x&&y<=0)return y?D:U;
  return u(x**y);
 };
 const sd=(s,lf)=>{ac(s,1,2);const t=W(s[0]);if(X(t))return t;const n=s.length>1?iv(s[1]):1;if(X(n))return n;if(n<0)return V;return lf?t.slice(0,n):n==0?'':t.slice(-n);};
 const pt=(s,k2)=>{if(s.length!=1)return V;let n=N(s[0]);if(X(n))return n;n=Math.floor(n);if(n<61|n>2958465)return U;const z=new Date((n-25569)*864e5);return k2==0?z.getUTCFullYear():k2==1?z.getUTCMonth()+1:z.getUTCDate();};
 const ex2=(s,hi)=>{const x=n(s);if(X(x))return x;let m=x.length?x[0]:0;for(const y of x)if(hi?y>m:y<m)m=y;return m;};
 const FN={
  SUM:s=>{const x=n(s);return X(x)?x:u(x.reduce((a,b)=>a+b,0));},
  AVERAGE:s=>{const x=n(s);if(X(x))return x;if(!x.length)return D;return u(x.reduce((a,b)=>a+b,0)/x.length);},
  MIN:s=>ex2(s,0),
  MAX:s=>ex2(s,1),
  COUNT:s=>{let m=0;for(const a of s){const r=isA(a);for(const v of r?l(a):[a])if(isN(v)||!r&&(isB(v)||isS(v)&&!X(N(v))))m++;}return m;},
  IF:s=>{ac(s,2,3);const c=B(s[0]);if(X(c))return c;return c?s[1]:s.length>2?s[2]:!1;},
  VLOOKUP:s=>{ac(s,3,4);const v=val(s[0]);if(X(v))return v;if(v==null)return A;const q=s[1];if(!isA(q))return V;const c=iv(s[2]);if(X(c))return c;const p=B(s[3]??!0);if(X(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return G;const kk=k(v,l(q,q[0]),p?1:0);if(kk<0)return A;return w(q[0]+c-1,q[1]+kk);},
  INDEX:s=>{ac(s,2,3);const q=s[0];if(!isA(q))return V;let r=iv(s[1]);if(X(r))return r;let c=iv(s[2]??1);if(X(c))return c;if(s.length<3&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1|c<1)return V;if(r>q[3]-q[1]+1|c>q[2]-q[0]+1)return G;return w(q[0]+c-1,q[1]+r-1);},
  MATCH:s=>{ac(s,2,3);const v=val(s[0]);if(X(v))return v;if(v==null)return A;const q=s[1];if(!isA(q))return V;let t=iv(s[2]??1);if(X(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return A;const kk=k(v,l(q),t);if(kk<0)return A;return kk+1;},
  CONCAT:s=>{let o='';for(const a of s)for(const v of isA(a)?l(a):[a]){const t=W(v);if(X(t))return t;o+=t;}return o;},
  LEFT:s=>sd(s,1),
  RIGHT:s=>sd(s,0),
  LEN:s=>{if(s.length!=1)return V;const t=W(s[0]);return X(t)?t:t.length;},
  DATE:s=>{if(s.length!=3)return V;const p=s.map(iv);for(const v of p)if(X(v))return v;if(p[0]<1900|p[0]>9999)return U;const x=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(!isFinite(x)|x<61|x>2958465)return U;return x;},
  YEAR:s=>pt(s,0),
  MONTH:s=>pt(s,1),
  DAY:s=>pt(s,2),
 };
 const fmt=v=>X(v)?v:isB(v)?(v?'TRUE':'FALSE'):isS(v)?JSON.stringify(v):''+v;
 return L.map(ref=>ref+'\t'+fmt(w(...cc(ref)))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){
 const p=O+'/'+id;fs.mkdirSync(p,{recursive:!0});
 fs.writeFileSync(p+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
