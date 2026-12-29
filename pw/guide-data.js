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
// 電與生活「老師來教你」共用的畫圖工具：圖優先用講義的 sims-pw.js
const dhh='stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 4';
const HB={F:'f',I:'a',V:'x',v:'v'};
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
// 10-1 電流的熱效應
LS.push(
{id:'a1a',sec:'a1',s:'電能與電功率',title:'1000 瓦的電器，一定比較耗電嗎？',
 guess:{say:'電鍋 800 瓦，用半小時。冰箱 150 瓦，開一整天。',q:'哪一個用掉的電能比較多？',o:['電鍋','冰箱','一樣多'],a:1},
 cues:[
 {k:'2,5',d:12,t:'電鍋的電功率是 800 瓦，就是每秒用掉 800 焦耳。接在 110 伏特，電流大約 7.3 安培。',b:'電功率|H|$$P=\\frac{E}{t}=I\\times V$$'},
 {k:'mv',d:11,t:'時間愈長，長方形的面積愈大。面積就是用掉的電能，電功率乘以時間。',b:'$$E=P\\times t$$'},
 {k:'cmp',d:13,clr:1,t:'所以不能只看瓦數。電鍋 0.8 瓩用半小時，冰箱 0.15 瓩開 24 小時，冰箱用掉的電能是電鍋的 9 倍。',b:'要看**電功率**，也要看**時間**'},
 {k:'tag',d:11,clr:1,t:'標示 110 伏特、1100 瓦，意思是接在 110 伏特時，每秒用掉 1100 焦耳，電流是 10 安培。',b:'看懂電器的標示|H|$$\\frac{1100}{110}=10\\text{ A}$$'}],
 tr:{init:{w:0,t:5},ctl:[{k:'w',n:'電器',min:0,max:3,step:1,u:'',f:SC('LED 燈 10 W','冰箱 150 W','電鍋 800 W','吹風機 1200 W')},{k:'t',n:'使用的時間',min:5,max:60,step:5,u:' 分'}],task:[
  {t:'任務一：用電鍋，剛好用掉 1440 kJ。',say:'每分鐘是 48 千焦耳。',ok:s=>s.w===2&&s.t===30,r:'$\\frac{1440000}{800}=1800$ s，**30 分**。'},
  {t:'任務二：換成吹風機，用掉一樣多的電能。',say:'功率變成 1.5 倍了。',ok:s=>s.w===3&&s.t===20,r:'功率 1.5 倍，時間三分之二，**20 分**。'}]},
 ck:{say:'先算每秒用掉多少焦耳。',q:'電熱毯接 110 V，電流 0.5 A，使用 100 s。用掉多少電能？',o:['55 J','5500 J','220 J'],a:1,h:['這是每秒用掉的電能。','','電功率是電流乘電壓。'],r:'$0.5\\times 110\\times 100=$ **5500 J**。'},
 draw({k,u,s}){const S=(w,t)=>so('use',{w,t},[1,2]);if(k==='try')return S(s.w,s.t);if(k==='mv')return S(2,go5(u,5,60,5,6));
  if(k==='guess')return fr(170,rc_(50,60,90,60,'#e8d9c0')+rc_(66,48,58,14,'#b8c4cc')+T(95,146,'電鍋','bd')+rc_(230,24,66,100,'#b8c4cc')+ln_(230,64,296,64)+T(263,146,'冰箱','bd')+T(95,30,'800 W，半小時','sm')+T(263,16,'150 W，24 小時','sm'));
  if(k==='cmp')return fr(150,T(20,36,'電鍋','bd','start')+rc_(80,20,28,26,'#ffc72f')+T(120,38,'0.4 度','bd','start')+T(20,96,'冰箱','bd','start')+rc_(80,80,252-8,26,'#ffc72f')+T(202,99,'3.6 度','bd'));
  if(k==='tag'||k==='check')return k==='tag'?fr(150,rc_(70,30,220,90,'#fff8e6')+`<g style="--ink:#17303f">${T(180,66,'額定電壓 110 V','bd')+T(180,98,'電功率 1100 W','bd')}</g>`):fr(150,rc_(120,50,170,70,'#f3d3dc')+T(205,92,'電熱毯','bd')+wi_('M20 84H120')+T(66,70,'110 V','cx')+T(66,108,'0.5 A','ca'));
  return S(...k.split(',').map(Number))}},
{id:'a2a',sec:'a2',s:'電流讓電阻發熱',title:'電阻愈大，愈熱嗎？',
 guess:{say:'3 歐姆和 6 歐姆的電熱線，並聯接在同一個電池。',q:'哪一條比較熱？',o:['3 Ω','6 Ω','一樣熱'],a:0},
 cues:[
 {k:'s',d:13,t:'先看串聯。電流相同，都是 2 安培。3 歐姆是 12 瓦，6 歐姆是 24 瓦，電阻大的比較熱。',b:'三個公式，其實是一個|H|電流相同：$P=I^2\\times R$'},
 {k:'p',d:13,t:'再看並聯。電壓相同，都是 18 伏特。3 歐姆是 108 瓦，6 歐姆是 54 瓦，變成電阻小的比較熱。',b:'電壓相同：$P=\\frac{V^2}{R}$'},
 {k:'wr',d:11,clr:1,t:'電線和電熱線是串聯，電流相同。電線的電阻非常小，所以電線不熱，熱都在電熱線上。',b:'電線不熱，電熱線很熱|H|'}],
 tr:{init:{w:0,t:0},ctl:[{k:'w',n:'接法',min:0,max:1,step:1,u:'',f:SC('串聯','並聯')},{k:'t',n:'通電的時間',min:0,max:60,step:10,u:' s'}],task:[
  {t:'任務一：讓甲杯的水超過 33 °C。',say:'甲的電阻小，哪一種接法對它有利？',ok:s=>s.w===1&&s.t===60,r:'**並聯** 60 s，甲杯大約 35 °C。'},
  {t:'任務二：讓乙杯比甲杯熱，而且超過 23 °C。',say:'要讓電流相同。',ok:s=>s.w===0&&s.t===60,r:'**串聯** 60 s，乙杯大約 23.4 °C。'}]},
 ck:{say:'插座的電壓是固定的。',q:'把電熱線剪短一半，接在同樣的插座。每秒發的熱會怎樣？',o:['變成一半','不變','變成 2 倍'],a:2,h:['電阻變小，電流變大了。','電阻改變，電流也會改變。',''],r:'電壓相同，電阻一半，$\\frac{V^2}{R}$ 是 **2 倍**。'},
 draw({k,u,s}){const S=(w,t)=>so('heat',{w,t},[0,1]);if(k==='try')return S('sp'[s.w],s.t);if(k==='s'||k==='p')return S(k,go5(u,0,60,10,7));
  if(k==='guess')return fr(180,bv_(50,40,150)+wi_('M50 40H300V150H50M150 40V60M150 130V150')+`<g transform="translate(150 60) rotate(90)">${rz_(0,0,70)}</g><path d="M300 60V130" style="stroke:none"/>`+`<rect x="286" y="62" width="28" height="66" style="fill:var(--sun,#ffe9a8);stroke:none"/><g transform="translate(300 60) rotate(90)">${rz_(0,0,70)}</g>`+T(130,100,'3 Ω','bd','end')+T(278,100,'6 Ω','bd','end'));
  if(k==='wr')return fr(150,wi_('M30 60H130M200 60H330')+`<g style="--ink:light-dark(#cf3222,#ff8a78)">${rz_(130,60)}</g>`+T(165,30,'電熱線：很熱','bd')+T(70,92,'電線：不熱','bd')+T(270,92,'電線：不熱','bd')+arr(140,124,220,124,'a')+T(230,129,'電流相同','ca','start'));
  return fr(130,`<g style="--ink:light-dark(#cf3222,#ff8a78)">${rz_(60,40,240)}</g>`+ln_(180,18,180,62,'stroke:var(--ink);stroke-width:3;stroke-dasharray:5 4')+T(180,96,'剪掉一半','bd'))}},
{id:'a3a',sec:'a3',s:'燈泡的亮度',title:'50 瓦的燈泡，會比 100 瓦的亮？',
 guess:{say:'標示 110 伏特、100 瓦，和 110 伏特、50 瓦的燈泡，串聯接在 110 伏特。',q:'哪一個比較亮？',o:['100 W 的','50 W 的','一樣亮'],a:1},
 cues:[
 {k:'p',d:11,t:'並聯時，兩個都得到 110 伏特，都和標示的一樣亮，100 瓦的比較亮。',b:'亮度看電功率|H|並聯：電壓相同'},
 {k:'R',d:12,clr:1,t:'由標示可以算出電阻。100 瓦的是 121 歐姆，50 瓦的是 242 歐姆。瓦數大的，電阻比較小。',b:'$$R=\\frac{V^2}{P}$$'},
 {k:'s',d:13,t:'串聯時，電流相同，電阻大的功率大。所以 50 瓦的燈泡反而比較亮。不過兩個都比平常暗很多。',b:'串聯：電流相同，電阻大的**比較亮**'}],
 tr:{init:{w:0},ctl:[{k:'w',n:'接法',min:0,max:1,step:1,u:'',f:SC('並聯','串聯')}],task:[
  {t:'任務一：讓 50 W 的燈泡比另一個亮。',say:'要讓兩個的電流相同。',ok:s=>s.w===1,r:'**串聯**，22 W 比 11 W 亮。'},
  {t:'任務二：讓兩個都恢復成標示的瓦數。',say:'兩個都要得到 110 伏特。',ok:s=>s.w===0,r:'**並聯**，兩個都是 110 V。'}]},
 ck:{say:'電阻不變，用電壓的平方來比。',q:'「110 V、100 W」的燈泡接到 55 V，電阻不變，功率剩下多少？',o:['50 W','25 W','200 W'],a:1,h:['電壓一半，電流也變成一半。','','電壓變小，不會變亮。'],r:'電壓和電流都是一半，功率四分之一，**25 W**。'},
 draw({k,s}){const S=w=>so('lamp',{w},[0,1]);if(k==='try')return S('ps'[s.w]);
  if(k==='R')return fr(150,bu_(80,60,1,24)+T(80,114,'100 W，121 Ω','bd')+bu_(260,60,1,24)+T(260,114,'50 W，242 Ω','bd'));
  if(k==='guess')return fr(170,nd_(30,50)+nd_(30,150)+T(14,104,'110 V','cx','start')+wi_('M30 50H320V150H30')+bu_(130,50,0)+bu_(240,50,0)+T(130,92,'100 W','bd')+T(240,92,'50 W','bd'));
  if(k==='check')return fr(140,wi_('M40 60H320')+nd_(40,60)+nd_(320,60)+bu_(180,60,0,24)+T(180,112,'100 W 的燈泡，接 55 V','bd'));return S(k)}});
