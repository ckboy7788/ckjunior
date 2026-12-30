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
// 功與機械「老師來教你」共用的畫圖工具：圖優先用講義的 sims-wk.js
const dhh='stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 4';
const HB={F:'f',v:'v',x:'x',s:'x',h:'x',d:'x'};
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
// 軌道的高度（和 sims-wk 的 track 相同）
const HX_=x=>x<4?10-9*(1-Math.cos(PI*x/4))/2:x<6.5?1+5*(1-Math.cos(PI*(x-4)/2.5))/2:x<9?6-6*(1-Math.cos(PI*(x-6.5)/2.5))/2:0;
// 8-1 功與功率
LS.push(
{id:'a1a',sec:'a1',s:'功',title:'提書包走平路，有作功嗎？',
 guess:{say:'你提著書包，沿著平坦的走廊等速走了 50 公尺，手很痠。',q:'手對書包作的功是多少？',o:['書包的重量乘 50 m','0','要看走多快'],a:1},
 cues:[
 {k:'p',d:11,t:'物理的功，要有力，也要沿著力的方向移動。15 牛頓的拉力，讓箱子往前 5 公尺，作功 75 焦耳。',b:'力和位移，兩樣都要有|H|$$W=F\\times s$$'},
 {k:'m',d:10,t:'摩擦力和移動的方向相反，作的是負功，把箱子的能量拿走。',b:'功有正負，也可以是 0|H|反方向：**負功**'},
 {k:'z',d:11,clr:1,t:'手往上提，箱子卻是往右走。往上的方向沒有移動，所以不作功。提書包走平路，就是這種情形。',b:'力和位移垂直：功是 **0**'},
 {k:'up',d:11,t:'走上樓梯就不一樣了。10 公斤的水桶升高 3 公尺，力是 98 牛頓，作功 294 焦耳。',b:'$$98\\times 3=294\\text{ J}$$'}],
 tr:{init:{w:0,F:5,s:2},ctl:[{k:'w',n:'力的種類',min:0,max:2,step:1,u:'',f:SC('向右的拉力','摩擦力','向上的力')},{k:'F',n:'力',min:5,max:25,step:5,u:' N'},{k:'s',n:'位移',min:0,max:8,step:1,u:' m'}],task:[
  {t:'任務一：用 20 N 的拉力，作 120 J 的功。',say:'120 除以 20。',ok:s=>s.w===0&&s.F===20&&s.s===6,r:'$\\frac{120}{20}=$ **6 m**。'},
  {t:'任務二：一樣走 6 m，讓力作 −60 J 的功。',say:'負功，方向要相反。',ok:s=>s.w===1&&s.F===10&&s.s===6,r:'**摩擦力 10 N**，$-10\\times 6=-60$ J。'}]},
 ck:{say:'想一想，總共受到幾個力。',q:'等速推箱子前進 5 m，推力 20 N。所有的力作的總功是多少？',o:['100 J','0','200 J'],a:1,h:['這只是推力作的功，還有摩擦力。','','摩擦力作的是負功，要相減。'],r:'等速時合力是 0，推力 100 J、摩擦力 −100 J，總功是 **0**。'},
 draw({k,s}){const S=(w,F,x)=>so('work',{w,F,s:x},[0,1]);if(k==='try')return S('pmz'[s.w],s.F,s.s);
  if(k==='guess')return fr(170,ln_(10,150,350,150,IK2)+pe_(110,150,28,100)+ln_(122,84,136,112,'stroke:var(--ink);stroke-width:6;stroke-linecap:round')+rc_(122,112,32,30,'#3b8fc4')+arr(180,110,290,110,'x')+T(235,96,'50 m','cx'));
  if(k==='up')return fr(190,'<path d="M20 170h60v-20h30v-20h30v-20h30v-20h30v-20h60v100z" style="fill:#e8b878;stroke:var(--ink);stroke-width:2.5"/>'+rc_(214,40,34,30,'#3b8fc4')+T(231,30,'10 kg','bd')+arr(290,168,290,72,'x')+T(302,126,'3 m','cx','start')+FF(56,140,56,84,'98 N',8,4)+rc_(40,140,32,28,'#3b8fc4')+T(18,20,'手往上提','sm','start'));
  if(k==='check')return fr(130,ln_(10,100,350,100,IK2)+rc_(140,54,60,46,'#e2b56a')+FF(200,76,262,76,'推力 20 N',6,4)+T(130,86,'摩擦力 ？','cf','end')+arr(140,96,84,96,'f'));
  return S(k,15,5)}},
{id:'a2a',sec:'a2',s:'功率',title:'跑上樓比較累，功比較多嗎？',
 guess:{say:'同一個人，同一座 6 公尺高的樓梯，一次慢慢走，一次用跑的。',q:'克服重力作的功，哪一次比較多？',o:['跑的比較多','走的比較多','一樣多'],a:2},
 cues:[
 {k:'50,10',d:11,t:'50 公斤的人爬高 6 公尺，克服重力的功是 2940 焦耳。只和體重、高度有關，和快慢沒有關係。',b:'$$50\\times 9.8\\times 6=2940\\text{ J}$$'},
 {k:'50,10',d:11,t:'不一樣的是功率，也就是每一秒作多少功。10 秒走完，功率是 294 瓦特。',b:'每一秒作多少功|H|$$P=\\frac{W}{t}$$'},
 {k:'50,5',d:10,t:'5 秒跑完，功一樣，功率變成 2 倍，588 瓦特。所以跑的比較喘。',b:'時間一半，功率 **2 倍**'},
 {k:'car',d:12,clr:1,t:'汽車等速前進，每秒走 20 公尺，推進力 600 牛頓，每秒作功 12000 焦耳。所以功率也等於力乘速度。',b:'$$P=F\\times v$$功率固定時，要力大就得慢'}],
 tr:{init:{m:40,t:30},ctl:[{k:'m',n:'人的質量',min:40,max:80,step:10,u:' kg'},{k:'t',n:'花的時間',min:5,max:30,step:5,u:' s'}],task:[
  {t:'任務一：60 kg 的人，讓功率大約是 235 W。',say:'60 公斤爬 6 公尺，要 3528 焦耳。',ok:s=>s.m===60&&s.t===15,r:'$\\frac{3528}{235}\\approx$ **15 s**。'},
  {t:'任務二：換成 80 kg 的人，讓功率和剛才一樣。',say:'功變成幾倍，時間就要幾倍。',ok:s=>s.m===80&&s.t===20,r:'功是 $\\frac{80}{60}$ 倍，時間也要，**20 s**。'}]},
 ck:{say:'先算每一秒搬高多少水。',q:'抽水機每秒把 10 kg 的水抽到 5 m 高，功率至少要多少？',o:['50 W','98 W','490 W'],a:2,h:['要用重量，10 kg 的水重幾牛頓？','98 N 是力，還要乘高度。',''],r:'$10\\times 9.8\\times 5=490$ J，每秒一次，**490 W**。'},
 draw({k,s}){const S=(m,t,o=[0,1])=>so('stair',{m,t},o);if(k==='try')return S(s.m,s.t);if(k==='guess')return S(50,10,[]).svg?fr(180,SIMS.stair.draw({m:50,t:10}).svg.replace('10 s 走完','用走的？用跑的？')):0;
  if(k==='car')return fr(140,ln_(10,110,350,110,IK2)+ca_(110,110,1)+FF(140,92,200,92,'600 N',6,5)+arr(110,60,210,60,'ln v')+T(220,65,'20 m/s','cv','start'));
  if(k==='check')return fr(190,rc_(40,150,120,30,'#a9d3ea')+rc_(210,40,110,34,'#a9d3ea')+'<path d="M100 150V20H250V40" style="fill:none;stroke:#8a97a0;stroke-width:12"/>'+cr_(100,110,18,'#e8452c')+T(100,90,'','sm')+arr(190,150,190,76,'x')+T(200,120,'5 m','cx','start')+T(126,116,'抽水機','bd','start'));
  const[m,t]=k.split(',').map(Number);return S(m,t)}});
