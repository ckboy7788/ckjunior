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
// 有機化合物「老師來教你」共用的畫圖工具：圖優先用講義的 sims-oc.js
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
// 大字、離子圓、曲線
const xm_=(x,y,t,z=20,c='var(--ink)')=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-weight:700;font-size:${z}px">${t}</text>`,io_=(x,y,t,c,r=14)=>cr_(x,y,r,c,'stroke:#17303f;stroke-width:1.3')+`<text x="${x}" y="${(y+r*.34).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:${(r*(t.length>3?.72:.9)).toFixed(1)}px">${t}</text>`,cv_=(f,a,b,X,Y,st='stroke:#0b5fa5;stroke-width:3')=>`<path d="M${[...Array(61)].map((_,i)=>{const v=a+(b-a)*i/60;return X(v).toFixed(1)+' '+Y(f(v)).toFixed(1)}).join('L')}" style="fill:none;${st}"/>`;
const bx3_=(t,w=100)=>fr(120,t.map((a,i)=>bo_(180-t.length*(w+12)/2+6+i*(w+12),32,w,54,a[0],a[2]||'',a[1])).join(''));
LS.push(
{id:'a1a',sec:'a1',s:'有機與乾餾',title:'把竹筷關起來加熱',
 guess:{say:'把竹筷放在試管裡，隔絕空氣加熱。',q:'會看到什麼？',o:['燒成白色的灰','變成黑色的木炭','什麼都沒變'],a:1},
 cues:[
 {k:'1',d:11,t:'隔絕空氣，所以不會燒起來。竹筷開始分解，這叫乾餾。',b:'怎麼檢查有沒有碳|H|隔絕空氣加熱：**乾餾**'},
 {k:'3',d:12,t:'跑出來的氣體可以點燃，液體分成兩層，上面是酸性的醋液，下面是焦油。',b:'氣體可以燒；液體有**醋液**和焦油'},
 {k:'4',d:10,t:'剩下黑色的木炭，主要是碳。表示竹筷裡有碳。',b:'固體：**碳**'},
 {k:'ex',d:14,clr:1,t:'含碳的化合物，叫有機化合物。但是二氧化碳、一氧化碳、碳酸鹽、氰化物例外，算無機。',b:'原本以為只有生物做得出來|H|例外：CO、CO₂、**碳酸鹽**、氰化物'}],
 tr:{init:{w:0},ctl:[{k:'w',n:'物質',min:0,max:5,step:1,u:'',f:SC('食鹽','乾冰','大理石','蔗糖','鐵','氨')}],task:[
  {t:'任務一：找出有機化合物。',say:'含碳，而且不是那四種例外。',ok:s=>s.w===3,r:'**蔗糖** C₁₂H₂₂O₁₁，加熱會變黑。'},
  {t:'任務二：找出含有碳酸根的無機物。',say:'鐘乳石也是這種成分。',ok:s=>s.w===2,r:'**大理石**的成分是 CaCO₃，是碳酸鹽。'}]},
 ck:{say:'尿素是第一個由無機物做出來的有機物。',q:'尿素 CO(NH₂)₂ 由人工合成，它是有機化合物嗎？',o:['不是，要由生物製造','是，含碳就算','不是，它有氮'],a:1,h:['這是以前的定義。','','有氮沒有關係。'],r:'現在的定義只看**含不含碳**。'},
 draw({k,s}){const S=t=>so('dry',{t},[0]);if(k==='try'){const a=[['食鹽','NaCl'],['乾冰','CO₂'],['大理石','CaCO₃'],['蔗糖','C₁₂H₂₂O₁₁'],['鐵','Fe'],['氨','NH₃']][s.w];return fr(130,bo_(110,24,140,74,a[0],a[1],'#f4efe2'),/C(?!l|a)/.test(a[1])?'含有碳，再看看是不是例外':'不含碳')}
  if(k==='guess')return S(0);if(k==='ex')return fr(140,['CO','CO₂','CaCO₃','KCN'].map((t,i)=>bo_(12+i*86,40,78,52,t,'','#d9e0e4')).join('')+T(180,122,'含碳，但是算無機','bd'));if(k==='check')return bx3_([['尿素','#fff','CO(NH₂)₂']],140);return S(+k)}},
{id:'a2a',sec:'a2',s:'烴',title:'瓦斯和汽油是一家人',
 guess:{say:'甲烷有 1 個碳，辛烷有 8 個碳。',q:'哪一個的沸點比較高？',o:['甲烷','辛烷','一樣'],a:1},
 cues:[
 {k:'1',d:11,t:'甲烷有 1 個碳、4 個氫，是天然氣的主要成分。',b:'只有碳和氫|H|烴：只有 **C 和 H**'},
 {k:'3',d:12,t:'3 個碳是丙烷，有 8 個氫。氫的數目是碳的 2 倍再加 2。',b:'烷：$\\text{C}_n\\text{H}_{2n+2}$'},
 {k:'up',d:12,t:'碳愈多，分子互相吸引愈強，沸點愈高。5 個碳以上，室溫就是液體。',b:'碳愈多，**沸點愈高**'},
 {k:'tw',d:14,clr:1,t:'石油就是靠沸點分開的。沸點低的跑到分餾塔上面，沸點高的留在下面，變成瀝青。',b:'石油怎麼分開|H|沸點低的：到**上面**'}],
 tr:{init:{c:1,h:2},ctl:[{k:'c',n:'碳',min:1,max:8,step:1,u:' 個'},{k:'h',n:'氫',min:2,max:20,step:2,u:' 個'}],task:[
  {t:'任務一：做出戊烷。',say:'戊是第 5 個。',ok:s=>s.c===5&&s.h===12,r:'$2\\times 5+2=12$，**C₅H₁₂**。'},
  {t:'任務二：做出有 18 個氫的烷。',say:'反過來算，先減 2。',ok:s=>s.c===8&&s.h===18,r:'$\\frac{18-2}{2}=8$，是**辛烷** C₈H₁₈。'}]},
 ck:{say:'比較分子量，空氣大約是 29。',q:'丙烷漏氣時，會往哪裡跑？',o:['天花板','地面附近','平均散開不動'],a:1,h:['比空氣輕的才會。','','還是有輕重的差別。'],r:'丙烷 44，比空氣重，積在**地面附近**。'},
 draw({k,u,s}){const S=n=>so('alk',{n},[0,1]);if(k==='try'){const f=x=>x>1?String(x).split('').map(d=>'₀₁₂₃₄₅₆₇₈₉'[d]).join(''):'',m=2*s.c+2;return fr(150,[...Array(s.c)].map((_,i)=>ao_('C',28+i*38,34,14)).join('')+[...Array(s.h)].map((_,i)=>ao_('H',28+(i%10)*32,76+Math.floor(i/10)*30,10)).join(''),s.h===m?`<b>${'甲乙丙丁戊己庚辛'[s.c-1]}烷 C${f(s.c)}H${f(s.h)}</b>`:s.h<m?'氫不夠，還有空位':'氫太多，接不上去')}
  if(k==='guess')return fr(130,ao_('C',50,60,16)+[0,1,2,3,4,5,6,7].map(i=>ao_('C',130+i*28,60,14)).join('')+T(50,110,'甲烷','bd')+T(228,110,'辛烷','bd'));
  if(k==='tw')return fr(190,rc_(120,14,80,166,'#c9d3dc')+[['石油氣','#fff6d8'],['汽油','#ffe08a'],['煤油','#ffc72f'],['柴油','#d9a35c'],['瀝青','#4a3524']].map(([t,c],i)=>rc_(124,18+i*32,72,28,c)+arr(202,32+i*32,228,32+i*32,'v')+T(236,38+i*32,t,'bd','start')).join('')+T(60,40,'沸點低','sm')+T(60,166,'沸點高','sm'));
  if(k==='check')return fr(130,rc_(150,30,60,76,'#d6382c')+rc_(166,16,28,14,'#8a97a0')+ln_(30,106,330,106));return S(k==='up'?go5(u,3,10,1,8):+k)}},
{id:'b1a',sec:'b1',s:'醇與有機酸',title:'有 OH，卻不是鹼',
 guess:{say:'氫氧化鈉是 NaOH，酒精是 C₂H₅OH，都有 OH。',q:'酒精的水溶液是鹼性嗎？',o:['是，因為有 OH','不是，是中性'],a:1},
 cues:[
 {k:'0',d:10,t:'這是乙烷，全部接滿氫。它不溶於水。',b:'換一個原子團，性質就變|H|接 H：烷'},
 {k:'1',d:13,t:'把一個氫換成 OH，變成乙醇。這個 OH 不會掉下來變成離子，所以是中性，也不導電。',b:'接 OH：**醇**，中性'},
 {k:'2',d:12,t:'換成 COOH，就是有機酸，會放出氫離子，變成酸性。',b:'接 COOH：**有機酸**，酸性'},
 {k:'fe',d:13,clr:1,t:'葡萄糖被酵母菌發酵，變成酒精和二氧化碳。酒再被氧化，就變成醋。',b:'酒怎麼來，醋怎麼來|H|葡萄糖 → **酒精** → 醋酸'}],
 tr:{init:{g:90,m:0},ctl:[{k:'g',n:'葡萄糖',min:90,max:360,step:90,u:' g'},{k:'m',n:'預測產生的酒精',min:0,max:184,step:46,u:' g'}],task:[
  {t:'任務一：葡萄糖 180 g 完全發酵，會產生多少酒精？',say:'180 公克是 1 莫耳，產生 2 莫耳的酒精。',ok:s=>s.g===180&&s.m===92,r:'$2\\times 46=92$ g。'},
  {t:'任務二：要產生 184 g 的酒精，需要多少葡萄糖？',say:'酒精變成 2 倍。',ok:s=>s.g===360&&s.m===184,r:'酒精 4 mol，葡萄糖 2 mol，$2\\times 180=360$ g。'}]},
 ck:{say:'想一想，哪一種溶在水裡會有離子。',q:'酒精和醋酸的水溶液，哪一個會導電？',o:['酒精','醋酸','兩個都會'],a:1,h:['酒精不會解離。','','酒精不會解離。'],r:'**醋酸**會解離出 H⁺ 和醋酸根。'},
 draw({k,s}){const S=w=>so('fgp',{w},[0,1]);if(k==='try'){const r=s.g/180*92;return fr(140,T(16,46,'葡萄糖','bd','start')+rc_(90,28,s.g*.68,26,'#ffe08a')+T(16,102,'預測的酒精','bd','start')+rc_(110,84,s.m*1.3,26,'#cfe6f5'),s.m===r?'<b>剛好</b>':s.m<r?'預測得太少':'預測得太多')}
  if(k==='guess')return bx3_([['NaOH','#e3edf4','氫氧化鈉'],['C₂H₅OH','#e3edf4','酒精']],130);if(k==='fe')return fr(130,[['葡萄糖','#ffe08a'],['酒精','#cfe6f5'],['醋酸','#f8c9b0']].map((a,i)=>bo_(12+i*122,46,92,52,a[0],'',a[1])+(i<2?arr(106+i*122,72,130+i*122,72,'v')+T(118+i*122,36,['發酵','氧化'][i],'sm'):'')).join(''));if(k==='check')return bx3_([['酒精','#cfe6f5'],['醋酸','#f8c9b0']],120);return S(+k)}},
{id:'b2a',sec:'b2',s:'酯化',title:'做出香蕉的味道',
 guess:{say:'把醋酸和酒精混合，加一點濃硫酸，隔水加熱。',q:'會聞到什麼？',o:['更酸的味道','水果的香味','沒有味道'],a:1},
 cues:[
 {k:'mv',d:13,t:'酸拿出 OH，醇拿出 H，合成一個水分子。',b:'醇加上酸|H|酸的 OH ＋ 醇的 H → **水**'},
 {k:'3',d:12,t:'剩下的兩段接起來，就是酯，有水果的香味。濃硫酸是催化劑，也會吸水。',b:'剩下的接起來：**酯**'},
 {k:'nm',d:13,clr:1,t:'名字怎麼唸？酸在前，醇在後，把醇改成酯。乙酸加甲醇，就是乙酸甲酯。',b:'名字怎麼唸|H|**酸在前，醇在後**'},
 {k:'wt',d:12,t:'要用隔水加熱，因為醇和酯的蒸氣，碰到火會起火。',b:'隔水加熱，避免**起火**'}],
 tr:{init:{a:0,b:0},ctl:[{k:'a',n:'酸',min:0,max:3,step:1,u:'',f:SC('甲酸','乙酸','丙酸','丁酸')},{k:'b',n:'醇',min:0,max:4,step:1,u:'',f:SC('甲醇','乙醇','丙醇','丁醇','戊醇')}],task:[
  {t:'任務一：做出「乙酸戊酯」，香蕉的味道。',say:'酸在前，醇在後。',ok:s=>s.a===1&&s.b===4,r:'**乙酸 ＋ 戊醇** → 乙酸戊酯 ＋ 水。'},
  {t:'任務二：做出「丁酸乙酯」，鳳梨的味道。',say:'前面是丁酸。',ok:s=>s.a===3&&s.b===1,r:'**丁酸 ＋ 乙醇** → 丁酸乙酯 ＋ 水。'}]},
 ck:{say:'酯和水的關係，跟油很像。',q:'反應完倒進水裡，乙酸乙酯會在哪裡？',o:['浮在水面上','沉在水底','完全溶解'],a:0,h:['','酯比水輕。','酯不太溶於水。'],r:'不太溶於水，又比較輕，**浮在上面**。'},
 draw({k,u,s}){if(k==='try'){const A='甲乙丙丁戊';return fr(130,bo_(20,40,100,50,A[s.a]+'酸','','#f8c9b0')+T(140,70,'＋','bd')+bo_(160,40,100,50,A[s.b]+'醇','','#cfe6f5')+arr(270,65,340,65,'v'),`產物：<b>${A[s.a]}酸${A[s.b]}酯</b> ＋ 水`)}
  if(k==='guess'||k==='wt')return fr(170,bk_(110,60,140,90,66)+tt_(162,14,36,122,50,'#f3e2b0')+fi_(180,168,.6)+T(270,110,k==='wt'?'熱水':'','bd','start'));if(k==='nm')return fr(120,bo_(12,34,80,50,'乙酸','','#f8c9b0')+T(108,64,'＋','bd')+bo_(124,34,80,50,'甲醇','','#cfe6f5')+arr(210,59,236,59,'v')+bo_(242,34,108,50,'乙酸甲酯','','#ffe08a'));
  if(k==='check')return fr(150,tt_(152,14,56,124,90)+rc_(154,48,52,22,'#ffe08a','stroke:none')+T(230,64,'？','bd','start')+T(230,108,'？','bd','start'));return so('est',{t:k==='mv'?go5(u,0,2,1,6):+k},[2])}},
{id:'c1a',sec:'c1',s:'聚合物',title:'為什麼鍋把不會融化？',
 guess:{say:'塑膠袋碰到熱鍋就融化，鍋子的把手也是塑膠，卻不會。',q:'最主要的差別是什麼？',o:['顏色不同','分子連接的方法不同','厚度不同'],a:1},
 cues:[
 {k:'mo',d:12,t:'很多個小分子，一個接一個，變成很長的鏈，叫聚合物。小分子叫單體。',b:'小分子手牽手|H|單體 → **聚合物**'},
 {k:'l',d:12,t:'鏈和鏈之間沒有接起來。加熱以後會滑動，變軟，可以重新塑形。',b:'能不能重新熔化|H|鏈狀：**熱塑性**'},
 {k:'n',d:12,t:'網狀的，鏈和鏈之間也接在一起。加熱不會軟化，適合做鍋把。',b:'網狀：**熱固性**'},
 {k:'cl',d:13,clr:1,t:'衣服也是聚合物。棉花是纖維素，燒起來像紙。羊毛和蠶絲是蛋白質，像燒頭髮。',b:'衣服的材料|H|棉：纖維素；羊毛、蠶絲：**蛋白質**'}],
 tr:{init:{w:0},ctl:[{k:'w',n:'材料',min:0,max:4,step:1,u:'',f:SC('棉花','寶特瓶','電木插座','蠶絲','澱粉')}],task:[
  {t:'任務一：找出網狀結構的材料。',say:'加熱也不會軟化的。',ok:s=>s.w===2,r:'**電木**是熱固性。'},
  {t:'任務二：找出由胺基酸組成的材料。',say:'它是蛋白質。',ok:s=>s.w===3,r:'**蠶絲**是蛋白質，單體是胺基酸。'}]},
 ck:{say:'回收再製，要先熔化。',q:'哪一種塑膠可以熔化後重新塑形？',o:['熱固性','熱塑性','兩種都可以'],a:1,h:['網狀的不會軟化。','','網狀的不會軟化。'],r:'**熱塑性**，例如寶特瓶。'},
 draw({k,u,s}){if(k==='try'){const a=[['棉花','葡萄糖','天然','#fff'],['寶特瓶','兩種小分子','合成，鏈狀','#cfe6f5'],['電木插座','兩種小分子','合成，網狀','#c98a5a'],['蠶絲','胺基酸','天然','#ffe9a8'],['澱粉','葡萄糖','天然','#f8efd8']][s.w];return fr(120,bo_(100,26,160,64,a[0],a[2],a[3]),'單體：<b>'+a[1]+'</b>')}
  if(k==='guess')return fr(140,`<path d="M60 40l10 16h50l10 -16l8 72h-86z" style="fill:#e8f3f8;stroke:var(--ink);stroke-width:2.5"/><path d="M210 60H290V96Q290 108 278 108H222Q210 108 210 96z" style="fill:#8a97a0;stroke:var(--ink);stroke-width:2.5"/>`+rc_(290,66,54,14,'#2b3238')+T(95,132,'塑膠袋','bd')+T(270,132,'鍋把','bd'));
  if(k==='mo')return fr(130,[0,1,2].map(i=>bo_(24+i*40,16,30,24,'','','#8fc7e8')).join('')+T(180,34,'單體','bd','start')+arr(180,48,180,72,'v')+ln_(30,96,330,96,'stroke:var(--ink);stroke-width:4')+[...Array(8)].map((_,i)=>rc_(26+i*39,84,30,24,'#8fc7e8')).join(''));
  if(k==='cl')return bx3_([['棉花','#fff','像燒紙'],['羊毛','#ffe9a8','像燒頭髮'],['耐綸','#cfe6f5','熔成球']]);if(k==='check')return bx3_([['熱固性','#c98a5a'],['熱塑性','#cfe6f5']],120);return so('ply',{w:k,T:go5(u,0,3,1,7)},[0,1])}},
{id:'c2a',sec:'c2',s:'肥皂',title:'一頭愛水，一頭愛油',
 guess:{say:'碗上的油，用水沖不掉，加了洗碗精就可以。',q:'洗碗精做了什麼？',o:['把油變成水','把油拉進水裡','把油燒掉'],a:1},
 cues:[
 {k:'mk',d:12,t:'油脂加上氫氧化鈉，加熱以後變成肥皂和甘油，這叫皂化。',b:'用油做出肥皂|H|油脂 ＋ NaOH → **肥皂 ＋ 甘油**'},
 {k:'1',d:12,t:'藍色的一端喜歡水，長長的尾巴喜歡油。尾巴會插進油裡。',b:'為什麼能去油|H|親油端：**插進油裡**'},
 {k:'2',d:12,t:'很多肥皂分子把油包起來，親水端朝外，油就可以散在水裡。這叫乳化。',b:'親水端：**朝外**'},
 {k:'3',d:10,t:'用水一沖，就帶走了。',b:'包起來，再**沖走**'}],
 tr:{init:{o:0,n:0},ctl:[{k:'o',n:'朝外的是',min:0,max:1,step:1,u:'',f:SC('親油端','親水端')},{k:'n',n:'肥皂分子',min:0,max:12,step:2,u:' 個'}],task:[
  {t:'任務一：讓油滴穩定地散在水裡。',say:'外面是水，朝外的要喜歡水。至少 8 個。',ok:s=>s.o===1&&s.n>=8&&s.n<12,r:'**親水端**朝外，把油滴包住。'},
  {t:'任務二：反過來，如果外面是油、裡面是水滴，用 12 個肥皂分子包住它。',say:'外面換成油了。',ok:s=>s.o===0&&s.n===12,r:'朝外的換成**親油端**，親水端朝向裡面的水滴。'}]},
 ck:{say:'皂化以後，加入濃食鹽水。',q:'做肥皂時，加入濃食鹽水是為了什麼？',o:['讓肥皂浮出來','讓肥皂變鹹','讓反應變快'],a:0,h:['','不是為了味道。','這時反應已經完成。'],r:'這叫**鹽析**，把肥皂和甘油分開。'},
 draw({k,s}){const S=t=>so('soa',{t},[0]);if(k==='try'){const R=26,g=[...Array(s.n)].map((_,i)=>{const a=2*PI*i/Math.max(1,s.n),q=s.o?1:-1,m=R+16,X=r=>(180+Math.cos(a)*r).toFixed(1),Y=r=>(78+Math.sin(a)*r).toFixed(1);return ln_(X(m-12),Y(m-12),X(m+12),Y(m+12),'stroke:#96451a;stroke-width:3.5')+cr_(X(m+q*13),Y(m+q*13),6,'#2456c8','stroke:#17303f;stroke-width:1')}).join('');return fr(160,cr_(180,78,R,s.o?'#e0b030':'#a9d3ea')+g+T(20,150,'藍：親水端；棕：親油端','sm','start'),(s.o?'親水端':'親油端')+'朝外，'+s.n+' 個')}
  if(k==='guess')return S(0);if(k==='mk')return fr(130,[['油脂','#ffe08a'],['NaOH','#e3edf4'],['肥皂','#f6c9d6'],['甘油','#f4efe2']].map((a,i)=>bo_(8+i*90+(i>1?6:0),40,68,50,a[0],'',a[1])).join('')+T(87,70,'＋','bd')+T(273,70,'＋','bd')+arr(168,65,190,65,'v'));
  if(k==='check')return fr(150,bk_(120,20,120,100,80,'#e3edf4')+rc_(124,34,112,18,'#f6c9d6')+T(180,142,'濃食鹽水','bd'));return S(+k)}},
{id:'c3a',sec:'c3',s:'食物',title:'哪一種的熱量最高？',
 guess:{say:'醣類、蛋白質、脂質，各吃 10 公克。',q:'哪一種的熱量最多？',o:['醣類','蛋白質','脂質'],a:2},
 cues:[
 {k:'0',d:11,t:'米飯裡有澱粉，加碘液變成藍黑色。澱粉是由葡萄糖接成的。',b:'三大營養素|H|澱粉 ＋ 碘液：**藍黑色**'},
 {k:'1',d:12,t:'蛋白質由胺基酸組成，除了碳、氫、氧，還有氮。遇到熱會變性，回不去。',b:'蛋白質：多了 **N**，會變性'},
 {k:'3',d:11,t:'脂質在紙上留下透光的油漬。每公克 9 大卡，是另外兩種的 2 倍多。',b:'脂質：每克 **9** 大卡'},
 {k:'pl',d:12,clr:1,t:'所以算熱量，醣類和蛋白質乘 4，脂質乘 9，再加起來。',b:'醣、蛋白質 × 4；脂質 × 9'}],
 tr:{init:{c:10,p:0,f:0},ctl:[{k:'c',n:'醣類',min:0,max:50,step:10,u:' g'},{k:'p',n:'蛋白質',min:0,max:30,step:10,u:' g'},{k:'f',n:'脂質',min:0,max:20,step:10,u:' g'}],task:[
  {t:'任務一：醣類 30 g，蛋白質 0 g，讓總熱量是 210 大卡。',say:'醣類 120，還差 90。',ok:s=>s.c===30&&s.p===0&&s.f===10,r:'$30\\times 4+10\\times 9=210$。'},
  {t:'任務二：不要脂質，蛋白質 20 g，讓總熱量是 240 大卡。',say:'蛋白質 80，還差 160。',ok:s=>s.f===0&&s.p===20&&s.c===40,r:'$40\\times 4+20\\times 4=240$。'}]},
 ck:{say:'酒精也會讓蛋白質變性。',q:'75% 的酒精可以殺菌，主要是因為什麼？',o:['細菌的蛋白質變性','細菌被溶解','細菌喝醉了'],a:0,h:['','不是溶解。','這是玩笑話。'],r:'蛋白質**變性**，就失去功能。'},
 draw({k,s}){if(k==='try'){const e=s.c*4+s.p*4+s.f*9,z=.5;return fr(110,rc_(20,36,Math.max(.1,s.c*4*z),36,'#ffe08a')+rc_(20+s.c*4*z,36,Math.max(.1,s.p*4*z),36,'#f8c9b0')+rc_(20+(s.c+s.p)*4*z,36,Math.max(.1,s.f*9*z),36,'#e0b030')+T(20,96,'黃：醣類；粉紅：蛋白質；深黃：脂質','sm','start'),`總熱量 <b>${e} 大卡</b>`)}
  if(k==='guess')return bx3_([['醣類','#ffe08a','10 g'],['蛋白質','#f8c9b0','10 g'],['脂質','#e0b030','10 g']]);if(k==='pl')return bx3_([['醣類','#ffe08a','× 4'],['蛋白質','#f8c9b0','× 4'],['脂質','#e0b030','× 9']]);if(k==='check')return bx3_([['酒精 75%','#cfe6f5'],['細菌','#cfe8b8']],120);return so('nut',{w:+k},[0,1])}});
const GO={"a1a":[[[0,3]],[[0,2]]],"a2a":[[[0,5],[1,12]],[[0,8],[1,18]]],"b1a":[[[0,180],[1,92]],[[0,360],[1,184]]],"b2a":[[[0,1],[1,4]],[[0,3],[1,1]]],"c1a":[[[0,2]],[[0,3]]],"c2a":[[[0,1],[1,8]],[[0,0],[1,12]]],"c3a":[[[0,30],[2,10]],[[0,40],[1,20],[2,0]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'oc',book:'index.html',secs:{"a1":{"no":"一","t":"含碳的化合物","p":"8-1 碳的家族","hue":{}},"a2":{"no":"二","t":"由短到長","p":"8-1 碳的家族","hue":{}},"b1":{"no":"一","t":"酒和醋","p":"8-2 換上一小段","hue":{}},"b2":{"no":"二","t":"香味從哪裡來","p":"8-2 換上一小段","hue":{}},"c1":{"no":"一","t":"一直接下去","p":"8-3 很大的分子","hue":{}},"c2":{"no":"二","t":"兩面手法的分子","p":"8-3 很大的分子","hue":{}},"c3":{"no":"三","t":"吃進去的能量","p":"8-3 很大的分子","hue":{}}},lessons:LS});