// 10-2 電怎麼送到家裡
LS.push(
{id:'b1a',sec:'b1',s:'直流電與交流電',title:'電子從發電廠跑到你家嗎？',
 guess:{say:'家裡的燈亮著，電是發電廠送來的。',q:'電線裡的電子怎麼移動？',o:['由發電廠一直跑到家裡','在原來的地方附近來回','完全不動'],a:1},
 cues:[
 {k:'d',d:10,t:'電池是直流電。電壓不變，電子一直往同一個方向走。',b:'兩種電|H|直流電：方向**不變**'},
 {k:'a',d:13,t:'插座是交流電。電壓一下正、一下負，電子跟著來回移動，沒有真的跑到你家。送來的是能量。',b:'交流電：方向和大小**一直改變**'},
 {k:'a',d:11,t:'臺灣的交流電是 60 赫茲，每秒來回 60 次。一次來回改變方向兩次，所以每秒改變 120 次。',b:'60 Hz：每秒改變方向 **120 次**'},
 {k:'use',d:12,clr:1,t:'發熱、發光，電流往哪邊都可以。電鍍和幫電池充電，方向不能變，要用直流電。充電器就是把交流變成直流。',b:'誰用哪一種|H|電鍍、充電：要用**直流電**'}],
 tr:{init:{w:0},ctl:[{k:'w',n:'電源',min:0,max:1,step:1,u:'',f:SC('交流電','直流電')}],task:[
  {t:'任務一：讓電子一直往同一個方向走。',say:'哪一種電的方向不變？',ok:s=>s.w===1,r:'**直流電**，電池就是。'},
  {t:'任務二：換成家裡插座的電。',say:'看看電流的箭頭，大小有沒有改變。',ok:s=>s.w===0,r:'**交流電**，方向和大小都一直在變。'}]},
 ck:{say:'一次來回，方向改變兩次。',q:'50 Hz 的交流電，每秒改變方向幾次？',o:['50 次','100 次','25 次'],a:1,h:['50 次是來回的次數。','','頻率就是每秒來回的次數。'],r:'$50\\times 2=$ **100 次**。'},
 draw({k,t,s}){const S=w=>so('acdc',{w,p:((t||0)*.35)%24},[0]);if(k==='try')return S('ad'[s.w]);
  if(k==='guess')return fr(150,rc_(20,60,60,50,'#b8c4cc')+rc_(30,34,14,26,'#b8c4cc')+T(50,132,'發電廠','bd')+wi_('M80 70Q180 100 280 70')+rc_(280,62,56,48,'#d9825a')+T(308,132,'家裡','bd')+qc_(130,82,-1)+qc_(180,86,-1)+qc_(230,82,-1));
  if(k==='use')return fr(150,rc_(30,40,60,50,'#5b6c78')+wi_('M10 65H30M90 65H150')+rc_(150,30,50,76,'#8fc7e8')+rc_(166,22,18,8,'#8a97a0')+T(60,116,'充電器','bd')+T(175,130,'電池','bd')+T(10,52,'','sm')+T(16,24,'交流電進','sm','start')+T(98,56,'直流電出','sm','start')+rc_(250,40,80,50,'#e8d9c0')+T(290,72,'電暖器','bd')+T(290,116,'兩種都可以','sm'));
  if(k==='check')return fr(130,wv_(x=>SI(x-30,150,36),30,330,64,'stroke:var(--x);stroke-width:3.5')+ln_(30,64,330,64,IK2)+T(180,122,'電壓隨時間的變化','sm'));return S(k)}},
{id:'b2a',sec:'b2',s:'變壓器',title:'兩組沒有相連的線圈，怎麼改變電壓？',
 guess:{say:'變壓器左邊 400 圈，接 110 伏特的交流電。右邊 100 圈。',q:'右邊的電壓是多少？',o:['27.5 V','110 V','440 V'],a:0},
 cues:[
 {k:'400,100',d:12,t:'電壓的比，等於圈數的比。圈數是四分之一，電壓也是四分之一，27.5 伏特。',b:'變壓器|H|$$\\frac{V_1}{V_2}=\\frac{N_1}{N_2}$$'},
 {k:'mv',d:11,t:'右邊的圈數增加，電壓就升高。比左邊多，就變成升壓。',b:'圈數愈多，電壓**愈高**'},
 {k:'pw',d:13,clr:1,t:'變壓器不會產生能量。電壓變成一半，電流就變成 2 倍，兩邊的功率相同。直流電沒有變化，不能用變壓器。',b:'$$I_1\\times V_1=I_2\\times V_2$$只能用**交流電**'}],
 tr:{init:{a:200,b:200},ctl:[{k:'a',n:'主線圈',min:100,max:600,step:100,u:' 圈'},{k:'b',n:'副線圈',min:100,max:600,step:100,u:' 圈'}],task:[
  {t:'任務一：主線圈 400 圈，讓副線圈是 55 V。',say:'電壓要變成一半。',ok:s=>s.a===400&&s.b===200,r:'圈數也是一半，**200 圈**。'},
  {t:'任務二：主線圈不變，讓副線圈是 165 V。',say:'165 是 110 的幾倍？',ok:s=>s.a===400&&s.b===600,r:'1.5 倍，**600 圈**。'}]},
 ck:{say:'兩邊的功率相同。',q:'理想的變壓器把 110 V 降成 11 V，右邊的電流是 5 A。左邊的電流是多少？',o:['50 A','5 A','0.5 A'],a:2,h:['電壓高的一邊，電流比較小。','兩邊的電壓不同，電流就不同。',''],r:'功率 55 W，$\\frac{55}{110}=$ **0.5 A**。'},
 draw({k,u,s}){const S=(a,b)=>so('trans',{a,b},[0]);if(k==='try')return S(s.a,s.b);if(k==='mv')return S(400,go5(u,100,600,100,7));
  const bx=(l,a,b)=>rc_(120,40,120,70,'#aab4bb')+`<g style="--ink:#17303f">${T(180,82,'變壓器','bd')}</g>`+wi_('M30 75H120M240 75H330')+T(74,62,l[0],'cx')+T(286,62,l[1],'cx')+T(74,100,a,'ca')+T(286,100,b,'ca');
  if(k==='guess')return fr(200,`<path d="M104 30H256V176H104zM136 62V144H224V62z" fill-rule="evenodd" style="fill:#aab4bb;${IK}"/>`+wi_('M30 62H104M30 146H104M256 62H330M256 146H330')+T(30,110,'110 V','cx','start')+T(330,110,'？','bd','end')+T(104,196,'400 圈','bd')+T(256,196,'100 圈','bd'));
  if(k==='pw')return fr(140,bx(['110 V','55 V'],'1 A','2 A'));if(k==='check')return fr(140,bx(['110 V','11 V'],'？','5 A'));
  return S(...k.split(',').map(Number))}},
{id:'b2b',sec:'b2',s:'高壓輸電',title:'電塔為什麼要用幾十萬伏特？',
 guess:{say:'要送一樣多的功率到遠方，把電壓提高成 10 倍。',q:'電線發熱浪費掉的功率，剩下多少？',o:['十分之一','百分之一','變成 10 倍'],a:1},
 cues:[
 {k:'0',d:13,t:'要送 100 瓩，用 1 千伏特送，電流是 100 安培。電線的電阻 4 歐姆，每秒浪費 40 千焦耳，占了四成。',b:'用高壓電輸送|H|浪費：$I^2\\times R$'},
 {k:'1',d:12,t:'電壓提高成 2 倍，電流變成一半，浪費變成四分之一，剩下 10 瓩。',b:'電壓 2 倍，浪費 **四分之一**'},
 {k:'4',d:12,t:'用 20 千伏特，電流只有 5 安培，幾乎沒有浪費。所以遠距離都用高壓電送，快到家裡再降低。',b:'電壓愈高，電流愈小，浪費愈少'}],
 tr:{init:{k:0},ctl:[{k:'k',n:'送電的電壓',min:0,max:4,step:1,u:'',f:SC('1 kV','2 kV','5 kV','10 kV','20 kV')}],task:[
  {t:'任務一：把電流降到 20 A。',say:'100 千瓦除以電壓。',ok:s=>s.k===2,r:'$\\frac{100000}{5000}=20$ A，**5 kV**。'},
  {t:'任務二：找出浪費不到 1% 的最低電壓。',say:'一格一格往上試。',ok:s=>s.k===3,r:'**10 kV**，電流 10 A，浪費 0.4%。'}]},
 ck:{say:'先看電流變成幾倍。',q:'送一樣的功率，電壓由 2 kV 提高到 6 kV。電線的浪費變成多少？',o:['三分之一','六分之一','九分之一'],a:2,h:['這是電流變成的倍數，還要平方。','電壓是 3 倍，不是 6 倍。',''],r:'電流三分之一，$I^2\\times R$ 是**九分之一**。'},
 draw({k,s}){const S=n=>so('grid',{k:n},[0,1]);if(k==='try')return S(s.k);if(k==='guess'||k==='check'){const tw=x=>wi_(`M${x-20} 130L${x} 24L${x+20} 130M${x-32} 42H${x+32}M${x-13} 90H${x+13}`);return fr(150,ln_(10,130,350,130)+tw(90)+tw(270)+wi_('M10 60Q40 60 58 42M122 42Q180 74 238 42M302 42Q330 60 350 60')+T(180,100,k==='guess'?'電壓 10 倍':'2 kV 變成 6 kV','bd'))}return S(+k)}},
{id:'b3a',sec:'b3',s:'電費',title:'電費單上的「度」，是什麼？',
 guess:{say:'電費單上寫著：這個月用電 200 度。',q:'「度」是什麼的單位？',o:['電流','電功率','電能'],a:2},
 cues:[
 {k:'1000,1',d:12,t:'1000 瓦，也就是 1 瓩的電器，用 1 小時，用掉的電能就是 1 度。每天 1 小時，30 天是 30 度。',b:'度，是電能的單位|H|度數 ＝ 瓩 × 小時'},
 {k:'j',d:11,clr:1,t:'換成焦耳，1 度等於 1000 瓦乘以 3600 秒，是 360 萬焦耳。',b:'$$1000\\times 3600=3.6\\times 10^6\\text{ J}$$'},
 {k:'100,8',d:12,t:'小功率用很久，也很可觀。100 瓦的電器每天開 8 小時，一個月是 24 度。',b:'$0.1\\times 8\\times 30=24$ 度'}],
 tr:{init:{P:500,h:1},ctl:[{k:'P',n:'電功率',min:100,max:2000,step:100,u:' W'},{k:'h',n:'每天使用',min:.5,max:8,step:.5,u:' 小時'}],task:[
  {t:'任務一：1000 W 的電器，一個月用 90 度。',say:'每天是 3 度。',ok:s=>s.P===1000&&s.h===3,r:'每天 3 度，$\\frac{3}{1}=$ **3 小時**。'},
  {t:'任務二：換成 1500 W，電費維持 270 元。',say:'270 元是 90 度，每天一樣是 3 度。',ok:s=>s.P===1500&&s.h===2,r:'$\\frac{3}{1.5}=$ **2 小時**。'}]},
 ck:{say:'先把瓦換成瓩，分鐘換成小時。',q:'1200 W 的吹風機用 30 分鐘，用掉幾度電？',o:['0.6 度','36 度','600 度'],a:0,h:['','時間要換成小時。','瓦要先換成瓩。'],r:'$1.2\\times 0.5=$ **0.6 度**。'},
 draw({k,s}){const S=(P,h)=>so('bill',{P,h},[0,1]);if(k==='try')return S(s.P,s.h);
  const m=t=>fr(160,rc_(90,20,180,120,'#fff8e6')+`<g style="--ink:#17303f">${T(180,56,'電費單','bd')+T(180,92,t[0],'bd')+T(180,120,t[1],'sm')}</g>`);
  if(k==='guess')return m(['本月用電 200 度','？']);if(k==='j')return m(['1 度 ＝ 1 瓩 × 1 小時','＝ 1000 W × 3600 s']);
  if(k==='check')return fr(140,rc_(90,40,110,44,'#d9825a')+rc_(110,84,26,40,'#d9825a')+[52,62,72].map(y=>wi_(`M206 ${y}h50`)).join('')+T(290,68,'1200 W','bd'));
  return S(...k.split(',').map(Number))}});
