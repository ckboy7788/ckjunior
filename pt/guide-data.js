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
// 元素與週期表「老師來教你」共用的畫圖工具：圖優先用講義的 sims-pt.js
const dhh='stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 4';
const HB={Z:'a',r:'x'};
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
const EC={H:['#f4f6f8','#17303f'],O:['#d6382c','#fff'],C:['#4a555d','#fff'],N:['#2456c8','#fff'],Cl:['#2f9e44','#fff'],Na:['#7434ae','#fff'],S:['#e6b800','#17303f'],Fe:['#96451a','#fff'],Cu:['#c0662a','#fff'],Mg:['#b8c4cc','#17303f'],Zn:['#7d8f9b','#fff'],Ag:['#d9e0e4','#17303f'],Ca:['#e9c46a','#17303f'],K:['#a46bd0','#fff']};
const ao_=(e,x,y,r=11)=>cr_(x,y,r,EC[e][0],'stroke:#17303f;stroke-width:1.4')+`<text x="${x}" y="${(y+r*.42).toFixed(1)}" text-anchor="middle" style="fill:${EC[e][1]};font-weight:700;font-size:${(r*(e.length>1?1:1.2)).toFixed(1)}px">${e}</text>`;
LS.push(
{id:'a1a',sec:'a1',s:'金屬與非金屬',title:'會導電的，一定是金屬嗎？',
 guess:{say:'鉛筆芯是黑色的，主要由石墨做成。把它接到電路裡。',q:'燈泡會亮嗎？',o:['會亮，它可以導電','不會亮，它不是金屬','不會亮，它太細了'],a:0},
 cues:[
 {k:'0',d:12,t:'金屬有光澤，容易導電和導熱，可以拉成線、打成薄片。銅片接上去，燈泡就亮了。',b:'金屬的四個特徵|H|光澤、導電、導熱、**延展性**'},
 {k:'2',d:9,t:'非金屬大部分不導電，例如硫，敲一下就碎了。',b:'非金屬：大多不導電，容易碎'},
 {k:'1',d:12,t:'石墨是碳，是非金屬，卻可以導電。所以不能只用會不會導電來判斷。',b:'**石墨**：非金屬，但是會導電'},
 {k:'nm',d:13,clr:1,t:'元素的名字也有線索。金字旁是金屬，石字旁是固態的非金屬，氣字頭是氣體。汞是液態的金屬。',b:'名字裡有線索|H|部首：金、石、气、水'}],
 tr:{init:{w:3},ctl:[{k:'w',n:'接到電路的東西',min:0,max:3,step:1,u:'',f:SC('銅片','石墨','硫','塑膠')}],task:[
  {t:'任務一：找一種會導電的非金屬。',say:'它和鑽石是同一種元素。',ok:s=>s.w===1,r:'**石墨**，由碳組成。'},
  {t:'任務二：找一種不導電的元素。',say:'塑膠不是元素喔。',ok:s=>s.w===2,r:'**硫**，是非金屬元素。'}]},
 ck:{say:'除了導電，還可以看另一個特徵。',q:'黑色的固體會導電，敲打就碎掉。它最可能是什麼？',o:['金屬','非金屬','不能導電的塑膠'],a:1,h:['金屬有延展性，會變扁，不會碎。','','塑膠不導電。'],r:'沒有延展性，像石墨，是**非金屬**。'},
 draw({k,s}){const S=w=>so('con',{w},[0,1]);if(k==='try')return S(s.w);
  if(k==='guess')return fr(150,`<path d="M70 80H240L280 96L240 112H70z" style="fill:#e9c46a;${IK}"/><path d="M262 88L292 96L262 103z" style="fill:#4a555d"/>`+T(290,130,'石墨','bd'));
  if(k==='nm')return fr(150,[['鈉','金','#e9b48a'],['硫','石','#e9c46a'],['氯','气','#a9d8b8'],['汞','水','#d9e0e4']].map(([a,b,c],i)=>bo_(18+i*84,40,72,64,a,'部首：'+b,c)).join(''));
  if(k==='check')return fr(130,ar_([[120,80],[160,40],[196,66],[176,96]],'#4a555d')+ar_([[206,96],[222,60],[250,84],[236,104]],'#4a555d')+T(180,126,'敲一下就碎了','bd'));return S(+k)}},
{id:'a2a',sec:'a2',s:'元素的活性',title:'為什麼金子永遠那麼亮？',
 guess:{say:'把金、鐵、鎂放在空氣裡加熱。',q:'哪一種會發出強烈的白光？',o:['金','鐵','鎂'],a:2},
 cues:[
 {k:'2',d:11,t:'鎂很容易和氧反應，燃燒時發出強烈的白光，剩下白色粉末。活性大，就是容易反應。',b:'活性大，容易和別人結合|H|鎂：強烈的**白光**'},
 {k:'0',d:11,t:'鉀和鈉的活性更大，放在空氣裡很快就變暗，要泡在石油裡保存。',b:'鉀、鈉：泡在**石油**裡'},
 {k:'5',d:11,t:'金的活性很小，加熱也不反應，所以一直很亮。在自然界可以找到純的金。',b:'金：**不反應**'},
 {k:'al',d:13,clr:1,t:'鋁的活性比鐵大，為什麼不容易壞？因為它表面的氧化物很緻密，像一層塗料。鐵鏽很鬆，擋不住水和氧。',b:'鋁的氧化物**緻密**，會保護裡面'}],
 tr:{init:{i:5},ctl:[{k:'i',n:'金屬',min:0,max:5,step:1,u:'',f:SC(...'鉀鈉鎂鐵銅金')}],task:[
  {t:'任務一：找出加熱後表面變黑，但是不燃燒的金屬。',say:'電線就是用它做的。',ok:s=>s.i===4,r:'**銅**，生成黑色的氧化銅。'},
  {t:'任務二：找出這裡活性最大的金屬。',say:'往活性大的方向找。',ok:s=>s.i===0,r:'**鉀**，火焰是紫色。'}]},
 ck:{say:'反應愈快、條件愈容易，活性愈大。',q:'甲放進冷水就冒泡，乙放進熱水才冒泡，丙放進熱水也不反應。活性最大的是哪一個？',o:['甲','乙','丙'],a:0,h:['','乙要熱水才反應。','丙沒有反應，活性最小。'],r:'連冷水都會反應，**甲**的活性最大。'},
 draw({k,s}){const S=i=>so('act',{i},[0]);if(k==='try')return S(s.i);if(k==='guess')return fr(130,[['金','#ffd84d'],['鐵','#96969c'],['鎂','#d9e0e4']].map(([n,c],i)=>rc_(40+i*105,50,70,22,c)+T(75+i*105,106,n,'bd')).join(''));
  if(k==='al')return fr(180,rc_(40,70,120,60,'#d9e0e4')+rc_(40,60,120,11,'#f7fafb')+rc_(210,70,120,60,'#96969c')+[...Array(18)].map((_,i)=>cr_(214+i*6.6,64+(i%3)*3,4,'#96451a','stroke:none')).join('')+T(100,152,'鋁：緻密','bd')+T(270,152,'鐵：鬆，有縫','bd')+T(100,44,'氧化物','sm')+T(270,44,'鐵鏽','sm'));
  if(k==='check')return fr(150,['甲','乙','丙'].map((n,i)=>tt_(56+i*104,24,40,96,60,i?'#f3cdb8':WT)+(i<2?[0,1,2].map(j=>cr_(68+i*104+j*8,96-j*12,3,'none','stroke:#4f8fb5;stroke-width:1.6')).join(''):'')+T(76+i*104,144,n+(i?'：熱水':'：冷水'),'bd')).join(''));return S(+k)}},
{id:'b1a',sec:'b1',s:'同族元素',title:'看過鈉，就猜得到鉀',
 guess:{say:'鈉丟進水裡，會浮在水面到處跑，放出氫氣。鉀排在鈉的正下方。',q:'鉀丟進水裡，會怎樣？',o:['沉下去，不反應','和鈉很像，但是更激烈','放出氧氣'],a:1},
 cues:[
 {k:'0',d:10,t:'鋰比水輕，浮在水面，慢慢冒出氫氣，水變成鹼性。',b:'鋰、鈉、鉀|H|比水輕，放出**氫氣**'},
 {k:'1',d:9,t:'鈉更激烈，放出的熱，讓自己熔成小球。',b:'反應後的水是**鹼性**'},
 {k:'2',d:11,t:'鉀最激烈，氫氣立刻起火。它們排在同一直行，叫第 1 族，愈下面活性愈大。',b:'第 1 族：愈下面，活性**愈大**'},
 {k:'hal',d:13,clr:1,t:'第 17 族是鹵素，氟、氯、溴、碘，都是活性很大的非金屬。方向相反，愈下面活性愈小。',b:'氟、氯、溴、碘|H|第 17 族：愈下面，活性**愈小**'},
 {k:'he',d:10,t:'第 18 族是惰性氣體，幾乎不反應。所以飛船用氦，不用會燃燒的氫。',b:'惰性氣體|H|第 18 族：**幾乎不反應**'}],
 tr:{init:{w:0},ctl:[{k:'w',n:'丟進水裡的金屬',min:0,max:2,step:1,u:'',f:SC('鋰','鈉','鉀')}],task:[
  {t:'任務一：找出反應最激烈的。',say:'第 1 族愈下面愈激烈。',ok:s=>s.w===2,r:'**鉀**，立刻起火。'},
  {t:'任務二：找出密度最接近水的。',say:'水的密度是 1。',ok:s=>s.w===1,r:'**鈉**，0.97，還是比水輕一點。'}]},
 ck:{say:'鉀和鈉同族，溴和氯同族。',q:'食鹽是 NaCl。鉀和溴結合，化學式最可能是什麼？',o:['K₂Br','KBr','KBr₂'],a:1,h:['比例要和 NaCl 一樣。','','比例要和 NaCl 一樣。'],r:'同族的結合比例相同，**KBr**。'},
 draw({k,s}){const S=w=>so('nak',{w},[0,1]);if(k==='try')return S(s.w);if(k==='guess')return fr(170,bo_(150,20,60,56,'11 鈉','','#e9b48a')+bo_(150,84,60,56,'19 鉀','','#e9b48a')+arr(236,40,236,124,'x')+T(248,88,'同一族','cx','start'));
  if(k==='hal')return fr(190,[['氟','淡黃色氣體','#f5efb0'],['氯','黃綠色氣體','#cfe08a'],['溴','紅棕色液體','#c97a55'],['碘','紫黑色固體','#8f7aa8']].map(([a,b,c],i)=>bo_(120,8+i*44,130,38,a+'　'+b,'',c)).join('')+T(270,34,'活性大','bd','start')+T(270,166,'活性小','bd','start'));
  if(k==='he')return fr(160,`<ellipse cx="180" cy="66" rx="110" ry="40" style="fill:#d9e0e4;${IK}"/>`+rc_(150,106,60,18,'#96451a')+`<g style="--ink:#17303f;--card:#d9e0e4">${T(180,72,'氦 He','bd')}</g>`+T(180,150,'不會燃燒','bd'));
  if(k==='check')return fr(130,ao_('Na',70,60,20)+ao_('Cl',110,60,20)+ao_('K',240,60,20)+cr_(282,60,20,'#c97a55','stroke:#17303f;stroke-width:1.4')+`<g style="--ink:#17303f;--card:#c97a55">${T(282,66,'Br','bd')}</g>`+T(90,112,'NaCl','bd')+T(261,112,'？','bd'));return S(+k)}},
{id:'b2a',sec:'b2',s:'週期表',title:'給我一個號碼，我就找得到它',
 guess:{say:'門得列夫排週期表的時候，留下了一些空格。',q:'他為什麼要留空格？',o:['他忘記了','他相信那裡有還沒被發現的元素','為了讓表比較好看'],a:1},
 cues:[
 {k:'11',d:12,t:'現在的週期表，照原子序排。鈉是 11 號，前面兩列用掉 2 加 8，剩下 1 個，排在第 3 列的第一格。',b:'現在照原子序排|H|**原子序**：質子的數目'},
 {k:'16',d:12,t:'橫的叫週期，直的叫族。硫是 16 號，在第 3 週期、第 16 族。紅框裡的是同一族，性質相似。',b:'橫的是**週期**，直的是**族**'},
 {k:'14',d:11,t:'左邊是金屬，右上角是非金屬。交界的矽是類金屬，用來做晶片。',b:'由左到右：金屬變**非金屬**'},
 {k:'men',d:13,clr:1,t:'門得列夫留下的空格，後來真的找到了。鍺的密度，他猜 5.5，實際是 5.3。能預測，才是好的規律。',b:'門得列夫的大膽|H|留下空格，**預測**新元素'}],
 tr:{init:{Z:1},ctl:[{k:'Z',n:'原子序 Z',min:1,max:20,step:1,u:''}],task:[
  {t:'任務一：找到第 3 週期、第 17 族的元素。',say:'先走完 2 個和 8 個。',ok:s=>s.Z===17,r:'原子序 17，**氯**。'},
  {t:'任務二：找到和鎂同一族，但是在下一列的元素。',say:'鎂是 12 號。',ok:s=>s.Z===20,r:'$12+8=20$，**鈣**。'}]},
 ck:{say:'要找同一族的。',q:'原子序 9 的氟，和哪一個元素的性質最像？',o:['8 號的氧','10 號的氖','17 號的氯'],a:2,h:['那是隔壁，不是同一族。','氖是惰性氣體，完全不同。',''],r:'$9+8=17$，**氯**和氟同一族。'},
 draw({k,s}){const S=Z=>so('tbl',{Z},[0,1]);if(k==='try')return S(s.Z);if(k==='guess'||k==='men')return fr(150,[['Si','矽','#a9d8b8'],[k==='men'?'Ge':'？',k==='men'?'鍺':'空格','#ffe08a'],['Sn','錫','#e9b48a']].map(([a,b,c],i)=>bo_(50+i*92,40,80,64,a,b,c)).join('')+(k==='men'?T(182,132,'密度：預測 5.5，實際 5.3','bd'):''));if(k==='check')return fr(140,bo_(140,30,80,70,'9　F','氟','#a9d3ea')+T(180,128,'它和誰最像？','bd'));return S(+k)}});
const GO={"a1a":[[[0,1]],[[0,2]]],"a2a":[[[0,4]],[[0,0]]],"b1a":[[[0,2]],[[0,1]]],"b2a":[[[0,17]],[[0,20]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'pt',book:'index.html',secs:{"a1":{"no":"一","t":"會不會導電，試試看","p":"2-1 認識元素","hue":{"Z":"a","r":"x","m":"v"}},"a2":{"no":"二","t":"誰比較愛反應","p":"2-1 認識元素","hue":{"Z":"a","r":"x","m":"v"}},"b1":{"no":"一","t":"脾氣很像的一家人","p":"2-2 週期表","hue":{"Z":"a","r":"x","m":"v"}},"b2":{"no":"二","t":"留下空格的那個人","p":"2-2 週期表","hue":{"Z":"a","r":"x","m":"v"}}},lessons:LS});
