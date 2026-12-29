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
// 電池與電解「老師來教你」共用的畫圖工具：圖優先用講義的 sims-ec.js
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
const bs_=(t,w=100)=>fr(120,t.map((a,i)=>bo_(180-t.length*(w+12)/2+6+i*(w+12),32,w,54,a[0],a[2]||'',a[1])).join('')),MT_=[['鎂','#b8c4cc',-2.37],['鋅','#8a97a0',-.76],['鐵','#96451a',-.45],['銅','#c0662a',.34],['銀','#d9e0e4',.8]],
sw_=()=>wi_('M100 60V24H166M184 24H260V60')+ln_(166,10,166,38,'stroke:var(--ink);stroke-width:3')+ln_(184,17,184,31,'stroke:var(--ink);stroke-width:7')+T(152,46,'＋','bd')+T(204,46,'−','bd');
LS.push(
{id:'a1a',sec:'a1',s:'鋅銅電池',title:'讓電子走遠路',
 guess:{say:'鋅片和銅片，分別放在兩杯溶液裡，用電線接起來。',q:'哪一片會愈來愈輕？',o:['鋅片','銅片','兩片都不變'],a:0},
 cues:[
 {k:'0',d:11,t:'還沒接通的時候，什麼都沒發生。鋅的活性比銅大，比較容易失去電子。',b:'直接給，得不到電|H|鋅的活性 ＞ 銅'},
 {k:'mv',d:13,t:'接通以後，鋅失去電子，溶進水裡，變輕。電子走過電線，銅離子得到電子，長在銅片上，變重。',b:'鋅：**負極**，變輕；銅：**正極**，變重'},
 {k:'4',d:11,t:'銅離子用掉了，右邊的藍色愈來愈淡。',b:'Cu²⁺ 變少，藍色**變淡**'},
 {k:'br',d:14,clr:1,t:'鹽橋裡的陰離子往鋅那邊，陽離子往銅那邊，讓兩杯都不帶電。鹽橋裡沒有電子在走。',b:'鹽橋在做什麼|H|讓兩邊保持**電中性**'},
 {k:'vo',d:12,t:'兩種金屬的活性差愈多，電壓愈大。都用銅，就沒有電壓。',b:'活性差愈多，電壓愈大|H|兩片相同：**沒有電壓**'}],
 tr:{init:{a:3,b:3},ctl:[{k:'a',n:'左邊的金屬',min:0,max:4,step:1,u:'',f:v=>MT_[v][0]},{k:'b',n:'右邊的金屬',min:0,max:4,step:1,u:'',f:v=>MT_[v][0]}],task:[
  {t:'任務一：讓電子由左邊的鋅，流到右邊的銅。',say:'失去電子的放左邊。',ok:s=>s.a===1&&s.b===3,r:'鋅 ＞ 銅，電子由鋅流到銅，大約 **1.1 V**。'},
  {t:'任務二：找出電壓最大的組合，電子要由左邊流到右邊。',say:'選活性差最多的兩種。',ok:s=>s.a===0&&s.b===4,r:'**鎂和銀**差最多，大約 3.2 V。'}]},
 ck:{say:'電子的方向，和電流的方向相反。',q:'鋅銅電池放電時，電線裡的電流方向是什麼？',o:['由鋅片到銅片','由銅片到鋅片','沒有固定方向'],a:1,h:['那是電子的方向。','','電池是直流電。'],r:'電流由正極到負極，也就是**由銅片到鋅片**。'},
 draw({k,u,s}){const S=t=>so('zcu',{t},[]);if(k==='try'){const A=MT_[s.a],B=MT_[s.b],d=B[2]-A[2],e=Math.abs(d)<1e-6;return fr(180,bk_(50,86,100,84,64,'#e3edf4')+bk_(210,86,100,84,64,'#e3edf4')+rc_(88,66,24,90,A[1])+rc_(248,66,24,90,B[1])+wi_('M100 66V30H260V66')+(e?'':d>0?arr(140,30,220,30,'v'):arr(220,30,140,30,'v'))+T(62,62,A[0],'bd')+T(298,62,B[0],'bd')+T(180,54,e?'':'電子','sm'),e?'沒有電壓':`電子往${d>0?'右':'左'}，電壓 <b>${Math.abs(d).toFixed(2)} V</b>`)}
  if(k==='guess')return S(0);if(k==='br')return fr(150,bo_(16,50,90,60,'鋅','正電變多','#c9d3dc')+bo_(254,50,90,60,'銅','正電變少','#e6b48a')+T(180,30,'鹽橋','bd')+io_(208,62,'K⁺','#7434ae',14)+arr(224,62,250,62,'v')+io_(152,98,'NO₃⁻','#2f9e44',16)+arr(134,98,110,98,'v'));
  if(k==='vo')return fr(130,[['鎂、銅',2.71],['鋅、銅',1.1],['銅、銅',0]].map(([t,v],i)=>T(16,38+i*36,t,'bd','start')+(v?rc_(84,22+i*36,v*80,22,'#ffd84d'):'')+T(92+v*80,38+i*36,v+' V','sm','start')).join(''));if(k==='check')return S(1);return S(k==='mv'?go5(u,0,3,1,7):+k)}},
{id:'a2a',sec:'a2',s:'鉛蓄電池',title:'汽車的電池怎麼充電？',
 guess:{say:'汽車的鉛蓄電池，裡面有硫酸。用久了沒有電。',q:'怎麼檢查還剩多少電？',o:['量硫酸的密度','量電池的長度','看電池的顏色'],a:0},
 cues:[
 {k:'pr',d:12,t:'電池分兩種。用完就丟的，叫一次電池。可以充電的，叫二次電池。',b:'用完就丟，或是充了再用|H|可以充電：**二次電池**'},
 {k:'dn',d:13,t:'鉛蓄電池放電，硫酸被用掉，密度變小。兩極都蓋上白色的硫酸鉛，都變重。',b:'鉛蓄電池|H|放電：硫酸**變稀**，兩極都**變重**'},
 {k:'up',d:12,t:'充電的時候，反應倒過來，硫酸又變濃，兩極恢復原來的樣子。',b:'充電：反應**倒過來**'},
 {k:'cn',d:12,clr:1,t:'充電的接法是，電源的正極接電池的正極，負極接負極。',b:'充電：正接正，**負接負**'}],
 tr:{init:{w:0},ctl:[{k:'w',n:'電池',min:0,max:4,step:1,u:'',f:SC('碳鋅電池','鹼性電池','鉛蓄電池','鋰離子電池','燃料電池')}],task:[
  {t:'任務一：手機要用，可以充電而且很輕。',say:'電動車也用這一種。',ok:s=>s.w===3,r:'**鋰離子電池**，輕、電壓大。'},
  {t:'任務二：產物只有水的電池。',say:'它要一直補充氫。',ok:s=>s.w===4,r:'**氫氧燃料電池**，2H₂ ＋ O₂ → 2H₂O。'}]},
 ck:{say:'想一想，能量是從哪裡變到哪裡。',q:'幫電池充電時，能量怎麼轉換？',o:['化學能變電能','電能變化學能','熱能變電能'],a:1,h:['那是放電。','','不是利用熱。'],r:'充電是**電能變成化學能**。'},
 draw({k,u,s}){const S=t=>so('pba',{t},[0]);if(k==='try'){const a=[['碳鋅電池','不能充電','#e9c46a'],['鹼性電池','不能充電，比較耐用','#d9a35c'],['鉛蓄電池','可以充電，很重','#b3bec6'],['鋰離子電池','可以充電，很輕','#cfe8b8'],['燃料電池','補充氫和氧','#cfe6f5']][s.w];return fr(130,bo_(70,30,220,68,a[0],a[1],a[2]))}
  if(k==='guess')return fr(162,rc_(90,50,180,80,'#5b6c78')+rc_(112,36,26,14,'#d6382c')+rc_(222,36,26,14,'#17303f')+T(180,150,'鉛蓄電池','bd'));if(k==='pr')return bs_([['碳鋅、鹼性','#e9c46a','一次電池'],['鉛蓄、鋰離子','#cfe8b8','二次電池']],140);
  if(k==='cn')return fr(160,bo_(110,16,140,40,'電源','','#ffe08a')+bo_(110,104,140,40,'電池','','#c9d3dc')+wi_('M110 36H70V124H110M250 36H290V124H250')+T(56,86,'＋','bd')+T(306,86,'−','bd'));if(k==='check')return S(40);return S(k==='dn'?go5(u,100,0,-20,8):go5(u,0,100,20,8))}},
{id:'b1a',sec:'b1',s:'電解水',title:'兩支試管，一多一少',
 guess:{say:'把水通電，兩支試管都收集到氣體。',q:'兩支的體積一樣多嗎？',o:['一樣多','一支是另一支的 2 倍','一支是另一支的 8 倍'],a:1},
 cues:[
 {k:'mv',d:13,t:'右邊接負極，產生氫氣。左邊接正極，產生氧氣。氫的體積是氧的 2 倍。',b:'兩個試管，一多一少|H|負極：**氫 2**；正極：**氧 1**'},
 {k:'eq',d:13,t:'看反應式就知道，2 個水分子，變成 2 個氫分子和 1 個氧分子。',b:'2H₂O → 2H₂ ＋ O₂'},
 {k:'ms',d:12,clr:1,t:'但是質量剛好相反，18 公克的水，有 2 公克的氫，16 公克的氧，是 1 比 8。',b:'體積 2：1，**質量 1：8**'},
 {k:'na',d:12,t:'純水幾乎不導電，所以加一點氫氧化鈉幫忙。它不會變少，只有水變少。',b:'加 NaOH：**幫助導電**'}],
 tr:{init:{h:10,w:0},ctl:[{k:'h',n:'氫的體積',min:10,max:60,step:10,u:' mL'},{k:'w',n:'氧的體積',min:0,max:60,step:5,u:' mL'}],task:[
  {t:'任務一：收集到 40 mL 的氫，氧有多少？',say:'氧是氫的一半。',ok:s=>s.h===40&&s.w===20,r:'$\\frac{40}{2}=20$ mL。'},
  {t:'任務二：兩支試管一共 90 mL，各是多少？',say:'分成 3 份，氫占 2 份。',ok:s=>s.h===60&&s.w===30,r:'$90\\times\\frac{2}{3}=60$，氧是 **30 mL**。'}]},
 ck:{say:'氧可以幫助燃燒。',q:'怎麼檢查正極產生的氣體？',o:['用火柴點，有爆鳴聲','放入線香，會燒得更旺','通入澄清石灰水，變混濁'],a:1,h:['那是氫。','','那是二氧化碳。'],r:'正極是**氧**，能讓線香復燃。'},
 draw({k,u,s}){if(k==='try'){const T1=(x,v,n)=>tt_(x,16,44,120,0)+`<path d="M${x+1.5} ${(134-v*1.5).toFixed(1)}V114A20.5 20.5 0 0 0 ${x+42.5} 114V${(134-v*1.5).toFixed(1)}z" style="fill:#ffe08a"/>`;return fr(160,rc_(90,Math.min(126,130-s.h*1.8),60,s.h*1.8,'#cfe6f5')+rc_(210,130-s.w*1.8,60,Math.max(1,s.w*1.8),'#f8c9b0')+ln_(60,130,300,130)+T(120,152,'氫','bd')+T(240,152,'氧','bd'),`氫 ${s.h} mL，氧 ${s.w} mL，${s.h===2*s.w?'<b>剛好 2：1</b>':'不是 2：1'}`)}
  if(k==='guess')return so('wat',{t:0},[]);if(k==='mv')return so('wat',{t:go5(u,0,5,1,8)},[0,1]);if(k==='eq')return fr(130,[60,120].map(x=>ao_('O',x,56,16)+ao_('H',x-15,74,10)+ao_('H',x+15,74,10)).join('')+arr(152,62,196,62,'v')+[226,226].map((x,i)=>ao_('H',x-8,44+i*36,12)+ao_('H',x+10,44+i*36,12)).join('')+ao_('O',290,62,16)+ao_('O',318,62,16));
  if(k==='ms')return fr(130,T(16,46,'體積','bd','start')+rc_(70,28,160,28,'#cfe6f5')+rc_(230,28,80,28,'#f8c9b0')+T(16,100,'質量','bd','start')+rc_(70,82,27,28,'#cfe6f5')+rc_(97,82,213,28,'#f8c9b0')+T(150,48,'氫','sm')+T(270,48,'氧','sm')+T(204,102,'氧','sm'));if(k==='na')return bs_([['NaOH','#e3edf4','不變'],['水','#cfe6f5','變少']],120);
  return fr(150,tt_(130,16,44,120,0)+ln_(230,20,170,60,'stroke:#96451a;stroke-width:5')+cr_(166,62,6,'#ff8a1f','stroke:none')+T(262,24,'線香','bd'))}},
{id:'b2a',sec:'b2',s:'電解硫酸銅',title:'換電極，顏色就不一樣',
 guess:{say:'用兩支碳棒，電解藍色的硫酸銅溶液。',q:'溶液的顏色會怎樣？',o:['變深','變淡','不變'],a:1},
 cues:[
 {k:'c',d:13,t:'負極的碳棒長出銅。正極產生氧氣。銅離子只有用掉，沒有補充，所以藍色變淡。',b:'用碳棒|H|負極長**銅**，正極出**氧**；藍色**變淡**'},
 {k:'u',d:13,t:'換成銅棒，正極的銅自己溶解，補充了銅離子，所以藍色不變。',b:'用銅棒|H|正極溶解，負極長銅；藍色**不變**'},
 {k:'pu',d:13,clr:1,t:'工廠用這個方法把銅變純。粗銅接正極，純銅接負極，雜質掉到底下。',b:'粗銅接**正極**，純銅接**負極**'}],
 tr:{init:{w:1,t:0},ctl:[{k:'w',n:'兩支電極',min:0,max:1,step:1,u:'',f:SC('碳棒','銅棒')},{k:'t',n:'通過的電子',min:0,max:.4,step:.1,u:' mol',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：用銅棒，讓負極增加 6.4 g。',say:'6.4 公克是 0.1 莫耳，每個銅要 2 個電子。',ok:s=>s.w===1&&Math.abs(s.t-.2)<.01,r:'電子 $0.1\\times 2=0.2$ mol，正極也減少 6.4 g。'},
  {t:'任務二：讓溶液的 Cu²⁺ 減少 0.2 mol。',say:'哪一種電極不會補充銅離子？',ok:s=>s.w===0&&Math.abs(s.t-.4)<.01,r:'用**碳棒**，電子 $0.2\\times 2=0.4$ mol。'}]},
 ck:{say:'銅離子帶正電，會往哪一極？',q:'不管用碳棒或銅棒，哪一極會長出銅？',o:['接負極的','接正極的','兩極都會'],a:0,h:['','正極是失去電子。','只有得到電子的一端。'],r:'Cu²⁺ 在**接負極**的一端得到電子。'},
 draw({k,u,s}){if(k==='try'){const m=s.t/2*64,c=s.w?0:s.t/2;return fr(150,T(16,44,'負極增加','bd','start')+(m?rc_(106,28,m*14,22,'#c0662a'):'')+T(16,84,'正極減少','bd','start')+(s.w&&m?rc_(106,68,m*14,22,'#d9a78a'):'')+T(16,124,'溶液的 Cu²⁺','bd','start')+rc_(126,108,(1-c*2)*180,22,'#2f6fd0'),`負極 ${m?'＋'+m.toFixed(1)+' g':'不變'}，正極 ${s.w&&m?'−'+m.toFixed(1)+' g':'不變'}，Cu²⁺ ${c?'−'+c.toFixed(2)+' mol':'不變'}`)}
  if(k==='guess')return so('cue',{w:'c',t:0},[]);if(k==='check')return so('cue',{w:'u',t:0},[]);if(k==='pu')return fr(180,sw_()+bk_(56,66,248,104,84,'rgba(47,111,208,.5)')+rc_(82,60,36,84,'#8a4a24')+rc_(252,60,16,84,'#e08a4a')+dt_(8,76,146,50,22,'#17303f',2.4)+T(30,58,'粗銅','bd')+T(324,58,'純銅','bd'));
  return so('cue',{w:k,t:go5(u,0,4,1,7)},[2])}},
{id:'b3a',sec:'b3',s:'電鍍',title:'幫湯匙鍍一層銅',
 guess:{say:'要在鐵湯匙上鍍銅。',q:'湯匙應該接電源的哪一極？',o:['正極','負極','哪一極都可以'],a:1},
 cues:[
 {k:'n',d:12,t:'湯匙接負極，銅離子在湯匙上得到電子，變成銅。銅片接正極，慢慢溶解來補充。',b:'誰接哪一邊|H|被鍍物：**負極**；鍍的金屬：**正極**'},
 {k:'p',d:11,t:'如果接反了，銅長在銅片上，湯匙沒有鍍到。',b:'接反：鍍不上去'},
 {k:'dc',d:12,t:'要用直流電。交流電的方向一直換，長上去又溶掉。',b:'要用**直流電**'},
 {k:'al',d:14,clr:1,t:'鋁也要靠電。碳搶不走氧化鋁裡的氧，所以把氧化鋁加冰晶石熔化，再通電，負極就得到鋁。',b:'鋁怎麼來|H|氧化鋁 ＋ 冰晶石，熔化後**電解**'}],
 tr:{init:{a:0,b:0,s:0},ctl:[{k:'a',n:'接負極',min:0,max:3,step:1,u:'',f:SC('銀片','鐵戒指','鋅片','銅片')},{k:'b',n:'接正極',min:0,max:3,step:1,u:'',f:SC('銀片','鐵戒指','鋅片','銅片')},{k:'s',n:'電鍍液',min:0,max:2,step:1,u:'',f:SC('硫酸銅','硝酸銀','硫酸鋅')}],task:[
  {t:'任務一：在鐵戒指上鍍銀。',say:'戒指接負極，銀片接正極，溶液要有銀離子。',ok:s=>s.a===1&&s.b===0&&s.s===1,r:'負極：鐵戒指；正極：銀片；電鍍液：**硝酸銀**。'},
  {t:'任務二：改成在鐵戒指上鍍鋅，防止生鏽。',say:'正極和電鍍液都要換。',ok:s=>s.a===1&&s.b===2&&s.s===2,r:'正極：鋅片；電鍍液：**硫酸鋅**。'}]},
 ck:{say:'補充的和用掉的，一樣多。',q:'鍍銅時，正極用銅片。電鍍液的銅離子濃度會怎樣？',o:['愈來愈大','愈來愈小','幾乎不變'],a:2,h:['溶解的都拿去鍍了。','有銅片補充。',''],r:'一邊溶解、一邊鍍上，**幾乎不變**。'},
 draw({k,u,s}){if(k==='try'){const N=['銀片','鐵戒指','鋅片','銅片'],C=['#d9e0e4','#96451a','#8a97a0','#c0662a'],L=['rgba(47,111,208,.5)','#e3edf4','#e3edf4'],G=['Cu²⁺','Ag⁺','Zn²⁺'],g=(x,i)=>i===1?cr_(x,112,20,'none',`stroke:${C[1]};stroke-width:8`)+ln_(x,60,x,90,'stroke:var(--ink);stroke-width:3'):rc_(x-11,60,22,84,C[i]),m=[3,0,2][s.s],ok=s.a===1&&s.b===m;return fr(180,sw_()+bk_(56,72,248,98,76,L[s.s])+g(100,s.b)+g(260,s.a)+io_(180,118,G[s.s],'#5b6c78',17)+T(32,60,N[s.b],'bd')+T(326,60,N[s.a],'bd'),ok?`<b>鐵戒指鍍上${['銅','銀','鋅'][s.s]}</b>`:s.a!==1?'戒指要接負極':'正極和電鍍液要配合')}
  if(k==='guess')return fr(130,`<ellipse cx="110" cy="64" rx="34" ry="24" style="fill:#aab6c0;stroke:var(--ink);stroke-width:2.5"/>`+ln_(144,64,290,64,'stroke:var(--ink);stroke-width:12;stroke-linecap:round')+ln_(143,64,290,64,'stroke:#aab6c0;stroke-width:7;stroke-linecap:round'));
  if(k==='dc')return fr(150,ln_(30,42,330,42,dhh)+ln_(30,26,330,26,'stroke:#0b5fa5;stroke-width:4')+ln_(30,106,330,106,dhh)+cv_(x=>18*Math.sin(x*20),0,1,x=>30+x*300,v=>106-v,'stroke:#d6382c;stroke-width:4')+T(60,64,'直流電','bd')+T(60,146,'交流電','bd'));
  if(k==='al')return bs_([['氧化鋁','#f4f6f8','＋ 冰晶石'],['熔化、通電','#ff9a4a'],['鋁','#c9d3dc','在負極']]);if(k==='check')return so('plt',{w:'n',t:2},[]);return so('plt',{w:k,t:go5(u,0,4,1,7)},[0])}});
const GO={"a1a":[[[0,1]],[[0,0],[1,4]]],"a2a":[[[0,3]],[[0,4]]],"b1a":[[[0,40],[1,20]],[[0,60],[1,30]]],"b2a":[[[1,0.2]],[[0,0],[1,0.4]]],"b3a":[[[0,1],[1,0],[2,1]],[[1,2],[2,2]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'ec',book:'index.html',secs:{"a1":{"no":"一","t":"讓電子繞遠路","p":"9-1 電池","hue":{}},"a2":{"no":"二","t":"可以充電嗎","p":"9-1 電池","hue":{}},"b1":{"no":"一","t":"把水拆開","p":"9-2 電解","hue":{}},"b2":{"no":"二","t":"換了電極，結果不同","p":"9-2 電解","hue":{}},"b3":{"no":"三","t":"穿上金屬外衣","p":"9-2 電解","hue":{}}},lessons:LS});