// 10-3 家庭用電安全
LS.push(
{id:'c1a',sec:'c1',s:'家庭配線',title:'同一個家，為什麼有 110 和 220 伏特？',
 guess:{say:'電力公司送來三條線：兩條活線、一條中性線。',q:'220 V 的冷氣，應該接哪兩條？',o:['活線和中性線','兩條活線','中性線和地線'],a:1},
 cues:[
 {k:'a',d:12,t:'中性線已經接地，電位是零。活線和中性線的差距是 110 伏特，一般的插座就是接這兩條。',b:'活線和中性線|H|活線、中性線：**110 V**'},
 {k:'c',d:12,t:'兩條活線的電位永遠相反。一條正 110，另一條負 110，差距就是 220 伏特。',b:'活線、活線：**220 V**'},
 {k:'sw',d:12,clr:1,t:'開關要裝在活線上。裝在中性線的話，燈雖然關了，燈座還是連著活線，換燈泡時會觸電。',b:'開關裝在**活線**上'}],
 tr:{init:{w:0},ctl:[{k:'w',n:'接哪兩條',min:0,max:2,step:1,u:'',f:SC('活線甲、中性線','活線乙、中性線','兩條活線')}],task:[
  {t:'任務一：讓電器得到 220 V。',say:'要一條高、一條低。',ok:s=>s.w===2,r:'接**兩條活線**，110 − (−110) ＝ 220 V。'},
  {t:'任務二：不要用活線甲，讓電器得到 110 V。',say:'另一條要接電位是零的。',ok:s=>s.w===1,r:'**活線乙和中性線**，差距一樣是 110 V。'}]},
 ck:{say:'功率相同，先算兩種電流。',q:'一樣是 2200 W 的電熱水器，用 220 V 比 110 V 好在哪裡？',o:['比較省電','電流比較小，電線比較不熱','水比較熱'],a:1,h:['功率相同，用掉的電能一樣。','','功率相同，發的熱一樣。'],r:'110 V 要 20 A，220 V 只要 **10 A**。'},
 draw({k,s}){const S=w=>so('home',{w},[0]);if(k==='try')return S('abc'[s.w]);
  if(k==='guess'||k==='check'){const c=k==='check';return c?fr(140,rc_(130,20,100,90,'#f2efe8')+`<g style="--ink:#17303f">${T(180,60,'熱水器','bd')+T(180,86,'2200 W','bd')}</g>`+wi_('M30 90H130')):fr(150,`<path d="M20 36H250" style="stroke:#d6382c;stroke-width:6"/><path d="M20 76H250" style="stroke:#9aa5ae;stroke-width:6"/><path d="M20 116H250" style="stroke:#2456c8;stroke-width:6"/>`+T(262,41,'活線甲','bd','start')+T(262,81,'中性線','bd','start')+T(262,121,'活線乙','bd','start'))}
  if(k==='sw')return fr(170,`<path d="M20 30H70M110 30H290" style="stroke:#d6382c;stroke-width:5"/><path d="M70 30L106 12" style="stroke:var(--ink);stroke-width:4"/><path d="M20 140H290" style="stroke:#9aa5ae;stroke-width:5"/>`+wi_('M290 30V140')+bu_(290,86,0,20)+T(40,54,'活線','bd','start')+T(120,54,'開關','bd','start')+T(40,128,'中性線','bd','start'));
  return S(k)}},
{id:'c2a',sec:'c2',s:'過載與短路',title:'延長線還有插孔，就能一直插嗎？',
 guess:{say:'延長線上有六個插孔，已經插了電鍋和電暖器。',q:'還可以再插吹風機嗎？',o:['有插孔就可以','不可以，總電流太大','可以，電壓不會變'],a:1},
 cues:[
 {k:'mv',d:13,t:'電器都是並聯，每多插一個，總電流就加上去。這條延長線最多 15 安培，超過就叫過載。',b:'兩種會讓電線起火的情形|H|**過載**：總電流太大'},
 {k:'sq',d:12,clr:1,t:'電線發熱和電流的平方成正比。電流變成 2 倍，電線發的熱是 4 倍，外皮會熔化，造成短路起火。',b:'電流 2 倍，電線發熱 **4 倍**'},
 {k:'fu',d:13,clr:1,t:'無熔絲開關串聯在活線上，電流太大就跳開。它的限制要比電線能承受的小，才來得及保護電線。',b:'保險絲和無熔絲開關|H|串聯在**活線**上'}],
 tr:{init:{n:0},ctl:[{k:'n',n:'由左到右插上',min:0,max:5,step:1,u:' 個'}],task:[
  {t:'任務一：由左邊開始插，不過載，最多插幾個？',say:'最多 15 安培，大約 1650 瓦。',ok:s=>s.n===3,r:'**3 個**，1110 W，大約 10 A。'},
  {t:'任務二：再插一個，看看會怎樣。',say:'再加上 1000 瓦的電暖器。',ok:s=>s.n===4,r:'2110 W，大約 19 A，**過載**，開關會跳開。'}]},
 ck:{say:'要讓開關比電線先「受不了」。',q:'電線能承受 30 A。無熔絲開關應該選多大？',o:['20 A','30 A 以上都可以','50 A'],a:0,h:['','開關比電線大，電線會先過熱。','電線在 30 A 就受不了了。'],r:'選**比較小**的 20 A，才能在電線過熱以前跳開。'},
 draw({k,u,s}){const S=n=>so('load',{n},[0,1]);if(k==='try')return S(s.n);if(k==='mv')return S(go5(u,0,5,1,9));
  if(k==='guess')return fr(150,rc_(30,80,300,34,'#fff8e6')+wi_('M4 97H30')+[60,108,156,204,252,300].map((x,i)=>i<2?rc_(x-14,46,28,38,'#8a97a0')+wi_(`M${x} 46V24`):ln_(x-5,90,x-5,103)+ln_(x+5,90,x+5,103)).join('')+T(60,18,'電鍋','sm')+T(112,18,'電暖器','sm'));
  if(k==='sq')return fr(150,T(20,40,'10 A','ca','start')+rc_(90,24,56,24,'#d6382c')+T(20,100,'20 A','ca','start')+rc_(90,84,224,24,'#d6382c')+T(200,140,'電線發的熱','bd'));
  return fr(150,`<path d="M20 50H130M190 50H340" style="stroke:#d6382c;stroke-width:5"/><path d="M20 116H340" style="stroke:#9aa5ae;stroke-width:5"/>`+rc_(130,30,60,40,'#f2efe8')+`<g style="--ink:#17303f">${T(160,56,k==='fu'?'15 A':'？ A','bd')}</g>`+T(160,20,'無熔絲開關','bd')+T(20,38,'活線','bd','start')+T(20,104,'中性線','bd','start')+wi_('M300 50V116')+rc_(280,68,40,30,'#e8d9c0'))}},
{id:'c3a',sec:'c3',s:'漏電與觸電',title:'三孔插頭多出來的那一根，有什麼用？',
 guess:{say:'洗衣機的電線破皮，活線碰到金屬外殼。外殼接了地線。',q:'人站在地上碰到外殼，會怎樣？',o:['觸電','電流幾乎都走地線，人沒事','機器爆炸'],a:1},
 cues:[
 {k:'ok',d:10,t:'平常外殼沒有連到活線，碰到也沒有電流。地線上也沒有電流。',b:'觸電要形成通路|H|'},
 {k:'n',d:12,t:'活線碰到外殼，又沒有接地線。人一碰，電流就經過身體流到地上，這就是觸電。',b:'有電壓，又有通路，才會觸電'},
 {k:'g',d:12,t:'有接地線時，它的電阻比人小很多，電流幾乎都走地線。漏電斷路器發現異常，也會馬上切斷。',b:'**接地線**：電流不經過人'},
 {k:'wet',d:12,clr:1,t:'皮膚濕的時候，電阻大約只剩百分之一，同樣是 110 伏特，電流變成 100 倍。所以手濕不可以碰插頭。',b:'身體濕了，更危險|H|'}],
 tr:{init:{w:0},ctl:[{k:'w',n:'情形',min:0,max:2,step:1,u:'',f:SC('沒有漏電','漏電，沒有接地','漏電，有接地')}],task:[
  {t:'任務一：找出會觸電的情形。',say:'電流只剩下人可以走。',ok:s=>s.w===1,r:'**漏電又沒有接地**，電流只能經過人。'},
  {t:'任務二：一樣漏電，但是讓人安全。',say:'給電流另一條更好走的路。',ok:s=>s.w===2,r:'**接地線**的電阻小很多，電流走地線。'}]},
 ck:{say:'觸電要有電壓，還要形成通路。',q:'小鳥兩隻腳站在同一條高壓電線上，為什麼沒有觸電？',o:['小鳥不會導電','高壓電的電流很小','兩隻腳之間的電壓幾乎是 0'],a:2,h:['小鳥的身體也會導電。','電流雖然比較小，還是足以致命。',''],r:'兩腳中間的電線電阻很小，電壓**幾乎是 0**，也沒有碰到地面。'},
 draw({k,s}){const S=w=>so('leak',{w},[0]);if(k==='try')return S(['ok','n','g'][s.w]);
  if(k==='guess')return fr(200,ln_(10,180,350,180)+rc_(110,70,96,110,'#c9d2d8')+cr_(158,132,28,'#8fc7e8')+wi_('M20 34H136V70M110 150H70V180M56 187h28M62 194h16')+T(24,24,'活線','bd','start')+T(60,140,'地線','bd','end')+pe_(270,180,28,100)+ln_(256,118,210,118,'stroke:var(--ink);stroke-width:8;stroke-linecap:round'));
  if(k==='wet')return fr(150,T(20,44,'乾燥','bd','start')+rc_(80,30,4,22,'#d6382c')+T(96,47,'0.0011 A','ca','start')+T(20,104,'潮濕','bd','start')+rc_(80,90,160,22,'#d6382c')+T(250,107,'0.11 A','ca','start')+T(180,140,'經過身體的電流（示意）','sm'));
  if(k==='check')return fr(140,`<path d="M10 100H350" style="stroke:#d6382c;stroke-width:6"/>`+wi_('M168 98V76M192 98V76')+`<path d="M130 62Q140 34 184 36Q206 20 224 34L242 40L224 48Q216 80 178 80Q150 80 130 62z" style="fill:#8b6a4a;${IK}"/>`+cr_(218,38,2.5,'#fff','stroke:none')+T(60,86,'高壓電線','bd'));return S(k)}});