// 8-2 動能與位能
LS.push(
{id:'b1a',sec:'b1',s:'動能',title:'車速 2 倍，煞車要幾倍遠？',
 guess:{say:'同一輛車，煞車的力一樣大。車速由每秒 10 公尺變成 20 公尺。',q:'煞車後滑行的距離變成幾倍？',o:['2 倍','4 倍','8 倍'],a:1},
 cues:[
 {k:'push',d:12,t:'用力推一個靜止的物體，作的功全部變成運動的能量，叫做動能。公式是二分之一 m v 平方。',b:'功變成了動能|H|$$E_k=\\frac{1}{2}\\times m\\times v^2$$'},
 {k:'10',d:11,t:'1000 公斤的車，每秒 10 公尺，動能是 5 萬焦耳。煞車的力 5000 牛頓，要 10 公尺才能把動能用完。',b:'$$\\frac{50000}{5000}=10\\text{ m}$$'},
 {k:'20',d:10,clr:1,t:'車速 2 倍，動能是 4 倍，煞車距離也是 4 倍，變成 40 公尺。',b:'速率 2 倍，動能 **4 倍**'},
 {k:'work',d:12,t:'算速率時，先算總功。合力 8 牛頓推 4 公尺，總功 32 焦耳，全部變成 4 公斤箱子的動能，速率就是 4。',b:'總功 ＝ 動能的變化$$32=\\frac{1}{2}\\times 4\\times v^2$$'}],
 tr:{init:{v:5},ctl:[{k:'v',n:'車速',min:5,max:30,step:5,u:' m/s'}],task:[
  {t:'任務一：讓煞車距離是 22.5 m。',say:'10 的時候是 10 公尺，20 的時候是 40 公尺。',ok:s=>s.v===15,r:'速率 1.5 倍，距離 $1.5^2=2.25$ 倍，**15 m/s**。'},
  {t:'任務二：讓動能是剛才的 4 倍。',say:'4 倍的動能，速率要幾倍？',ok:s=>s.v===30,r:'速率 2 倍，**30 m/s**，煞車要 90 m。'}]},
 ck:{say:'先看質量，再看速率。',q:'甲車質量是乙車的 4 倍，兩車的動能相同。乙車的速率是甲車的幾倍？',o:['2 倍','4 倍','16 倍'],a:0,h:['','速率要平方，再想一次。','應該開根號，不是平方。'],r:'質量是 $\\frac{1}{4}$，速率平方要 4 倍，速率是 **2 倍**。'},
 draw({k,s}){const S=v=>so('ke',{v},[0,1]);if(k==='try')return S(s.v);
  if(k==='guess')return fr(170,ln_(10,70,350,70,IK2)+ln_(10,150,350,150,IK2)+ca_(40,70,1)+ca_(40,150,1,'#3b8fc4')+T(40,26,'10 m/s','cv')+T(40,106,'20 m/s','cv')+arr(74,56,130,56,'x')+arr(74,136,130,136,'x')+T(140,61,'10 m','cx','start')+T(140,141,'？','cx','start'));
  if(k==='push')return fr(140,ln_(10,110,350,110,IK2)+`<g opacity=".35">${rc_(40,70,40,40,'#e2b56a')}</g>`+rc_(230,70,40,40,'#e2b56a')+FF(80,90,130,90,'合力 F',6,5)+arr(274,90,330,90,'ln v')+T(302,78,'v','cv')+T(60,56,'靜止','bd'));
  if(k==='work')return fr(140,ln_(10,110,350,110,IK2)+rc_(120,64,60,46,'#e2b56a')+T(150,92,'4 kg','bd')+FF(180,84,242,84,'12 N',6,5)+FF(120,107,92,107,'')+T(84,98,'4 N','cf','end')+T(300,130,'推 4 m','cx'));
  if(k==='check')return fr(130,ln_(10,100,350,100,IK2)+rc_(50,40,90,42,'#e8452c')+cr_(72,88,12,'var(--ink)')+cr_(120,88,12,'var(--ink)')+ca_(260,100,1,'#3b8fc4')+T(95,30,'甲：4 倍重','bd')+T(260,50,'乙','bd'));
  return S(+k)}},
{id:'b2a',sec:'b2',s:'位能',title:'走哪條路上樓，位能最多？',
 guess:{say:'把同一個箱子搬上二樓，可以爬梯子、走樓梯，或推上長長的斜坡。',q:'哪一種讓箱子得到最多位能？',o:['梯子','長斜坡','都一樣'],a:2},
 cues:[
 {k:'3way',d:12,t:'等速往上搬，手作的功沒有變成動能，而是存起來，叫重力位能。它只看升高多少，走哪條路都一樣。',b:'重力位能|H|$$U=m\\times g\\times h$$'},
 {k:'shelf',d:12,t:'2 公斤的書，從 0.5 公尺搬到 2 公尺，升高 1.5 公尺，位能增加 29.4 焦耳。高度從哪裡算起都可以，差才重要。',b:'$$2\\times 9.8\\times 1.5=29.4\\text{ J}$$'},
 {k:'s,0',d:9,t:'彈簧也會存能量。木塊帶著 8 焦耳的動能，撞上彈簧。',b:'彈力位能|H|'},
 {k:'s,20',d:11,clr:1,t:'壓到最短時，木塊停了一下，動能變成 0，8 焦耳全部存進彈簧。放開以後，又會全部還給木塊。',b:'變形愈大，存得愈**多**'}],
 tr:{init:{x:0},ctl:[{k:'x',n:'彈簧壓短的長度',min:0,max:20,step:2,u:' cm'}],task:[
  {t:'任務一：讓木塊剛好停下來。',say:'動能要全部存進彈簧。',ok:s=>s.x===20,r:'壓短 **20 cm**，8 J 全部變成彈力位能。'},
  {t:'任務二：讓彈簧只存 2 J。',say:'注意，不是壓一點點就好，看看數字。',ok:s=>s.x===10,r:'壓短 **10 cm**。長度一半，存的能量只有四分之一。'}]},
 ck:{say:'把手作的功，分給位能和動能。',q:'用 60 N 把 5 kg 的物體由靜止往上拉 2 m。增加的動能是多少？',o:['120 J','98 J','22 J'],a:2,h:['這是手作的全部的功，有一部分變成位能。','這是增加的位能。',''],r:'$60\\times 2-5\\times 9.8\\times 2=120-98=$ **22 J**。'},
 draw({k,s}){const S=x=>so('spr',{x},[0,1]);if(k==='try')return S(s.x);const W=(l)=>rc_(230,40,120,130,'#e8b878')+ln_(10,170,350,170,IK2)+'<path d="M20 170L230 40" style="stroke:#96451a;stroke-width:7"/>'+ln_(214,170,214,34,'stroke:#8a97a0;stroke-width:4')+ln_(200,170,200,34,'stroke:#8a97a0;stroke-width:4')+[56,80,104,128,152].map(y=>ln_(200,y,214,y,'stroke:#8a97a0;stroke-width:3')).join('')+rc_(280,12,30,28,'#3b8fc4')+T(70,110,'斜坡','bd')+T(190,40,'梯子','bd','end')+l;
  if(k==='guess')return fr(190,W(T(290,110,'二樓','bd')));if(k==='3way')return fr(190,W(arr(330,168,330,44,'x')+T(322,112,'h','cx','end')));
  if(k==='shelf')return fr(200,ln_(40,10,40,190,IK2)+rc_(40,150,130,8,'#c98a3c')+rc_(40,60,130,8,'#c98a3c')+rc_(80,126,44,24,'#e8452c')+rc_(80,36,44,24,'#e8452c')+arr(200,154,200,64,'x')+T(212,114,'升高 1.5 m','cx','start')+T(134,146,'0.5 m','sm','start')+T(134,54,'2.0 m','sm','start'));
  if(k==='check')return fr(180,rc_(150,80,50,50,'#8a97a0')+T(175,160,'5 kg','bd')+FF(175,80,175,20,'60 N',10,8)+arr(250,130,250,40,'x')+T(262,90,'2 m','cx','start'));
  return S(+k.split(',')[1])}},
{id:'b3a',sec:'b3',s:'力學能守恆',title:'滑到一半高，速率是一半嗎？',
 guess:{say:'球由 10 公尺高的光滑軌道靜止滑下，到底部時速率是每秒 14 公尺。',q:'滑到 5 公尺高時，速率是多少？',o:['剛好 7 m/s','比 7 m/s 快','比 7 m/s 慢'],a:1},
 cues:[
 {k:'0',d:10,t:'在最高處，球的 98 焦耳全部是位能。往下滑，位能變少，動能變多，加起來一直是 98。',b:'動能加位能|H|$$E_k+U=\\text{定值}$$'},
 {k:'2',d:12,t:'到大約一半高時，動能大約是一半。可是動能和速率的平方成正比，所以速率大約是 10，不是 7。',b:'動能一半，速率是 $\\frac{14}{\\sqrt{2}}\\approx 9.9$'},
 {k:'6.5',d:10,t:'爬上小山，動能又變回位能，球就變慢。只要高度相同，速率就相同，和軌道的形狀沒有關係。',b:'高度相同，速率就**相同**'},
 {k:'loss',d:12,clr:1,t:'如果有摩擦，力學能會愈來愈少。98 焦耳到底部只剩 64，少掉的 34 焦耳變成熱。',b:'少掉的能量去哪裡了|H|$98-64=34$ J，變成**熱**'}],
 tr:{init:{x:0},ctl:[{k:'x',n:'球的位置',min:0,max:10,step:.5,u:' 格'}],task:[
  {t:'任務一：在前半段（4 格以前），讓動能比位能多，而且高度還超過 2 m。',say:'高度要在 5 公尺以下。',ok:s=>s.x<4&&HX_(s.x)<4.99&&HX_(s.x)>2,r:'高度低於 5 m，**動能就比位能多**。'},
  {t:'任務二：把球移到小山的頂端。',say:'大約在第 6、7 格。',ok:s=>s.x===6.5,r:'高 **6.0 m**，位能 58.8 J，動能剩 39.2 J，還爬得過去。'}]},
 ck:{say:'比較開始時的動能和位能。',q:'在樓頂用相同的速率，一顆球往上丟，一顆往下丟。不計空氣阻力，落地的速率哪個大？',o:['往下丟的','往上丟的','一樣大'],a:2,h:['開始的動能和位能有不同嗎？','上去再下來，經過樓頂時的速率和丟出時相同。',''],r:'開始的力學能相同，落地時**一樣大**。'},
 draw({k,s}){const S=x=>so('track',{x},[0,1,2]);if(k==='try')return S(s.x);if(k==='guess')return fr(200,'<path d="M30 180V40Q90 50 130 110T270 172H340V180Z" style="fill:#e8b878;stroke:var(--ink);stroke-width:2.5"/>'+cr_(36,30,9,'#d6382c')+T(56,34,'10 m','bd','start')+ln_(112,96,240,96,'stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 4')+T(250,101,'5 m 高：？','bd','start')+T(330,150,'14 m/s','cv','end'));
  if(k==='loss')return fr(180,T(20,34,'開始','bd','start')+rc_(80,18,245,24,'#2f9e44')+T(200,35,'位能 98 J','bd')+T(20,94,'底部','bd','start')+rc_(80,78,160,24,'#3b8fc4')+rc_(240,78,85,24,'#e8452c')+T(160,95,'動能 64 J','bd')+T(282,95,'熱 34 J','bd')+T(200,150,'總長不變','bd'));
  if(k==='check')return fr(180,rc_(30,60,110,110,'#b8bfc4')+cr_(120,48,9,'#e8a33a')+cr_(152,66,9,'#3b8fc4')+arr(120,38,120,8,'ln v')+arr(152,78,152,108,'ln v')+ln_(10,170,350,170,IK2)+T(136,20,'往上丟','bd','start')+T(166,100,'往下丟','bd','start'));
  return S(+k)}});
