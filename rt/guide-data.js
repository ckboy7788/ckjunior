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
// 反應速率與平衡「老師來教你」共用的畫圖工具：圖優先用講義的 sims-rt.js
const dhh='stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 4';
const HB={V:'x',t:'a'};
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
LS.push(
{id:'a1a',sec:'a1',s:'反應速率',title:'愈來愈平的曲線',
 guess:{say:'大理石放進鹽酸，開始冒泡。',q:'什麼時候冒得最快？',o:['一開始','中間','快結束時'],a:0},
 cues:[
 {k:'10',d:12,t:'前 10 秒，產生大約 24 毫升。每秒 2.4 毫升，這就是平均速率。',b:'量產物，或量反應物|H|速率：變化的量 ÷ **時間**'},
 {k:'mv',d:13,t:'往後看，每 10 秒增加的愈來愈少。因為鹽酸用掉了，愈來愈稀。',b:'愈來愈**平**：變慢'},
 {k:'80',d:11,t:'最後變成水平，不再有氣體，反應物用完了。',b:'水平：**反應結束**'},
 {k:'sl',d:12,clr:1,t:'所以看圖的時候，愈陡就是愈快，最後的高度是總共得到多少。這是兩件事。',b:'陡：**快**；高：**多**'}],
 tr:{init:{a:0,b:10},ctl:[{k:'a',n:'開始的時間',min:0,max:30,step:10,u:' s'},{k:'b',n:'結束的時間',min:10,max:40,step:10,u:' s'}],task:[
  {t:'任務一：找出平均速率是 1.4 mL/s 的 10 秒。',say:'每 10 秒增加 14 毫升。',ok:s=>s.a===10&&s.b===20,r:'$\\frac{38-24}{10}=1.4$ mL/s。'},
  {t:'任務二：找出平均速率剛好是 0.6 mL/s 的一段。',say:'可以選 20 秒長的，增加 12 毫升。',ok:s=>s.a===20&&s.b===40,r:'$\\frac{50-38}{20}=0.6$ mL/s。'}]},
 ck:{say:'看變化量，不是看最後的數字。',q:'5 秒時 10 mL，15 秒時 30 mL，這段的平均速率是多少？',o:['3 mL/s','2 mL/s','20 mL/s'],a:1,h:['要用增加的量，不是 30。','','還要除以時間。'],r:'$\\frac{30-10}{15-5}=2$ mL/s。'},
 draw({k,u,s}){const S=t=>so('rat',{t},[1,2]);if(k==='try'){const V=[0,24,38,46,50],X=t=>60+t*6.6,Y=v=>150-v*2.3,a=V[s.a/10],b=V[s.b/10],d=s.b-s.a;return fr(190,ln_(60,150,336,150,IK2)+ln_(60,150,60,20,IK2)+V.map((v,i)=>cr_(X(i*10),Y(v),5,'#0b5fa5','stroke:none')+T(X(i*10),168,i*10,'sm')+T(X(i*10)+(i?-8:12),Y(v)-10,v,'sm')).join('')+(d>0?ln_(X(s.a),Y(a),X(s.b),Y(b),'stroke:#d6382c;stroke-width:4'):'')+T(330,186,'時間（s）','sm','end'),d>0?`(${b} − ${a}) ÷ ${d} ＝ <b>${+((b-a)/d).toFixed(2)} mL/s</b>`:'結束要在開始的後面')}
  if(k==='guess')return fr(150,fk_(180,16,110,116,50,'#dff0f8')+rc_(160,112,40,18,'#e8e2d4')+[[160,100],[176,92],[192,102],[204,90]].map(p=>cr_(p[0],p[1],4,'#fff','stroke:#2f7fb5;stroke-width:1.5')).join(''));
  if(k==='sl')return fr(160,ln_(60,140,320,140,IK2)+ln_(60,140,60,20,IK2)+cv_(t=>90*(1-Math.exp(-t*7)),0,1,t=>60+t*240,v=>140-v,'stroke:#d6382c;stroke-width:4')+cv_(t=>90*(1-Math.exp(-t*2.4)),0,1,t=>60+t*240,v=>140-v)+T(116,40,'快','bd')+T(170,110,'慢','bd'));
  if(k==='check')return fr(110,arr(70,60,290,60,'v')+T(110,40,'10 mL','bd')+T(250,40,'30 mL','bd')+T(110,86,'5 s','bd')+T(250,86,'15 s','bd'));return S(k==='mv'?go5(u,10,60,10,8):+k)}},
{id:'a2a',sec:'a2',s:'濃度與接觸面積',title:'切碎，會得到比較多嗎？',
 guess:{say:'一樣重的大理石，一份是整塊，一份是粉末。都加足夠的鹽酸。',q:'哪一份最後產生的二氧化碳比較多？',o:['粉末','整塊','一樣多'],a:2},
 cues:[
 {k:'c1',d:10,t:'反應要發生，粒子要先碰到。氫離子碰到鎂帶，才會反應。',b:'濃度愈大，碰撞愈多|H|先要**碰到**'},
 {k:'c4',d:10,t:'濃度變成 4 倍，同樣的空間裡粒子變多，碰到的機會也變多。',b:'濃度大：碰撞**多**'},
 {k:'s1',d:10,t:'固體只有表面能反應。這一塊邊長 6 公分，表面積 216 平方公分。',b:'切愈細，表面愈大|H|固體：只有**表面**能反應'},
 {k:'s3',d:12,t:'每邊切成 3 份，體積沒有變，表面積變成 3 倍，反應就更快。',b:'切細：表面積**變大**'},
 {k:'eq',d:12,clr:1,t:'可是質量一樣多，所以最後產生的氣體也一樣多，只是比較早做完。',b:'比較快，但是總量**一樣**'}],
 tr:{init:{n:1,c:1},ctl:[{k:'n',n:'大理石每邊切成',min:1,max:4,step:1,u:' 份'},{k:'c',n:'鹽酸的濃度',min:1,max:3,step:1,u:' 倍'}],task:[
  {t:'任務一：不改濃度，讓速率變成 3 倍。',say:'每邊切成幾份，表面積就是幾倍。',ok:s=>s.n===3&&s.c===1,r:'表面積 **3 倍**，速率大約也是 3 倍。'},
  {t:'任務二：讓速率變成 8 倍。',say:'兩種方法一起用，2 乘 4。',ok:s=>s.n*s.c===8,r:'$4\\times 2=8$：切成 4 份，濃度 2 倍。'}]},
 ck:{say:'想一想，麵粉變成粉塵以後，什麼變大了？',q:'麵粉堆在一起不容易燒，散在空中卻會爆炸。原因是什麼？',o:['質量變大','和氧接觸的面積變大','溫度變高'],a:1,h:['質量沒有變。','','溫度沒有變。'],r:'散開以後，**接觸面積**非常大。'},
 draw({k,s}){if(k==='try'){const n=s.n,a=(84-5*(n-1))/n;let g='';for(let i=0;i<n;i++)for(let j=0;j<n;j++)g+=rc_(40+i*(a+5),26+j*(a+5),a,a,'#e8e2d4');return fr(150,g+T(82,136,'每邊 '+n+' 份','bd')+bk_(200,30,110,86,64)+dt_(s.c*8,200,52,110,64,'#d6382c',4)+T(255,136,'濃度 '+s.c+' 倍','bd'),`反應速率大約是 <b>${n*s.c} 倍</b>`)}
  if(k==='guess')return fr(140,rc_(60,40,64,54,'#e8e2d4')+dt_(40,204,40,100,60,'#e8e2d4',4)+T(92,124,'整塊','bd')+T(254,124,'粉末','bd'));
  if(k==='eq')return fr(170,ln_(60,140,320,140,IK2)+ln_(60,140,60,20,IK2)+cv_(t=>90*(1-Math.exp(-t*8)),0,1,t=>60+t*240,v=>140-v,'stroke:#d6382c;stroke-width:4')+cv_(t=>90*(1-Math.exp(-t*3)),0,1,t=>60+t*240,v=>140-v)+T(112,38,'粉末','bd')+T(170,110,'整塊','bd')+T(320,162,'時間','sm','end'));
  if(k==='check')return fr(130,`<path d="M40 100Q90 40 140 100z" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>`+dt_(44,210,14,120,90,'#fff',3)+T(90,124,'堆在一起','bd')+T(270,124,'散在空中','bd'));return k[0]==='c'?so('con',{n:+k[1]},[1]):so('sur',{n:+k[1]},[1])}},
{id:'a3a',sec:'a3',s:'溫度',title:'十字多久會不見？',
 guess:{say:'硫代硫酸鈉加鹽酸，會慢慢變混濁，遮住瓶底的十字。換成熱水來做。',q:'遮住十字的時間會怎樣？',o:['變長','不變','變短'],a:2},
 cues:[
 {k:'20',d:13,t:'20 度的時候，要等 80 秒，才看不見十字。',b:'用十字來計時|H|20°C：80 秒'},
 {k:'40',d:12,t:'升高到 40 度，只要 20 秒。每升高 10 度，速率大約變成 2 倍。',b:'每升高 10°C，大約 **2 倍**'},
 {k:'ti',d:12,t:'時間愈短，速率愈快。時間變成四分之一，速率就是 4 倍。',b:'時間**短**，速率**快**'},
 {k:'en',d:14,clr:1,t:'為什麼差這麼多？溫度升高，能量足夠的粒子變多很多，碰一次就成功的機會變大。',b:'為什麼差這麼多|H|能量足夠的粒子**變多**'}],
 tr:{init:{T:10},ctl:[{k:'T',n:'溫度',min:10,max:60,step:10,u:' °C'}],task:[
  {t:'任務一：讓十字在 10 秒時不見。',say:'80、40、20，再來是 10。',ok:s=>s.T===50,r:'由 20°C 升高 30°C，$\\frac{80}{2^3}=10$ 秒。'},
  {t:'任務二：讓速率是 20°C 的 4 倍。',say:'4 是 2 乘 2。',ok:s=>s.T===40,r:'升高 20°C，速率 $2\\times 2=4$ 倍。'}]},
 ck:{say:'每 10 度 2 倍，10 度到 40 度有幾次？',q:'每升高 10°C 速率變 2 倍，由 10°C 升到 40°C，變成幾倍？',o:['6 倍','8 倍','4 倍'],a:1,h:['要相乘，不是相加。','','是 3 次，不是 2 次。'],r:'$2\\times 2\\times 2=8$ 倍。'},
 draw({k,u,s}){const S=(T,t)=>so('tem',{T,t},[0]);if(k==='try'){const t=80/2**((s.T-20)/10);return fr(140,T(16,46,'需要的時間','bd','start')+rc_(120,30,t*1.4,24,'#ffd84d')+T(16,102,'反應速率','bd','start')+rc_(120,86,80/t*13,24,'#d6382c'),`${s.T}°C：<b>${t} 秒</b>，速率是 20°C 的 <b>${80/t} 倍</b>`)}
  if(k==='guess')return S(20,0);if(k==='20')return S(20,go5(u,0,80,5,9));if(k==='40')return S(40,go5(u,0,20,5,6));
  if(k==='ti')return fr(140,[['20°C',80],['30°C',40],['40°C',20]].map(([t,v],i)=>T(20,40+i*38,t,'bd','start')+rc_(76,24+i*38,v*2.8,22,'#ffd84d')+T(84+v*2.8,40+i*38,v+' 秒','sm','start')).join(''));
  if(k==='en')return fr(170,ln_(40,140,330,140,IK2)+cv_(x=>620*x*x*Math.exp(-x*x*9),0,1.15,x=>40+x*245,v=>140-v*2.4)+cv_(x=>330*x*x*Math.exp(-x*x*5.6),0,1.15,x=>40+x*245,v=>140-v*2.9,'stroke:#d6382c;stroke-width:3')+ln_(236,24,236,140,dhh)+T(244,40,'能量足夠','sm','start')+T(74,30,'低溫（藍）','sm','start')+T(178,64,'高溫（紅）','sm','start')+T(330,160,'粒子的能量','sm','end'));
  return fr(110,[10,20,30,40].map((t,i)=>bo_(14+i*88,36,60,40,t+'°C','','#ffe08a')+(i<3?arr(76+i*88,56,98+i*88,56,'v'):'')).join(''))}},
{id:'a4a',sec:'a4',s:'催化劑',title:'黑色粉末沒有變少',
 guess:{say:'雙氧水加入黑色的二氧化錳，馬上冒出大量的氣泡。',q:'反應完，二氧化錳的質量會怎樣？',o:['變少','不變','變多'],a:1},
 cues:[
 {k:'m',d:13,t:'左邊加了二氧化錳，一下子就完成。右邊沒有加，還在慢慢冒泡。',b:'參加了，又回來了|H|催化劑：改變**快慢**'},
 {k:'80',d:12,t:'只要等得夠久，右邊也會得到一樣多的氧氣。催化劑不會讓產物變多。',b:'產物的量**不變**'},
 {k:'w',d:11,t:'把黑色粉末過濾、烘乾，質量和原來一樣，可以再用一次。',b:'自己的質量**不變**'},
 {k:'en',d:13,clr:1,t:'身體裡也有催化劑，叫酵素。它很挑對象，唾液裡的只分解澱粉，而且太熱就壞掉。',b:'生物的催化劑：**酵素**'}],
 tr:{init:{h:10,c:0},ctl:[{k:'h',n:'雙氧水',min:10,max:40,step:10,u:' mL'},{k:'c',n:'二氧化錳',min:0,max:3,step:1,u:' g'}],task:[
  {t:'任務一：產生 100 mL 的氧氣，而且要很快完成。',say:'10 mL 的雙氧水產生 50 mL 的氧氣。',ok:s=>s.h===20&&s.c>0,r:'雙氧水要 **20 mL**，再加一些催化劑。'},
  {t:'任務二：雙氧水 40 mL，用 3 g 的催化劑，會得到幾 mL？做出來看看。',say:'只看雙氧水有多少。',ok:s=>s.h===40&&s.c===3,r:'$4\\times 50=200$ mL，催化劑加多少都一樣。'}]},
 ck:{say:'哪一個決定產物有多少？',q:'要得到更多的氧氣，應該怎麼做？',o:['加更多二氧化錳','加更多雙氧水','把溫度升高'],a:1,h:['只會更快。','','也只會更快。'],r:'產物的量，由**反應物**決定。'},
 draw({k,u,s}){if(k==='try'){const v=s.h*5,t=s.c?[0,20,12,8][s.c]:900;return fr(140,T(16,46,'氧氣的總量','bd','start')+rc_(116,30,v*1.1,24,'#a9d3ea')+T(16,102,'完成的時間','bd','start')+rc_(116,86,Math.min(224,t*2),24,'#ffd84d'),`總量 <b>${v} mL</b>，${s.c?'大約 '+t+' 秒完成':'要等很久'}`)}
  if(k==='guess')return fr(150,tt_(156,14,48,120,76,'#dff0f8')+[[168,120],[180,124],[192,120],[174,112],[186,113]].map(p=>cr_(p[0],p[1],4,'#222','stroke:none')).join('')+[[170,90],[186,82],[178,70],[192,96]].map(p=>cr_(p[0],p[1],4,'#fff','stroke:#2f7fb5;stroke-width:1.5')).join(''));
  if(k==='w')return fr(130,bo_(30,36,110,60,'反應前','1.0 g','#cfd6da')+arr(152,66,208,66,'v')+bo_(220,36,110,60,'反應後','1.0 g','#cfd6da'));if(k==='en')return fr(130,bo_(24,36,100,56,'澱粉','','#f8efd8')+arr(134,64,216,64,'v')+T(175,50,'唾液','sm')+bo_(228,36,100,56,'麥芽糖','','#ffe08a'));
  if(k==='check')return fr(120,[['二氧化錳','#cfd6da'],['雙氧水','#dff0f8'],['升高溫度','#f8c9b0']].map((a,i)=>bo_(20+i*112,34,96,52,a[0],'',a[1])).join(''));return so('cat',{t:k==='m'?go5(u,0,40,10,7):+k},[0,1])}},
{id:'b1a',sec:'b1',s:'可逆反應',title:'黃色變橘色，再變回來',
 guess:{say:'黃色的鉻酸鉀溶液，加酸變成橘色。',q:'再加入鹼，會怎樣？',o:['一直是橘色','變回黃色','變成無色'],a:1},
 cues:[
 {k:'-3',d:10,t:'這是黃色的鉻酸根離子。',b:'顏色變過去，又變回來|H|鉻酸根：**黃色**'},
 {k:'up',d:12,t:'加入酸，氫離子變多，往右變成橘色的二鉻酸根。這是正反應。',b:'加酸：往右，**橘色**'},
 {k:'dn',d:12,t:'加入鹼，把氫離子拿走，又往左變回黃色。這是逆反應。',b:'加鹼：往左，**黃色**'},
 {k:'no',d:12,clr:1,t:'兩個方向都能進行，叫可逆反應，用雙箭號表示。燃燒就很難倒回去。',b:'可逆反應：用 **⇌** 表示'}],
 tr:{init:{a:0},ctl:[{k:'a',n:'加入（右邊是酸，左邊是鹼）',min:-3,max:3,step:1,u:'',f:v=>v===0?'都不加':(v>0?'酸 ':'鹼 ')+Math.abs(v)+' 滴'}],task:[
  {t:'任務一：讓溶液變成最橘。',say:'需要很多氫離子。',ok:s=>s.a===3,r:'H⁺ 最多，往**右**移動。'},
  {t:'任務二：再讓它變成最黃。',say:'把氫離子拿走。',ok:s=>s.a===-3,r:'OH⁻ 中和 H⁺，往**左**移動。'}]},
 ck:{say:'白色的硫酸銅，碰到什麼會變藍？',q:'白色的無水硫酸銅粉末變成藍色，表示有什麼？',o:['二氧化碳','氧氣','水'],a:2,h:['不會讓它變藍。','不會讓它變藍。',''],r:'加上**水**，變回藍色的晶體，是逆反應。'},
 draw({k,u,s}){const S=a=>so('rev',{a},[0]);if(k==='try')return S(s.a);if(k==='guess')return S(3);if(k==='up')return S(go5(u,-3,3,1,7));if(k==='dn')return S(go5(u,3,-3,-1,7));
  if(k==='no')return fr(140,xm_(180,46,'A ＋ B ⇌ C ＋ D',22)+xm_(180,98,'木頭 ＋ 氧 → 灰、CO₂、H₂O',16));if(k==='check')return fr(130,`<path d="M50 96Q90 50 130 96z" style="fill:#fff;stroke:var(--ink);stroke-width:2"/>`+arr(150,80,206,80,'v')+T(178,64,'？','bd')+`<path d="M226 96Q266 50 306 96z" style="fill:#2f6fd0;stroke:var(--ink);stroke-width:2"/>`);return S(+k)}},
{id:'b2a',sec:'b2',s:'平衡與移動',title:'看起來停了，其實沒有',
 guess:{say:'蓋緊的瓶子裡有水，放了好幾天，水面都沒有再下降。',q:'水還在蒸發嗎？',o:['停止了','還在蒸發'],a:1},
 cues:[
 {k:'c',d:13,t:'一開始只有蒸發。水蒸氣愈來愈多，凝結也愈來愈快，直到兩個一樣快。',b:'進來的和出去的一樣快|H|蒸發和凝結**一樣快**'},
 {k:'o',d:10,t:'如果沒有蓋子，水蒸氣跑掉，就不會平衡，水會乾掉。',b:'要在**密閉**的容器裡'},
 {k:'hot',d:13,clr:1,t:'改變條件，平衡會移動。二氧化氮是紅棕色。加熱時，往吸熱的方向，顏色變深。',b:'改變條件，平衡會移動|H|加熱：往**吸熱**的方向'},
 {k:'cold',d:11,t:'冷卻時，往放熱的方向，變成無色的分子，顏色變淡。',b:'冷卻：往**放熱**的方向'},
 {k:'cat',d:11,t:'催化劑讓兩邊一起變快，所以平衡不會移動，只是比較早到達。',b:'催化劑：平衡**不移動**'}],
 tr:{init:{r:4,l:0},ctl:[{k:'r',n:'正反應的速率',min:0,max:10,step:1,u:''},{k:'l',n:'逆反應的速率',min:0,max:10,step:1,u:''}],task:[
  {t:'任務一：讓它達到平衡，而且兩個方向都沒有停。',say:'平衡是速率相等，不是零。',ok:s=>s.r===s.l&&s.r>0&&s.r<10,r:'正、逆反應的速率**相等**，就是動態平衡。'},
  {t:'任務二：加入催化劑，兩邊都變成 10，還是平衡。',say:'兩邊一起變快。',ok:s=>s.r===10&&s.l===10,r:'一樣快地**變快**，平衡沒有移動。'}]},
 ck:{say:'製造氨是放熱反應。往哪邊會放熱？',q:'N₂ ＋ 3H₂ ⇌ 2NH₃ ＋ 熱。降低溫度，平衡往哪邊移動？',o:['往右，氨變多','往左，氨變少','不移動'],a:0,h:['','往左是吸熱。','溫度會讓平衡移動。'],r:'降溫，往放熱的**右邊**移動。'},
 draw({k,u,s}){if(k==='try'){const d=s.r-s.l;return fr(140,bo_(20,46,80,50,'反應物','','#cfe6f5')+bo_(260,46,80,50,'產物','','#f8c9b0')+(s.r?`<line x1="112" y1="58" x2="${128+s.r*11}" y2="58" style="stroke:#0b5fa5;stroke-width:6"/><path d="M${128+s.r*11} 50l14 8l-14 8z" style="fill:#0b5fa5"/>`:'')+(s.l?`<line x1="248" y1="86" x2="${232-s.l*11}" y2="86" style="stroke:#d6382c;stroke-width:6"/><path d="M${232-s.l*11} 78l-14 8l14 8z" style="fill:#d6382c"/>`:'')+T(180,40,'正反應','sm')+T(180,112,'逆反應','sm'),d>0?'產物變多':d<0?'反應物變多':s.r?'<b>動態平衡</b>':'兩個都停了，沒有反應')}
  if(k==='guess')return so('equ',{w:'c',t:6},[]);if(k==='c')return so('equ',{w:'c',t:go5(u,0,6,1,9)},[0,1]);if(k==='o')return so('equ',{w:'o',t:go5(u,0,6,1,7)},[0,1]);
  if(k==='hot')return so('lec',{T:go5(u,20,80,20,6)},[0]);if(k==='cold')return so('lec',{T:go5(u,80,0,-20,6)},[0]);if(k==='cat')return fr(130,bo_(20,40,80,50,'反應物','','#cfe6f5')+bo_(260,40,80,50,'產物','','#f8c9b0')+arr(116,54,246,54,'v')+arr(246,78,116,78,'f'));
  return fr(110,xm_(180,56,'N₂ ＋ 3H₂ ⇌ 2NH₃ ＋ 熱'))}});
const GO={"a1a":[[[0,10],[1,20]],[[0,20],[1,40]]],"a2a":[[[0,3]],[[0,4],[1,2]]],"a3a":[[[0,50]],[[0,40]]],"a4a":[[[0,20],[1,1]],[[0,40],[1,3]]],"b1a":[[[0,3]],[[0,-3]]],"b2a":[[[0,4],[1,4]],[[0,10],[1,10]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'rt',book:'index.html',secs:{"a1":{"no":"一","t":"每秒變多少","p":"7-1 反應的快慢","hue":{"V":"x","t":"a"}},"a2":{"no":"二","t":"多碰幾次","p":"7-1 反應的快慢","hue":{"V":"x","t":"a"}},"a3":{"no":"三","t":"碰得更用力","p":"7-1 反應的快慢","hue":{"V":"x","t":"a"}},"a4":{"no":"四","t":"找幫手","p":"7-1 反應的快慢","hue":{"V":"x","t":"a"}},"b1":{"no":"一","t":"可以來，也可以回","p":"7-2 會倒回去的反應","hue":{"V":"x","t":"a"}},"b2":{"no":"二","t":"看起來停了","p":"7-2 會倒回去的反應","hue":{"V":"x","t":"a"}}},lessons:LS});
