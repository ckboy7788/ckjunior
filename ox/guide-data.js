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
// 氧化與還原「老師來教你」共用的畫圖工具：圖優先用講義的 sims-ox.js
const dhh='stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 4';
const HB={};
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
const XE=['K','Na','Ca','Mg','Al','C','Zn','Fe','Cu','Ag'],XN=['鉀','鈉','鈣','鎂','鋁','碳','鋅','鐵','銅','銀'],
xm_=(x,y,t,c='var(--ink)',z=20)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-weight:700;font-size:${z}px">${t}</text>`;
LS.push(
{id:'a1a',sec:'a1',s:'燃燒',title:'油鍋著火，該怎麼辦？',
 guess:{say:'炒菜的時候，油鍋突然燒起來了。',q:'最好的做法是什麼？',o:['馬上潑水','蓋上鍋蓋','用力吹'],a:1},
 cues:[
 {k:'a',d:11,t:'要燒起來，需要三個條件。能燒的東西、氧氣，還有夠高的溫度。',b:'三個條件，缺一不可|H|可燃物、助燃物、**燃點**'},
 {k:'o',d:12,t:'蓋上鍋蓋，氧氣用完就熄滅了。不可以潑水，油會浮在水上，還會濺出來。',b:'隔絕**氧氣**'},
 {k:'t',d:10,t:'木柴著火可以潑水，因為水把溫度降到燃點以下。',b:'潑水：降低**溫度**'},
 {k:'sl',d:13,clr:1,t:'和氧結合叫氧化。不一定要有火，鐵生鏽、蘋果變黃，也是氧化，只是比較慢。',b:'不只有火，才叫氧化|H|和氧結合：**氧化**'}],
 tr:{init:{c:12,o:0},ctl:[{k:'c',n:'碳',min:6,max:24,step:6,u:' g'},{k:'o',n:'氧',min:0,max:64,step:8,u:' g'}],task:[
  {t:'任務一：讓 12 g 的碳剛好完全燃燒，都變成 CO₂。',say:'碳 12 公克是 1 莫耳，需要 1 莫耳的氧。',ok:s=>s.c===12&&s.o===32,r:'1 mol 的 O₂ 是 32 g。'},
  {t:'任務二：碳 18 g，也要剛好完全燃燒。',say:'碳是 1.5 莫耳。',ok:s=>s.c===18&&s.o===48,r:'$1.5\\times 32=48$ g。'}]},
 ck:{say:'想一想，拿掉的是哪一個條件。',q:'森林大火時開防火巷，把一排樹砍掉，拿掉的是什麼？',o:['可燃物','助燃物','溫度'],a:0,h:['','空氣還是在。','樹沒有變冷。'],r:'樹是能燒的東西，移走了**可燃物**。'},
 draw({k,s}){if(k==='try'){const n=s.c/12,m=s.o/32;return fr(140,xm_(180,28,'C ＋ O₂ → CO₂')+T(20,70,'碳','bd','start')+rc_(60,54,s.c*3.6,22,'#4a555d')+T(20,112,'氧','bd','start')+rc_(60,96,s.o*3.6,22,'#d6382c'),m===n?'<b>剛好完全燃燒</b>':m<n?'氧不夠，會產生一氧化碳':'氧有剩')}
  if(k==='guess')return fr(160,`<path d="M100 90H260Q256 136 220 136H140Q104 136 100 90z" style="fill:#5b6c78;stroke:var(--ink);stroke-width:3"/>`+ln_(260,96,324,84,'stroke:var(--ink);stroke-width:9;stroke-linecap:round')+fi_(150,90,1.3)+fi_(182,92,1.9)+fi_(216,90,1.4));
  if(k==='sl')return fr(140,ln_(60,30,60,90,'stroke:#8a97a0;stroke-width:12;stroke-linecap:round')+[[56,44],[63,56],[57,70],[62,82]].map(p=>cr_(p[0],p[1],5,'#c0541a','stroke:none')).join('')+cr_(180,62,30,'#f4dfae')+cr_(172,56,9,'#c98a3c','stroke:none')+cr_(192,72,7,'#c98a3c','stroke:none')+fi_(300,88,1.7)+T(60,126,'生鏽：慢','sm')+T(180,126,'蘋果變黃：慢','sm')+T(300,126,'燃燒：快','sm'));
  if(k==='check')return fr(130,[40,76,112,246,282,318].map(x=>rc_(x-4,70,8,34,'#96451a')+`<path d="M${x} 24l18 52h-36z" style="fill:#1f7a53;stroke:var(--ink);stroke-width:2"/>`).join('')+T(180,70,'防火巷','bd')+ln_(20,106,340,106));return so('fir',{w:k},[0])}},
{id:'a2a',sec:'a2',s:'氧化物的酸鹼',title:'灰燼放進水裡，是酸還是鹼？',
 guess:{say:'鎂帶燒完，剩下白色的粉末。把它放進水裡，用紅色石蕊試紙檢查。',q:'試紙會怎樣？',o:['變成藍色','還是紅色','變成黃色'],a:0},
 cues:[
 {k:'0',d:12,t:'紅色變藍色，是鹼性。鎂、鈉這些金屬的氧化物，溶在水裡都是鹼性。',b:'金屬和非金屬，剛好相反|H|金屬的氧化物：**鹼性**'},
 {k:'2',d:12,t:'硫剛好相反，藍色變紅色，是酸性。碳、磷也是。',b:'非金屬的氧化物：**酸性**'},
 {k:'4',d:11,t:'氧化銅幾乎不溶在水裡，試紙都不變。要能溶，才看得出來。',b:'不溶在水裡：**中性**'},
 {k:'ra',d:13,clr:1,t:'煤裡有硫，燒完變成二氧化硫，溶在雨水裡，就是酸雨。',b:'酸雨|H|SO₂ 溶在雨水裡：**酸**'}],
 tr:{init:{w:4},ctl:[{k:'w',n:'燃燒的元素',min:0,max:4,step:1,u:'',f:SC('鎂','鈉','硫','碳','銅')}],task:[
  {t:'任務一：讓藍色的試紙變成紅色，而且產物含硫。',say:'酸性，要找非金屬。',ok:s=>s.w===2,r:'SO₂ 溶在水裡，變成 H₂SO₃，是**酸性**。'},
  {t:'任務二：讓紅色的試紙變成藍色，而且產物的化學式有兩個金屬原子。',say:'鹼性，要找金屬。',ok:s=>s.w===1,r:'**Na₂O** 溶在水裡，變成 NaOH，是鹼性。'}]},
 ck:{say:'先判斷是金屬還是非金屬。',q:'鈣燃燒後的產物溶在水裡，加入酚酞，會是什麼顏色？',o:['無色','紅色','黃色'],a:1,h:['那是酸性或中性。','','酚酞沒有黃色。'],r:'鈣是金屬，氧化物是鹼性，酚酞變**紅色**。'},
 draw({k,s}){const S=w=>so('oxd',{w},[0,1]);if(k==='try')return S(s.w);if(k==='guess')return fr(150,fi_(80,96,1.2)+rc_(66,60,28,8,'#8a97a0')+cr_(80,44,16,'#fff','stroke:#ffc72f;stroke-width:4')+arr(118,70,156,70,'v')+bk_(184,50,96,80,50,'#cfe6f5')+rc_(226,24,14,70,'#d6382c')+T(80,130,'鎂帶','bd'));
  if(k==='ra')return fr(160,rc_(30,70,34,70,'#8a97a0')+rc_(70,90,60,50,'#96451a')+T(100,60,'SO₂','bd')+cr_(220,42,22,'#c9d3dc','stroke:none')+cr_(250,34,26,'#c9d3dc','stroke:none')+cr_(282,44,20,'#c9d3dc','stroke:none')+[210,232,254,276,298].map(x=>ln_(x,76,x-8,104,'stroke:#2f7fb5;stroke-width:3')).join('')+T(250,130,'H₂SO₃','bd')+ln_(20,140,340,140));
  if(k==='check')return fr(130,ao_('Ca',80,56,24)+arr(122,56,160,56,'v')+bk_(196,24,90,80,56,'#e8edf0'));return S(+k)}},
{id:'b1a',sec:'b1',s:'活性大小',title:'誰最愛和氧在一起？',
 guess:{say:'鈉、鐵、銀，放在空氣中。',q:'哪一個最快和氧結合？',o:['銀','鐵','鈉'],a:2},
 cues:[
 {k:'1',d:11,t:'鈉放在空氣中，一下子就變暗，點燃更是激烈。所以要泡在礦油裡。',b:'燒燒看就知道|H|鉀、鈉：活性**很大**'},
 {k:'2',d:9,t:'鎂點燃以後，發出強烈的白光。',b:'鎂：白光'},
 {k:'6',d:10,t:'銀加熱也沒有變化，活性很小，所以可以做首飾。',b:'銀：活性**很小**'},
 {k:'or',d:14,clr:1,t:'由大到小是，鉀、鈉、鈣、鎂、鋁、碳、鋅、鐵、銅、銀。記住碳的位置，後面煉鐵會用到。',b:'鉀鈉鈣鎂鋁 **碳** 鋅鐵銅銀'},
 {k:'al',d:13,t:'鋁比鐵活潑，為什麼不會爛掉？因為表面的氧化鋁很緻密，把裡面保護起來。',b:'活潑，卻不會一直壞掉|H|氧化鋁很**緻密**'}],
 tr:{init:{w:0},ctl:[{k:'w',n:'元素',min:0,max:9,step:1,u:'',f:v=>XN[v]}],task:[
  {t:'任務一：找出比碳小、比鐵大的元素。',say:'碳和鐵的中間，只有一個。',ok:s=>s.w===6,r:'碳 ＞ **鋅** ＞ 鐵。'},
  {t:'任務二：找出活性剛好比碳大一名的元素。',say:'門窗常用的金屬。',ok:s=>s.w===4,r:'**鋁** ＞ 碳，所以用碳搶不到氧化鋁裡的氧。'}]},
 ck:{say:'愈容易結合，愈不容易拆開。',q:'哪一種氧化物，最不容易把氧拿走？',o:['氧化鎂','氧化鐵','氧化銀'],a:0,h:['','鐵的活性在中間。','銀的活性最小，最容易拆開。'],r:'鎂的活性最大，**氧化鎂**最安定。'},
 draw({k,s}){const row=h=>fr(130,XE.map((e,i)=>ao_(e,22+i*35,i===h?52:64,i===h?17:13)).join('')+arr(20,96,340,96,'v')+T(20,120,'活性大','sm','start')+T(340,120,'活性小','sm','end'),h>=0?`${XN[h]}，第 <b>${h+1}</b> 名`:'');if(k==='try')return row(s.w);if(k==='or')return row(-1);
  if(k==='guess')return fr(110,ao_('Na',80,50,24)+ao_('Fe',180,50,24)+ao_('Ag',280,50,24));if(k==='al')return fr(150,rc_(40,50,120,54,'#c9d3dc')+rc_(34,44,132,8,'#fff')+rc_(200,50,120,54,'#8a97a0')+[0,1,2,3,4,5,6].map(i=>cr_(210+i*17,46+(i%2)*8,8,'#c0541a','stroke:none')).join('')+T(100,130,'鋁：緻密','bd')+T(260,130,'鐵：鬆散','bd'));
  if(k==='check')return fr(120,['MgO','Fe₂O₃','Ag₂O'].map((t,i)=>bo_(24+i*108,30,96,56,t,'',['#f4f6f8','#e0a070','#cfd6da'][i])).join(''));return so('act',{w:+k},[0])}},
{id:'b2a',sec:'b2',s:'氧化還原',title:'鎂在二氧化碳裡也能燒',
 guess:{say:'二氧化碳可以滅火。把點燃的鎂帶，放進裝滿二氧化碳的瓶子。',q:'會怎樣？',o:['馬上熄滅','繼續燃燒','什麼都沒發生'],a:1},
 cues:[
 {k:'2,0',d:13,t:'居然還能燒。鎂的活性比碳大，把二氧化碳裡的氧搶走，留下黑色的碳。',b:'活性大的，搶得贏|H|鎂 ＞ 碳，**搶得到**'},
 {k:'0,1',d:11,t:'碳也可以搶。碳的活性比銅大，所以能把氧化銅變成銅。',b:'碳 ＞ 銅，**搶得到**'},
 {k:'0,3',d:9,t:'銀就搶不到，活性比銅小。',b:'銀 ＜ 銅，**搶不到**'},
 {k:'rx',d:14,clr:1,t:'得到氧叫氧化，失去氧叫還原。一個得到，另一個就失去，一定同時發生。',b:'氧化和還原|H|得到氧：**氧化**；失去氧：**還原**'},
 {k:'ag',d:13,t:'碳幫助別人還原，所以碳是還原劑，它自己是被氧化。名稱說的是對別人做的事。',b:'看它幫了誰|H|還原劑：自己**被氧化**'}],
 tr:{init:{t:0,g:3},ctl:[{k:'t',n:'氧化物',min:0,max:2,step:1,u:'',f:SC('氧化銅','氧化鐵','二氧化碳')},{k:'g',n:'搶氧的元素',min:0,max:3,step:1,u:'',f:SC('鎂','碳','鋅','銀')}],task:[
  {t:'任務一：用碳，得到鐵。',say:'鐵要從哪裡來？',ok:s=>s.t===1&&s.g===1,r:'碳 ＞ 鐵，**搶得到**。煉鐵就是用這個道理。'},
  {t:'任務二：選二氧化碳，讓它產生碳。',say:'活性要比碳大。',ok:s=>s.t===2&&s.g===0,r:'只有**鎂**的活性比碳大，鋅搶不到。'}]},
 ck:{say:'先找，誰得到氧。',q:'CuO ＋ H₂ → Cu ＋ H₂O，哪一個是還原劑？',o:['CuO','H₂','Cu'],a:1,h:['CuO 失去氧，是氧化劑。','','Cu 是產物。'],r:'H₂ 得到氧，自己被氧化，**H₂** 是還原劑。'},
 draw({k,s}){const S=(t,g)=>so('grab',{t,g},[0,1]);if(k==='try')return S(s.t,s.g);if(k==='guess')return fr(160,`<path d="M130 24H230V40Q250 50 250 70V142H110V70Q110 50 130 40z" style="fill:rgba(143,199,232,.3);stroke:var(--ink);stroke-width:3"/>`+ln_(200,8,182,74,'stroke:#8a97a0;stroke-width:5')+cr_(180,84,15,'#fff','stroke:#ffc72f;stroke-width:5')+T(180,128,'CO₂','bd'));
  if(k==='rx'||k==='ag')return fr(150,xm_(180,76,'2CuO ＋ C → 2Cu ＋ CO₂')+`<path d="M196 54V36H292V54" style="fill:none;stroke:#d6382c;stroke-width:3"/>`+T(244,26,k==='rx'?'得到氧：氧化':'碳：還原劑','bd')+`<path d="M102 90V108H222V90" style="fill:none;stroke:#2456c8;stroke-width:3"/>`+T(162,130,k==='rx'?'失去氧：還原':'CuO：氧化劑','bd'));
  if(k==='check')return fr(100,xm_(180,56,'CuO ＋ H₂ → Cu ＋ H₂O'));return S(...k.split(',').map(Number))}},
{id:'c1a',sec:'c1',s:'煉鐵',title:'紅色的石頭，怎麼變成鐵？',
 guess:{say:'鐵礦是氧化鐵。煉鐵的高爐裡，要加很多煤焦。',q:'煤焦的功能是什麼？',o:['只是當燃料','提供熱，也用來搶走氧','讓鐵變成紅色'],a:1},
 cues:[
 {k:'0',d:12,t:'由下面看起。熱空氣吹進來，煤焦燃燒，產生二氧化碳和高溫。',b:'高爐裡放了什麼|H|下層：煤焦**燃燒**'},
 {k:'1',d:11,t:'往上走，二氧化碳碰到更多的煤焦，變成一氧化碳。',b:'中層：產生 **CO**'},
 {k:'2',d:12,t:'一氧化碳再往上，把氧化鐵裡的氧搶走，得到鐵。它才是主要的還原劑。',b:'上層：**CO** 搶走氧'},
 {k:'3',d:12,t:'石灰石和沙石結合成熔渣，比較輕，浮在鐵水上面，也擋住空氣。',b:'石灰石：除去**沙石**'},
 {k:'al',d:13,clr:1,t:'流出來的是生鐵，含碳多，很硬但是會斷。碳少一點是鋼，再少就是熟鐵。',b:'含碳量：生鐵 ＞ **鋼** ＞ 熟鐵'}],
 tr:{init:{f:80,c:0},ctl:[{k:'f',n:'Fe₂O₃',min:80,max:320,step:80,u:' g'},{k:'c',n:'CO',min:0,max:6,step:.5,u:' mol',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：Fe₂O₃ 160 g，剛好全部變成鐵。',say:'160 公克是 1 莫耳。',ok:s=>s.f===160&&s.c===3,r:'Fe₂O₃ ＋ 3CO → 2Fe ＋ 3CO₂，要 **3 mol**，得到鐵 112 g。'},
  {t:'任務二：剛好反應完，得到 224 g 的鐵。',say:'224 公克的鐵是 4 莫耳。',ok:s=>s.f===320&&s.c===6,r:'需要 2 mol 的 Fe₂O₃，也就是 **320 g**，CO 要 6 mol。'}]},
 ck:{say:'比一比活性。',q:'為什麼不能用碳，把氧化鋁變成鋁？',o:['鋁的活性比碳大','氧化鋁太重','碳的熔點太高'],a:0,h:['','和輕重沒有關係。','和熔點沒有關係。'],r:'碳的活性比較小，**搶不到**，所以要用電解。'},
 draw({k,s}){const S=w=>so('bf',{w},[1]);if(k==='try'){const n=s.f/160,u=Math.min(n,s.c/3);return fr(150,xm_(180,28,'Fe₂O₃ ＋ 3CO → 2Fe ＋ 3CO₂','var(--ink)',17)+T(16,72,'Fe₂O₃','bd','start')+rc_(76,54,s.f*.8,24,'#c0541a')+T(16,118,'鐵','bd','start')+rc_(76,100,u*112*.8,24,'#8a97a0'),`鐵 <b>${Math.round(u*112)} g</b>，${s.c===3*n?'剛好反應完':s.c<3*n?'CO 不夠':'CO 有剩'}`)}
  if(k==='guess')return fr(130,cr_(90,58,28,'#c0541a')+cr_(122,70,18,'#a04618')+cr_(230,60,26,'#2b3238')+cr_(262,68,20,'#3a434a')+T(104,118,'鐵礦','bd')+T(246,118,'煤焦','bd'));if(k==='al')return fr(140,[['生鐵','碳最多','#8a97a0'],['鋼','中間','#b3bec6'],['熟鐵','碳最少','#d9e0e4']].map((a,i)=>bo_(20+i*112,36,96,70,...a)).join(''));
  if(k==='check')return fr(110,ao_('Al',90,54,24)+ao_('O',124,54,18)+ao_('C',260,54,24));return S(+k)}},
{id:'c2a',sec:'c2',s:'防鏽',title:'水裡的鐵釘，一定會生鏽嗎？',
 guess:{say:'鐵釘放進煮沸過的水裡，上面再蓋一層油。',q:'幾天以後，會生鏽嗎？',o:['會，因為有水','不會'],a:1},
 cues:[
 {k:'0',d:10,t:'鐵釘一半在水裡，一半在空氣中，生鏽了。',b:'鐵生鏽，要水也要氧|H|水和氧都有：**生鏽**'},
 {k:'2',d:11,t:'煮沸過的水沒有溶解的氧，油又擋住空氣，就不會生鏽。',b:'只有水：不會'},
 {k:'1',d:9,t:'反過來，乾燥的空氣裡沒有水，也不會生鏽。',b:'只有空氣：不會'},
 {k:'4',d:12,t:'鍍上鋅，鋅的活性比鐵大，會先反應，保護了鐵。就算刮傷也有效。',b:'鍍鋅：鋅**先反應**'},
 {k:'ap',d:13,clr:1,t:'生活中也常用氧化還原。漂白水是氧化劑，維生素 C 是還原劑，暖暖包是鐵粉慢慢氧化。',b:'生活中的例子|H|漂白水：**氧化劑**；維生素 C：**還原劑**'}],
 tr:{init:{w:1,a:0,z:0},ctl:[{k:'w',n:'水',min:0,max:1,step:1,u:'',f:SC('沒有','有')},{k:'a',n:'空氣',min:0,max:1,step:1,u:'',f:SC('隔絕','接觸')},{k:'z',n:'鍍鋅',min:0,max:1,step:1,u:'',f:SC('沒有','有')}],task:[
  {t:'任務一：讓鐵釘生鏽。',say:'水和氧都要有。',ok:s=>s.w&&s.a&&!s.z,r:'水和空氣都有，也沒有保護。'},
  {t:'任務二：水和空氣都有，但是不讓它生鏽。',say:'找活性更大的金屬。',ok:s=>s.w&&s.a&&s.z,r:'**鋅**先反應，鐵就安全了。'}]},
 ck:{say:'刮傷以後，兩種金屬都碰到水。活性是鋅、鐵、錫。',q:'刮傷以後，哪一種鐵片裡的鐵比較快生鏽？',o:['鍍鋅','鍍錫','一樣快'],a:1,h:['鋅會先反應，保護鐵。','','活性不同，結果不同。'],r:'鐵的活性比錫大，**鍍錫**的鐵會先反應。'},
 draw({k,s}){const nail=(r,z)=>ln_(172,40,188,40,'stroke:#17303f;stroke-width:11;stroke-linecap:round')+ln_(180,40,180,130,'stroke:#17303f;stroke-width:12;stroke-linecap:round')+ln_(180,40,180,129,`stroke:${z?'#b8c4cc':'#8a97a0'};stroke-width:8;stroke-linecap:round`)+(r?[...Array(12)].map((_,i)=>cr_(+(174+rn_(i,1)*12).toFixed(1),+(60+rn_(i,2)*66).toFixed(1),4,'#c0541a','stroke:none')).join(''):'');
  if(k==='try'){const r=s.w&&s.a&&!s.z;return fr(160,(s.w?tt_(146,14,68,134,s.a?70:122,'#cfe6f5'):tt_(146,14,68,134,0))+(s.a?'':rc_(148,s.w?20:16,64,9,'#ffd84d'))+nail(r,s.z),r?'<b>生鏽</b>':'<b>沒有生鏽</b>')}
  if(k==='guess')return so('rst',{w:2},[]);if(k==='ap')return fr(130,[['漂白水','氧化色素','#cfe6f5'],['維生素 C','先被氧化','#ffe08a'],['暖暖包','鐵粉氧化','#f0c0a0']].map((a,i)=>bo_(14+i*114,30,104,66,...a)).join(''));
  if(k==='check')return fr(130,[['鋅','#b8c4cc',40],['錫','#e3e0d0',210]].map(([n,c,x])=>rc_(x,54,110,40,'#8a97a0')+rc_(x,42,44,12,c)+rc_(x+66,42,44,12,c)+T(x+22,32,n,'bd')+`<g style="--ink:#17303f;--card:#8a97a0">${T(x+55,80,'鐵','bd')}</g>`).join(''));return so('rst',{w:+k},[0])}});
const GO={"a1a":[[[1,32]],[[0,18],[1,48]]],"a2a":[[[0,2]],[[0,1]]],"b1a":[[[0,6]],[[0,4]]],"b2a":[[[0,1],[1,1]],[[0,2],[1,0]]],"c1a":[[[0,160],[1,3]],[[0,320],[1,6]]],"c2a":[[[1,1]],[[2,1]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'ox',book:'index.html',secs:{"a1":{"no":"一","t":"燒起來的條件","p":"5-1 和氧結合","hue":{}},"a2":{"no":"二","t":"燒完以後","p":"5-1 和氧結合","hue":{}},"b1":{"no":"一","t":"誰比較活潑","p":"5-2 搶氧大賽","hue":{}},"b2":{"no":"二","t":"把氧搶過來","p":"5-2 搶氧大賽","hue":{}},"c1":{"no":"一","t":"從石頭變成鐵","p":"5-3 生活中的應用","hue":{}},"c2":{"no":"二","t":"不讓它氧化","p":"5-3 生活中的應用","hue":{}}},lessons:LS});