// 8-3 力矩與槓桿
LS.push(
{id:'c1a',sec:'c1',s:'力矩',title:'門把為什麼裝在離門軸最遠的地方？',
 guess:{say:'用相同的力垂直推門，一次推門把，一次推靠近門軸的地方。',q:'哪一次門比較容易轉？',o:['推靠近門軸的地方','推門把','一樣'],a:1},
 cues:[
 {k:'80,90',d:12,t:'讓東西轉動的效果叫力矩，是力乘上力臂。力臂是支點到力的作用線的垂直距離。10 牛頓乘 0.8 公尺，是 8。',b:'同樣的力，推的地方不同|H|$$L=F\\times d$$'},
 {k:'20,90',d:10,t:'改推離門軸 20 公分的地方，力矩只剩 2。要有相同的效果，就要用 4 倍的力。',b:'力臂 $\\frac{1}{4}$，要用 **4 倍**的力'},
 {k:'80,30',d:12,clr:1,t:'還是推門把，但是斜著推。把力的方向延長成虛線，門軸到虛線的垂直距離，才是力臂，只剩 40 公分。',b:'斜著推：力臂**變短**'},
 {k:'80,0',d:10,t:'如果沿著門的方向推，作用線通過門軸，力臂是 0，再大的力也推不動。',b:'作用線通過支點：力矩是 **0**'}],
 tr:{init:{d:20,q:30},ctl:[{k:'d',n:'施力點離門軸',min:20,max:80,step:20,u:' cm'},{k:'q',n:'力和門的夾角',min:0,max:90,step:30,u:'°'}],task:[
  {t:'任務一：推離門軸 60 cm 的地方，讓力臂是 30 cm。',say:'力臂要是一半，角度是幾度？',ok:s=>s.d===60&&s.q===30,r:'夾角 **30°** 時，力臂剛好是一半。'},
  {t:'任務二：力是 10 N，讓力矩是 4.0 N·m，而且要垂直推。',say:'4 除以 10。',ok:s=>s.d===40&&s.q===90,r:'力臂 0.40 m，垂直推離門軸 **40 cm** 的地方。'}]},
 ck:{say:'力矩要相同。',q:'用 20 cm 的扳手，要 120 N 才能轉動螺絲。套上管子變成 60 cm，要用多大的力？',o:['40 N','60 N','360 N'],a:0,h:['','長度是 3 倍，力就是幾分之幾？','愈長應該愈省力。'],r:'$\\frac{120\\times 20}{60}=$ **40 N**。'},
 draw({k,s}){const S=(d,q)=>so('torque',{d,q},[0,1]);if(k==='try')return S(s.d,s.q);if(k==='guess')return fr(170,rc_(40,90,268,14,'#e2b56a')+cr_(40,97,9,'#8a97a0')+T(40,130,'門軸','sm')+T(290,130,'門把','sm')+FF(80,90,80,40,'',0,0)+FF(290,90,290,40,'',0,0)+T(96,50,'甲','bd','start')+T(274,50,'乙','bd','end'));
  if(k==='check')return fr(150,cr_(50,80,16,'#8a97a0')+rc_(60,72,80,16,'#b8bfc4')+rc_(130,68,170,24,'#d98a5a')+T(100,60,'20 cm','bd')+T(210,120,'全長 60 cm','bd')+FF(290,68,290,22,'？',10,8));
  const[d,q]=k.split(',').map(Number);return S(d,q)}},
{id:'c2a',sec:'c2',s:'槓桿原理',title:'抬東西時，誰比較重？',
 guess:{say:'甲、乙用棍子抬一個重物。重物掛得離乙比較近。',q:'誰負擔的重量比較大？',o:['甲','乙','一樣大'],a:1},
 cues:[
 {k:'2,4',d:11,t:'左邊 3 個砝碼在第 4 格，力矩是 12。右邊 2 個在第 4 格，力矩只有 8，所以左邊往下。',b:'槓桿原理|H|左 $3\\times 4=12$，右 $2\\times 4=8$'},
 {k:'2,6',d:10,t:'右邊移到第 6 格，2 乘 6 也是 12，兩邊的力矩相等，桿子就水平。',b:'$$F_1\\times d_1=F_2\\times d_2$$'},
 {k:'carry',d:13,clr:1,t:'抬東西時，把乙當成支點。重物的力臂是 0.5，甲的力臂是 1.5，所以甲只要 40 公斤重，剩下 80 都是乙的。',b:'以乙為支點：$$F\\times 1.5=120\\times 0.5$$甲 **40 kgw**，乙 **80 kgw**'},
 {k:'both',d:11,t:'要完全靜止，兩個條件都要。合力是 0，不會移動；合力矩是 0，不會轉動。',b:'不移動，也不轉動|H|合力 0，**而且**合力矩 0'}],
 tr:{init:{n:1,d:1},ctl:[{k:'n',n:'右邊的砝碼',min:1,max:6,step:1,u:' 個'},{k:'d',n:'右邊的位置',min:1,max:6,step:1,u:' 格'}],task:[
  {t:'任務一：右邊掛 4 個，讓桿子水平。',say:'4 乘多少是 12？',ok:s=>s.n===4&&s.d===3,r:'$4\\times 3=12$，掛在**第 3 格**。'},
  {t:'任務二：只能掛在第 2 格，讓桿子水平。',say:'離支點近，就要掛比較多。',ok:s=>s.d===2&&s.n===6,r:'$6\\times 2=12$，要 **6 個**。'}]},
 ck:{say:'兩邊的力矩都要重新算。',q:'等臂的蹺蹺板，左邊 30 kgw 坐在離支點 2 m 處。50 kgw 的人要坐在離支點多遠，才會平衡？',o:['0.8 m','1.2 m','3.3 m'],a:1,h:['左邊的力矩是多少？再除一次。','','比較重的人，要坐得比較近。'],r:'$\\frac{30\\times 2}{50}=$ **1.2 m**。'},
 draw({k,s}){const S=(n,d)=>so('lever',{n,d},[0,1]);if(k==='try')return S(s.n,s.d);const man=(x,n)=>pe_(x,180,26,90)+T(x,200,n,'bd');
  if(k==='guess'||k==='carry')return fr(210,ln_(10,180,350,180,IK2)+man(60,'甲')+man(300,'乙')+rc_(50,82,260,9,'#c98a3c')+ln_(220,90,220,112,IK2)+rc_(196,112,48,44,'#8a97a0')+(k==='carry'?T(220,139,'120','bd')+arr(140,66,62,66,'x')+arr(140,66,218,66,'x')+arr(260,66,222,66,'x')+arr(260,66,298,66,'x')+T(140,54,'1.0 m','cx')+T(260,54,'0.5 m','cx'):''));
  if(k==='both')return fr(190,rc_(60,90,240,10,'#c98a3c')+'<path d="M180 100l-16 60h32z" style="fill:#8a97a0;stroke:var(--ink);stroke-width:2"/>'+FF(80,100,80,140,'20 N',10,0)+FF(280,100,280,140,'20 N',10,0)+FF(180,90,180,20,'40 N',10,8)+T(100,60,'','sm'));
  if(k==='check')return fr(190,rc_(20,110,320,10,'#c98a3c')+'<path d="M180 120l-16 50h32z" style="fill:#8a97a0;stroke:var(--ink);stroke-width:2"/>'+pe_(50,110,20,60)+pe_(258,110,30,76)+T(50,36,'30 kgw','bd')+T(258,22,'50 kgw','bd')+arr(115,140,52,140,'x')+arr(115,140,162,140,'x')+T(110,160,'2 m','cx')+arr(230,140,200,140,'x')+arr(230,140,258,140,'x')+T(230,160,'？','cx'));
  const[n,d]=k.split(',').map(Number);return S(n,d)}});
