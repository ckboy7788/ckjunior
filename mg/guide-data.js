const LS=[];
// 「老師來教你」各單元共用的畫圖工具（make.js 會放在每個單元的課程前面）。每堂課用 LS.push({...}) 加入，sec 是講義的小節代碼，順序照檔名
const pt=(c,r,p)=>[c[0]+r*Math.cos(p),c[1]-r*Math.sin(p)],tan=p=>[-Math.sin(p),-Math.cos(p)],ez=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},mix=(a,b,k)=>a+(b-a)*k;
const auto=(c,r,p,g='',z=1)=>{const [x,y]=pt(c,r,p),d=tan(p);return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.atan2(d[1],d[0])*180/PI).toFixed(1)}) scale(${z})" class="${g}"><rect x="-13" y="-7.500" width="26" height="15" rx="4" class="kar"/><rect x="2" y="-5.500" width="5" height="11" rx="1.500" class="kwin"/><rect x="-10" y="-5" width="3" height="10" rx="1" class="kwin"/></g>`};
const ring=(c,r,w=13)=>`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" class="rd" style="stroke-width:${2*w}"/><circle cx="${c[0]}" cy="${c[1]}" r="${r+w}" class="c1"/><circle cx="${c[0]}" cy="${c[1]}" r="${r-w}" class="c1"/><circle cx="${c[0]}" cy="${c[1]}" r="${r}" class="c2"/>`;
const ar=(p,d,l,c,lb='',o=13)=>{const e=[p[0]+d[0]*l,p[1]+d[1]*l],n=[e[0]+d[0]*o,e[1]+d[1]*o+5];return arr(...p,...e,c)+(lb?mk(n[0],n[1],lb,'lb '+c,d[0]<-.3?'end':d[0]>.3?'start':'middle',15):'')};
const O=c=>ball(...c,3,'tx')+T(c[0],c[1]+19,'O');
const wedge=(c,r,a,b)=>{const p=pt(c,r,a),q=pt(c,r,b);return`<path d="M${c}L${p}A${r} ${r} 0 0 0 ${q}z" class="wed"/>`};
// 圓上兩個時刻＋右邊把速度的尾端接在一起。Q 是轉過的角度，m 是箭頭搬過去的程度
const two=(Q,m,tri,dir)=>{const c=[130,152],r=88,p1=rad(12),p2=p1+rad(Q),l=78,o=[358,205],a=pt(c,r,p1),b=pt(c,r,p2),d1=tan(p1),d2=tan(p2),sh=(p)=>[mix(p[0],o[0],m),mix(p[1],o[1],m)],A=sh(a),B=sh(b),e1=[A[0]+d1[0]*l,A[1]+d1[1]*l],e2=[B[0]+d2[0]*l,B[1]+d2[1]*l];
 let h=ring(c,r)+O(c)+auto(c,r,p1,'gh')+auto(c,r,p2);
 if(dir){const n=p1+rad(Q)/2,u=[-Math.cos(n),Math.sin(n)];h+=seg2(...a,...c,'c2')+arr(...a,a[0]+u[0]*62,a[1]+u[1]*62,'a')}
 if(m>0)h+=`<g opacity=".4">${arr(...a,a[0]+d1[0]*44,a[1]+d1[1]*44,'v')+arr(...b,b[0]+d2[0]*44,b[1]+d2[1]*44,'v')}</g>`;
 h+=Q>35?ar(A,d1,l,'v','v₁')+ar(B,d2,l,'v','v₂'):ar(A,d1,l,'v')+ar(B,d2,l,'v')+mk(e1[0]+9,e1[1]+8,'v₁','lb v','start',15)+mk(e2[0]-9,e2[1]+8,'v₂','lb v','end',15);
 if(tri){const f=ez(tri);h+=arr(...e1,mix(e1[0],e2[0],f),mix(e1[1],e2[1],f),'a');if(f===1)h+=Q>35?mk((e1[0]+e2[0])/2-10,(e1[1]+e2[1])/2+2,'Δv','lb a','end'):mk((e1[0]+e2[0])/2,e1[1]-12,'Δv','lb a','middle')}
 return h};
