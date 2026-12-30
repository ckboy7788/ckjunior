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
// 物質與水溶液「老師來教你」共用的畫圖工具：圖優先用講義的 sims-mx.js
const dhh='stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 4';
const HB={m:'v',W:'x',P:'a',S:'x'};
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
{id:'a1a',sec:'a1',s:'純物質與混合物',title:'怎麼知道一杯水是不是純的？',
 guess:{say:'兩杯透明的液體，一杯是純水，一杯是食鹽水。不能嘗味道。',q:'加熱到沸騰，會看到什麼不同？',o:['純水的溫度停住，食鹽水的繼續升高','兩杯的溫度都停住','純水不會沸騰'],a:0},
 cues:[
 {k:'p',d:12,t:'純水加熱到 100 度就沸騰。沸騰的時候一直加熱，溫度也停住不動。',b:'純物質有固定的沸點|H|純水：停在 **100 °C**'},
 {k:'s',d:12,t:'食鹽水沸騰的時候，水一直跑掉，剩下的愈來愈鹹，溫度慢慢升高。沒有固定的沸點，就是混合物。',b:'混合物：沸點**不固定**'},
 {k:'cl',d:13,clr:1,t:'純物質再分成兩種。氧只有一種原子，是元素。二氧化碳由碳和氧照固定的比例結合，是化合物。',b:'元素和化合物|H|元素：不能再分解；化合物：可以再**分解**'},
 {k:'mix',d:11,t:'空氣裡有氮，也有氧，兩種粒子混在一起，就是混合物。',b:'混合物：有**兩種以上**的粒子'}],
 tr:{init:{w:0,t:0},ctl:[{k:'w',n:'液體',min:0,max:1,step:1,u:'',f:SC('純水','食鹽水')},{k:'t',n:'加熱的時間',min:0,max:10,step:1,u:' 分'}],task:[
  {t:'任務一：讓純水剛好開始沸騰。',say:'找曲線轉彎的地方。',ok:s=>s.w===0&&s.t===4,r:'**4 分鐘**，之後溫度停在 100 °C。'},
  {t:'任務二：讓食鹽水的溫度超過 105 °C。',say:'換成食鹽水，繼續加熱。',ok:s=>s.w===1&&s.t>=7,r:'水愈少，鹽水愈濃，**溫度愈高**。'}]},
 ck:{say:'看清楚熔化的時候，溫度有沒有改變。',q:'某固體由 60 °C 開始熔化，到 72 °C 才全部變成液體。它是什麼？',o:['元素','化合物','混合物'],a:2,h:['元素有固定的熔點。','化合物也有固定的熔點。',''],r:'熔化時溫度一直改變，是**混合物**。'},
 draw({k,s}){const S=(w,t)=>so('cur',{w,t},[0,1]);if(k==='try')return S('ps'[s.w],s.t);if(k==='p')return S('p',7);if(k==='s')return S('s',9);
  if(k==='guess')return fr(150,bk_(80,40,70,84,56)+bk_(210,40,70,84,56)+T(115,146,'？','bd')+T(245,146,'？','bd'));
  if(k==='cl')return fr(170,ao_('O',70,70,15)+ao_('O',98,70,15)+ao_('O',232,70,15)+ao_('O',284,70,15)+ao_('C',258,70,15)+T(84,120,'氧','bd')+T(84,144,'元素','sm')+T(258,120,'二氧化碳','bd')+T(258,144,'化合物','sm'));
  if(k==='mix')return so('cls',{w:'c'},[0]);return fr(150,rc_(140,50,80,50,'#e8d9c0')+fi_(180,142,1)+T(180,34,'60 °C 開始熔化','bd'))}},
{id:'a2a',sec:'a2',s:'混合物的分離',title:'鹽和沙混在一起，怎麼救回來？',
 guess:{say:'食鹽和沙混在一起，顆粒差不多大。',q:'第一步要做什麼？',o:['用篩子篩','加水攪拌','直接加熱'],a:1},
 cues:[
 {k:'a',d:11,t:'加水。食鹽溶進水裡，沙不溶於水，兩個就變得不一樣了。',b:'溶不溶於水|H|第一步：**加水**，鹽溶解'},
 {k:'b',d:12,t:'過濾。濾紙擋住沙，溶在水裡的鹽粒子非常小，跟著水穿過去。',b:'第二步：**過濾**，沙留在紙上'},
 {k:'c',d:10,t:'把水蒸乾，鹽就留下來了。',b:'第三步：**蒸乾**，鹽留下來'},
 {k:'d',d:13,clr:1,t:'酒精和水，兩個都是液體，過濾沒有用。利用沸點不同，酒精 78 度先變成氣體，再冷卻收集，這叫蒸餾。',b:'沸點不一樣|H|**蒸餾**：沸點低的先出來'}],
 tr:{init:{T:60},ctl:[{k:'T',n:'瓶裡的溫度',min:60,max:100,step:2,u:' °C'}],task:[
  {t:'任務一：收集到酒精，溫度愈低愈好。',say:'剛好到酒精的沸點。',ok:s=>s.T===78,r:'**78 °C**，酒精沸騰，水還沒有。'},
  {t:'任務二：酒精跑完了，改成收集水。',say:'要到水的沸點。',ok:s=>s.T===100,r:'**100 °C**，水沸騰。'}]},
 ck:{say:'想一想，什麼東西會穿過濾紙。',q:'要把食鹽水裡的鹽拿出來，哪一個方法有用？',o:['過濾','用磁鐵吸','把水蒸乾'],a:2,h:['溶解的鹽會穿過濾紙。','食鹽不會被磁鐵吸引。',''],r:'水會蒸發，鹽不會，**蒸乾**就得到鹽。'},
 draw({k,s}){if(k==='try')return so('dst',{T:s.T},[0]);if(k==='d')return so('dst',{T:80},[0]);if(k==='guess')return fr(130,`<path d="M100 110Q180 20 260 110z" style="fill:#e8d9c0;${IK}"/>`+dt_(16,140,70,80,38,'#fff')+dt_(18,136,74,88,34,'#b98a4a').replace(/cx="/g,'cx="'));
  if(k==='check')return fr(140,bk_(130,30,100,90,60)+dt_(16,132,62,96,56,'#fff')+T(180,138,'食鹽水','bd'));return so('sep',{w:k},[0])}},
{id:'b1a',sec:'b1',s:'重量百分濃度',title:'100 g 的水加 20 g 的糖，是 20% 嗎？',
 guess:{say:'100 公克的水裡，溶解 20 公克的糖。',q:'重量百分濃度是多少？',o:['20%','大約 16.7%','25%'],a:1},
 cues:[
 {k:'20,100',d:13,t:'百分濃度，是整杯溶液裡，糖占了多少。整杯是 120 公克，20 除以 120，大約 16.7%。',b:'三種量法|H|$$P=\\frac{m}{m+W}\\times 100$$'},
 {k:'25,100',d:11,t:'要在 100 公克的水裡配成 20%，糖要 25 公克。25 除以 125，剛好 20%。',b:'分母是**整杯溶液**'},
 {k:'ppm',d:13,clr:1,t:'很稀的溶液用 ppm。1 公升的水大約 1000 公克，裡面有 1 毫克的溶質，就是百萬分之一，1 ppm。',b:'1 公升水裡有 1 mg：**1 ppm**'}],
 tr:{init:{m:0,W:100},ctl:[{k:'m',n:'糖的質量 m',min:0,max:100,step:5,u:' g'},{k:'W',n:'水的質量 W',min:50,max:300,step:10,u:' g'}],task:[
  {t:'任務一：配成 200 g、25% 的糖水。',say:'先算需要多少糖。',ok:s=>s.m===50&&s.W===150,r:'糖 $200\\times 0.25=50$ g，水 **150 g**。'},
  {t:'任務二：糖不變，加水變成 20%。',say:'溶液的總質量要變成多少？',ok:s=>s.m===50&&s.W===200,r:'$\\frac{50}{0.20}=250$ g，水要 **200 g**。'}]},
 ck:{say:'先算糖有多少。',q:'30% 的糖水 50 g，裡面有多少糖？',o:['15 g','30 g','1.5 g'],a:0,h:['','那是 100 g 溶液裡的糖。','再算一次 0.3 乘以 50。'],r:'$50\\times 0.30=$ **15 g**。'},
 draw({k,s}){const S=(m,W)=>so('con',{m,W},[0,1]);if(k==='try')return S(s.m,s.W);if(k==='guess')return fr(150,bk_(180,30,110,96,70)+rc_(50,86,50,40,'#d98a2b')+T(75,146,'糖 20 g','bd')+T(235,146,'水 100 g','bd')+arr(110,60,164,60,'v'));
  if(k==='ppm')return fr(150,bk_(120,20,120,106,90)+cr_(180,90,4,'#d6382c')+T(180,146,'1 公升的水，1 mg 的溶質','bd'));if(k==='check')return fr(140,bk_(130,30,100,86,50,'#c7b48c')+T(180,136,'30%，50 g','bd'));return S(...k.split(',').map(Number))}},
{id:'b1b',sec:'b1',s:'稀釋',title:'加水以後，糖去哪裡了？',
 guess:{say:'100 公克、30% 的糖水，再加 200 公克的水。',q:'濃度變成多少？',o:['15%','10%','30%'],a:1},
 cues:[
 {k:'0',d:10,t:'30% 的糖水 100 公克，裡面有 30 公克的糖。',b:'稀釋：溶質不變|H|溶質 ＝ 溶液 × 濃度'},
 {k:'mv',d:12,t:'加水以後，點的數目沒有變，只是變得比較稀。糖還是 30 公克。',b:'加水：溶質**不變**'},
 {k:'200',d:11,t:'溶液變成 300 公克。30 除以 300，是 10%。溶液變成 3 倍，濃度就變成三分之一。',b:'溶液 3 倍，濃度**三分之一**'}],
 tr:{init:{W:0},ctl:[{k:'W',n:'加進去的水',min:0,max:500,step:50,u:' g'}],task:[
  {t:'任務一：把濃度變成 20%。',say:'溶液要變成幾公克？',ok:s=>s.W===50,r:'$\\frac{30}{0.20}=150$ g，加 **50 g** 的水。'},
  {t:'任務二：把濃度變成 5%。',say:'濃度是六分之一。',ok:s=>s.W===500,r:'溶液要 6 倍，600 g，加 **500 g** 的水。'}]},
 ck:{say:'分別算出兩杯的糖。',q:'10% 的糖水 100 g，和 40% 的糖水 200 g 混合，濃度是多少？',o:['25%','30%','50%'],a:1,h:['兩杯的質量不同，不能直接平均。','','不會比原來的 40% 還濃。'],r:'糖 $10+80=90$ g，$\\frac{90}{300}$ 是 **30%**。'},
 draw({k,u,s}){const S=W=>so('dil',{W},[0,1,2]);if(k==='try')return S(s.W);if(k==='mv')return S(go5(u,0,200,10,6));if(k==='guess')return fr(150,bk_(180,24,130,102,34,'#c7b48c')+bk_(40,60,80,66,50)+T(80,146,'水 200 g','bd')+T(245,146,'30%，100 g','bd')+arr(128,50,172,50,'v'));
  if(k==='check')return fr(150,bk_(50,60,80,66,30,'#b9c6c0')+bk_(200,40,110,86,46,'#c9a86a')+T(90,146,'10%，100 g','bd')+T(255,146,'40%，200 g','bd'));return S(+k)}});
LS.push(
{id:'b2a',sec:'b2',s:'溶解度',title:'熱水冷了，糖為什麼跑出來？',
 guess:{say:'60 度的水 100 公克，溶解 80 公克的硝酸鉀，看起來很清澈。',q:'慢慢冷卻到 20 度，會怎樣？',o:['還是很清澈','有白色的固體沉下來','水變多'],a:1},
 cues:[
 {k:'60,80',d:13,t:'綠線是溶解的上限，叫溶解度。60 度的上限是 110 公克，放進 80 公克，在線的下方，全部溶解。',b:'飽和|H|到達上限：**飽和溶液**'},
 {k:'mv',d:13,t:'溫度降低，紅點往左移動。碰到綠線的時候，剛好飽和，再冷就溶不下去了。',b:'溫度會改變上限|H|固體：溫度愈低，溶解度**愈小**'},
 {k:'20,80',d:12,t:'20 度只能溶解 32 公克，多出來的 48 公克，就變成固體沉在杯底。',b:'$80-32=48$ g **析出**'},
 {k:'gas',d:12,clr:1,t:'氣體相反。溫度愈高，溶解度愈小，所以溫的汽水氣跑得快。',b:'氣體：溫度愈高，溶解度**愈小**'}],
 tr:{init:{T:20,m:20},ctl:[{k:'T',n:'溫度',min:0,max:80,step:5,u:' °C'},{k:'m',n:'放進的硝酸鉀',min:10,max:150,step:10,u:' g'}],task:[
  {t:'任務一：放進 100 g，用最低的溫度讓它全部溶解。',say:'讓紅點剛好在綠線的下方。',ok:s=>s.m===100&&s.T===60,r:'55 °C 還差一點，要到 **60 °C**，上限 110 g。'},
  {t:'任務二：一樣放進 100 g，降溫讓沉澱超過 80 g。',say:'溶解的要少於 20 g。',ok:s=>s.m===100&&s.T<=5,r:'接近 **0 °C**，只剩下大約 13～17 g 溶在水裡。'}]},
 ck:{say:'飽和的意思，是到達上限。',q:'飽和溶液，一定很濃嗎？',o:['一定','不一定，要看溶解度有多大','飽和溶液一定是 100%'],a:1,h:['石灰水飽和了還是很稀。','','還有水在裡面。'],r:'**不一定**。溶解度很小的東西，飽和了還是很稀。'},
 draw({k,u,s}){const S=(T,m)=>so('cuv',{T,m},[0,2]);if(k==='try')return S(s.T,s.m);if(k==='mv')return S(go5(u,60,20,-1,8),80);
  if(k==='guess')return fr(150,bk_(120,24,110,100,76,'#9fbfd3')+T(175,144,'60 °C 冷卻到 20 °C','bd'));if(k==='gas')return fr(160,[[90,'冰的',4],[230,'溫的',14]].map(([x,t,n])=>bk_(x-40,30,80,96,72,'#b5763a')+dt_(n,x-38,56,76,68,'#fff',3.6)+T(x,150,t,'bd')).join(''));
  if(k==='check')return fr(150,bk_(120,24,110,100,76,'#dfeaf0')+dt_(8,122,112,106,14,'#fff')+T(175,144,'澄清石灰水','bd'));return S(...k.split(',').map(Number))}},
{id:'c1a',sec:'c1',s:'空氣的成分',title:'生鏽的鐵，可以量出氧氣',
 guess:{say:'溼的鋼絲絨塞在試管裡，倒插進水中，放一個星期。',q:'試管裡的水面會怎樣？',o:['升到最頂端','升高一點，就停住了','完全不動'],a:1},
 cues:[
 {k:'mv',d:13,t:'鐵生鏽，會用掉空氣裡的氧。氣體變少，水就被壓進來，水面上升。',b:'量出氧氣有多少|H|生鏽用掉**氧**'},
 {k:'7',d:12,t:'水面升到大約五分之一就停住。因為氧用完了，不是鐵用完了。',b:'氧大約占**五分之一**'},
 {k:'pie',d:13,clr:1,t:'剩下的幾乎都是氮。乾燥的空氣，依照體積，氮 78%，氧 21%，氬大約 1%，二氧化碳只有 0.04%。',b:'誰最多|H|氮 **78%**，氧 **21%**'}],
 tr:{init:{d:0},ctl:[{k:'d',n:'放置的天數',min:0,max:7,step:1,u:' 天'}],task:[
  {t:'任務一：找出氧剩下不到一半的第一天。',say:'看圖下方，氧剩下多少。',ok:s=>s.d===1,r:'第 **1 天**就用掉一半以上。氧最多的時候，反應最快。'},
  {t:'任務二：等到水面幾乎不再上升。',say:'往後面幾天看。',ok:s=>s.d>=6,r:'停在大約 **21%**，再等也不會更高。'}]},
 ck:{say:'想一想，是誰先用完。',q:'鋼絲絨放 2 倍，最後的水面會怎樣？',o:['高 2 倍','一樣高','低一半'],a:1,h:['氧並沒有變多。','','鐵變多，不會讓氧用得比較少。'],r:'氧用完就停了，**一樣高**，只是比較快到。'},
 draw({k,u,s}){const S=d=>so('o2',{d},[0,1]);if(k==='try')return S(s.d);if(k==='mv')return S(go5(u,0,5,.5,8));if(k==='pie'){let a=-90;const P=(r,t)=>[180+72*Math.cos(t*Math.PI/180),88+72*Math.sin(t*Math.PI/180)].map(v=>+v.toFixed(1)).join(' ');return fr(180,[[78,'#8fb4d9'],[21,'#e88a7d'],[1,'#ffc72f']].map(([p,c])=>{const b=a+p*3.6,g=`<path d="M180 88L${P(72,a)}A72 72 0 ${p>50?1:0} 1 ${P(72,b)}z" style="fill:${c};${IK2}"/>`;a=b;return g}).join('')+`<g style="--ink:#17303f;--card:#8fb4d9">${T(206,116,'氮 78%','bd')}</g>`+T(96,52,'氧 21%','bd','end')+T(190,10,'','sm')+T(262,24,'氬等 1%','sm','start'))}
  if(k==='guess')return S(0);if(k==='check')return fr(160,[[110,1],[250,2]].map(([x,n])=>rc_(x-24,20,48,110,'none')+[...Array(n*8)].map((_,i)=>`<path d="M${(x-18+rn_(i,1)*20).toFixed(1)} ${(28+rn_(i,2)*22*n).toFixed(1)}q8 ${((rn_(i,3)-.5)*20).toFixed(1)} 15 2" style="fill:none;stroke:#7d8f9b;stroke-width:2.5"/>`).join('')+T(x,152,n+' 份鋼絲絨','bd')).join(''));return S(+k)}},
{id:'c2a',sec:'c2',s:'收集與檢驗氣體',title:'看不見的氣體，怎麼裝進瓶子？',
 guess:{say:'要收集一瓶氨。氨非常容易溶於水，又比空氣輕。',q:'瓶口要朝哪裡？',o:['朝上','朝下','放在水裡'],a:1},
 cues:[
 {k:'o',d:12,t:'氧不太溶於水。瓶子先裝滿水，氧進去，把水趕出來，這叫排水集氣法，收到的氣體最純。',b:'收集|H|不太溶於水：**排水集氣法**'},
 {k:'c',d:12,t:'比空氣重的氣體，會沉在瓶底，瓶口朝上，叫向上排氣法，例如二氧化碳。',b:'比空氣重：**瓶口朝上**'},
 {k:'n',d:11,t:'溶於水、又比空氣輕的，例如氨，瓶口要朝下，叫向下排氣法。',b:'溶於水又輕：**瓶口朝下**'},
 {k:'ts',d:13,clr:1,t:'怎麼確定收集到什麼？氧會讓線香燒得更旺。二氧化碳會讓澄清石灰水變成白色混濁。',b:'檢驗|H|氧：線香更旺；二氧化碳：**石灰水混濁**'}],
 tr:{init:{g:0,m:0},ctl:[{k:'g',n:'要收集的氣體',min:0,max:2,step:1,u:'',f:SC('氧','二氧化碳','氨')},{k:'m',n:'方法',min:0,max:3,step:1,u:'',f:SC('還沒選','排水集氣','瓶口朝上','瓶口朝下')}],task:[
  {t:'任務一：收集一瓶最純的氧。',say:'氧不太溶於水。',ok:s=>s.g===0&&s.m===1,r:'**排水集氣法**，瓶子裡沒有混到空氣。'},
  {t:'任務二：收集一瓶氨。',say:'溶於水，又比空氣輕。',ok:s=>s.g===2&&s.m===3,r:'**向下排氣法**，瓶口朝下，氨停在上面。'}]},
 ck:{say:'氮和二氧化碳，都會讓線香熄滅。',q:'要確定是二氧化碳，應該用什麼？',o:['點燃的線香','澄清石灰水','聞味道'],a:1,h:['氮也會讓線香熄滅。','','二氧化碳沒有味道。'],r:'只有二氧化碳會讓**澄清石灰水**變混濁。'},
 draw({k,s}){const G=['o','c','n'];if(k==='try'){if(!s.m)return fr(216,rc_(142,60,76,120,'none')+T(180,206,['氧','二氧化碳','氨'][s.g]+'，選一個方法','bd'));const r=so('col',{w:G[s.m-1]});const ok=[[1],[1,2],[3]][s.g].includes(s.m);return fr(216,G[s.m-1]===G[s.g]?r.svg:s.m===1?rc_(142,40,76,140,WT)+T(180,206,s.g===2?'全部溶在水裡，收不到':'排水集氣','bd'):rc_(142,40,76,140,'none')+T(180,206,s.g===1&&s.m===3?'太重，由瓶口掉出去':s.g===2&&s.m===2?'太輕，由瓶口跑掉':s.g===0?'可以，但是會混到空氣':'','bd'),ok?'收集得到':s.g===0&&s.m===2?'不夠純':'收集不到')}
  if(k==='guess')return fr(150,rc_(60,30,54,90,'none')+rc_(153,30,54,90,'none')+rc_(246,30,54,90,'none')+ln_(62,30,112,30,'stroke:var(--card);stroke-width:5')+ln_(155,120,205,120,'stroke:var(--card);stroke-width:5')+rc_(232,96,82,40,WT)+T(87,144,'朝上','bd')+T(180,144,'朝下','bd')+T(334,112,'水','bd'));
  if(k==='ts')return fr(180,rc_(60,40,70,100,'none')+ln_(95,20,95,80,'stroke:#c98a3c;stroke-width:5')+fi_(95,92,.9)+T(95,166,'氧：更旺','bd')+rc_(230,40,70,100,'none')+rc_(232,90,66,48,'#f2f4f5','stroke:none')+T(265,166,'石灰水：混濁','bd'));
  if(k==='check')return fr(150,rc_(100,20,64,104,'none')+T(132,78,'？','bd')+tt_(220,20,40,104,56)+T(240,144,'石灰水','bd'));return so('col',{w:k},[0,1])}});
const GO={"a1a":[[[1,4]],[[0,1],[1,8]]],"a2a":[[[0,78]],[[0,100]]],"b1a":[[[0,50],[1,150]],[[1,200]]],"b1b":[[[0,50]],[[0,500]]],"b2a":[[[0,60],[1,100]],[[0,0]]],"c1a":[[[0,1]],[[0,7]]],"c2a":[[[1,1]],[[0,2],[1,3]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'mx',book:'index.html',secs:{"a1":{"no":"一","t":"沸點不變的才是純的","p":"1-1 物質的分類","hue":{"m":"v","V":"x","C":"a","M":"a"}},"a2":{"no":"二","t":"找出不一樣的地方","p":"1-1 物質的分類","hue":{"m":"v","V":"x","C":"a","M":"a"}},"b1":{"no":"一","t":"有多濃，用數字說","p":"1-2 水溶液","hue":{"m":"v","V":"x","C":"a","M":"a"}},"b2":{"no":"二","t":"溶不下去的那條線","p":"1-2 水溶液","hue":{"m":"v","V":"x","C":"a","M":"a"}},"c1":{"no":"一","t":"看不見的混合物","p":"1-3 空氣","hue":{"m":"v","V":"x","C":"a","M":"a"}},"c2":{"no":"二","t":"製造、收集、檢驗","p":"1-3 空氣","hue":{"m":"v","V":"x","C":"a","M":"a"}}},lessons:LS});
