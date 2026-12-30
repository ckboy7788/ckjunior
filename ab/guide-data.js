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
// 電解質與酸鹼「老師來教你」共用的畫圖工具：圖優先用講義的 sims-ab.js
const dhh='stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 4';
const HB={C:'v',n:'a',V:'x'};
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
const pcl_=p=>['#c8102e','#d6382c','#e8562c','#f0803a','#ffb13d','#ffcf40','#e4dc4a','#7cc46a','#4aa88a','#2f9e9a','#2f7fb5','#3f56b8','#4a3fb0','#6a34ae','#7434ae'][Math.max(0,Math.min(14,Math.round(p)))],io_=(x,y,t,c,r=14)=>cr_(x,y,r,c,'stroke:#17303f;stroke-width:1.3')+`<text x="${x}" y="${(y+r*.34).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:${(r*(t.length>3?.72:.9)).toFixed(1)}px">${t}</text>`,
xm_=(x,y,t,z=20)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:var(--ink);font-weight:700;font-size:${z}px">${t}</text>`,pt_=p=>p===0?'1':'10'+(p<0?'⁻':'')+String(Math.abs(p)).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
LS.push(
{id:'a1a',sec:'a1',s:'電解質',title:'加了糖，燈泡會亮嗎？',
 guess:{say:'兩杯水，一杯加食鹽，一杯加糖。都接上電池和燈泡。',q:'哪一杯的燈泡會亮？',o:['加食鹽的','加糖的','兩杯都會'],a:0},
 cues:[
 {k:'0',d:11,t:'食鹽水讓燈泡亮了。食鹽溶在水裡，會導電，是電解質。',b:'做一個簡單的測試|H|溶在水裡會導電：**電解質**'},
 {k:'1',d:9,t:'糖水不亮。糖溶在水裡，還是一整個分子。',b:'糖、酒精：**非電解質**'},
 {k:'3',d:10,t:'醋只有微微的亮。它是電解質，只是離子很少。',b:'醋：離子很少'},
 {k:'cu',d:13,clr:1,t:'注意，銅線會導電，但是它是元素，不叫電解質。電解質要是化合物，而且溶在水裡會導電。',b:'銅是元素，**不是**電解質'}],
 tr:{init:{w:4},ctl:[{k:'w',n:'水溶液',min:0,max:4,step:1,u:'',f:SC('食鹽水','糖水','鹽酸','醋','純水')}],task:[
  {t:'任務一：找出有溶質，但是燈泡不亮的水溶液。',say:'純水沒有溶質。',ok:s=>s.w===1,r:'**糖水**，糖不會變成離子。'},
  {t:'任務二：找出燈泡會亮，但是很暗的水溶液。',say:'廚房裡有的，酸酸的。',ok:s=>s.w===3,r:'**醋**，醋酸只有一點點解離。'}]},
 ck:{say:'電解質要是化合物，溶在水裡能導電。',q:'哪一個是電解質？',o:['銅線','酒精','氫氧化鈉'],a:2,h:['銅是元素。','酒精水溶液不導電。',''],r:'**氫氧化鈉**是化合物，溶在水裡會導電。'},
 draw({k,s}){const S=w=>so('cdt',{w},[1]);if(k==='try')return S(s.w);if(k==='guess')return fr(150,bk_(50,30,100,90,60)+bk_(210,30,100,90,60)+T(100,142,'食鹽','bd')+T(260,142,'糖','bd'));
  if(k==='cu')return fr(130,ln_(40,54,150,54,'stroke:#c0662a;stroke-width:9;stroke-linecap:round')+T(95,96,'銅：元素','bd')+bo_(210,26,110,56,'食鹽 NaCl','','#f4f6f8')+T(265,106,'化合物','bd'));if(k==='check')return fr(120,[['銅線','#d9a78a'],['酒精','#e3edf4'],['氫氧化鈉','#f4f6f8']].map((a,i)=>bo_(20+i*112,32,96,54,a[0],'',a[1])).join(''));return S(+k)}},
{id:'a2a',sec:'a2',s:'解離',title:'水裡的離子往哪裡跑？',
 guess:{say:'食鹽水裡有鈉離子和氯離子。接上電源。',q:'帶正電的鈉離子，會往哪一邊移動？',o:['正極','負極','不會動'],a:1},
 cues:[
 {k:'0,0',d:12,t:'食鹽溶在水裡，分成鈉離子和氯離子，這叫解離。',b:'拆開成帶電的粒子|H|NaCl → Na⁺ ＋ Cl⁻'},
 {k:'0,g',d:12,t:'接上電源，陽離子往負極，陰離子往正極。兩種都在移動，所以會導電。',b:'陽離子 → **負極**；陰離子 → **正極**'},
 {k:'1,0',d:14,clr:1,t:'換成氯化鎂。鎂離子帶 2 個正電，氯離子只有 1 個負電，所以氯離子的數目是 2 倍。',b:'正電和負電，剛好相等|H|MgCl₂：數目 **1：2**'},
 {k:'2,0',d:12,t:'硫酸鈉剛好反過來。不管哪一種，整杯水的正電和負電都相等，不帶電。',b:'水溶液**不帶電**'}],
 tr:{init:{a:1,b:1,x:1},ctl:[{k:'a',n:'Na⁺',min:0,max:5,step:1,u:' 個'},{k:'b',n:'Mg²⁺',min:0,max:4,step:1,u:' 個'},{k:'x',n:'Cl⁻',min:1,max:10,step:1,u:' 個'}],task:[
  {t:'任務一：放 1 個 Na⁺、2 個 Mg²⁺，調整 Cl⁻，讓它不帶電。',say:'一個鎂離子帶 2 個正電。',ok:s=>s.a===1&&s.b===2&&s.x===5,r:'$1+2\\times 2=5$，要 5 個 Cl⁻。'},
  {t:'任務二：Cl⁻ 有 9 個，Mg²⁺ 有 3 個，要幾個 Na⁺？',say:'正電也要有 9 個。',ok:s=>s.a===3&&s.b===3&&s.x===9,r:'$9-3\\times 2=3$ 個。'}]},
 ck:{say:'金屬和水溶液，移動的東西不一樣。',q:'食鹽水導電時，在水裡移動的是什麼？',o:['電子','陽離子和陰離子','只有陽離子'],a:1,h:['電子是在金屬裡移動。','','陰離子也會動。'],r:'**兩種離子**都會移動，方向相反。'},
 draw({k,u,s}){const S=(w,t)=>so('ion',{w,t},w?[0,1,2]:[0,1]);if(k==='try'){const p=s.a+2*s.b,row=(n,t,c,y)=>[...Array(n)].map((_,i)=>io_(26+i*32,y,t,c)).join('');return fr(160,row(s.a,'Na⁺','#7434ae',34)+row(s.b,'Mg²⁺','#5b6c78',78)+row(s.x,'Cl⁻','#2f9e44',122),`正電 ${p}，負電 ${s.x}　<b>${p===s.x?'不帶電':p>s.x?'正電太多':'負電太多'}</b>`)}
  if(k==='guess')return fr(160,bk_(80,30,200,110,84)+rc_(98,14,12,104,'#8a97a0')+rc_(250,14,12,104,'#8a97a0')+io_(150,90,'Na⁺','#7434ae',16)+io_(208,90,'Cl⁻','#2f9e44',16)+T(74,24,'−','bd')+T(284,24,'＋','bd'));
  if(k==='check')return fr(130,bk_(120,20,120,90,66)+[[146,70,'Na⁺','#7434ae'],[190,60,'Cl⁻','#2f9e44'],[170,94,'Na⁺','#7434ae'],[216,88,'Cl⁻','#2f9e44']].map(a=>io_(...a,13)).join(''));const[w,t]=k.split(',');return S(+w,t==='g'?go5(u,0,4,1,7):+t)}},
{id:'b1a',sec:'b1',s:'酸、鹼的性質',title:'很濃，就是很強嗎？',
 guess:{say:'一杯很稀的鹽酸，一杯很濃的醋酸。',q:'哪一杯是強酸？',o:['很稀的鹽酸','很濃的醋酸','都是強酸'],a:0},
 cues:[
 {k:'i0',d:12,t:'酸會放出氫離子。藍色石蕊試紙變紅，也會和活性大的金屬反應，產生氫氣。',b:'酸：給出 H⁺|H|藍變**紅**；和鎂產生**氫氣**'},
 {k:'i3',d:12,t:'鹼放出氫氧根離子。紅色試紙變藍，酚酞變紅，摸起來滑滑的。',b:'鹼：給出 OH⁻|H|紅變**藍**；酚酞變**紅**'},
 {k:'ss',d:11,clr:1,t:'鹽酸放進水裡，幾乎全部解離，所以是強酸。',b:'強和弱，看解離多少|H|強酸：幾乎**全部**解離'},
 {k:'sw',d:12,t:'醋酸只有大約百分之一解離。放得再多，比例還是很小，還是弱酸。',b:'弱酸：只有**一點點**'},
 {k:'dl',d:12,t:'稀釋濃硫酸，要把酸慢慢倒進水裡。倒過來會噴濺，非常危險。',b:'稀釋濃硫酸，要小心|H|**酸倒進水**，一邊攪拌'}],
 tr:{init:{w:0,n:1},ctl:[{k:'w',n:'酸',min:0,max:1,step:1,u:'',f:SC('鹽酸','醋酸')},{k:'n',n:'放入的分子',min:1,max:5,step:1,u:' 百個',f:v=>v}],task:[
  {t:'任務一：做出「濃的弱酸」。',say:'弱酸是哪一個？再放到最多。',ok:s=>s.w===1&&s.n===5,r:'濃醋酸：放得多，但是 H⁺ 只有大約 5 個。'},
  {t:'任務二：做出「稀的強酸」。',say:'換成強酸，放得最少。',ok:s=>s.w===0&&s.n===1,r:'稀鹽酸：只放 100 個，**H⁺ 就有 100 個**，比濃醋酸還多。'}]},
 ck:{say:'摸起來滑滑的，是酸還是鹼？',q:'肥皂水滴在石蕊試紙上，會看到什麼？',o:['紅色變藍色','藍色變紅色','都不變'],a:0,h:['','那是酸。','那是中性。'],r:'肥皂水是鹼性，**紅色變藍色**。'},
 draw({k,s}){if(k==='try'){const N=s.n*100,h=s.w?s.n:N;return fr(160,T(16,44,'放入的分子','bd','start')+rc_(124,26,s.n*42,26,'#8a97a0')+T(16,104,'解離出的 H⁺','bd','start')+rc_(124,86,Math.max(2,s.w?s.n*.42:s.n*42),26,'#d6382c')+T(16,146,s.w?'大約 1% 解離':'幾乎全部解離','sm','start'),`${s.n>3?'濃':s.n<2?'稀':'不濃不稀'}的${s.w?'弱酸':'強酸'}，H⁺ <b>${s.w?'大約 ':''}${h} 個</b>`)}
  if(k==='guess')return fr(150,bk_(50,24,100,90,40,'#e8eff4')+bk_(210,24,100,90,80,'#e4dcae')+T(100,140,'稀鹽酸','bd')+T(260,140,'濃醋酸','bd'));if(k==='dl')return fr(160,bk_(150,60,110,84,54)+`<g transform="rotate(-38 130 40)">${rc_(90,10,34,62,'#e8d98a')}</g>`+`<path d="M146 34Q176 50 182 88" style="fill:none;stroke:#c9a800;stroke-width:5"/>`+T(70,110,'濃硫酸','bd')+T(300,120,'水','bd'));
  if(k==='check')return fr(130,rc_(90,40,64,40,'#f6c9d6')+cr_(110,30,9,'#fff')+cr_(130,22,7,'#fff')+rc_(210,20,22,76,'#d6382c')+rc_(256,20,22,76,'#2456c8')+T(122,112,'肥皂','bd'));return k[0]==='i'?so('ind',{w:+k[1]},[1]):so('str',{w:k[1],n:3},[0])}},
{id:'b2a',sec:'b2',s:'體積莫耳濃度',title:'說清楚有多濃',
 guess:{say:'一杯食鹽水，倒掉一半。',q:'剩下的濃度會怎樣？',o:['變成一半','不變','變成兩倍'],a:1},
 cues:[
 {k:'.2,.5',d:12,t:'濃度就是每公升有幾莫耳。0.2 莫耳放在 0.5 公升裡，就是 0.4 M。',b:'每公升有幾莫耳|H|$$C=\\frac{n}{V}$$'},
 {k:'.4,.5',d:9,t:'溶質加倍，濃度也加倍。',b:'溶質 2 倍，濃度 **2 倍**'},
 {k:'.4,1',d:12,t:'再加水到 1 公升，溶質沒有變，濃度變回一半。',b:'加水稀釋，溶質沒有變|H|體積 2 倍，濃度 **一半**'},
 {k:'dv',d:12,t:'所以加水前後，濃度乘上體積，都一樣。',b:'$$C_1V_1=C_2V_2$$'}],
 tr:{init:{m:2,V:1},ctl:[{k:'m',n:'NaOH 的質量',min:2,max:20,step:2,u:' g'},{k:'V',n:'溶液的體積',min:.1,max:1,step:.1,u:' L',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：NaOH 的式量是 40。用 4 g，配成 0.5 M。',say:'4 公克是 0.1 莫耳。',ok:s=>s.m===4&&Math.abs(s.V-.2)<.01,r:'$\\frac{0.1}{0.2}=0.5$ M，配成 0.2 L。'},
  {t:'任務二：配 0.5 L 的溶液，濃度也是 0.5 M。',say:'體積變成 2.5 倍。',ok:s=>s.m===10&&Math.abs(s.V-.5)<.01,r:'$0.5\\times 0.5=0.25$ mol，$10$ g。'}]},
 ck:{say:'加水以前和以後，溶質一樣多。',q:'100 mL、0.6 M 的溶液，加水到 300 mL，濃度是多少？',o:['0.3 M','0.2 M','1.8 M'],a:1,h:['體積是 3 倍，不是 2 倍。','','加水會變稀。'],r:'$\\frac{0.6\\times 100}{300}=0.2$ M。'},
 draw({k,s}){if(k==='try'){const h=110*s.V;return fr(170,bk_(110,24,140,124,h)+dt_(Math.round(s.m*4),112,148-h,136,h,'#96451a',2.6)+T(262,150-h,s.V.toFixed(1)+' L','bd','start'),`${s.m} g ＝ ${(s.m/40).toFixed(2)} mol，濃度 C <b>${(s.m/40/s.V).toFixed(2)} M</b>`)}
  if(k==='guess')return fr(150,bk_(50,20,100,100,80)+dt_(24,50,40,100,80,'#96451a',3)+arr(172,74,206,74,'v')+bk_(226,20,100,100,40)+dt_(12,226,80,100,40,'#96451a',3));if(k==='dv')return fr(150,bk_(40,20,110,100,40)+dt_(18,40,80,110,40,'#96451a',3)+arr(172,74,206,74,'v')+bk_(226,20,110,100,80)+dt_(18,226,40,110,80,'#96451a',3)+T(95,142,'加水前','bd')+T(281,142,'加水後','bd'));
  if(k==='check')return fr(150,bk_(50,20,100,100,30)+arr(172,74,206,74,'v')+bk_(226,20,100,100,90,'#e0eef7')+T(100,142,'100 mL','bd')+T(276,142,'300 mL','bd'));const[n,V]=k.split(',').map(Number);return so('mol',{n,V},[0])}},
{id:'b3a',sec:'b3',s:'pH 值',title:'pH 差 1，差很多',
 guess:{say:'可樂的 pH 大約是 3，某一場雨的雨水，pH 是 5。',q:'可樂的氫離子濃度，是這場雨水的幾倍？',o:['差不多','2 倍','100 倍'],a:2},
 cues:[
 {k:'7',d:12,t:'純水裡也有氫離子，只是非常少，10 的負 7 次方 M。氫氧根離子一樣多，這就是中性。',b:'純水裡也有 H⁺|H|中性：兩種**一樣多**'},
 {k:'3',d:12,t:'氫離子變成 10 的負 3 次方，pH 就是 3。氫離子多，氫氧根就少，但不會消失。',b:'pH 就是負的次方|H|$10^{-3}$ M：**pH 3**'},
 {k:'5',d:11,t:'pH 變成 5，次方差 2，所以差 10 乘 10，也就是 100 倍。',b:'差 1，就差 **10 倍**'},
 {k:'11',d:10,t:'大於 7，氫氧根比較多，是鹼性。',b:'大於 7：**鹼性**'},
 {k:'pr',d:12,clr:1,t:'兩個濃度相乘，永遠是 10 的負 14 次方。知道一個，就能算另一個。',b:'$$[\\text{H}^+][\\text{OH}^-]=10^{-14}$$'}],
 tr:{init:{p:2,k:0},ctl:[{k:'p',n:'原來的 pH',min:1,max:4,step:1,u:''},{k:'k',n:'加水稀釋',min:0,max:3,step:1,u:'',f:SC('不加','10 倍','100 倍','1000 倍')}],task:[
  {t:'任務一：把 pH 2 的鹽酸，稀釋成 pH 4。',say:'差 2，要幾倍？',ok:s=>s.p===2&&s.k===2,r:'稀釋 100 倍，$10^{-2}$ 變成 $10^{-4}$。'},
  {t:'任務二：換成 pH 1 的鹽酸，也變成 pH 4。',say:'這次差 3。',ok:s=>s.p===1&&s.k===3,r:'要稀釋 **1000 倍**。'}]},
 ck:{say:'先看氫氧根，再換成氫離子。',q:'0.01 M 的 NaOH，pH 是多少？',o:['2','12','7'],a:1,h:['那是 OH⁻ 的次方。','','7 是中性。'],r:'$[\\text{H}^+]=\\frac{10^{-14}}{10^{-2}}=10^{-12}$，**pH 12**。'},
 draw({k,s}){if(k==='try'){const q=s.p+s.k;return fr(160,bk_(40,40,90,80,50,pcl_(s.p))+arr(152,84,206,84,'v')+bk_(226,40,90,80,66,pcl_(q))+T(85,146,'pH '+s.p,'bd')+T(271,146,'pH '+q,'bd'),`H⁺：${pt_(-s.p)} M → <b>${pt_(-q)} M</b>`)}
  if(k==='guess')return fr(140,rc_(90,26,44,80,'#5a2a1a')+rc_(90,46,44,24,'#d6382c')+T(112,130,'可樂','bd')+cr_(240,40,20,'#c9d3dc','stroke:none')+cr_(266,38,22,'#c9d3dc','stroke:none')+[230,250,270].map(x=>ln_(x,72,x-7,98,'stroke:#2f7fb5;stroke-width:3')).join('')+T(252,130,'雨水','bd'));
  if(k==='pr')return fr(110,xm_(180,48,'H⁺ 愈多，OH⁻ 就愈少')+xm_(180,84,'10⁻³ × 10⁻¹¹ ＝ 10⁻¹⁴',17));if(k==='check')return fr(130,bk_(130,20,100,86,56,'#e8edf0')+`<g style="--ink:#17303f;--card:#e8edf0">${T(180,84,'NaOH','bd')}</g>`);return so('phm',{p:+k},[0,1])}},
{id:'c1a',sec:'c1',s:'酸鹼中和',title:'一滴之差，顏色全變',
 guess:{say:'鹽酸和氫氧化鈉，剛好完全反應。',q:'剩下來的是什麼？',o:['更強的酸','食鹽水','純水'],a:1},
 cues:[
 {k:'ne',d:13,t:'真正發生的事，是氫離子和氫氧根離子結合成水。鈉離子和氯離子還在水裡，就是食鹽水。',b:'真正發生的事|H|H⁺ ＋ OH⁻ → **H₂O**'},
 {k:'g0',d:13,t:'慢慢加入氫氧化鈉。一開始 pH 幾乎不變，因為氫離子還很多。',b:'開始：pH 變化**很慢**'},
 {k:'g1',d:12,t:'接近 50 毫升的時候，一點點就跳很多，酚酞突然變紅。',b:'剛好中和附近：**跳很多**'},
 {k:'eq',d:14,clr:1,t:'剛好中和，就是氫離子和氫氧根的莫耳數相等。硫酸一個有 2 個氫離子，要乘 2。',b:'剛好中和的條件|H|H⁺ 和 OH⁻ 的**莫耳數相等**'}],
 tr:{init:{a:0,c:1,v:0},ctl:[{k:'a',n:'20 mL、0.1 M 的酸',min:0,max:1,step:1,u:'',f:SC('鹽酸','硫酸')},{k:'c',n:'NaOH 的濃度',min:1,max:4,step:1,u:'',f:v=>(v/10).toFixed(1)+' M'},{k:'v',n:'加入的 NaOH',min:0,max:50,step:5,u:' mL'}],task:[
  {t:'任務一：用 0.2 M 的 NaOH，剛好中和鹽酸。',say:'濃度是 2 倍，體積就是一半。',ok:s=>s.a===0&&s.c===2&&s.v===10,r:'$0.1\\times 20=0.2\\times V$，$V=10$ mL。'},
  {t:'任務二：換成硫酸，用 0.1 M 的 NaOH 剛好中和。',say:'硫酸有 2 個氫離子。',ok:s=>s.a===1&&s.c===1&&s.v===40,r:'$0.1\\times 20\\times 2=0.1\\times V$，$V=40$ mL。'}]},
 ck:{say:'加入的時候，誰沒有參加反應？',q:'鹽酸裡慢慢加入 NaOH，哪一種離子愈來愈少？',o:['Na⁺','Cl⁻','H⁺'],a:2,h:['Na⁺ 一直加進來。','Cl⁻ 沒有參加反應，數目不變。',''],r:'**H⁺** 和 OH⁻ 結合成水，愈來愈少。'},
 draw({k,u,s}){if(k==='try'){const h=2*(s.a+1),o=s.c*s.v/10,d=Math.abs(h-o)<1e-9;return fr(150,T(16,48,'H⁺','bd','start')+rc_(66,28,h*22,28,'#d6382c')+T(16,104,'OH⁻','bd','start')+rc_(66,84,Math.min(280,o*22),28,'#2456c8'),`H⁺ ${h} mmol，OH⁻ ${+o.toFixed(1)} mmol　<b>${d?'剛好中和':h>o?'還是酸性':'變成鹼性'}</b>`)}
  if(k==='guess'||k==='check')return fr(150,fk_(130,40,90,96,34,'#e6eff5')+`<g transform="rotate(34 250 40)">${rc_(230,10,34,60,'#cfe6f5')}</g>`+T(130,20,'鹽酸','bd')+T(290,110,'NaOH','bd'));
  if(k==='ne')return fr(150,io_(50,46,'H⁺','#d6382c',18)+T(86,52,'＋','bd')+io_(124,46,'OH⁻','#2456c8',18)+arr(156,46,204,46,'v')+ao_('O',256,40,19)+ao_('H',238,60,12)+ao_('H',274,60,12)+io_(60,114,'Cl⁻','#2f9e44',16)+io_(124,114,'Na⁺','#7434ae',16)+arr(156,114,204,114,'v')+T(256,120,'還在水裡','bd'));
  if(k==='eq')return fr(140,bo_(30,30,130,70,'HCl','1 個 H⁺','#f2c2bc')+bo_(200,30,130,70,'H₂SO₄','2 個 H⁺','#f2c2bc'));return so('neu',{v:k==='g0'?go5(u,0,40,2,8):go5(u,40,60,2,8)},[0])}},
{id:'c2a',sec:'c2',s:'常見的鹽類',title:'廚房裡的白色粉末',
 guess:{say:'食鹽、蘇打、小蘇打，都是白色粉末，也都是鹽類。',q:'它們的水溶液都是中性嗎？',o:['都是中性','不一定'],a:1},
 cues:[
 {k:'0',d:10,t:'食鹽溶在水裡是中性，加酸也不會冒泡。',b:'認識它們|H|食鹽：**中性**'},
 {k:'1',d:12,t:'蘇打是碳酸鈉，水溶液是鹼性，可以去油。加酸會冒出二氧化碳。',b:'蘇打 Na₂CO₃：**鹼性**，加酸冒泡'},
 {k:'2',d:12,t:'小蘇打是碳酸氫鈉。加熱也會產生二氧化碳，蛋糕就膨起來了。',b:'小蘇打 NaHCO₃：加熱產生 **CO₂**'},
 {k:'3',d:12,t:'大理石和貝殼是碳酸鈣，不溶在水裡，但是加酸一樣會冒泡。',b:'遇到酸或加熱，都會冒泡|H|碳酸鈣：不溶，加酸**冒泡**'}],
 tr:{init:{w:4},ctl:[{k:'w',n:'白色粉末',min:0,max:4,step:1,u:'',f:SC('甲','乙','丙','丁','戊')}],task:[
  {t:'任務一：找出食鹽。',say:'能溶在水裡，加酸沒有氣泡。',ok:s=>s.w===0,r:'能溶、不冒泡，**甲**是食鹽。'},
  {t:'任務二：找出碳酸鈣。',say:'不溶在水裡，但是加酸會冒泡。',ok:s=>s.w===3,r:'不溶、會冒泡，**丁**是碳酸鈣。'}]},
 ck:{say:'要能放出二氧化碳。',q:'做蛋糕時，哪一種可以讓蛋糕膨起來？',o:['食鹽','小蘇打','石膏'],a:1,h:['食鹽不會放出氣體。','','石膏不會放出氣體。'],r:'**小蘇打**加熱產生 CO₂。'},
 draw({k,s}){if(k==='try'){const f=so('slt',{w:s.w},[]);f.out=['能溶，加酸不冒泡','能溶，加酸冒泡','能溶，加酸冒泡','不溶，加酸冒泡','不溶，加酸不冒泡'][s.w];return f}
  const P=t=>fr(130,t.map((a,i)=>bo_(20+i*112,34,96,60,a,'','#f8f9fa')).join(''));if(k==='guess')return P(['食鹽','蘇打','小蘇打']);if(k==='check')return P(['食鹽','小蘇打','石膏']);return so('slt',{w:+k},[0,1])}});
const GO={"a1a":[[[0,1]],[[0,3]]],"a2a":[[[1,2],[2,5]],[[0,3],[1,3],[2,9]]],"b1a":[[[0,1],[1,5]],[[0,0],[1,1]]],"b2a":[[[0,4],[1,0.2]],[[0,10],[1,0.5]]],"b3a":[[[1,2]],[[0,1],[1,3]]],"c1a":[[[1,2],[2,10]],[[0,1],[1,1],[2,40]]],"c2a":[[[0,0]],[[0,3]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'ab',book:'index.html',secs:{"a1":{"no":"一","t":"讓燈泡亮起來","p":"6-1 會導電的水","hue":{"C":"v","n":"a","V":"x"}},"a2":{"no":"二","t":"水裡的離子","p":"6-1 會導電的水","hue":{"C":"v","n":"a","V":"x"}},"b1":{"no":"一","t":"兩種相反的脾氣","p":"6-2 酸與鹼","hue":{"C":"v","n":"a","V":"x"}},"b2":{"no":"二","t":"用莫耳說濃度","p":"6-2 酸與鹼","hue":{"C":"v","n":"a","V":"x"}},"b3":{"no":"三","t":"把很小的數變好寫","p":"6-2 酸與鹼","hue":{"C":"v","n":"a","V":"x"}},"c1":{"no":"一","t":"互相抵消","p":"6-3 酸碰到鹼","hue":{"C":"v","n":"a","V":"x"}},"c2":{"no":"二","t":"不只有食鹽","p":"6-3 酸碰到鹼","hue":{"C":"v","n":"a","V":"x"}}},lessons:LS});
