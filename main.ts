import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,mk=c=>({e:c}),D=mk('#DIV/0!'),V=mk('#VALUE!'),Rf=mk('#REF!'),Nm=mk('#NAME?'),Na=mk('#N/A'),Nu=mk('#NUM!'),Ci=mk('#CIRC!'),er=v=>v&&v.e,fin=x=>isFinite(x)?x:Nu,CP={'=':0,'<>':1,'<':2,'>':3,'<=':4,'>=':5},TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,cv=s=>[s.charCodeAt(0)-64,+s.slice(1)],PR={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1};
const tk=s=>{let o=[],a=0,m;TK.lastIndex=0;while(a<s.length){m=TK.exec(s);if(!m)break;a=TK.lastIndex;
let k=1;while(k<5&&!m[k])k++;o.push(['nsrwo'[k-1],m[k]]);}return o;};
const sh=text=>{
const U=(o,A)=>()=>{let v=A();if(o==='+')return v;let x=N(v);return er(x)?x:o==='%'?x/100:-x;};
const ps=s=>{const t=tk(s);let i=0,G=[];
const is=v=>t[i]&&t[i][0]==='o'&&t[i][1]===v;
const R=(f,r)=>(f.r=r,G.push(r),f);
const pr=()=>{let x=t[i++];
if(!x)throw 0;
if(x[0]==='n')return()=>+x[1];
if(x[0]==='s')return()=>x[1].slice(1,-1).replaceAll('""','"');
if(x[0]==='r'){let[p,q]=x[1].replaceAll('$','').split(':'),a=cv(p),b=q?cv(q):a;if(!q)return R(()=>gv(a[0],a[1]),[...a,...a]);return R(()=>V,[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]);}
if(x[0]==='w'){let w=x[1].toUpperCase();if(is('(')){i++;let A=[];while(!is(')')){A.push(ex(1));is(',')&&i++;}i++;return()=>F[w]?F[w](A):Nm;}return w==='TRUE'||w==='FALSE'?()=>w==='TRUE':()=>Nm;}
let e=ex(1);i++;return e;};
const un=()=>{let o=is('-')||is('+')?t[i++][1]:0,A=o?un():pr();if(o)A=U(o,A);while(is('%')){i++;A=U('%',A);}return A;};
const ex=p=>{let a=un();while(t[i]&&PR[t[i][1]]>=p){let o=t[i++][1],q=PR[o],A=a,B=ex(q+1);a=()=>bi(o,A(),B());}return a;};
return[ex(1),G];};
let at={},L=[],Fs=[],ci=[],gv=(c,r)=>{let y=at[r*32+c];if(!y)return null;if(!y.f)return y.v;if(ci.includes(y))return Ci;if(y.v==null)y.v=y.a()??0;return y.v;};
for(let line of text.split('\n')){if(!line)continue;let[ref,s]=line.split('\t'),[c,r]=cv(ref),x={c,r,f:s[0]==='='};
if(x.f){let[a,g]=ps(s.slice(1));x.a=a;x.g=g;Fs.push(x);L.push([ref,c,r]);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;at[r*32+c]=x;}
for(let f of Fs){let o=new Set();for(let q of f.g)for(let g of Fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])o.add(g);f.d=o;}
for(let f of Fs){let s=[...f.d],n=[];while(s.length){let w=s.pop();if(w===f){ci.push(f);break;}if(n.includes(w))continue;n.push(w);s.push(...w.d);}}
const N=v=>typeof v=='number'?v:v==null?0:er(v)?v:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):V)(/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v)),T=v=>typeof v=='string'?v:v==null?'':er(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'',B=v=>typeof v=='boolean'?v:er(v)?v:v==null?false:typeof v=='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:V,rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,O=(a,b)=>{a=a??[0,'',false][rk(b)];b=b??[0,'',false][rk(a)];let d=rk(a)-rk(b);if(d)return d;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;},cs=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o;},ns=a=>{let o=[];for(let x of a){if(x.r){for(let v of cs(x.r)){if(er(v))return v;if(typeof v=='number')o.push(v);}}else{let v=N(x());if(er(v))return v;o.push(v);}}return o;},lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||er(x)||rk(x)!==rk(v))continue;let o=O(x,v);if(t===0){if(o===0)return k;}else if(o*t<=0)f=k;else break;}return f;},wh=v=>er(v)?v:v-v%1,wn=a=>wh(N(a())),ct=(a,l,h)=>a.length>=l&&a.length<=h,EP=Date.UTC(1899,11,30),sd=(a,l)=>{if(!ct(a,1,2))return V;let t=T(a[0]());if(er(t))return t;let n=a.length===2?wn(a[1]):1;if(er(n))return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):'';},pt=(a,k)=>{if(!ct(a,1,1))return V;let n=N(a[0]());if(er(n))return n;n-=n%1;if(n<61||n>2958465)return Nu;let s=new Date(n*864e5+EP).toISOString();return[+s.slice(0,4),+s.slice(5,7),+s.slice(8,10)][k];},sm2=(a,av)=>{let x=ns(a);if(er(x))return x;if(av&&!x.length)return D;let s=0;for(let v of x)s+=v;return fin(av?s/x.length:s);},mm=(a,h)=>{let x=ns(a);if(er(x))return x;return x.reduce((m,v)=>h?v>m?v:m:v<m?v:m,x.length?x[0]:0);},bi=(op,a,b)=>{if(er(a))return a;if(er(b))return b;if(op==='&')return T(a)+T(b);if(op in CP){let o=O(a,b);return[o===0,o!==0,o<0,o>0,o<=0,o>=0][CP[op]];}let x=N(a),y=N(b);if(er(x))return x;if(er(y))return y;if(op==='/')return y===0?D:fin(x/y);if(op==='^'){if(x===0)return y>0?0:y===0?Nu:D;let p=x**y;return p!==p?Nu:fin(p);}return fin(op==='+'?x+y:op==='-'?x-y:x*y);};
const F={SUM:a=>sm2(a,0),AVERAGE:a=>sm2(a,1),MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT(a){let n=0;for(let x of a){if(x.r){for(let v of cs(x.r))if(typeof v=='number')n++;}else{let v=x();if(v!==null&&!er(N(v)))n++;}}return n;},
IF(a){if(!ct(a,2,3))return V;let c=B(a[0]());if(er(c))return c;return c?a[1]():a.length===3?a[2]():false;},
VLOOKUP(a){if(!ct(a,3,4))return V;let v=a[0]();if(er(v))return v;if(v===null)return Na;let q=a[1].r;if(!q)return V;let c=wn(a[2]);if(er(c))return c;let p=a.length===4?B(a[3]()):1;if(er(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return Rf;let k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return Na;return gv(q[0]+c-1,q[1]+k);},
INDEX(a){if(!ct(a,2,3))return V;let q=a[0].r;if(!q)return V;let r=wn(a[1]);if(er(r))return r;let c=a.length===3?wn(a[2]):1;if(er(c))return c;let h=q[3]-q[1]+1,w=q[2]-q[0]+1;if(a.length===2&&h===1&&w>1){c=r;r=1;}if(r<1||c<1)return V;if(r>h||c>w)return Rf;return gv(q[0]+c-1,q[1]+r-1);},
MATCH(a){if(!ct(a,2,3))return V;let v=a[0]();if(er(v))return v;if(v===null)return Na;let q=a[1].r;if(!q)return V;let t=a.length===3?wn(a[2]):1;if(er(t))return t;t=Math.sign(t);if(q[3]-q[1]+1!==1&&q[2]-q[0]+1!==1)return Na;let k=lk(v,cs(q),t);return k<0?Na:k+1;},
CONCAT(a){let s='';for(let x of a){let q=x.r;for(let v of q?cs(q):[x()]){let t=T(v);if(er(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN(a){if(!ct(a,1,1))return V;let t=T(a[0]());return er(t)?t:t.length;},
DATE(a){if(!ct(a,3,3))return V;let p=a.map(wn),e=p.find(er);if(e)return e;if(p[0]<100)return Nu;let s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return!(s>=61&&s<=2958465)?Nu:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const fm=v=>er(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):String(v);
return L.map(y=>y[0]+'\t'+fm(gv(y[1],y[2]))+'\n').join('');};
for(let k=1;k<11;k++){let d='/i'+(k<10?'00':'0')+k;fs.mkdirSync(O+d,{recursive:!0});fs.writeFileSync(O+d+'/values.txt',sh(fs.readFileSync(I+d+'/workbook.txt','utf8')));}
