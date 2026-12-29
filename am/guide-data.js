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
// 原子、分子與化學式「老師來教你」共用的畫圖工具：圖優先用講義的 sims-am.js
const dhh='stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 4';
const HB={Z:'a',A:'v'};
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
// 化學共用：燒杯、錐形瓶、試管、火焰、箭號框、原子
const bk_=(x,y,w,h,l,c=WT)=>rc_(x,y+h-l,w,l,c,'stroke:none')+`<path d="M${x-5} ${y-3}L${x} ${y+4}V${y+h}H${x+w}V${y}" style="fill:none;stroke:var(--ink);stroke-width:3;stroke-linejoin:round;stroke-linecap:round"/>`;
const fk_=(cx,y,w,h,l,c=WT)=>{const n=w*.17,k=h*.32,f=d=>d<h-k?w/2-(w/2-n)*d/(h-k):n,b=y+h;return(l>0?`<path d="M${cx-w/2} ${b}H${cx+w/2}L${cx+f(l)} ${b-l}H${cx-f(l)}z" style="fill:${c}"/>`:'')+`<path d="M${cx-n-3} ${y}H${cx-n}V${y+k}L${cx-w/2} ${b}H${cx+w/2}L${cx+n} ${y+k}V${y}h3" style="fill:none;stroke:var(--ink);stroke-width:3;stroke-linejoin:round"/>`};
const tt_=(x,y,w,h,l,c=WT)=>{const r=w/2,b=y+h-r;return(l>r?`<path d="M${x} ${y+h-l}V${b}A${r} ${r} 0 0 0 ${x+w} ${b}V${y+h-l}z" style="fill:${c}"/>`:'')+`<path d="M${x-3} ${y}H${x}V${b}A${r} ${r} 0 0 0 ${x+w} ${b}V${y}h3" style="fill:none;stroke:var(--ink);stroke-width:3"/>`};
const fi_=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -34Q16 -14 10 -3Q6 3 0 3Q-6 3 -10 -3Q-16 -14 0 -34z" style="fill:#ff8a1f"/><path d="M0 -18Q8 -8 5 -2Q0 3 -5 -2Q-8 -8 0 -18z" style="fill:#ffd84d"/></g>`;
const rn_=(i,j=0)=>{const v=Math.sin(i*127.1+j*311.7+7.3)*43758.5453;return v-Math.floor(v)},dt_=(n,x,y,w,h,c,r=3.2)=>[...Array(n)].map((_,i)=>cr_(+(x+6+(w-12)*rn_(i,1)).toFixed(1),+(y+6+(h-12)*rn_(i,2)).toFixed(1),r,c,'stroke:#17303f;stroke-width:.8')).join('');
// 淺色方塊（兩行字，深色模式也用深字）、原子
const bo_=(x,y,w,h,a,b,c)=>rc_(x,y,w,h,c)+`<g style="--ink:#17303f;--card:${c}">${b?T(x+w/2,y+h/2-4,a,'bd')+T(x+w/2,y+h/2+16,b,'sm'):T(x+w/2,y+h/2+6,a,'bd')}</g>`;
const EC={H:['#f4f6f8','#17303f'],O:['#d6382c','#fff'],C:['#4a555d','#fff'],N:['#2456c8','#fff'],Cl:['#2f9e44','#fff'],Na:['#7434ae','#fff'],S:['#e6b800','#17303f'],Fe:['#96451a','#fff'],Cu:['#c0662a','#fff'],Mg:['#b8c4cc','#17303f'],Zn:['#7d8f9b','#fff'],Ag:['#d9e0e4','#17303f'],Ca:['#e9c46a','#17303f'],K:['#a46bd0','#fff'],Al:['#a9b8c4','#17303f'],Br:['#8a3a1c','#fff'],I:['#5b3f86','#fff'],Pb:['#5a6570','#fff']};
const ao_=(e,x,y,r=11)=>cr_(x,y,r,EC[e][0],'stroke:#17303f;stroke-width:1.4')+`<text x="${x}" y="${(y+r*.42).toFixed(1)}" text-anchor="middle" style="fill:${EC[e][1]};font-weight:700;font-size:${(r*(e.length>1?1:1.2)).toFixed(1)}px">${e}</text>`;
LS.push(
{id:'a1a',sec:'a1',s:'道耳頓的原子說',title:'沒看過原子，怎麼知道它存在？',
 guess:{say:'碳可以變成一氧化碳，也可以變成二氧化碳。都用 12 公克的碳。',q:'兩種化合物裡，氧的質量比會是什麼？',o:['簡單的整數比','什麼數字都有可能','永遠一樣多'],a:0},
 cues:[
 {k:'1',d:11,t:'一氧化碳裡，碳 12 公克，配上氧 16 公克。不管怎麼做，比例都不變。',b:'固定的比例|H|化合物的質量比**固定**'},
 {k:'2',d:12,t:'二氧化碳裡，同樣 12 公克的碳，配上氧 32 公克，剛好是 2 倍，不會是 1.7 倍。',b:'氧 $16:32=1:2$，**簡單整數**'},
 {k:'at',d:13,t:'道耳頓說，因為原子是一顆一顆的。一個碳配一個氧，或是配兩個氧，不可能配一點七個。',b:'原子一顆一顆，照**整數比**結合'},
 {k:'fix',d:13,clr:1,t:'後來發現，原子還可以再分割，同一種元素的原子質量也可能不同。但是化學反應只是原子重新排列，這一點沒有錯。',b:'後來修正的地方|H|原子**可以**再分割'}],
 tr:{init:{H:1,O:16},ctl:[{k:'H',n:'氫',min:1,max:5,step:1,u:' g'},{k:'O',n:'氧',min:8,max:40,step:8,u:' g'}],task:[
  {t:'任務一：讓 3 g 的氫剛好全部反應，都不剩下。',say:'氫和氧的質量比是 1 比 8。',ok:s=>s.H===3&&s.O===24,r:'$3\\times 8=24$ g 的氧，產生 27 g 的水。'},
  {t:'任務二：讓氫剩下 1 g，水產生 36 g。',say:'36 公克的水裡，氫有 4 公克。',ok:s=>s.H===5&&s.O===32,r:'用掉氫 4 g、氧 32 g，所以放 **5 g** 的氫。'}]},
 ck:{say:'想一想，化學反應時原子有沒有改變。',q:'用化學的方法，可以把鉛變成金嗎？',o:['可以，加熱到很高溫','可以，加入足夠的藥品','不行，原子的種類不會改變'],a:2,h:['溫度高只會讓它熔化或燃燒。','藥品只能讓原子重新排列。',''],r:'化學反應**不會改變原子的種類**。'},
 draw({k,s}){const S=w=>so('law',{w},[0,1]);if(k==='try'){const u=Math.min(s.H,s.O/8),h=s.H-u,o=s.O-u*8;return fr(170,T(20,40,'氫 '+s.H+' g','bd','start')+rc_(100,24,s.H*5,22,'#f4f6f8')+T(20,80,'氧 '+s.O+' g','bd','start')+rc_(100,64,s.O*5,22,'#d6382c')+T(20,130,'水 '+u*9+' g','bd','start')+rc_(100,114,u*45,22,WT),h>0?`剩下氫 <b>${h} g</b>`:o>0?`剩下氧 <b>${o} g</b>`:'剛好用完')}
  if(k==='guess')return fr(130,ao_('C',84,50,16)+ao_('O',114,50,16)+ao_('O',214,50,16)+ao_('C',244,50,16)+ao_('O',274,50,16)+T(99,104,'一氧化碳','bd')+T(244,104,'二氧化碳','bd'));
  if(k==='at')return fr(150,ao_('C',84,60,20)+ao_('O',122,60,20)+T(103,118,'1 個配 1 個','bd')+ao_('O',212,60,20)+ao_('C',250,60,20)+ao_('O',288,60,20)+T(250,118,'1 個配 2 個','bd'));
  if(k==='fix')return so('bld',{p:3,n:4,e:3},[]);if(k==='check')return fr(130,ao_('Pb',110,60,26)+arr(150,60,210,60,'v')+rc_(224,34,52,52,'#ffd84d')+`<g style="--ink:#17303f;--card:#ffd84d">${T(250,66,'金？','bd')}</g>`);return S(+k)}},
{id:'a2a',sec:'a2',s:'原子的結構',title:'用砲彈打紙，居然彈回來',
 guess:{say:'把帶正電的小粒子，射向很薄的金箔。',q:'大部分的粒子會怎樣？',o:['全部彈回來','直直穿過去','全部停在裡面'],a:1},
 cues:[
 {k:'8',d:12,t:'大部分的粒子，離原子核很遠，幾乎直直穿過去。表示原子裡面，大部分是空的。',b:'打開原子|H|大部分穿過去：裡面**很空**'},
 {k:'mv',d:12,t:'愈靠近中間，彎得愈厲害。正電互相推開，所以中間一定有很小、帶正電的東西。',b:'愈靠近，彎得**愈多**'},
 {k:'0',d:11,t:'剛好正對的，直接彈回來，大約八千個裡才有一個。這個中心就是原子核。',b:'彈回來：**原子核**很小、很重'},
 {k:'b',d:14,clr:1,t:'原子核裡有質子和中子，電子在外面。質子的數目是原子序，決定它是哪一種元素。質子加中子，是質量數。',b:'三種粒子|H|原子序 ＝ 質子數；質量數 ＝ 質子 ＋ 中子'}],
 tr:{init:{p:1,n:0,e:1},ctl:[{k:'p',n:'質子',min:1,max:8,step:1,u:' 個'},{k:'n',n:'中子',min:0,max:10,step:1,u:' 個'},{k:'e',n:'電子',min:0,max:10,step:1,u:' 個'}],task:[
  {t:'任務一：做出不帶電的碳 14。碳的原子序是 6。',say:'質子加中子要等於 14。',ok:s=>s.p===6&&s.n===8&&s.e===6,r:'中子 $14-6=8$ 個，電子和質子一樣多。'},
  {t:'任務二：改成碳 12，也不帶電。',say:'還是碳，所以質子不能改。',ok:s=>s.p===6&&s.n===6&&s.e===6,r:'只要拿掉 **2 個中子**，它們是同位素。'}]},
 ck:{say:'要看哪一個數目，決定是哪一種元素？',q:'甲有 8 質子 8 中子，乙有 8 質子 10 中子，丙有 7 質子 8 中子。哪兩個是同一種元素？',o:['甲、乙','甲、丙','乙、丙'],a:0,h:['','中子一樣多沒有用。','質子數不同。'],r:'質子數相同，**甲、乙**都是氧。'},
 draw({k,u,s}){const S=b=>so('sca',{b},[0]);if(k==='try')return so('bld',s,[0,1,2]);if(k==='b')return so('bld',{p:6,n:6,e:6},[0,1]);if(k==='mv')return S(go5(u,8,1,-1,8));
  if(k==='guess')return fr(170,rc_(200,20,10,120,'#ffd84d')+[50,80,110].map(y=>arr(60,y,150,y,'f')).join('')+T(205,162,'金箔','bd')+T(100,140,'帶正電的粒子','bd'));
  if(k==='check')return fr(150,[['甲',8,8],['乙',8,10],['丙',7,8]].map(([n,p,q],i)=>bo_(24+i*108,30,96,76,`質子 ${p}`,`中子 ${q}`,'#f0dcc0')+T(72+i*108,130,n,'bd')).join(''));return S(+k)}},
{id:'b1a',sec:'b1',s:'離子',title:'原子怎麼會帶電？',
 guess:{say:'鈉原子有 11 個質子、11 個電子。它變成帶正電的鈉離子。',q:'發生了什麼事？',o:['多了 1 個質子','少了 1 個電子','少了 1 個中子'],a:1},
 cues:[
 {k:'li',d:12,t:'原子核藏在中間，化學反應碰不到。會進出的只有電子。少一個電子，正電就比較多，變成陽離子。',b:'只有電子會進出|H|失去電子：**陽離子**'},
 {k:'f',d:11,t:'得到電子，負電比較多，變成陰離子。金屬容易失去，非金屬容易得到。',b:'得到電子：**陰離子**'},
 {k:'1,0',d:13,clr:1,t:'離子組成的物質不帶電。鎂離子帶 2 個正電，氯離子帶 1 個負電，要兩個氯才會抵消，所以是 MgCl₂。',b:'正負要剛好抵消|H|Mg²⁺ 配 **2 個** Cl⁻'},
 {k:'2,1',d:12,t:'鋁離子帶 3 個，氧離子帶 2 個。找最小公倍數 6，2 個鋁配 3 個氧。',b:'Al³⁺ 和 O²⁻：**Al₂O₃**'}],
 tr:{init:{c:0,x:1,a:1,y:1},ctl:[{k:'c',n:'陽離子',min:0,max:2,step:1,u:'',f:SC('Na⁺','Mg²⁺','Al³⁺')},{k:'x',n:'陽離子的個數',min:1,max:4,step:1,u:' 個'},{k:'a',n:'陰離子',min:0,max:1,step:1,u:'',f:SC('Cl⁻','O²⁻')},{k:'y',n:'陰離子的個數',min:1,max:4,step:1,u:' 個'}],task:[
  {t:'任務一：用 Na⁺ 和 O²⁻，配成不帶電。',say:'兩個正電，才能抵消一個氧。',ok:s=>s.c===0&&s.a===1&&s.x===2&&s.y===1,r:'2 個 Na⁺、1 個 O²⁻，**Na₂O**。'},
  {t:'任務二：用 Al³⁺ 和 Cl⁻，配成不帶電。',say:'鋁帶 3 個正電。',ok:s=>s.c===2&&s.a===0&&s.x===1&&s.y===3,r:'1 個 Al³⁺、3 個 Cl⁻，**AlCl₃**。'}]},
 ck:{say:'正電 2 個，表示少了幾個電子？',q:'Ca²⁺ 的原子序是 20。它有幾個電子？',o:['18','20','22'],a:0,h:['','那是不帶電的鈣原子。','帶正電是失去電子。'],r:'失去 2 個，$20-2=$ **18 個**。'},
 draw({k,s}){const S=(c,a)=>so('ion',{c,a},[1]);if(k==='try'){const C=[['Na⁺',1,'Na'],['Mg²⁺',2,'Mg'],['Al³⁺',3,'Al']][s.c],A=[['Cl⁻',1,'Cl'],['O²⁻',2,'O']][s.a],p=C[1]*s.x,q=A[1]*s.y,w=n=>n*24;const row=(n,z,E,t,y)=>[...Array(n)].map((_,i)=>rc_(20+i*w(z)+1,y,w(z)-2,34,EC[E][0])+`<text x="${20+(i+.5)*w(z)}" y="${y+22}" text-anchor="middle" style="fill:${EC[E][1]};font-weight:700;font-size:12px">${t}</text>`).join('');return fr(150,T(20,28,'正電 '+p,'bd','start')+row(s.x,C[1],C[2],C[0],36)+row(s.y,A[1],A[2],A[0],76)+T(20,136,'負電 '+q,'bd','start'),p===q?'<b>剛好抵消</b>':p>q?'正電太多':'負電太多')}
  if(k==='li')return so('bld',{p:3,n:4,e:2},[2]);if(k==='f')return so('bld',{p:8,n:8,e:10},[2]);if(k==='guess')return fr(130,ao_('Na',100,60,24)+arr(144,60,206,60,'v')+cr_(256,60,24,'#7434ae','stroke:#17303f;stroke-width:1.4')+`<text x="256" y="67" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:19px">Na⁺</text>`+T(100,112,'鈉原子','bd')+T(256,112,'鈉離子','bd'));
  if(k==='check')return fr(120,cr_(180,56,32,'#e9c46a','stroke:#17303f;stroke-width:1.4')+`<text x="180" y="63" text-anchor="middle" style="fill:#17303f;font-weight:700;font-size:21px">Ca²⁺</text>`);return S(...k.split(',').map(Number))}},
{id:'b2a',sec:'b2',s:'分子與化學式',title:'O₂ 和 2O，差在哪裡？',
 guess:{say:'看看這兩個寫法，O₂ 和 2O。',q:'它們一樣嗎？',o:['一樣，都是兩個氧','不一樣，一個是分子，一個是兩個分開的原子','不一樣，2O 比較重'],a:1},
 cues:[
 {k:'1,1',d:12,t:'水的化學式是 H₂O。右下角的數字，是一個分子裡的原子數。2 個氫，1 個氧。',b:'分子|H|右下角：**一個分子裡**的原子數'},
 {k:'1,3',d:11,t:'前面的大數字，是分子的個數。3H₂O 是 3 個水分子，一共 6 個氫、3 個氧。',b:'前面：分子的**個數**'},
 {k:'no',d:13,clr:1,t:'金屬是原子一個接一個，食鹽是離子交錯排列，都沒有單獨的分子。NaCl 只表示比例是 1 比 1。',b:'不是每一種物質都有分子|H|NaCl：只表示 **1：1**'},
 {k:'nm',d:12,t:'唸名字由後面往前唸。CO₂ 是二氧化碳，MgO 是氧化鎂，金屬都寫在前面。',b:'怎麼唸、怎麼寫|H|由**後面**往前唸'}],
 tr:{init:{w:0,n:1},ctl:[{k:'w',n:'分子',min:0,max:4,step:1,u:'',f:SC('O₂','H₂O','CO₂','NH₃','CH₄')},{k:'n',n:'個數',min:1,max:3,step:1,u:' 個'}],task:[
  {t:'任務一：讓氫原子一共有 9 個。',say:'哪一個分子有 3 個氫？',ok:s=>s.w===3&&s.n===3,r:'$3\\times 3=9$，**3NH₃**。'},
  {t:'任務二：讓氧原子一共有 6 個。',say:'試試一個分子有 2 個氧的。',ok:s=>(s.w===2||s.w===0)&&s.n===3,r:'**3CO₂** 或 **3O₂**，都有 6 個氧。'}]},
 ck:{say:'先數一個分子有幾個原子。',q:'2CH₄ 一共有幾個原子？',o:['8 個','10 個','5 個'],a:1,h:['那只有氫，碳也要算。','','那是一個分子。'],r:'一個有 $1+4=5$ 個，兩個是 **10 個**。'},
 draw({k,s}){const S=(w,n)=>so('mol',{w,n},[0,1]);if(k==='try')return S(s.w,s.n);if(k==='guess')return fr(130,ao_('O',84,54,20)+ao_('O',118,54,20)+T(101,110,'O₂','bd')+ao_('O',220,54,20)+ao_('O',290,54,20)+T(255,110,'2O','bd'));
  if(k==='no')return fr(190,[0,1,2,3].map(j=>[0,1,2,3].map(i=>ao_((i+j)%2?'Cl':'Na',50+i*30,34+j*30,14)).join('')).join('')+[0,1,2,3].map(j=>[0,1,2,3].map(i=>ao_('Fe',226+i*30,34+j*30,15)).join('')).join('')+T(95,174,'食鹽 NaCl','bd')+T(271,174,'鐵 Fe','bd'));
  if(k==='nm')return fr(140,[['CO₂','二氧化碳'],['MgO','氧化鎂'],['CaCO₃','碳酸鈣']].map(([a,b],i)=>bo_(16+i*112,36,104,70,a,b,'#f0dcc0')).join(''));if(k==='check')return S(4,2).svg?fr(120,[120,240].map(x=>[[-22,-14],[22,-14],[-15,22],[16,22]].map(p=>ao_('H',x+p[0],54+p[1],12)).join('')+ao_('C',x,54,18)).join('')):0;return S(...k.split(',').map(Number))}});
const GO={"a1a":[[[0,3],[1,24]],[[0,5],[1,32]]],"a2a":[[[0,6],[1,8],[2,6]],[[1,6]]],"b1a":[[[1,2]],[[0,2],[1,1],[2,0],[3,3]]],"b2a":[[[0,3],[1,3]],[[0,2]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'am',book:'index.html',secs:{"a1":{"no":"一","t":"小球的證據","p":"3-1 原子","hue":{"Z":"a","A":"v","N":"x"}},"a2":{"no":"二","t":"幾乎都是空的","p":"3-1 原子","hue":{"Z":"a","A":"v","N":"x"}},"b1":{"no":"一","t":"多了、少了幾個電子","p":"3-2 離子與分子","hue":{"Z":"a","A":"v","N":"x"}},"b2":{"no":"二","t":"用字母說清楚","p":"3-2 離子與分子","hue":{"Z":"a","A":"v","N":"x"}}},lessons:LS});