const GO={"a1a":[[[0,2],[1,30]],[[0,3],[1,20]]],"a2a":[[[0,1],[1,60]],[[0,0],[1,60]]],"a3a":[[[0,1]],[[0,0]]],"b1a":[[[0,1]],[[0,0]]],"b2a":[[[0,400],[1,200]],[[1,600]]],"b2b":[[[0,2]],[[0,3]]],"b3a":[[[0,1000],[1,3]],[[0,1500],[1,2]]],"c1a":[[[0,2]],[[0,1]]],"c2a":[[[0,3]],[[0,4]]],"c3a":[[[0,1]],[[0,2]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'pw',book:'index.html',secs:{"a1":{"no":"一","t":"每秒用掉多少","p":"10-1 電流的熱效應","hue":{"F":"f","f":"f","I":"a","V":"x","v":"v"}},"a2":{"no":"二","t":"電流讓電阻發熱","p":"10-1 電流的熱效應","hue":{"F":"f","f":"f","I":"a","V":"x","v":"v"}},"a3":{"no":"三","t":"哪一個燈比較亮","p":"10-1 電流的熱效應","hue":{"F":"f","f":"f","I":"a","V":"x","v":"v"}},"b1":{"no":"一","t":"一秒改變 120 次","p":"10-2 電怎麼送到家裡","hue":{"F":"f","f":"f","I":"a","V":"x","v":"v"}},"b2":{"no":"二","t":"高高的電塔送什麼","p":"10-2 電怎麼送到家裡","hue":{"F":"f","f":"f","I":"a","V":"x","v":"v"}},"b3":{"no":"三","t":"一度電是多少","p":"10-2 電怎麼送到家裡","hue":{"F":"f","f":"f","I":"a","V":"x","v":"v"}},"c1":{"no":"一","t":"三條線進到家裡","p":"10-3 家庭用電安全","hue":{"F":"f","f":"f","I":"a","V":"x","v":"v"}},"c2":{"no":"二","t":"電線也有極限","p":"10-3 家庭用電安全","hue":{"F":"f","f":"f","I":"a","V":"x","v":"v"}},"c3":{"no":"三","t":"電流不要經過人","p":"10-3 家庭用電安全","hue":{"F":"f","f":"f","I":"a","V":"x","v":"v"}}},lessons:LS});
