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
// 化學反應與莫耳「老師來教你」共用的畫圖工具：圖優先用講義的 sims-mr.js
const dhh='stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 4';
const HB={n:'a',m:'v'};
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
{id:'a1a',sec:'a1',s:'質量守恆',title:'燒完變輕，東西去哪裡了？',
 guess:{say:'大理石加鹽酸，會冒泡。瓶子沒有蓋子，放在秤上。',q:'反應以後，秤的讀數會怎樣？',o:['變大','不變','變小'],a:2},
 cues:[
 {k:'cq',d:12,t:'蓋上蓋子做一次。冒了很多泡，讀數完全沒有變。原子只是重新排列，一個都沒有少。',b:'反應前後一樣重|H|有蓋子：讀數**不變**'},
 {k:'oq',d:12,t:'打開蓋子再做一次，讀數變小。少掉的，就是跑到空氣裡的二氧化碳。',b:'沒有蓋子：氣體**跑掉**'},
 {k:'fe',d:13,clr:1,t:'鋼絲絨剛好相反，燒完變重，因為空氣中的氧跑進來，和鐵結合。',b:'鋼絲絨變重：**氧**加進來'}],
 tr:{init:{a:10,g:0},ctl:[{k:'a',n:'大理石',min:10,max:30,step:10,u:' g'},{k:'g',n:'跑掉的二氧化碳',min:0,max:15,step:1.1,u:' g',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：大理石 10 g、鹽酸 100 g，讓燒杯裡剩下 105.6 g。',say:'反應前的總質量，減掉剩下的。',ok:s=>s.a===10&&Math.abs(s.g-4.4)<.01,r:'$110-105.6=4.4$ g。'},
  {t:'任務二：大理石改成 30 g，讓燒杯裡剩下 116.8 g。',say:'大理石 3 倍，氣體也是 3 倍。',ok:s=>s.a===30&&Math.abs(s.g-13.2)<.01,r:'$130-116.8=13.2$ g，剛好是 4.4 g 的 3 倍。'}]},
 ck:{say:'想一想，有沒有東西進出玻璃罩。',q:'密閉的玻璃罩裡點蠟燭，蠟燭變短了。整個玻璃罩的質量會怎樣？',o:['變小','不變','變大'],a:1,h:['變成的氣體還在罩子裡。','','氧本來就在罩子裡。'],r:'沒有東西進出，質量**不變**。'},
 draw({k,u,s}){const S=(w,t)=>so('mas',{w,t},[1]);if(k==='try'){const m=100+s.a-s.g;return fr(190,fk_(180,14,120,120,50,'#cfe6f5')+rc_(180-s.a*.7,134-s.a*.6,s.a*1.4,s.a*.6,'#e8e2d4')+rc_(110,136,140,34,'#5b6c78')+`<text x="180" y="159" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:17px">${m.toFixed(1)} g</text>`,`反應前 <b>${100+s.a} g</b>`)}
  if(k==='guess')return S('o',0);if(k==='fe')return fr(150,bo_(20,50,96,56,'鐵','56 g','#d9a78a')+T(135,84,'＋','bd')+bo_(154,62,60,44,'氧','24 g','#f2a7a0')+arr(222,84,244,84,'v')+bo_(252,40,96,66,'氧化鐵','80 g','#e0a070'));
  if(k==='check')return fr(170,`<path d="M100 140V70Q100 20 180 20T260 70V140z" style="fill:rgba(143,199,232,.25);stroke:var(--ink);stroke-width:3"/>`+rc_(168,90,24,50,'#f4e4c0')+fi_(180,88)+rc_(80,140,200,12,'#d9a35c'));return S(k[0],go5(u,0,100,10,7))}},
{id:'a2a',sec:'a2',s:'化學反應式',title:'左邊幾個，右邊就要幾個',
 guess:{say:'甲烷燃燒，產生二氧化碳和水。原子一個都不會少。',q:'CH₄ ＋ O₂ → CO₂ ＋ H₂O，哪裡不對？',o:['右邊的碳太多','左右的氫和氧不一樣多','沒有不對'],a:1},
 cues:[
 {k:'1,1,1',d:12,t:'數數看。左邊有 4 個氫，右邊只有 2 個。左邊 2 個氧，右邊有 3 個。',b:'三個步驟|H|先**數**左右的原子'},
 {k:'1,1,2',d:11,t:'水變成 2 個，氫就一樣多了。這時右邊的氧有 4 個。',b:'H₂O 前面放 2：氫 $4=4$'},
 {k:'2,1,2',d:11,t:'氧氣放在最後調。放 2 個氧分子，就完成了。',b:'O₂ **最後**調：2 個'},
 {k:'no',d:13,clr:1,t:'注意，只能改前面的係數，不能改右下角的數字。H₂O₂ 是雙氧水，已經是另一種東西了。',b:'只改**係數**，不改右下角'}],
 tr:{init:{a:1,b:1,c:1},ctl:[{k:'a',n:'Al 的係數',min:1,max:6,step:1,u:''},{k:'b',n:'O₂ 的係數',min:1,max:6,step:1,u:''},{k:'c',n:'Al₂O₃ 的係數',min:1,max:4,step:1,u:''}],task:[
  {t:'任務一：先讓左右的氧一樣多。',say:'左邊一次 2 個，右邊一次 3 個。',ok:s=>2*s.b===3*s.c,r:'找 2 和 3 的公倍數 6：3O₂、2Al₂O₃。'},
  {t:'任務二：再調整鋁，讓全部平衡。',say:'右邊有幾個鋁？',ok:s=>2*s.b===3*s.c&&s.a===2*s.c,r:'**4Al ＋ 3O₂ → 2Al₂O₃**。'}]},
 ck:{say:'先調氫，再調氧。',q:'要平衡 H₂ ＋ O₂ → H₂O，怎麼寫才對？',o:['H₂ ＋ O₂ → H₂O₂','2H₂ ＋ O₂ → 2H₂O','H₂ ＋ 2O₂ → 2H₂O'],a:1,h:['不能改右下角的數字。','','氧的數目不對。'],r:'**2H₂ ＋ O₂ → 2H₂O**。'},
 draw({k,s}){const S=(a,b,c)=>so('bal',{a,b,c},[0,1]);if(k==='try'){const n=x=>x>1?x:'',row=(e,x,y,q)=>[...Array(q)].map((_,i)=>ao_(e,x+(i%6)*21,y+Math.floor(i/6)*21,10)).join('');return fr(190,T(180,28,`${n(s.a)}Al ＋ ${n(s.b)}O₂ → ${n(s.c)}Al₂O₃`,'bd')+T(84,58,'左邊','sm')+T(264,58,'右邊','sm')+ln_(180,48,180,176,dhh)+row('Al',30,80,s.a)+row('O',30,130,2*s.b)+row('Al',212,80,2*s.c)+row('O',212,130,3*s.c),s.a===2*s.c&&2*s.b===3*s.c?'<b>平衡了</b>':'鋁 '+s.a+' 和 '+2*s.c+'，氧 '+2*s.b+' 和 '+3*s.c)}
  if(k==='guess')return fr(120,[[ 'C',56,54,17],['H',38,40,10],['H',74,40,10],['H',40,72,10],['H',72,72,10],['O',118,54,15],['O',144,54,15],['O',224,54,14],['C',248,54,14],['O',272,54,14],['O',324,50,15],['H',310,66,10],['H',338,66,10]].map(a=>ao_(...a)).join('')+arr(168,54,200,54,'v'));
  if(k==='no')return fr(150,[['H₂O','水',74],['H₂O₂','雙氧水',230]].map(([a,b,x])=>bo_(x-34,34,124,74,a,b,'#cfe6f5')).join('')+T(182,78,'≠','bd'));
  if(k==='check')return fr(110,ao_('H',60,50,14)+ao_('H',84,50,14)+ao_('O',136,50,17)+ao_('O',166,50,17)+arr(196,50,234,50,'v')+ao_('O',282,46,17)+ao_('H',266,64,12)+ao_('H',298,64,12));return S(...k.split(',').map(Number))}},
{id:'b1a',sec:'b1',s:'原子量',title:'沒有單位的「重量」',
 guess:{say:'把碳 12 的原子當標準，質量定為 12。兩個碳，和一個鎂一樣重。',q:'鎂的原子量是多少？',o:['6','12','24'],a:2},
 cues:[
 {k:'2,1',d:12,t:'原子太小了，用公克很難寫。所以大家約好，和碳 12 比。兩個碳是 24，所以鎂是 24。',b:'原子量是比出來的|H|碳 12 原子定為 **12**'},
 {k:'1,2',d:11,t:'換成碳，當然要 2 個才平衡。再換成硫，一個就太重了。',b:'原子量是比值，**沒有單位**'},
 {k:'3,1',d:8,t:'硫的原子量是 32。',b:'S：32'},
 {k:'mm',d:13,clr:1,t:'分子量就是把原子量全部加起來。水是 1 乘 2 加 16，等於 18。二氧化碳是 12 加 32，等於 44。',b:'分子量：把原子量加起來|H|H₂O：18；CO₂：44'}],
 tr:{init:{C:1,H:1,O:0},ctl:[{k:'C',n:'碳原子',min:0,max:6,step:1,u:' 個'},{k:'H',n:'氫原子',min:0,max:12,step:1,u:' 個'},{k:'O',n:'氧原子',min:0,max:6,step:1,u:' 個'}],task:[
  {t:'任務一：做出甲烷 CH₄，看分子量是多少。',say:'一個碳，四個氫。',ok:s=>s.C===1&&s.H===4&&s.O===0,r:'$12+4=16$。'},
  {t:'任務二：做出酒精 C₂H₆O。',say:'兩個碳、六個氫、一個氧。',ok:s=>s.C===2&&s.H===6&&s.O===1,r:'$24+6+16=46$。'}]},
 ck:{say:'括號外面的 2，括號裡全部都要乘。',q:'Ca(OH)₂ 的式量是多少？（Ca = 40）',o:['57','58','74'],a:2,h:['有 2 個 OH。','氧也要乘 2。',''],r:'$40+17\\times 2=74$。'},
 draw({k,s}){const S=(w,n)=>so('wt',{w,n},[0,1]);if(k==='try'){const m=s.C*12+s.H+s.O*16,R=(e,n,y)=>[...Array(n)].map((_,i)=>ao_(e,34+i*26,y,11)).join('');return fr(150,R('C',s.C,34)+R('H',s.H,74)+R('O',s.O,114),`12 × ${s.C} + 1 × ${s.H} + 16 × ${s.O} = <b>${m}</b>`)}
  if(k==='guess')return fr(130,ln_(60,84,300,84,'stroke:var(--ink);stroke-width:5')+`<path d="M180 84l-18 32h36z" style="fill:var(--ink)"/>`+ao_('C',84,64,17)+ao_('C',118,64,17)+ao_('Mg',262,60,22));
  if(k==='mm')return fr(140,ao_('O',84,50,20)+ao_('H',64,72,13)+ao_('H',104,72,13)+T(84,122,'1 × 2 ＋ 16 ＝ 18','sm')+ao_('O',234,56,18)+ao_('C',264,56,18)+ao_('O',294,56,18)+T(264,122,'12 ＋ 16 × 2 ＝ 44','sm'));
  if(k==='check')return fr(120,ao_('Ca',180,54,24)+ao_('O',110,54,18)+ao_('H',82,54,12)+ao_('O',250,54,18)+ao_('H',278,54,12));return S(...k.split(',').map(Number))}},
{id:'b2a',sec:'b2',s:'莫耳',title:'用秤來數原子',
 guess:{say:'一大袋米，要知道有幾粒。',q:'最快的方法是什麼？',o:['一粒一粒數','先秤 100 粒有多重，再秤整袋','用尺量袋子的長度'],a:1},
 cues:[
 {k:'0,1',d:13,t:'化學家也用秤來數。他們的一堆叫 1 莫耳，是 6.02 乘 10 的 23 次方個。碳 1 莫耳，剛好 12 公克。',b:'一堆有多少個|H|1 mol ＝ $6.02\\times 10^{23}$ 個'},
 {k:'2,1',d:12,t:'換成鐵，1 莫耳是 56 公克。右邊的數目一樣多，左邊的質量不同。',b:'數目相同，**質量不同**'},
 {k:'1,2',d:12,t:'水的分子量是 18，2 莫耳就是 36 公克。反過來，質量除以 18，就是莫耳數。',b:'$$n=\\frac{m}{M}$$'},
 {k:'at',d:13,clr:1,t:'還要說清楚是什麼。1 莫耳的水分子，裡面有 2 莫耳的氫原子，1 莫耳的氧原子。',b:'1 mol 的 H₂O：有 **2 mol** 的 H'}],
 tr:{init:{w:0,m:0},ctl:[{k:'w',n:'物質',min:0,max:3,step:1,u:'',f:SC('C','H₂O','Fe','CO₂')},{k:'m',n:'質量 m',min:0,max:120,step:2,u:' g'}],task:[
  {t:'任務一：秤出 3 莫耳的水。',say:'1 莫耳的水是 18 公克。',ok:s=>s.w===1&&s.m===54,r:'$3\\times 18=54$ g。'},
  {t:'任務二：秤出 0.5 莫耳的二氧化碳。',say:'1 莫耳是 44 公克。',ok:s=>s.w===3&&s.m===22,r:'$0.5\\times 44=22$ g。'}]},
 ck:{say:'先算莫耳數，再比數目。',q:'12 g 的碳和 28 g 的鐵，哪一個原子比較多？',o:['碳','鐵','一樣多'],a:0,h:['','鐵只有 0.5 莫耳。','鐵要 56 g 才有 1 莫耳。'],r:'碳 1 mol，鐵 0.5 mol，**碳**比較多。'},
 draw({k,s}){const S=(w,n)=>so('mol',{w,n},[1,2]);if(k==='try'){const M=[12,18,56,44][s.w],n=s.m/M;return fr(170,rc_(180-s.m*.5,100-s.m*.62,s.m,s.m*.62,['#4a555d',WT,'#96451a','#d9e0e4'][s.w])+rc_(80,102,200,40,'#5b6c78')+`<text x="180" y="129" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:20px">${s.m} g</text>`,`莫耳數 n <b>${+n.toFixed(2)} mol</b>`)}
  if(k==='guess')return fr(150,`<path d="M130 40Q120 20 150 24H210Q240 20 230 40Q262 90 244 134H116Q98 90 130 40z" style="fill:#e8d2a6;stroke:var(--ink);stroke-width:2.5"/><g style="--ink:#17303f;--card:#e8d2a6">${T(180,94,'米','bd')}</g>`);
  if(k==='at')return fr(140,ao_('O',70,50,20)+ao_('H',50,72,13)+ao_('H',90,72,13)+arr(120,60,156,60,'v')+ao_('H',206,46,13)+ao_('H',206,78,13)+ao_('O',290,60,20)+T(70,122,'1 mol','bd')+T(206,122,'2 mol','bd')+T(290,122,'1 mol','bd'));
  if(k==='check')return fr(130,bo_(50,34,100,66,'碳','12 g','#cfd6da')+bo_(210,34,100,66,'鐵','28 g','#d9a78a'));return S(...k.split(',').map(Number))}},
{id:'c1a',sec:'c1',s:'化學計量',title:'照著食譜，算出要多少',
 guess:{say:'2H₂ ＋ O₂ → 2H₂O。拿 2 公克的氫和 1 公克的氧。',q:'會剛好用完嗎？',o:['會，比例是 2 比 1','不會，係數不是質量的比'],a:1},
 cues:[
 {k:'2',d:13,t:'係數說的是莫耳數。2 莫耳的氫，配 1 莫耳的氧。換成質量，是 4 公克配 32 公克。',b:'三步走|H|係數：**莫耳數**的比'},
 {k:'4',d:12,t:'氫變成 4 莫耳，氧就要 2 莫耳，水產生 4 莫耳。比例不變。',b:'一種加倍，**全部加倍**'},
 {k:'st',d:14,clr:1,t:'所以永遠走三步。質量換成莫耳，用係數的比，再換回質量。',b:'質量 → 莫耳 → 係數的比 → 質量'},
 {k:'eq',d:13,t:'碳 6 公克是 0.5 莫耳，產生 0.5 莫耳的二氧化碳，就是 22 公克。',b:'$0.5\\times 44=22$ g'}],
 tr:{init:{m:2.4,o:0},ctl:[{k:'m',n:'鎂的質量',min:2.4,max:9.6,step:2.4,u:' g',f:v=>v.toFixed(1)},{k:'o',n:'氧的質量',min:0,max:8,step:.8,u:' g',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：2Mg ＋ O₂ → 2MgO。鎂 4.8 g，要配多少氧？',say:'鎂是 0.2 莫耳，氧是它的一半。',ok:s=>Math.abs(s.m-4.8)<.01&&Math.abs(s.o-3.2)<.01,r:'氧 $0.1\\times 32=3.2$ g。'},
  {t:'任務二：剛好用完，產生 16 g 的氧化鎂。',say:'氧化鎂 1 莫耳是 40 公克。',ok:s=>Math.abs(s.m-9.6)<.01&&Math.abs(s.o-6.4)<.01,r:'0.4 mol 的 MgO，需要鎂 $9.6$ g、氧 $6.4$ g。'}]},
 ck:{say:'質量守恆，莫耳數呢？',q:'2 莫耳的氫和 1 莫耳的氧，產生幾莫耳的水？',o:['3 莫耳','2 莫耳','1 莫耳'],a:1,h:['莫耳數不能直接加。','','看水的係數。'],r:'看係數，產生 **2 莫耳**。'},
 draw({k,s}){if(k==='try'){const a=s.m/24,b=s.o/32*2,p=Math.min(a,b)*40,x=Math.abs(a-b)<1e-6?'剛好用完':a>b?'鎂有剩':'氧有剩';return fr(150,T(20,38,'鎂','bd','start')+rc_(80,22,s.m*16,24,'#b8c4cc')+T(20,82,'氧','bd','start')+rc_(80,66,s.o*16,24,'#d6382c')+T(20,126,'氧化鎂','bd','start')+rc_(80,110,p*16,24,'#f4f6f8'),`氧化鎂 <b>${p.toFixed(1)} g</b>，${x}`)}
  if(k==='guess')return fr(130,bo_(60,34,90,60,'氫','2 g','#eef2f5')+T(180,70,'＋','bd')+bo_(210,34,90,60,'氧','1 g','#f2a7a0'));
  const B=(t,c)=>fr(120,t.map(([a,b],i)=>bo_(8+i*90,34,72,56,a,b,c)+(i<3?arr(82+i*90,62,96+i*90,62,'v'):'')).join(''));
  if(k==='st')return B([['質量','已知'],['莫耳','已知'],['莫耳','要求'],['質量','要求']],'#ffe08a');if(k==='eq')return B([['6 g','碳'],['0.5 mol','碳'],['0.5 mol','CO₂'],['22 g','CO₂']],'#cfe6f5');
  if(k==='check')return fr(110,T(180,60,'2H₂ ＋ O₂ → 2H₂O','bd'));return so('sto',{n:+k},[0,1,2])}});
const GO={"a1a":[[[1,4.4]],[[0,30],[1,13.2]]],"a2a":[[[1,3],[2,2]],[[0,4]]],"b1a":[[[1,4]],[[0,2],[1,6],[2,1]]],"b2a":[[[0,1],[1,54]],[[0,3],[1,22]]],"c1a":[[[0,4.8],[1,3.2]],[[0,9.6],[1,6.4]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'mr',book:'index.html',secs:{"a1":{"no":"一","t":"沒有不見，只是跑掉了","p":"4-1 化學反應","hue":{"n":"a","m":"v","M":"x","V":"x"}},"a2":{"no":"二","t":"左右要一樣多","p":"4-1 化學反應","hue":{"n":"a","m":"v","M":"x","V":"x"}},"b1":{"no":"一","t":"和碳 12 比一比","p":"4-2 莫耳","hue":{"n":"a","m":"v","M":"x","V":"x"}},"b2":{"no":"二","t":"用秤來數","p":"4-2 莫耳","hue":{"n":"a","m":"v","M":"x","V":"x"}},"c1":{"no":"一","t":"照食譜準備材料","p":"4-3 化學計量","hue":{"n":"a","m":"v","M":"x","V":"x"}}},lessons:LS});