// 8-4 簡單機械
LS.push(
{id:'d1a',sec:'d1',s:'三種槓桿',title:'筷子是省力的工具嗎？',
 guess:{say:'用筷子夾東西，手握在筷子的中間，食物在最前面。',q:'手用的力，和夾住食物的力相比呢？',o:['手比較省力','手比較費力','一樣大'],a:1},
 cues:[
 {k:'f,2',d:11,t:'先看支點在中間的。支點靠近抗力，施力臂 8 格、抗力臂 2 格，用 3 牛頓就能抵抗 12 牛頓，很省力。',b:'誰在中間|H|施力臂長：**省力**'},
 {k:'l,4',d:10,t:'抗力在中間，例如開瓶器、裁紙刀。施力臂一定比較長，所以一定省力，但是手要移動比較遠。',b:'抗力點在中間：一定**省力**'},
 {k:'e,4',d:11,clr:1,t:'施力在中間，例如筷子、夾子、掃把。施力臂一定比較短，要用比較大的力，但是手只要動一點點。',b:'施力點在中間：一定**省時**'},
 {k:'ax,20',d:12,t:'輪軸是可以一直轉的槓桿。輪的半徑是軸的 4 倍，力只要四分之一，但是繩子要拉 4 倍長。',b:'輪軸：可以一直轉的槓桿|H|$$F\\times R=W_\\text{物}\\times r$$'}],
 tr:{init:{w:0,p:5},ctl:[{k:'w',n:'在中間的是',min:0,max:2,step:1,u:'',f:SC('支點','抗力點','施力點')},{k:'p',n:'中間那一點的位置',min:2,max:8,step:1,u:' 格'}],task:[
  {t:'任務一：支點在中間，讓手只要移動抗力點的四分之一。',say:'施力臂要是抗力臂的四分之一。',ok:s=>s.w===0&&s.p===8,r:'施力臂 2 格、抗力臂 **8 格**，手很省時，但是要用 48 N。'},
  {t:'任務二：抗力點在中間，讓施力是 6 N。',say:'抗力臂要是施力臂的一半。',ok:s=>s.w===1&&s.p===5,r:'抗力臂 **5 格**、施力臂 10 格，施力剛好一半。'}]},
 ck:{say:'找出支點、施力點、抗力點。',q:'剪鐵皮的剪刀，應該選哪一種？',o:['柄短、刀刃長','柄長、刀刃短','柄和刀刃一樣長'],a:1,h:['這種省時，適合剪紙。','','鐵皮很硬，要更省力一點。'],r:'柄是施力臂，刀刃是抗力臂。**柄長、刀刃短**才省力。'},
 draw({k,s}){const S=(w,p)=>so('lev3',{w,p},[2,3]);if(k==='try')return S('fle'[s.w],s.p);
  if(k==='guess')return fr(170,ln_(40,60,310,120,'stroke:#c98a3c;stroke-width:9;stroke-linecap:round')+ln_(40,50,316,104,'stroke:#e8b878;stroke-width:9;stroke-linecap:round')+cr_(318,116,14,'#e8452c')+'<path d="M120 20q40 6 44 50l-10 26q-30 -4 -40 -30z" style="fill:#ffd9b0;stroke:var(--ink);stroke-width:2.5"/>'+T(170,34,'手','bd','start')+T(318,152,'食物','bd'));
  if(k==='check'){const sc=(y,a,b,n)=>ln_(150-a,y-a*.22,150+b,y+b*.22,'stroke:#8a97a0;stroke-width:7;stroke-linecap:round')+ln_(150-a,y+a*.22,150+b,y-b*.22,'stroke:#8a97a0;stroke-width:7;stroke-linecap:round')+cr_(150,y,5,'#ffc72f')+T(300,y+5,n,'bd','start');return fr(200,sc(46,46,110,'甲')+sc(140,120,46,'乙')+T(80,190,'左邊是柄，右邊是刀刃','sm','start'))}
  const[w,p]=k.split(',');return w==='ax'?so('axle',{R:+p},[0,1]):S(w,+p)}},
{id:'d2a',sec:'d2',s:'滑輪',title:'一個滑輪，怎麼省一半的力？',
 guess:{say:'物體重 12 牛頓，滑輪的重量不計。',q:'哪一種裝置，手只要用 6 牛頓？',o:['滑輪固定在天花板','滑輪跟著物體上升','兩種都可以'],a:1},
 cues:[
 {k:'s,20',d:11,t:'固定在天花板的叫定滑輪。只有一段繩子拉著物體，所以要用 12 牛頓。好處是可以往下拉。',b:'輪子動不動，差很多|H|定滑輪：**改變方向**，不省力'},
 {k:'m,20',d:11,t:'跟著物體上升的叫動滑輪。左右兩段繩子一起分擔，各出 6 牛頓，手只要拉其中一段。',b:'動滑輪：施力**一半**'},
 {k:'m,40',d:10,t:'可是手拉了 40 公分，物體只上升 20 公分。力一半，距離 2 倍，功沒有變少。',b:'$$6\\times 0.4=12\\times 0.2$$'},
 {k:'c,40',d:10,clr:1,t:'兩個合起來，又省力，又可以往下拉。判斷時，就數有幾段繩子往上拉著動滑輪。',b:'數一數：往上拉的繩子有**幾段**'}],
 tr:{init:{w:0,l:0},ctl:[{k:'w',n:'裝置',min:0,max:2,step:1,u:'',f:SC('定滑輪','動滑輪','兩個組合')},{k:'l',n:'手拉繩子的長度',min:0,max:40,step:10,u:' cm'}],task:[
  {t:'任務一：手往下拉，用 6 N 讓物體上升 15 cm。',say:'省力又要改變方向，選哪一種？',ok:s=>s.w===2&&s.l===30,r:'**兩個組合**，拉 **30 cm**，上升一半。'},
  {t:'任務二：手作 3.6 J 的功，但是不要省力。',say:'不省力的時候，手用 12 牛頓。',ok:s=>s.w===0&&s.l===30,r:'**定滑輪**，$12\\times 0.3=3.6$ J，物體上升 30 cm。'}]},
 ck:{say:'動滑輪也有重量。',q:'物體重 60 N，動滑輪重 6 N，用一個動滑輪往上拉。手要用多大的力？',o:['30 N','33 N','36 N'],a:1,h:['動滑輪自己的重量也要算進去。','','滑輪的重量也由兩段繩子分擔。'],r:'$\\frac{60+6}{2}=$ **33 N**。'},
 draw({k,s}){const S=(w,l)=>so('pulley',{w,l},[0,1,2]);if(k==='try')return S('smc'[s.w],s.l);
  if(k==='guess'){const A=SIMS.pulley.draw({w:'s',l:0}).svg,rp='stroke:#1d8a4e;stroke-width:3;fill:none';return fr(210,rc_(20,8,320,10,'#8a97a0')+ln_(90,18,90,44,IK2)+`<path d="M72 130V44A18 18 0 0 1 108 44V120" style="${rp}"/>`+cr_(90,44,18,'#d5dade')+rc_(52,130,40,34,OF)+arr(108,120,108,150,'dkl')+T(90,196,'甲','bd')+`<path d="M232 18V110A18 18 0 0 0 268 110V70" style="${rp}"/>`+cr_(250,110,18,'#d5dade')+ln_(250,128,250,142,IK2)+rc_(230,142,40,34,OF)+arr(268,72,268,40,'dkl')+T(250,196,'乙','bd'))}
  if(k==='check')return so('pulley',{w:'m',l:20}).svg?fr(250,SIMS.pulley.draw({w:'m',l:20}).svg.replace('重 12 N','重 60 N').replace('手拉 6 N','手拉 ？')):0;
  const[w,l]=k.split(',');return S(w,+l)}},
{id:'d3a',sec:'d3',s:'斜面',title:'山路為什麼要彎來彎去？',
 guess:{say:'把 100 牛頓的箱子推上 2 公尺高的平台。斜面由 4 公尺換成 8 公尺，沒有摩擦。',q:'推力和作的功會怎樣？',o:['推力變小，功也變小','推力變小，功不變','兩個都不變'],a:1},
 cues:[
 {k:'4',d:11,t:'直接提上去，要 100 牛頓，作功 200 焦耳。用 4 公尺的斜面，推力只要 50 牛頓。',b:'斜面|H|$$F\\times L=m\\times g\\times h$$'},
 {k:'8',d:10,t:'換成 8 公尺，推力只要 25 牛頓。但是要推 8 公尺，功還是 200 焦耳。',b:'$$25\\times 8=200\\text{ J}$$'},
 {k:'screw',d:12,t:'山路彎來彎去，就是把斜面拉長。螺絲也是，把長長的斜面捲起來，轉一圈才前進一點點。',b:'螺旋：捲起來的**斜面**'},
 {k:'fric',d:12,clr:1,t:'所有機械都一樣，省力就要多走距離。有摩擦時，手作的功還會更多，多出來的變成熱。',b:'沒有一種機械可以省功|H|'}],
 tr:{init:{L:3},ctl:[{k:'L',n:'斜面的長度',min:3,max:8,step:1,u:' m'}],task:[
  {t:'任務一：讓推力剛好是 40 N。',say:'功都是 200 焦耳。',ok:s=>s.L===5,r:'$\\frac{200}{40}=$ **5 m**。'},
  {t:'任務二：只推得動 26 N 的人，要用多長的斜面？',say:'200 除以 26，再選長一點的。',ok:s=>s.L===8,r:'$\\frac{200}{26}\\approx 7.7$ m，要選 **8 m**。'}]},
 ck:{say:'先算沒有摩擦時要多大的力。',q:'長 5 m、高 2 m 的斜面，等速推上 500 N 的箱子，用了 240 N。摩擦力是多少？',o:['40 N','200 N','260 N'],a:0,h:['','這是沒有摩擦時的推力。','不是和箱子的重量相減。'],r:'沒有摩擦時 $500\\times\\frac{2}{5}=200$ N，$240-200=$ **40 N**。'},
 draw({k,s}){const S=L=>so('incl',{L},[0,1]);if(k==='try')return S(s.L);
  if(k==='guess')return fr(150,'<path d="M30 60L160 130H30z" style="fill:#e8b878;stroke:var(--ink);stroke-width:2" transform="translate(190 0) scale(-1 1)"/><path d="M220 130L340 90V130z" style="fill:#e8b878;stroke:var(--ink);stroke-width:2"/>'.replace(/^.*$/,'<path d="M20 130L130 66V130z" style="fill:#e8b878;stroke:var(--ink);stroke-width:2"/><path d="M160 130L344 66V130z" style="fill:#e8b878;stroke:var(--ink);stroke-width:2"/>')+T(66,86,'4 m','bd','end')+T(236,86,'8 m','bd','end')+ln_(10,130,350,130,IK2));
  if(k==='screw')return fr(190,'<path d="M20 160L170 110V160z" style="fill:#e8b878;stroke:var(--ink);stroke-width:2"/>'+T(95,182,'長長的斜面','bd')+arr(186,130,226,130,'dkl')+rc_(262,20,40,140,'#d5dade')+[30,54,78,102,126].map(y=>ln_(258,y+18,306,y,'stroke:#96451a;stroke-width:6;stroke-linecap:round')).join('')+T(282,182,'捲成螺旋','bd'));
  if(k==='fric')return fr(170,T(20,34,'沒有摩擦','bd','start')+rc_(20,44,200,26,'#2f9e44')+T(120,62,'200 J','bd')+T(20,106,'有摩擦','bd','start')+rc_(20,116,200,26,'#2f9e44')+rc_(220,116,60,26,'#e8452c')+T(120,134,'200 J','bd')+T(290,134,'變成熱','bd','start'));
  if(k==='check')return fr(170,'<path d="M30 150L320 40V150z" style="fill:#e8b878;stroke:var(--ink);stroke-width:2"/><g transform="translate(150 104.500) rotate(-20.800)">'+rc_(-22,-38,44,38,'#8fc7e8')+arr(22,-20,76,-20,'f')+arr(-22,-3,-52,-3,'f')+'</g>'+T(196,34,'240 N','cf','end')+T(88,112,'？','cf','end')+T(150,168,'長 5 m、高 2 m','bd'));
  return S(+k)}});