const two2=(l,r,z)=>T(l[0],l[1],z[0],'y')+T(r[0],r[1],z[1],'y');
// 直接用講義（sims.js）的圖；vb 是要顯示的範圍，ex 是另外疊上去的東西
const sm=(key,s,vb,ex='')=>({svg:SIMS[key].draw(s).svg+ex,vb:vb||`0 0 360 ${SIMS[key].h}`});
// 把某一種箭頭和它的標籤拿掉：c 例 'v'、'fr'（還沒講到，或會洩漏答案的時候用）
const strip=(g,c)=>g.replace(RegExp(`<text[^>]*class="lb [${c}]"[^]*?</text>(?:<path[^>]*/>)?`,'g'),'').replace(RegExp(`<(?:line|path)[^>]*class="(?:(?:ln|hd) [${c}]${c.includes('r')?'|neth?|par':''})"[^>]*/>`,'g'),'');
const val=(...a)=>a.map(([c,n,v])=>`<span>${c?ink(c,n):n} <b>${v}</b></span>`).join('');
const pie=(c,r,a,b,k='wed')=>{const n=b-a>=2*PI-.001,p=pt(c,r,a),q=pt(c,r,b);return n?`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" class="${k}"/>`:`<path d="M${c}L${p}A${r} ${r} 0 ${b-a>PI?1:0} 0 ${q}z" class="${k}"/>`};
const arc=(c,r,a,b,k='c1')=>b-a>=2*PI-.001?`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" class="${k}"/>`:`<path d="M${pt(c,r,a)}A${r} ${r} 0 ${b-a>PI?1:0} 0 ${pt(c,r,b)}" class="${k}"/>`;
// 電與磁「老師來教你」共用的畫圖工具：圖優先用講義的 sims-mg.js
const dhh='stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 4';
const HB={F:'f',I:'a',B:'x',v:'v'};
let CP=0;const clp=(g,vb)=>{if(!vb)return g;const [x,y,w,h]=vb.split(' '),id='gc'+(CP=(CP+1)%4000);return`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${g}</g>`};
const so=(key,s,pk=[],vb)=>{const r=SIMS[key].draw(s);return{svg:clp(r.svg,vb),vb:vb||`0 0 360 ${SIMS[key].h}`,out:pk.filter(i=>r.out[i]).map(i=>`<span>${tint(r.out[i][0],HB)} <b>${String(r.out[i][1]).trim()}</b></span>`).join(' ')}};
const fr=(h,svg,out='')=>({svg,vb:`0 0 360 ${h}`,out});
// 由 a 走到 b，每次一格，d 秒走完；整句播完（u=99）停在 b
const go5=(u,a,b,st,d=5)=>u===99?b:+(a+st*Math.round((b-a)/st*ez((u-.8)/d))).toFixed(6);
const SC=(...t)=>v=>t[v];
const IK='stroke:var(--ink);stroke-width:2.5;stroke-linejoin:round',WD='#d9a35c',WT='#a9d3ea';
const rc_=(x,y,w,h,c,st=IK)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:${c};${st}"/>`;
const ln_=(a,b,c,d,st='stroke:var(--ink);stroke-width:2.5')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" style="${st}"/>`;
const cup_=(x,y,w,h,l)=>rc_(x,y+h-l,w,l,WT,'stroke:none')+`<path d="M${x} ${y}V${y+h}H${x+w}V${y}" style="fill:none;stroke:var(--ink);stroke-width:4;stroke-linejoin:round"/>`;
const cr_=(x,y,r,c,st=IK)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${c};${st}"/>`;
const flr_=(y,a=30,b=330)=>ln_(a,y,b,y);
const FF=(x1,y1,x2,y2,t='',lx=8,ly=4,an='start')=>arr(x1,y1,x2,y2,'f')+(t?T(x2+lx,y2+ly,t,'cf',an):'');
const sp_=(x,a,b)=>{let d=`M${x} ${a}v6`;for(let i=0,k=(b-a-12)/16;i<16;i++)d+=`L${x+(i%2?-8:8)} ${(a+6+k*(i+.5)).toFixed(1)}`;return`<path d="${d}L${x} ${b-6}V${b}" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>`};
// 波形：f(x) 是向上的高度；mr_ 是紅點
const wv_=(f,a,b,y0,st='stroke:#c98a3c;stroke-width:4.5')=>{let d='';for(let i=0;i<=160;i++){const x=a+(b-a)*i/160;d+=(i?'L':'M')+x.toFixed(1)+' '+(y0-f(x)).toFixed(1)}return`<path d="${d}" style="fill:none;stroke-linejoin:round;${st}"/>`},mr_=(x,y)=>cr_(x.toFixed(1),y.toFixed(1),7,'#d6382c','stroke:#fff;stroke-width:1.5'),SI=(x,l,h)=>h*Math.sin(2*PI*x/l);
// 小車（o 是濃淡）、數線、v-t 圖
const ca_=(x,y,d=1,c='#e8452c',o=1)=>`<g transform="translate(${x} ${y}) scale(${d} 1)" style="opacity:${o}"><path d="M-22 -7V-16q0 -5 6 -5h5l7 -10h14l8 10h4q5 0 5 5v9z" style="fill:${c};stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/><circle cx="-12" cy="-6" r="6" style="fill:var(--ink)"/><circle cx="15" cy="-6" r="6" style="fill:var(--ink)"/></g>`;
const IK2='stroke:var(--ink);stroke-width:2',VL='stroke:#2456c8;stroke-width:4',XL='stroke:#1d8a4e;stroke-width:4';
const ax_=(x0,y0,top,rt,xn,yn)=>ln_(x0,y0,x0,top,IK2)+ln_(x0,y0,rt,y0,IK2)+T(rt,y0+38,xn,'sm','end')+T(x0-6,top-8,yn,'sm','start');
const ar_=(p,c)=>`<path d="M${p.map(q=>q.join(' ')).join('L')}Z" style="fill:${c}"/>`;
// 受力者的顏色：甲橘、乙藍；fc_ 是同色系的力（起點有圓點）；pe_ 是人
const CO='light-dark(#b34700,#ffb066)',CB='light-dark(#0b5fa5,#7cc4ff)',OF='light-dark(#ffd9a3,#74460f)',BF='light-dark(#a9cfec,#2b5876)';
const fc_=(c,x1,y1,x2,y2)=>`<g style="--f:${c}">${arr(x1,y1,x2,y2,'f')}<circle cx="${x1}" cy="${y1}" r="4" style="fill:var(--f)"/></g>`;
const tc_=(x,y,t,c,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="tx" style="fill:${c};font-weight:700;font-size:15px">${t}</text>`;
const pe_=(x,b,w=28,h=80,f='#ffd9b0',st='var(--ink)')=>`<g style="fill:${f};stroke:${st};stroke-width:2.5;stroke-linejoin:round"><path d="M${x-w*.3} ${b}V${b-h*.4}M${x+w*.3} ${b}V${b-h*.4}" style="stroke-width:7;stroke-linecap:round"/><rect x="${x-w/2}" y="${b-h*.76}" width="${w}" height="${h*.42}" rx="8"/><circle cx="${x}" cy="${b-h*.89}" r="${h*.13}"/></g>`;
// 電荷、電線、直立電池（正極在上）、乾電池、燈泡、電阻
const qc_=(x,y,s,r=8)=>cr_(x,y,r,s>0?'#d6382c':'#2456c8','stroke:#fff;stroke-width:1')+`<path d="M${x-r*.55} ${y}h${r*1.1}${s>0?`M${x} ${y-r*.55}v${r*1.1}`:''}" style="stroke:#fff;stroke-width:2"/>`;
const wi_=d=>`<path d="${d}" style="fill:none;stroke:var(--ink);stroke-width:3;stroke-linejoin:round"/>`,nd_=(x,y)=>cr_(x,y,4.5,'var(--ink)','stroke:none');
const bv_=(x,a,b)=>{const m=(a+b)/2;return wi_(`M${x} ${a}V${m-5}M${x} ${m+5}V${b}M${x-15} ${m-5}h30`)+`<path d="M${x-8} ${m+5}h16" style="stroke:var(--ink);stroke-width:6"/>`+T(x-20,m-8,'+','bd')+T(x-20,m+17,'−','bd')};
const ce_=(x,y)=>rc_(x,y-11,46,22,'#e9c46a')+rc_(x+34,y-11,12,22,'#c0662a')+rc_(x+46,y-5,5,10,'#8a97a0');
const bu_=(x,y,on=0,r=17)=>(on?cr_(x,y,r+9,'#ffc72f','opacity:.5'):'')+cr_(x,y,r,on?'#ffd84d':'var(--card)')+`<path d="M${x-r*.7} ${y-r*.7}l${r*1.4} ${r*1.4}m0 ${-r*1.4}l${-r*1.4} ${r*1.4}" style="stroke:${on?'#17303f':'var(--ink)'};stroke-width:2.2"/>`;
const rz_=(x,y,w=70)=>wi_(`M${x} ${y}h${(w-40)/2}l3 -8l7 16l7 -16l7 16l7 -16l7 16l2 -8h${(w-40)/2}`);
const ro_=(x,y,w,s)=>{let g=rc_(x,y-13,w,26,s>0?'#bfe3ee':'#e9c46a');for(let i=x+14;i<x+w-6;i+=20)g+=qc_(i,y,s,7);return g};
// 磁鐵（n=-1 左 N、1 右 N）、磁針、線圈的圓
const w_=(x,y,t,z=17)=>`<text x="${x}" y="${y+z*.36}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:${z}px">${t}</text>`,NR_='#d6382c',SB_='#2456c8';
const mm_=(x,y,w,h,n=-1,z=17,l=1)=>rc_(x,y,w/2,h,n<0?NR_:SB_)+rc_(x+w/2,y,w/2,h,n<0?SB_:NR_)+(l?w_(x+w/4,y+h/2,n<0?'N':'S',z)+w_(x+w*.75,y+h/2,n<0?'S':'N',z):'');
const cs_=(x,y,d,r=18)=>{const a=d*Math.PI/180,c=Math.cos(a)*r*.84,s=-Math.sin(a)*r*.84,t=(k,f)=>`<path d="M${x+c*k} ${y+s*k}L${x-s*.36} ${y+c*.36}L${x+s*.36} ${y-c*.36}z" style="fill:${f}"/>`;return cr_(x,y,r,'var(--card)')+t(1,NR_)+t(-1,'#9db4c4')+cr_(x,y,2,'var(--ink)','stroke:none')};
const ri_=(x,y,n,g=16)=>[...Array(n)].map((_,i)=>`<ellipse cx="${x+i*g}" cy="${y}" rx="11" ry="34" style="fill:none;stroke:#c0662a;stroke-width:3.5"/>`).join('');
const io_=(x,y,o,r=13)=>cr_(x,y,r,'#f3b27a')+(o>0?cr_(x,y,r*.32,NR_,'stroke:none'):`<path d="M${x-r*.55} ${y-r*.55}l${r*1.1} ${r*1.1}m0 ${-r*1.1}l${-r*1.1} ${r*1.1}" style="stroke:${NR_};stroke-width:3"/>`);
// 11-1、11-2：磁鐵、磁場、電流的磁效應
LS.push(
{id:'a1a',sec:'a1',s:'磁鐵',title:'把 N 極切下來，會得到什麼？',
 guess:{say:'一根棒形磁鐵，左邊是 N 極，右邊是 S 極。從正中間切斷。',q:'左邊那一塊會變成什麼？',o:['只有 N 極','有 N 極，也有 S 極','沒有磁性'],a:1},
 cues:[
 {k:'b',d:13,t:'切開的地方，會出現新的磁極。左邊那塊是 N 和 S，右邊那塊也是 N 和 S。不管切幾次，磁極都不會單獨存在。',b:'兩個磁極|H|**磁極不能單獨存在**'},
 {k:'c',d:12,t:'沿著長邊切成兩條，每一條還是一端 N、一端 S。並排的時候同名極相鄰，互相排斥。',b:'同名極相斥，異名極相吸'},
 {k:'fe',d:14,clr:1,t:'鐵裡面像有很多小磁鐵。磁鐵靠近，小磁鐵排整齊，靠近的一端變成相反的磁極，所以鐵一定被吸引。',b:'磁化|H|靠近的一端，磁極**相反**'},
 {k:'fe2',d:12,t:'所以互相吸引，不能確定兩個都是磁鐵。互相排斥，才能確定。',b:'**相斥**，才能確定兩個都是磁鐵'}],
 tr:{init:{w:0},ctl:[{k:'w',n:'切的方法',min:0,max:2,step:1,u:'',f:SC('還沒切','從中間切斷','沿著長邊切')}],task:[
  {t:'任務一：讓兩塊互相吸引。',say:'要讓異名極面對面。',ok:s=>s.w===1,r:'**從中間切斷**，S 極對著 N 極。'},
  {t:'任務二：讓兩塊互相排斥。',say:'要讓同名極相鄰。',ok:s=>s.w===2,r:'**沿著長邊切開**，N 靠著 N，S 靠著 S。'}]},
 ck:{say:'甲和乙的兩端不管怎麼靠都相吸，乙和丙有時會相斥。',q:'哪一根不是磁鐵？',o:['甲','乙','丙'],a:0,h:['','會相斥，一定是磁鐵。','會相斥，一定是磁鐵。'],r:'乙、丙會相斥，都是磁鐵。**甲**只是鐵。'},
 draw({k,s}){const S=w=>so('cut',{w},[1]);if(k==='try')return S('abc'[s.w]);if(k==='guess')return fr(140,mm_(70,46,220,46)+ln_(180,20,180,120,dhh)+T(180,134,'從這裡切斷','sm'));
  if(k==='fe'||k==='fe2')return fr(150,mm_(24,50,130,44,1)+rc_(k==='fe'?196:176,50,140,44,'#c9d2d8')+(k==='fe'?[0,1,2,3].map(i=>[0,1].map(j=>mm_(204+i*32,58+j*17,26,9,1,9,0)).join('')).join('')+T(200,40,'S','bd','start')+T(332,40,'N','bd','end')+T(266,122,'鐵棒','bd'):`<g style="--ink:#17303f">${T(246,78,'？','bd')}</g>`+T(266,122,'鐵，還是磁鐵？','bd'))+T(89,122,'磁鐵','bd'));
  if(k==='check')return fr(130,['甲','乙','丙'].map((t,i)=>rc_(40+i*104,50,72,24,'#c9d2d8')+T(76+i*104,100,t,'bd')).join(''));return S(k)}},
{id:'a2a',sec:'a2',s:'磁場與磁力線',title:'磁針在磁鐵旁邊，會指哪裡？',
 guess:{say:'磁鐵的右邊是 N 極。磁針放在磁鐵的正上方。',q:'磁針的 N 極指向哪裡？',o:['往右','往左','往上'],a:1},
 cues:[
 {k:'0',d:11,t:'小磁針的 N 極指的方向，就是那個地方磁場的方向。在 N 極的外面，磁場往外。',b:'磁場的方向|H|磁針 **N 極**指的方向'},
 {k:'mv',d:13,t:'繞著磁鐵走，磁針一直轉。把方向連起來，就是磁力線，外面由 N 極走到 S 極。',b:'磁鐵外面：由 **N 到 S**'},
 {k:'90',d:12,t:'線愈密的地方，磁場愈強。磁力線不會相交，因為一個地方只有一個磁場方向。',b:'愈密，磁場愈強；線**不相交**'},
 {k:'e',d:12,clr:1,t:'磁針的 N 極指向北方，被吸過去，表示地球的北邊是一個 S 極。',b:'地球是一個大磁鐵|H|北邊是地磁的 **S 極**'}],
 tr:{init:{q:45},ctl:[{k:'q',n:'磁針的位置',min:0,max:345,step:15,u:'°'}],task:[
  {t:'任務一：讓磁針指向正左方。',say:'找磁鐵的正上方或正下方。',ok:s=>s.q===90||s.q===270,r:'正上方和正下方，磁場都**往左**。'},
  {t:'任務二：在磁鐵的兩端，讓磁針指向右。',say:'試試 N 極的外面，或是 S 極的外面。',ok:s=>s.q===0||s.q===180,r:'離開 N 極、進入 S 極，都是**往右**。'}]},
 ck:{say:'想一想，相交的那一點，磁針要指哪裡？',q:'兩條磁力線可以相交嗎？',o:['可以，磁場強的地方會相交','不可以，一個地方只有一個磁場方向','只有在磁鐵裡面可以'],a:1,h:['磁場強的地方是線比較密。','','裡面也不行。'],r:'**不可以**。相交就會有兩個方向。'},
 draw({k,u,s}){const S=q=>so('bar',{q},[0]);if(k==='try')return S(s.q);if(k==='mv'){const q=go5(u,0,360,15,9);return S(q%360)}
  if(k==='guess')return fr(170,mm_(100,96,160,42,1)+cs_(180,46,60,24)+T(214,52,'？','bd','start'));
  if(k==='e')return fr(210,cr_(180,110,72,'#a9d3ea')+`<g transform="rotate(8 180 110)">${rc_(168,62,24,48,SB_)+rc_(168,110,24,48,NR_)+w_(180,86,'S')+w_(180,134,'N')}</g>`+T(180,24,'北','bd')+T(180,204,'南','bd')+cs_(290,110,97,22));
  if(k==='check')return fr(140,`<path d="M50 110Q180 90 310 30M50 30Q180 50 310 110" style="fill:none;stroke:var(--x);stroke-width:3"/>`+cs_(180,70,20,20)+T(180,36,'？','bd'));return S(+k)}},
{id:'b1a',sec:'b1',s:'直導線的磁場',title:'電線的旁邊，有看不見的圈圈',
 guess:{say:'一條導線正對著你，電流朝你流出來。四周放了磁針。',q:'磁針會怎麼排？',o:['全部指向導線','繞著導線排成一圈','全部指向北方'],a:1},
 cues:[
 {k:'1,3,2',d:13,t:'電流的四周，磁場是一圈一圈的同心圓。右手的大拇指朝向電流，四指彎曲的方向，就是磁場的方向。',b:'一圈一圈的磁場|H|右手：大拇指電流，四指**磁場**'},
 {k:'-1,3,2',d:10,t:'電流反過來流進去，磁場也反過來，變成順時針。',b:'電流反向，磁場**反向**'},
 {k:'I',d:11,t:'電流變大，磁場變強，和電流成正比。',b:'電流 2 倍，磁場 **2 倍**'},
 {k:'r',d:11,t:'離導線愈遠，磁場愈弱，和距離成反比。',b:'距離 2 倍，磁場**一半**'}],
 tr:{init:{I:1,r:1},ctl:[{k:'I',n:'電流 I',min:1,max:5,step:1,u:' A'},{k:'r',n:'距離 r',min:1,max:4,step:1,u:' cm'}],task:[
  {t:'任務一：在 2 cm 的地方，讓磁場是 2 倍。',say:'電流除以距離。',ok:s=>s.r===2&&s.I===4,r:'$\\frac{4}{2}=2$，要 **4 A**。'},
  {t:'任務二：電流 3 A，讓磁場變成 1 倍。',say:'往外面移動。',ok:s=>s.I===3&&s.r===3,r:'$\\frac{3}{3}=1$，在 **3 cm** 的地方。'}]},
 ck:{say:'大拇指朝上，由上往下看你的四指。',q:'鉛直導線的電流往上，由上往下看，磁場的方向是什麼？',o:['順時針','逆時針','往上'],a:1,h:['再看一次右手的四指。','','磁場繞著導線，不會沿著導線。'],r:'右手的大拇指朝上，四指是**逆時針**。'},
 draw({k,u,s}){const S=(w,I,r)=>so('wir',{w,I,r},[0,1]);if(k==='try')return S(1,s.I,s.r);if(k==='I')return S(1,go5(u,1,5,1,7),2);if(k==='r')return S(1,4,go5(u,1,4,1,7));
  if(k==='guess')return fr(190,io_(180,96,1,17)+[[180,30],[180,162],[104,96],[256,96]].map(p=>cr_(p[0],p[1],20,'var(--card)')+T(p[0],p[1]+6,'？','bd')).join(''));
  if(k==='check')return fr(190,`<path d="M180 180V20" style="stroke:#c0662a;stroke-width:9"/>`+arr(214,76,214,30,'a')+T(224,56,'電流 I','ca','start')+`<ellipse cx="180" cy="110" rx="100" ry="26" style="fill:none;stroke:var(--x);stroke-width:3;stroke-dasharray:7 5"/>`);return S(...k.split(',').map(Number))}},
{id:'b1b',sec:'b1',s:'磁針偏多少',title:'電流變 3 倍，磁針也多偏 3 倍嗎？',
 guess:{say:'導線在磁針的正上方。電流 3 安培的時候，磁針偏了 45 度。',q:'電流變成 9 安培，磁針偏幾度？',o:['135°','90°','大約 72°'],a:2},
 cues:[
 {k:'0',d:10,t:'沒有電流的時候，磁針只受到地球的磁場，指向北方。',b:'磁針同時受到兩個磁場|H|沒有電流：指向**北方**'},
 {k:'3',d:13,t:'電流往北流，導線下方的磁場往西。兩個磁場一樣強，合成的方向在正中間，偏 45 度。',b:'磁針指向**合成**的方向'},
 {k:'mv',d:13,t:'電流再變大，往西的箭頭變長，但是往北的箭頭還在。所以磁針愈來愈偏，卻永遠不會到 90 度。',b:'偏轉**不會超過** 90°'}],
 tr:{init:{I:0},ctl:[{k:'I',n:'電流（往北是正）',min:-9,max:9,step:3,u:' A'}],task:[
  {t:'任務一：讓磁針偏向東邊 45°。',say:'電流的方向要反過來。',ok:s=>s.I===-3,r:'電流往**南** 3 A。'},
  {t:'任務二：讓磁針偏西超過 70°。',say:'電流往北，再加大。',ok:s=>s.I===9,r:'**9 A**，大約 72°。'}]},
 ck:{say:'先想一想，導線上方的磁場往哪裡。',q:'電流往北，磁針改放在導線的正上方，會偏向哪裡？',o:['東邊','西邊','不會偏'],a:0,h:['','那是在導線的下方。','上方也有磁場。'],r:'上方和下方的磁場方向相反，偏向**東邊**。'},
 draw({k,u,s}){const S=I=>so('oer',{I},[0,1]);if(k==='try')return S(s.I);if(k==='mv')return S(go5(u,3,9,3,7));if(k==='guess')return S(3);
  if(k==='check')return fr(180,cs_(180,100,90,46)+`<path d="M180 170V146M180 54V20" style="stroke:#c0662a;stroke-width:8"/>`+arr(220,60,220,20,'a')+T(230,44,'電流往北','ca','start')+T(70,106,'西','bd')+T(290,106,'東','bd')+T(180,14,'','sm')+T(250,150,'磁針在導線上方','sm','start').replace('x="250"','x="236"'));return S(+k)}},
{id:'b2a',sec:'b2',s:'螺線管與電磁鐵',title:'怎麼做一個可以關掉的磁鐵？',
 guess:{say:'把導線繞成很多圈，通上電流。',q:'它的磁場最像什麼？',o:['棒形磁鐵','只有 N 極的磁鐵','沒有磁場，互相抵消'],a:0},
 cues:[
 {k:'1,2,4',d:12,t:'每一圈的磁場，在線圈裡面方向相同，加起來就變強，像一根棒形磁鐵。',b:'繞成一圈一圈|H|像**棒形磁鐵**'},
 {k:'1,2,8',d:12,t:'右手的四指順著電流彎曲，正面往上流，大拇指指向左邊，左邊就是 N 極。',b:'四指電流，大拇指 **N 極**'},
 {k:'-1,2,8',d:9,t:'電流反過來，N 極就換到右邊。',b:'電流反向，磁極**對調**'},
 {k:'2,2,8',d:13,t:'放進軟鐵心，鐵心被磁化，磁場增強很多倍。關掉電流，磁性就消失，這就是電磁鐵。',b:'電磁鐵|H|軟鐵心：磁性來得快，也**去得快**'}],
 tr:{init:{I:1,n:4},ctl:[{k:'I',n:'電流 I',min:1,max:3,step:1,u:' A'},{k:'n',n:'圈數',min:4,max:12,step:2,u:' 圈'}],task:[
  {t:'任務一：只增加圈數，讓磁場變成原來的 2 倍。',say:'原來是 1 A、4 圈。',ok:s=>s.I===1&&s.n===8,r:'圈數也要 2 倍，**8 圈**。'},
  {t:'任務二：調到這個裝置最強的磁場。',say:'兩個都可以加大。',ok:s=>s.I===3&&s.n===12,r:'$3\\times 12=36$，是一開始的 **9 倍**。'}]},
 ck:{say:'想一想，什麼會讓磁性變強，什麼只會讓方向改變。',q:'把電磁鐵的電池正負極對調，會怎樣？',o:['磁性變強','磁性變弱','N 極和 S 極對調'],a:2,h:['大小沒有變。','大小沒有變。',''],r:'電流大小沒變，只有**磁極對調**。'},
 draw({k,s}){const S=(w,I,n)=>so('sol',{w,I,n},[0,2]);if(k==='try')return so('sol',{w:1,I:s.I,n:s.n},[1]);
  if(k==='guess')return fr(150,ri_(120,66,8)+wi_('M120 100V134H232V100')+T(290,70,'？','bd'));if(k==='check')return fr(150,rc_(96,54,168,24,'#aab4bb')+ri_(120,66,8)+wi_('M120 100V130H172M180 130H232V100')+T(146,122,'＋','bd')+wi_('M172 118v24')+ln_(180,124,180,136,'stroke:var(--ink);stroke-width:6'));return S(...k.split(',').map(Number))}});
// 11-3、11-4：電流在磁場中受力、電動機、電磁感應
LS.push(
{id:'c1a',sec:'c1',s:'電流在磁場中受力',title:'通電的電線，會自己跳起來',
 guess:{say:'導線放在兩塊磁鐵的中間，磁場往右。電流朝你流出來。',q:'導線會往哪裡動？',o:['往右，順著磁場','朝向你，順著電流','往上'],a:2},
 cues:[
 {k:'1,3',d:13,t:'力的方向，和電流、磁場都垂直。右手張開，大拇指電流，四指磁場，掌心推出去的方向就是力，這裡是往上。',b:'三個方向互相垂直|H|拇指電流，四指磁場，**掌心**是力'},
 {k:'1,-3',d:10,t:'電流反過來，力就反過來，變成往下。',b:'電流反向，力**反向**'},
 {k:'-1,-3',d:11,t:'磁場也反過來，兩個都反向，力又變回往上。',b:'兩個都反向，力**不變**'},
 {k:'pa',d:13,clr:1,t:'兩條平行的導線，也會互相推。電流同方向，互相吸引。電流反方向，互相排斥。',b:'兩條導線也會互相推|H|同方向**相吸**'}],
 tr:{init:{I:0,b:0},ctl:[{k:'I',n:'電流（流出來是正）',min:-5,max:5,step:1,u:' A'},{k:'b',n:'磁場',min:0,max:1,step:1,u:'',f:SC('往右','往左')}],task:[
  {t:'任務一：磁場往右，讓導線受力往下，大小是 1 A 的 4 倍。',say:'電流要流進去。',ok:s=>s.b===0&&s.I===-4,r:'電流流進去 **4 A**。'},
  {t:'任務二：磁場往左，讓力往下、大小一樣。',say:'磁場已經反過來了，電流呢？',ok:s=>s.b===1&&s.I===4,r:'兩個都反向，力不變。電流要流**出來** 4 A。'}]},
 ck:{say:'先看電流和磁場，有沒有平行。',q:'磁場往北，導線的電流也往北。導線受到的磁力往哪裡？',o:['往北','往東','不受磁力'],a:2,h:['力永遠和電流垂直。','平行的時候沒有力。',''],r:'電流和磁場**平行**，不受磁力。'},
 draw({k,s}){const S=(b,I)=>so('fbi',{b,I},[0,1]);if(k==='try')return S(s.b?-1:1,s.I);if(k==='guess')return S(1,0).svg.length?fr(216,S(1,0).svg.replace(/<circle cx="180" cy="108"[^>]*>/,'')+io_(180,108,1,15)):0;
  if(k==='pa')return fr(180,['#d08a4a','#7fb0d6'].map((c,i)=>[80,130].map((x,j)=>rc_(x+i*150,20,10,120,j?'#7fb0d6':'#d08a4a')).join('')).join('')+arr(85,120,85,50,'a')+arr(135,120,135,50,'a')+arr(235,120,235,50,'a')+arr(285,50,285,120,'a')+fc_(CO,90,86,106,86)+fc_(CB,130,86,114,86)+fc_(CO,230,86,206,86)+fc_(CB,290,86,314,86)+T(110,168,'互相吸引','bd')+T(260,168,'互相排斥','bd'));
  if(k==='check')return fr(170,[90,270].map(x=>arr(x,150,x,30,'x')).join('')+arr(180,140,180,40,'a')+T(190,96,'電流 I','ca','start')+T(80,96,'磁場 B','cx','end')+T(180,22,'北','bd'));return S(...k.split(',').map(Number))}},
{id:'c2a',sec:'c2',s:'電動機',title:'馬達為什麼不會只轉半圈？',
 guess:{say:'線圈放在磁場裡，電流的方向一直不變。',q:'線圈會怎麼動？',o:['一直往同一個方向轉','擺來擺去，最後停下來','完全不動'],a:1},
 cues:[
 {k:'1,0',d:12,t:'線圈兩邊的電流方向相反，一邊往上推，一邊往下推，線圈就轉起來。平躺的時候力臂最長。',b:'線圈為什麼會轉|H|一邊往上、一邊往下'},
 {k:'0,90',d:11,t:'轉到直立，兩個力在同一直線上，力臂是 0，沒有轉動的效果。',b:'直立時，力臂是 **0**'},
 {k:'0,135',d:12,t:'靠慣性衝過去以後，如果電流方向不變，力會把線圈推回來，所以只能擺來擺去。',b:'電流不變：被**推回來**'},
 {k:'1,135',d:13,t:'半圓形的金屬環，讓線圈每轉半圈，電流就反向一次。力就一直推往同一個方向，馬達就轉不停了。',b:'半圓形的金屬環|H|每**半圈**換一次電流方向'}],
 tr:{init:{q:30,w:1},ctl:[{k:'q',n:'線圈的角度',min:0,max:345,step:15,u:'°'},{k:'w',n:'金屬環',min:0,max:1,step:1,u:'',f:SC('電流不變','有半圓形金屬環')}],task:[
  {t:'任務一：找一個力臂是 0 的位置。',say:'讓線圈直立。',ok:s=>s.q===90||s.q===270,r:'**90° 或 270°**，兩個力在同一直線上。'},
  {t:'任務二：拿掉金屬環的作用，讓力把線圈推往順時針。',say:'電流不變，再轉過直立的位置。',ok:s=>s.w===0&&s.q>90&&s.q<270,r:'過了 90° 以後，力就**推回來**了。'}]},
 ck:{say:'電池和磁鐵的兩極，同時反過來。',q:'電動機的轉動方向會怎樣？',o:['反過來轉','和原來一樣','停止不動'],a:1,h:['只反一個才會反轉。','','還是有電流，也有磁場。'],r:'電流和磁場都反向，力不變，**和原來一樣**。'},
 draw({k,s}){const S=(w,q)=>so('mot',{w,q},[1,2]);if(k==='try')return S(s.w,s.q);if(k==='guess'||k==='check')return fr(170,rc_(10,30,54,110,NR_)+w_(37,85,'N',22)+rc_(296,30,54,110,SB_)+w_(323,85,'S',22)+ln_(130,100,230,70,'stroke:#c0662a;stroke-width:6')+cr_(180,85,6,'var(--ink)')+io_(130,100,-1)+io_(230,70,1));return S(...k.split(',').map(Number))}},
{id:'d1a',sec:'d1',s:'電磁感應',title:'磁鐵放著不動，會有電嗎？',
 guess:{say:'把一塊很強的磁鐵，放在線圈裡面不動。',q:'線圈會有電流嗎？',o:['有，磁鐵愈強電流愈大','只有很小的電流','沒有'],a:2},
 cues:[
 {k:'0,60',d:11,t:'磁鐵在旁邊不動，指針停在中間，沒有電流。',b:'磁鐵一動，指針就動|H|不動：**沒有電流**'},
 {k:'2,60',d:12,t:'磁鐵靠近線圈，線圈裡的磁場變強，就產生電流，這叫感應電流。',b:'磁場**改變**，才有感應電流'},
 {k:'-2,60',d:10,t:'磁鐵離開，磁場變弱，也是改變。電流的方向相反。',b:'靠近和離開，電流**方向相反**'},
 {k:'mv',d:12,t:'磁鐵動得愈快，磁場改變得愈快，電流愈大。線圈的圈數愈多，電流也愈大。',b:'愈**快**、圈數愈**多**，電流愈大'}],
 tr:{init:{v:0,n:20},ctl:[{k:'v',n:'磁鐵的速度',min:-4,max:4,step:1,u:' cm/s'},{k:'n',n:'圈數',min:20,max:100,step:20,u:' 圈'}],task:[
  {t:'任務一：只用 20 圈，讓指針往左偏，電流是 3 倍。',say:'往左偏，磁鐵要離開。',ok:s=>s.v===-3&&s.n===20,r:'速度 **−3 cm/s**，快 3 倍。'},
  {t:'任務二：磁鐵用 1 cm/s 靠近，讓電流是 5 倍。',say:'速度不能增加，還可以改變什麼？',ok:s=>s.v===1&&s.n===100,r:'圈數 5 倍，**100 圈**。'}]},
 ck:{say:'問自己，線圈裡的磁場有沒有改變。',q:'磁鐵和線圈，用相同的速度一起往右移動。有感應電流嗎？',o:['有，因為兩個都在動','沒有','看速度快不快'],a:1,h:['兩個之間的距離沒有變。','','再快也是一起動。'],r:'線圈裡的磁場不變，**沒有**。'},
 draw({k,u,s}){const S=(v,n)=>so('ind',{v,n},[0,1]);if(k==='try')return S(s.v,s.n);if(k==='mv')return S(go5(u,1,4,1,7),60);
  if(k==='guess')return fr(150,ri_(110,70,8,20)+mm_(130,54,100,32,-1));if(k==='check')return fr(160,ri_(60,66,5)+mm_(170,50,110,32,-1)+arr(70,130,130,130,'v')+arr(196,130,256,130,'v')+T(163,150,'速度 v 相同','cv'));return S(...k.split(',').map(Number))}},
{id:'d2a',sec:'d2',s:'冷次定律',title:'磁鐵在銅管裡，為什麼慢慢掉？',
 guess:{say:'銅不會被磁鐵吸引。把磁鐵同時丟進銅管和塑膠管。',q:'哪一個先掉出來？',o:['銅管裡的','塑膠管裡的','同時'],a:1},
 cues:[
 {k:'in',d:13,t:'磁鐵的 N 極靠近線圈。感應電流反對這個改變，讓靠近磁鐵的一端變成 N 極，把磁鐵推開。',b:'反對改變|H|**靠近**就排斥'},
 {k:'out',d:12,t:'磁鐵離開的時候，也反對。靠近磁鐵的一端變成 S 極，把磁鐵拉住。',b:'**遠離**就吸引'},
 {k:'fal',d:13,clr:1,t:'銅管的每一段都像線圈。磁鐵下方的推它，上方的拉它，所以慢慢掉下來。塑膠不導電，沒有感應電流。',b:'磁鐵掉進銅管|H|下面推，上面拉'},
 {k:'fal2',d:12,t:'磁鐵減少的位能，變成感應電流的熱。如果是幫助改變，能量就會憑空出現，這是不可能的。',b:'冷次定律，就是**能量守恆**'}],
 tr:{init:{m:0,p:0},ctl:[{k:'m',n:'磁鐵（N 極朝線圈）',min:0,max:2,step:1,u:'',f:SC('不動','靠近','遠離')},{k:'p',n:'線圈靠近磁鐵的一端',min:0,max:2,step:1,u:'',f:SC('沒有磁極','N 極','S 極')}],task:[
  {t:'任務一：讓磁鐵靠近，再選出線圈的磁極。',say:'靠近，要排斥它。',ok:s=>s.m===1&&s.p===1,r:'同名極相斥，是 **N 極**。'},
  {t:'任務二：讓磁鐵遠離，再選出線圈的磁極。',say:'遠離，要拉住它。',ok:s=>s.m===2&&s.p===2,r:'異名極相吸，是 **S 極**。'}]},
 ck:{say:'先看是靠近還是遠離。',q:'磁鐵的 S 極快速靠近線圈，線圈靠近磁鐵的一端是什麼極？',o:['N 極','S 極','沒有磁極'],a:1,h:['這樣會相吸，變成幫助靠近。','','磁場有改變，一定有感應電流。'],r:'靠近要排斥，是 **S 極**。'},
 draw({k,t,s}){const C=(m,p,z=-1)=>fr(170,ri_(80,76,5)+mm_(210,60,120,34,z)+(p?cr_(180,76,15,p===1?NR_:SB_)+w_(180,76,p===1?'N':'S'):'')+(m?arr(m===1?296:244,120,m===1?244:296,120,'v')+T(270,146,m===1?'靠近':'遠離','cv'):T(270,146,'不動','bd'))+T(112,146,'線圈','bd'),p&&m?(((p===1)===(z<0))?'磁鐵被推開':'磁鐵被拉住'):'');
  if(k==='try')return C(s.m,s.p);if(k==='in')return C(1,1);if(k==='out')return C(2,2);if(k==='check')return C(1,0,1);if(k==='guess')return fr(236,[[100,'銅管','#d08a4a'],[250,'塑膠管','#dfe7ea']].map(([x,n,c])=>rc_(x-26,60,10,150,c)+rc_(x+16,60,10,150,c)+rc_(x-12,24,24,13,SB_)+rc_(x-12,37,24,13,NR_)+T(x,230,n,'bd')).join(''));
  return so('fal',{w:'a',p:(t||0)%6},[0])}},
{id:'d3a',sec:'d3',s:'發電機',title:'發電廠其實都在轉線圈',
 guess:{say:'線圈在磁場裡轉動，就會發電。',q:'線圈和磁場垂直的時候，通過的磁力線最多。這時候電壓多大？',o:['最大','0','和其他時候一樣'],a:1},
 cues:[
 {k:'an',d:12,t:'線圈轉動，通過的磁力線一下多、一下少，一直在改變，就一直有感應電流，而且方向來回變。',b:'發電機|H|轉動，產生**交流電**'},
 {k:'z',d:12,t:'線圈和磁場垂直，磁力線最多，但是那一瞬間幾乎沒有改變，電壓是 0。',b:'磁力線最多，電壓是 **0**'},
 {k:'m',d:12,t:'線圈和磁場平行，磁力線是 0，但是改變得最快，電壓最大。',b:'改變最快，電壓**最大**'},
 {k:'tb',d:13,clr:1,t:'水力、火力、核能、風力，差別只在用什麼推動線圈。發電機把動能變成電能，電動機剛好相反。',b:'發電機：**動能變電能**'}],
 tr:{init:{q:30,f:1},ctl:[{k:'q',n:'由垂直轉過的角度',min:0,max:345,step:15,u:'°'},{k:'f',n:'每秒轉的圈數',min:1,max:3,step:1,u:' 圈'}],task:[
  {t:'任務一：每秒 1 圈，讓電壓最大。',say:'線圈要和磁場平行。',ok:s=>s.f===1&&(s.q===90||s.q===270),r:'轉過 **90° 或 270°**，線圈和磁場平行。'},
  {t:'任務二：讓最大電壓變成 3 倍，而且正好在最大的位置。',say:'轉得更快。',ok:s=>s.f===3&&(s.q===90||s.q===270),r:'每秒 **3 圈**，改變快 3 倍。'}]},
 ck:{say:'手搖發電機接上燈泡，搖起來變重了。',q:'為什麼會變重？',o:['燈泡有重量','有電流的線圈受到磁力，反抗轉動','線圈生鏽了'],a:1,h:['燈泡沒有裝在手把上。','','和燈泡沒有關係。'],r:'磁力**反抗轉動**，手作的功才會變成電能。'},
 draw({k,t,s}){const S=(p,f=1)=>so('gen',{p,f});if(k==='try'){const r=S(s.q/360/s.f,s.f),v=Math.abs(s.f*Math.sin(s.q*Math.PI/180));return{...r,out:`<span>電壓 <b>${v<.01?0:v.toFixed(1)} 倍</b></span>`}}
  if(k==='an')return S(((t||0)*.2)%2);if(k==='z')return S(1);if(k==='m')return S(.25);
  if(k==='guess')return fr(170,rc_(10,30,54,110,NR_)+w_(37,85,'N',22)+rc_(296,30,54,110,SB_)+w_(323,85,'S',22)+[55,85,115].map(y=>arr(70,y,288,y,'x')).join('')+ln_(180,40,180,130,'stroke:#c0662a;stroke-width:7'));
  const bx=(x,a,b,c)=>rc_(x,50,90,50,c)+`<g style="--ink:#17303f">${T(x+45,72,a,'bd')+T(x+45,91,b,'sm')}</g>`;
  if(k==='tb')return fr(150,bx(14,'推動','水、蒸汽、風','#a9d3ea')+bx(135,'發電機','轉動線圈','#f0c9a0')+bx(256,'用電','燈、馬達','#ffe08a')+arr(106,75,133,75,'v')+arr(227,75,254,75,'a')+T(118,124,'動能','cv')+T(240,124,'電能','ca'));
  return fr(150,cr_(90,75,34,'#f0c9a0')+T(90,81,'發電機','bd')+wi_('M90 109V130H34V110M22 110h24M124 62H236M124 88H236')+cr_(260,75,24,'#ffd84d')+T(260,124,'燈泡','bd')+T(34,100,'手把','bd'))}});
const GO={"a1a":[[[0,1]],[[0,2]]],"a2a":[[[0,90]],[[0,0]]],"b1a":[[[0,4],[1,2]],[[0,3],[1,3]]],"b1b":[[[0,-3]],[[0,9]]],"b2a":[[[1,8]],[[0,3],[1,12]]],"c1a":[[[0,-4]],[[0,4],[1,1]]],"c2a":[[[0,90]],[[1,0],[0,135]]],"d1a":[[[0,-3]],[[0,1],[1,100]]],"d2a":[[[0,1],[1,1]],[[0,2],[1,2]]],"d3a":[[[0,90]],[[1,3]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'mg',book:'index.html',secs:{"a1":{"no":"一","t":"切不開的兩極","p":"11-1 磁鐵與磁場","hue":{"F":"f","f":"f","I":"a","B":"x","v":"v"}},"a2":{"no":"二","t":"看不見的線","p":"11-1 磁鐵與磁場","hue":{"F":"f","f":"f","I":"a","B":"x","v":"v"}},"b1":{"no":"一","t":"電流旁邊的磁針動了","p":"11-2 電流的磁效應","hue":{"F":"f","f":"f","I":"a","B":"x","v":"v"}},"b2":{"no":"二","t":"用電做的磁鐵","p":"11-2 電流的磁效應","hue":{"F":"f","f":"f","I":"a","B":"x","v":"v"}},"c1":{"no":"一","t":"導線自己動了","p":"11-3 磁場推動電流","hue":{"F":"f","f":"f","I":"a","B":"x","v":"v"}},"c2":{"no":"二","t":"每半圈換一次方向","p":"11-3 磁場推動電流","hue":{"F":"f","f":"f","I":"a","B":"x","v":"v"}},"d1":{"no":"一","t":"要改變才有電流","p":"11-4 電磁感應","hue":{"F":"f","f":"f","I":"a","B":"x","v":"v"}},"d2":{"no":"二","t":"永遠在唱反調","p":"11-4 電磁感應","hue":{"F":"f","f":"f","I":"a","B":"x","v":"v"}},"d3":{"no":"三","t":"轉一轉就有電","p":"11-4 電磁感應","hue":{"F":"f","f":"f","I":"a","B":"x","v":"v"}}},lessons:LS});