const GO={"a1a":[[[0,0],[1,20],[2,6]],[[0,1],[1,10]]],"a2a":[[[0,60],[1,15]],[[0,80],[1,20]]],"b1a":[[[0,15]],[[0,30]]],"b2a":[[[0,20]],[[0,10]]],"b3a":[[[0,2.5]],[[0,6.5]]],"c1a":[[[0,60],[1,30]],[[0,40],[1,90]]],"c2a":[[[0,4],[1,3]],[[1,2],[0,6]]],"d1a":[[[0,0],[1,8]],[[0,1],[1,5]]],"d2a":[[[0,2],[1,30]],[[0,0]]],"d3a":[[[0,5]],[[0,8]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'wk',book:'index.html',secs:{"a1":{"no":"一","t":"怎樣才算作功","p":"8-1 功與功率","hue":{"F":"f","f":"f","v":"v","a":"a","g":"a","s":"x","h":"x","d":"x","x":"x"}},"a2":{"no":"二","t":"做得多快","p":"8-1 功與功率","hue":{"F":"f","f":"f","v":"v","a":"a","g":"a","s":"x","h":"x","d":"x","x":"x"}},"b1":{"no":"一","t":"會動就有能量","p":"8-2 動能與位能","hue":{"F":"f","f":"f","v":"v","a":"a","g":"a","s":"x","h":"x","d":"x","x":"x"}},"b2":{"no":"二","t":"藏起來的能量","p":"8-2 動能與位能","hue":{"F":"f","f":"f","v":"v","a":"a","g":"a","s":"x","h":"x","d":"x","x":"x"}},"b3":{"no":"三","t":"總和不變","p":"8-2 動能與位能","hue":{"F":"f","f":"f","v":"v","a":"a","g":"a","s":"x","h":"x","d":"x","x":"x"}},"c1":{"no":"一","t":"轉動看什麼","p":"8-3 力矩與槓桿","hue":{"F":"f","f":"f","v":"v","a":"a","g":"a","s":"x","h":"x","d":"x","x":"x"}},"c2":{"no":"二","t":"兩邊剛好抵消","p":"8-3 力矩與槓桿","hue":{"F":"f","f":"f","v":"v","a":"a","g":"a","s":"x","h":"x","d":"x","x":"x"}},"d1":{"no":"一","t":"省力還是省時","p":"8-4 簡單機械","hue":{"F":"f","f":"f","v":"v","a":"a","g":"a","s":"x","h":"x","d":"x","x":"x"}},"d2":{"no":"二","t":"繩子幫忙分擔","p":"8-4 簡單機械","hue":{"F":"f","f":"f","v":"v","a":"a","g":"a","s":"x","h":"x","d":"x","x":"x"}},"d3":{"no":"三","t":"繞遠路比較省力","p":"8-4 簡單機械","hue":{"F":"f","f":"f","v":"v","a":"a","g":"a","s":"x","h":"x","d":"x","x":"x"}}},lessons:LS});
