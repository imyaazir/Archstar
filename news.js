// News banners on Home. Who sees each one is decided by the server.
{
const $=i=>document.getElementById(i),
 COL={teal:['Teal','#0b6e69','#17b3a3'],night:['Night','#10163a','#37479f'],pink:['Pink','#a3155c','#ff5fa2'],blue:['Blue','#1d3f9e','#3d8bff'],orange:['Orange','#b85400','#ff9d2e'],red:['Red · urgent','#9c1f2e','#ff4d5e'],purple:['Purple','#4b2d9c','#a274ff'],green:['Green','#1c6b33','#3fbf63']},
 ICON=['📢','🎉','🎯','🏆','⚠️','🏭','📅','💰'],
 ROLES=[['sales','Sales team'],['prod','Production team'],['hr','HR'],['admin','Admins']];
let C,uid='',D={items:[]},at=0,busy=false,dlg=null,ed=null;
const e=s=>C.esc(s),num=v=>Number(v).toLocaleString('en-IN'),
 day=(n=0)=>{const d=new Date(Date.now()+n*864e5);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)},
 dm=s=>s.split('-').reverse().join('/');
async function load(force){const id=C.me();if(id!==uid){uid=id;D={items:[]};at=0}
 if(!id||busy||(!force&&Date.now()-at<6e4))return draw();busy=true;
 try{const d=await C.rpc('list');if(id===uid&&d?.items){D=d;at=Date.now()}}catch(x){}busy=false;draw();if(dlg&&!ed)panel()}
const FLAG=['#ffd23f','#ff5c8a','#46d6c5','#ff8a3d','#b18cff'],
 bunting=(x0,x1,y0,y1)=>{let o=`<path d="M${x0} ${y0}Q${(x0+x1)/2} ${Math.max(y0,y1)+14} ${x1} ${y1}" fill="none" stroke="#ffffff80" stroke-width="1.5"/>`;for(let i=0;i<6;i++){const t=(i+.5)/6,x=x0+(x1-x0)*t,y=(1-t)*(1-t)*y0+2*(1-t)*t*(Math.max(y0,y1)+14)+t*t*y1;o+=`<path d="M${x-7} ${y}h14l-7 15z" fill="${FLAG[i%5]}"/>`}return o},
 spark=(x,y,r,c='#fff')=>`<path d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z" fill="${c}"/>`,
 TOP=`<svg class="pt" viewBox="0 0 360 66" aria-hidden="true">${bunting(-6,132,4,20)}${bunting(228,366,20,4)}<circle cx="180" cy="34" r="27" fill="#ffffff14"/>${spark(180,34,29,'#ffd23f')}${spark(180,34,13)}${spark(146,48,7)}${spark(219,19,9,'#ffd23f')}${spark(236,52,5)}</svg>`,
 DOOR=`<svg class="pl" viewBox="0 0 70 118" aria-hidden="true"><rect x="3" y="3" width="64" height="112" rx="3" fill="#7a3f1d" stroke="#ffd98a" stroke-width="4"/><g fill="#ffffff12" stroke="#e9b46a" stroke-width="2"><rect x="12" y="12" width="46" height="38" rx="2"/><rect x="12" y="58" width="46" height="48" rx="2"/></g><path d="M23 14v34M35 14v34M47 14v34" stroke="#ffd98a" stroke-width="1.6"/><circle cx="54" cy="66" r="4" fill="#ffd23f"/></svg>`,
 WIN=`<svg class="pr" viewBox="0 0 78 92" aria-hidden="true"><rect x="3" y="3" width="72" height="82" rx="3" fill="#bfe9ff" stroke="#ffd98a" stroke-width="5"/><path d="M39 4v80" stroke="#ffd98a" stroke-width="4"/><path d="M8 24h62M8 45h62M8 66h62" stroke="#7a3f1d" stroke-width="2"/><path d="M12 62 30 14M48 78 66 30" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M0 88h78" stroke="#ffd98a" stroke-width="6"/></svg>`;
// artwork for the big designs, all drawn for ARCHSTAR
const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),cir=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
 top=s=>`<svg class="pt" viewBox="0 0 360 66" aria-hidden="true">${s}</svg>`,side=(k,s)=>`<svg class="${k}" viewBox="0 0 80 100" aria-hidden="true">${s}</svg>`,
 confetti=()=>R(34,i=>{const x=(i*67+13)%356,y=(i*29+7)%60;return i%3?`<rect x="${x}" y="${y}" width="5" height="10" rx="2" fill="${FLAG[i%5]}" transform="rotate(${i*41} ${x} ${y})"/>`:cir(x,y,3.5,FLAG[i%5])}),
 stars=()=>spark(180,32,24,'#ffd23f')+spark(180,32,11)+spark(120,20,9,'#ffd23f')+spark(244,44,8)+spark(62,40,7)+spark(300,18,11,'#ffd23f')+spark(28,14,6)+spark(338,48,6),
 balloon=(x,y,c)=>`<path d="M${x} ${y+19}q-8 22 3 44" fill="none" stroke="#ffffffaa" stroke-width="1.2"/><ellipse cx="${x}" cy="${y}" rx="15" ry="19" fill="${c}"/><ellipse cx="${x-5}" cy="${y-7}" rx="3.5" ry="6" fill="#fff7"/><path d="M${x-4} ${y+22}l4-5 4 5z" fill="${c}"/>`,
 garland=()=>R(25,i=>{const x=i*15,y=10+Math.sin((i%12)/12*Math.PI)*18;return cir(x,y,8.5,i%2?'#ff9d1f':'#ffd23f')+cir(x,y,3,'#c2520a')+(i%6===3?R(3,j=>cir(x,y+13+j*9,4,j%2?'#ffd23f':'#ff9d1f')):'')}),
 flower=(cx,cy)=>[[34,'#ff5c8a',14],[25,'#ff9d1f',12],[16,'#ffd23f',10],[8,'#fff',8]].map(([r,c,n],k)=>R(n,i=>{const a=i/n*6.283+k*.25;return cir((cx+Math.cos(a)*r).toFixed(1),(cy+Math.sin(a)*r).toFixed(1),(r*.36).toFixed(1),c)})+cir(cx,cy,r*.8,c)).join('')+cir(cx,cy,5,'#1c9a5b'),
 lamp=(x)=>`<path d="M${x-26} 74q26 30 52 0q-26 9-52 0z" fill="#c8561b"/><path d="M${x-26} 74q26-10 52 0q-26 9-52 0z" fill="#ffb347"/><path d="M${x} 34q15 20 0 36q-15-16 0-36z" fill="#ffd23f"/><path d="M${x} 50q6 9 0 18q-6-9 0-18z" fill="#ff7a1a"/>`,
 lights=()=>`<path d="M0 8Q90 46 180 14Q270 46 360 8" fill="none" stroke="#fff6" stroke-width="1.5"/>`+R(17,i=>{const x=12+i*21,t=(x%180)/180,y=(x<180?8+(14-8)*t:14+(8-14)*t)+2*(1-t)*t*34+7;return cir(x,y,9,FLAG[i%5]+'44')+cir(x,y,5,FLAG[i%5])}),
 lantern=(x,y)=>`<path d="M${x} 0V${y}" stroke="#ffe3a1" stroke-width="1.2"/><path d="M${x-8} ${y}h16l-2 5h-12z" fill="#ffd23f"/><path d="M${x-6} ${y+5}h12q9 10 0 22h-12q-9-12 0-22z" fill="#ffd23f55" stroke="#ffd23f" stroke-width="2"/><path d="M${x-6} ${y+27}h12l-6 7z" fill="#ffd23f"/>`,
 gift=`<rect x="14" y="52" width="52" height="42" rx="4" fill="#e23d5b"/><rect x="10" y="40" width="60" height="16" rx="4" fill="#ff5c7a"/><path d="M36 40h9v54h-9z" fill="#ffd23f"/><path d="M40 40q-24-4-16-18q10-6 16 18q6-24 16-18q8 14-16 18z" fill="#ffd23f"/>`,
 cone=`<path d="M40 14 62 88H18z" fill="#ff7a1a"/><path d="M32 40h16l5 16H27zM23 70h34l4 12H19z" fill="#fff"/><rect x="8" y="86" width="64" height="9" rx="3" fill="#ff9d3f"/>`,
 SCENE={
 party:{n:'Archstar',top:()=>TOP,l:DOOR,r:WIN},
 balloons:{n:'Celebration',top:()=>top(confetti()),l:side('pl',balloon(26,34,'#ff5c8a')+balloon(54,22,'#ffd23f')+balloon(46,54,'#46d6c5')),r:side('pr',balloon(54,34,'#b18cff')+balloon(26,22,'#ff8a3d')+balloon(34,54,'#ff5c8a'))},
 winner:{n:'Winner',top:()=>top(stars()),l:side('pl',`<path d="M18 14h44v20q0 24-22 26q-22-2-22-26z" fill="#ffd23f"/><path d="M18 20H6q0 22 18 24M62 20h12q0 22-18 24" fill="none" stroke="#ffd23f" stroke-width="5"/><path d="M35 58h10v18H35z" fill="#e0a100"/><rect x="20" y="76" width="40" height="14" rx="3" fill="#8a4b16"/>${spark(40,32,13)}`),r:side('pr',cir(40,52,36,'#fff')+cir(40,52,26,'#e23d5b')+cir(40,52,16,'#fff')+cir(40,52,7,'#e23d5b')+`<path d="M40 52 70 20" stroke="#ffd23f" stroke-width="5"/><path d="M64 14l4 12 12 2-8-12z" fill="#ffd23f"/>`)},
 onam:{n:'Onam',top:()=>top(garland()),l:side('pl',flower(40,58)),r:side('pr',flower(40,58))},
 diwali:{n:'Diwali',top:()=>top(lights()),l:side('pl',lamp(40)),r:side('pr',lamp(40))},
 eid:{n:'Eid',top:()=>top(lantern(40,8)+lantern(92,18)+lantern(268,18)+lantern(320,8)+spark(180,30,12,'#ffd23f')+spark(140,48,6)+spark(222,14,7)),l:side('pl',`<path d="M50 16a36 36 0 1 0 22 58a30 30 0 1 1-22-58z" fill="#ffd23f"/>${spark(60,40,11,'#ffd23f')}`),r:side('pr',`<path d="M8 96V54q0-22 32-40q32 18 32 40v42z" fill="#ffd23f33" stroke="#ffd23f" stroke-width="3"/><path d="M26 96V66q0-10 14-18q14 8 14 18v30z" fill="#ffd23f"/>`)},
 christmas:{n:'Christmas',top:()=>top(R(40,i=>cir((i*53+9)%360,(i*23+5)%62,1.5+i%3,'#fff'))),l:side('pl',`<path d="M40 8 62 38H52l18 26H56l18 24H6l18-24H10l18-26H18z" fill="#1fa05a"/><rect x="34" y="88" width="12" height="10" fill="#8a4b16"/>${cir(32,42,4,'#ff5c7a')}${cir(50,58,4,'#ffd23f')}${cir(30,74,4,'#46d6c5')}${cir(54,80,4,'#ff5c7a')}${spark(40,9,10,'#ffd23f')}`),r:side('pr',gift)},
 offer:{n:'Big offer',top:()=>top(R(13,i=>`<path d="M180 88 ${i*36-42} -6h18z" fill="#ffffff1c"/>`)+stars()),l:side('pl',`<path d="M10 24h34l30 36-32 34-32-34z" fill="#ffd23f"/>${cir(22,36,5,'#7c3200')}<text x="42" y="74" font-size="30" font-weight="900" text-anchor="middle" fill="#c2201f">%</text>`),r:side('pr',`<path d="M26 38q0-26 14-26t14 26" fill="none" stroke="#fff" stroke-width="4"/><path d="M12 34h56l6 60H6z" fill="#ff5c8a"/>${spark(40,64,16,'#ffd23f')}`)},
 holiday:{n:'Holiday',top:()=>top(cir(180,66,44,'#ffd23f44')+cir(180,66,30,'#ffd23f')+R(7,i=>{const a=Math.PI+(i+.5)/7*Math.PI;return`<path d="M${180+Math.cos(a)*38} ${66+Math.sin(a)*38}L${180+Math.cos(a)*56} ${66+Math.sin(a)*56}" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>`})),l:side('pl',`<path d="M36 96q10-34 2-60h8q10 30 2 60z" fill="#a9662f"/><path d="M42 36Q14 20 4 44q20-14 38-8Q30 6 8 12q24 0 34 24q4-30 32-26q-22 4-32 26q22-12 36 8q-18-10-36-8z" fill="#2fbf71" stroke="#2fbf71" stroke-width="3"/>`),r:side('pr',`<path d="M4 48Q40 0 76 48z" fill="#ff5c8a"/><path d="M28 48Q40 4 52 48z" fill="#fff"/><path d="M40 46v48" stroke="#fff" stroke-width="4"/><path d="M8 96q32-16 64 0z" fill="#ffd98a"/>`)},
 safety:{n:'Safety alert',top:()=>top(`<rect width="360" height="26" fill="#ffd23f"/>`+R(15,i=>`<path d="M${i*28-10} 26l18-26h14l-18 26z" fill="#1d1d1d"/>`)+`<path d="M180 30 200 62h-40z" fill="#ffd23f"/><path d="M177 40h6v12h-6zM177 55h6v5h-6z" fill="#1d1d1d"/>`),l:side('pl',cone),r:side('pr',`<path d="M10 68q0-40 30-40t30 40z" fill="#ffd23f"/><path d="M33 28h14v22H33z" fill="#ffe580"/><rect x="4" y="66" width="72" height="10" rx="5" fill="#e0a100"/>`)},
 birthday:{n:'Birthday',top:()=>top(bunting(-6,366,4,4)+confetti()),l:side('pl',`<rect x="8" y="60" width="64" height="32" rx="5" fill="#ff8fab"/><rect x="16" y="40" width="48" height="22" rx="5" fill="#fff1c1"/><path d="M8 66q8 10 16 0t16 0t16 0t16 0v-6H8z" fill="#fff"/><path d="M28 40V26M40 40V22M52 40V26" stroke="#46d6c5" stroke-width="5"/>${spark(28,19,7,'#ffd23f')}${spark(40,15,7,'#ffd23f')}${spark(52,19,7,'#ffd23f')}`),r:side('pr',gift)}};
const css=document.createElement('style');css.textContent=`
#news .nbn{grid-column:1/-1}#news .nbn.half{grid-column:span 1}
.nbn.st-festive{display:block;position:relative;padding:0 0 18px;text-align:center;border-radius:26px;background:radial-gradient(120% 90% at 50% 0,var(--b),var(--a) 70%)}
.st-festive .pt{display:block;width:100%;height:auto}.st-festive .pl,.st-festive .pr{position:absolute;bottom:-10px;width:17%;max-width:90px;height:auto;filter:drop-shadow(0 6px 10px #0006)}.st-festive .pl{left:8px;transform:rotate(-7deg)}.st-festive .pr{right:8px;bottom:-4px;transform:rotate(7deg)}
.st-festive .ei{position:absolute;bottom:8px;font-size:44px;line-height:1}.st-festive .ei.l{left:10px;transform:rotate(-12deg)}.st-festive .ei.r{right:10px;transform:rotate(12deg)}
.nbn.st-festive>div{position:relative;padding:14px 14px 0}.nbn.st-festive.art>div{padding-left:20%;padding-right:20%}.nbn.st-festive.top>div{padding-top:2px}
.nbn.st-festive h3{font:italic 900 clamp(22px,7.6vw,38px)/1.08 var(--head);text-transform:uppercase;color:#ffd23f;text-shadow:0 2px 0 #b9570a,0 4px 0 #7c3200,0 9px 14px #0007;overflow-wrap:break-word}
.nbn.st-festive.long h3{font-size:clamp(18px,5.8vw,32px)}.nbn.st-festive.sz-s.long h3{font-size:clamp(13px,3.6vw,18px)}
.nbn.st-festive.tc-white h3{color:#fff;text-shadow:0 2px 0 #00000055,0 9px 14px #0007}
.nbn.st-festive p{display:inline-block;margin:12px 0 0;background:#fff;color:#17292a;font-weight:700;font-size:13px;border-radius:14px;padding:6px 12px}.st-festive .nbar{margin-top:12px}
.nbn.st-festive.sz-m{padding-bottom:14px}.st-festive.sz-m .pt{width:72%;margin:0 auto}.nbn.st-festive.sz-m h3{font-size:clamp(18px,5.6vw,28px)}.st-festive.sz-m .pl,.st-festive.sz-m .pr{width:13%}.st-festive.sz-m .ei{font-size:32px}.nbn.st-festive.sz-m p{margin-top:8px}
.nbn.st-festive.sz-s{padding-bottom:12px}.nbn.st-festive.sz-s h3{font-size:clamp(15px,4.6vw,22px)}.nbn.st-festive.sz-s>div{padding-left:10px;padding-right:10px}.nbn.st-festive.sz-s.art{padding-bottom:52px}.st-festive.sz-s .pl,.st-festive.sz-s .pr{width:24%}.st-festive.sz-s .ei{font-size:28px}.nbn.st-festive.sz-s p{font-size:12px;margin-top:8px}
.nbn.st-simple.sz-s,.nbn.st-light.sz-s{flex-direction:column;gap:6px}
.nbn.st-simple.sz-l,.nbn.st-light.sz-l{flex-direction:column;align-items:center;text-align:center;padding:26px 18px}.st-simple.sz-l .nic,.st-light.sz-l .nic{font-size:46px}.nbn.st-simple.sz-l h3,.nbn.st-light.sz-l h3{font-size:24px}.nbn.sz-l>div{width:100%}
.nbn.st-light{background:var(--tile,#fff);color:var(--ink,#15292a);border-left:7px solid var(--a)}.nbn.st-light h3,.nbn.st-light small{color:var(--ink,#15292a)}.st-light .nbar{background:var(--line,#dce7e7)}.st-light .nbar i{background:var(--a)}
.nbn.st-picture{display:block;position:relative;padding:0;min-height:90px}.st-picture img{display:block;width:100%;aspect-ratio:2.3;object-fit:cover}.st-picture.sz-l img{aspect-ratio:4/3}.st-picture.sz-s img{aspect-ratio:1}
.nbn.st-picture>div{padding:10px 14px}.nbn.st-picture.over>div{position:absolute;left:0;right:0;bottom:0;padding:34px 14px 12px;background:linear-gradient(#0000,#000c)}
.nseg{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.nseg button{padding:8px 12px;font-size:14px}.nseg button.on{background:var(--blue);color:#fff;border-color:var(--blue)}`;document.head.append(css);
const OPTS={st:['Design',[['festive','Festive'],['simple','Simple'],['light','Light'],['picture','My picture']]],size:['Size',[['s','Small'],['m','Medium'],['l','Large']]],art:['Side artwork',[['home','Design artwork'],['icon','Big icons'],['none','None']]],top:['Top decoration',[['flags','Show'],['none','None']]],tc:['Heading colour',[['gold','Gold'],['white','White']]],words:['Words on the picture',[['1','Show'],['0','Hide']]]},
 BIG={st:'festive',size:'l',scene:'party',art:'home',top:'flags',tc:'gold',words:'1'},SMALL={st:'simple',size:'s',scene:'party',art:'none',top:'none',tc:'white',words:'1'},
 look=(n,first)=>({...(first?BIG:SMALL),...(n.look||{})});
// uploaded pictures are fetched once and kept, not sent with every refresh
const PIC={};
function picture(n){if(n.img)return n.img;if(!n.pic)return'';if(PIC[n.pic]!=null)return PIC[n.pic];PIC[n.pic]='';
 try{PIC[n.pic]=localStorage.getItem('archstar-bn-'+n.pic)||''}catch(x){}if(PIC[n.pic])return PIC[n.pic];
 C.rpc('img',{id:n.id}).then(r=>{if(!r?.img)return;PIC[n.pic]=r.img;try{for(const k of Object.keys(localStorage))if(k.startsWith('archstar-bn-'))localStorage.removeItem(k);localStorage.setItem('archstar-bn-'+n.pic,r.img)}catch(x){}draw()}).catch(()=>{delete PIC[n.pic]});return''}
function banner(n,o){const c=COL[n.color]||COL.teal,p=n.target>0?Math.min(100,Math.round((n.done||0)/n.target*100)):null,left=n.target-(n.done||0),pic=o.st==='picture',fest=o.st==='festive';
 const text=`<h3>${e(n.title)}</h3>${n.body?`<p>${e(n.body)}</p>`:''}${p==null?'':`<div class="nbar"><i style="width:${p}%"></i></div><small>${num(n.done||0)} of ${num(n.target)} · ${p}%${left>0?` · <b>${num(left)} to go</b>`:' · Target achieved 🎉'}</small>`}`;
 const cls=`nbn st-${e(o.st)} sz-${e(o.size)}${o.half?' half':''}${fest?` tc-${e(o.tc)}${o.art!=='none'?' art':''}${o.top==='flags'?' top':''}`:''}${pic&&o.words==='1'?' over':''}${fest&&/\S{11,}/.test(n.title||'')?' long':''}`;
 const S=SCENE[o.scene]||SCENE.party,sides=!fest||o.art==='none'?'':o.art==='icon'?`<span class="ei l">${e(n.icon||'📢')}</span><span class="ei r">${e(n.icon||'📢')}</span>`:S.l+S.r;
 const src=pic?picture(n):'';
 return`<article class="${cls}" style="--a:${c[1]};--b:${c[2]}">${fest?(o.top==='flags'?S.top():'')+sides:pic?(src?`<img src="${e(src)}" alt="${e(n.title)}">`:''):`<span class="nic">${e(n.icon||'📢')}</span>`}${pic&&o.words!=='1'&&src?'':`<div>${text}</div>`}</article>`}
function draw(){const box=$('news');if(box){const L=uid?D.items:[];box.hidden=!L.length;const O=L.map((n,i)=>look(n,!i));for(let i=0;i<O.length;i++)if(O[i].size==='s'&&O[i+1]?.size==='s'){O[i].half=O[i+1].half=true;i++}box.innerHTML=L.map((n,i)=>banner(n,O[i])).join('')}
 const t=$('tiles');if(!t)return;t.querySelector('[data-news]')?.remove();
 if(uid&&D.manage)t.insertAdjacentHTML('beforeend',`<a href="#home" data-news="1"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h3l8 4V6l-8 4H4Z"/><path d="M18 9.5a3.5 3.5 0 0 1 0 5M7 14l1.5 5h2.5"/></svg>News banners</a>`)}
const audText=a=>a.all?'Everyone':[...(a.roles||[]).map(r=>ROLES.find(x=>x[0]===r)?.[1]||r),...(a.deps||[]).map(C.dep),...(a.users||[]).map(i=>D.people?.find(p=>p.id===i)?.n||'1 person')].join(', ');
const state=n=>n.to<day()?'Ended':n.from>day()?'From '+dm(n.from):'Live till '+dm(n.to);
// ready-made starting points: tapping one dresses the whole banner
const TPL={party:['purple','🎉','Great news','Something to celebrate'],balloons:['pink','🎈','Congratulations','Well done, team'],winner:['night','🏆','Target achieved','Best month so far'],onam:['green','🌼','Happy Onam','Wishing you a joyful Onam'],diwali:['night','🪔','Happy Diwali','Wishing you light and success'],eid:['teal','🌙','Eid Mubarak','Wishing you and your family a blessed Eid'],christmas:['red','🎄','Merry Christmas','Happy holidays to all'],offer:['orange','🏷️','Special offer','Tell your customers today'],holiday:['blue','🌴','Holiday','Office will be closed'],safety:['red','⚠️','Safety first','Wear your safety gear'],birthday:['pink','🎂','Happy birthday','Have a wonderful day']},
 ICONS=[...new Set([...ICON,...Object.values(TPL).map(t=>t[1]),'⭐','🔥','🚚','🤝'])],
 DESIGNS=[...Object.keys(TPL).map(k=>['festive',k,SCENE[k].n]),['simple','party','Simple colour'],['light','party','Light card'],['picture','party','My picture']],
 STEPS=[['design','🎨','Design'],['words','✏️','Words'],['style','✨','Style'],['send','🚀','Send']],
 DAYS=[[0,'Today only'],[1,'Till tomorrow'],[6,'One week'],[29,'One month']];
const seg=(k,L)=>`<div class="nseg">${L.map(([v,x])=>`<button type="button" data-o="${k}" data-v="${v}">${x}</button>`).join('')}</div>`,group=(k,body)=>`<div id="no-${k}"><h4>${OPTS[k][0]}</h4>${body||seg(k,OPTS[k][1])}</div>`;
function thumb([st,scene,name]){const t=TPL[scene],n={title:st==='festive'?t[2]:name,body:'',color:st==='festive'?t[0]:'teal',icon:st==='festive'?t[1]:'📢'};
 return`<button type="button" class="nth" data-dz="${st}:${scene}"><span class="nmini">${st==='picture'?'<span class="nup">🖼️<b>Upload</b></span>':banner(n,{...BIG,st,scene,size:st==='festive'?'l':'s'})}</span><span class="nname">${name}</span></button>`}
function panel(){const box=dlg.firstChild;box.className='abox nbox';
 if(!ed){box.innerHTML=`<div class="nhead"><h2>News banners</h2><button type="button" data-nx="1" aria-label="Close">✕</button></div><button type="button" class="p nbig" data-nw="1">＋ Make a banner</button>${(D.all||[]).map((n,i)=>`<div class="nrow">${banner(n,look(n,!i))}<div class="nmeta"><b class="${n.to<day()?'off':''}">${state(n)}</b><small class="dim">${e(audText(n.aud))}</small></div><div class="nacts"><button type="button" data-ne="${n.id}">✏️ Edit</button><button type="button" data-nd="${n.id}">🗑️ Delete</button></div></div>`).join('')||'<p class="dim" style="text-align:center">No banners yet. Make your first one.</p>'}`;return}
 const a=ed.aud,ck=(k,v,t,on)=>`<label class="ck"><input type="checkbox" data-${k}="${e(v)}" ${on?'checked':''}>${e(t)}</label>`,page=(k,h)=>`<div class="npage" data-page="${k}">${h}</div>`;
 box.innerHTML=`<div class="ntop"><div class="nhead"><button type="button" data-nb="1" aria-label="Back">‹</button><h2>${ed.id?'Edit banner':'New banner'}</h2><button type="button" data-dice="1">🎲 Surprise me</button></div><div id="npv"></div><div class="nsteps">${STEPS.map(([k,i,t])=>`<button type="button" data-step="${k}"><i>${i}</i>${t}</button>`).join('')}</div></div>
 ${page('design',`<p class="dim">Tap a design. You can change everything after.</p><div class="ngal">${DESIGNS.map(thumb).join('')}</div><div id="no-pic"><label>Choose a picture (wide pictures look best)<input type="file" id="n-pic" accept="image/*"></label>${ed.pic||ed.img?'<button type="button" data-np="1" style="margin:8px 0">Remove picture</button>':''}</div>`)}
 ${page('words',`<label>Heading<input id="n-t" maxlength="80" value="${e(ed.title)}" placeholder="Tomorrow is a holiday"></label><label style="margin-top:10px">Message (optional)<textarea id="n-b" maxlength="300" rows="3">${e(ed.body)}</textarea></label><h4>Icon</h4><div class="nic-row">${ICONS.map(i=>`<button type="button" data-ni="${i}">${i}</button>`).join('')}</div>
 <details ${ed.target!=null?'open':''}><summary>Add a target bar</summary><div class="g" style="margin-top:8px"><label>Target (optional)<input id="n-g" inputmode="decimal" value="${ed.target??''}"></label><label>Achieved<input id="n-d" inputmode="decimal" value="${ed.done??''}"></label></div></details>`)}
 ${page('style',`${group('size',`<div class="nseg nsizes">${OPTS.size[1].map(([v,x])=>`<button type="button" data-o="size" data-v="${v}"><i class="sh-${v}"></i>${x}</button>`).join('')}</div>`)}<h4>Colour</h4><div class="nic-row">${Object.entries(COL).map(([k,c])=>`<button type="button" data-nc="${k}" aria-label="${c[0]}" class="nsw" style="background:linear-gradient(135deg,${c[1]},${c[2]})"></button>`).join('')}</div>${group('art')}${group('top')}${group('tc')}${group('words')}`)}
 ${page('send',`<h4>How long?</h4><div class="nseg">${DAYS.map(([n,t])=>`<button type="button" data-days="${n}">${t}</button>`).join('')}</div><div class="g"><label>Show from<input type="date" id="n-f" value="${ed.from}"></label><label>Till<input type="date" id="n-u" value="${ed.to}"></label></div>
 <h4>Who should see it?</h4>${ck('nall','1','Everyone',a.all)}<div id="n-some" ${a.all?'hidden':''}><div class="sg">${ROLES.map(([k,t])=>ck('nr',k,t,a.roles?.includes(k))).join('')}</div>
 <details ${a.deps?.length?'open':''}><summary>Production sections</summary><div class="sg">${C.deps().map(d=>ck('nd2',d,C.dep(d),a.deps?.includes(d))).join('')}</div></details>
 <details ${a.users?.length?'open':''}><summary>Selected people</summary><div class="sg">${(D.people||[]).map(p=>ck('nu',p.id,p.n,a.users?.includes(p.id))).join('')}</div></details></div>`)}
 <div class="nfoot"><p class="bad" id="n-err" hidden></p><div><button type="button" data-next="1">Next ›</button><button type="button" class="p" data-ns="1">🚀 Publish</button></div></div>`;
 step(ed.step||'design');preview()}
function step(k){ed.step=k;dlg.querySelectorAll('[data-page]').forEach(x=>x.hidden=x.dataset.page!==k);dlg.querySelectorAll('[data-step]').forEach(x=>x.classList.toggle('on',x.dataset.step===k));dlg.querySelector('[data-next]').hidden=k==='send'}
const val=i=>$(i).value.trim(),nv=i=>{const v=val(i).replace(/,/g,'');return v===''||isNaN(+v)?null:+v},picked=k=>[...dlg.querySelectorAll(`[data-${k}]:checked`)].map(x=>x.getAttribute('data-'+k));
function read(){Object.assign(ed,{title:val('n-t'),body:val('n-b'),from:val('n-f'),to:val('n-u'),target:nv('n-g'),done:nv('n-d'),aud:dlg.querySelector('[data-nall]').checked?{all:true}:{roles:picked('nr'),deps:picked('nd2'),users:picked('nu')}})}
function preview(){const o=ed.look;$('npv').innerHTML=banner({...ed,title:ed.title||'Your heading',img:ed.img===undefined?picture(ed):ed.img||''},o);
 const fest=o.st==='festive';for(const[k,v]of Object.entries({art:fest,top:fest,tc:fest,words:o.st==='picture',pic:o.st==='picture'}))$('no-'+k).hidden=!v;
 const mark=(q,on)=>dlg.querySelectorAll(q).forEach(b=>b.classList.toggle('on',on(b)));
 mark('[data-o]',b=>o[b.dataset.o]===b.dataset.v);mark('[data-dz]',b=>b.dataset.dz===o.st+':'+(fest?o.scene:'party'));mark('[data-ni]',b=>b.dataset.ni===ed.icon);mark('[data-nc]',b=>b.dataset.nc===ed.color);
 mark('[data-days]',b=>ed.from===day()&&ed.to===day(+b.dataset.days))}
function dress(st,scene){read();ed.look={...ed.look,st,scene};
 if(st==='festive'){const t=TPL[scene],mine=v=>v&&!Object.values(TPL).some(x=>x[2]===v||x[3]===v);ed.color=t[0];ed.icon=t[1];ed.look.art='home';ed.look.top='flags';if(ed.look.size==='s')ed.look.size='l';
  if(!mine(ed.title))$('n-t').value=t[2];if(!mine(ed.body))$('n-b').value=t[3]}
 read();preview();$('npv').firstChild?.classList.add('pop')}
const err=(t,k)=>{$('n-err').textContent=t;$('n-err').hidden=!t;if(t&&k)step(k)};
function party(){const box=document.createElement('div');box.className='nconf';box.innerHTML=R(70,i=>`<i style="left:${Math.random()*100}%;background:${FLAG[i%5]};animation-delay:${Math.random()*.4}s;animation-duration:${1.2+Math.random()}s"></i>`);document.body.append(box);setTimeout(()=>box.remove(),2800)}
async function save(b){read();const a=ed.aud;
 if(!ed.title)return err('Type a heading.','words');if(!ed.from||!ed.to||ed.to<ed.from)return err('Check the dates.','send');
 if(!a.all&&!(a.roles.length||a.deps.length||a.users.length))return err('Choose who should see it.','send');
 if(ed.look.st==='picture'&&!ed.img&&!ed.pic)return err('Choose a picture.','design');
 const{step:_,...out}=ed;b.disabled=true;try{await C.rpc('save',out);ed=null;party();await load(true);panel()}catch(x){b.disabled=false;err('Could not publish. Check the internet and try again.')}}
function shrink(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);for(const[w,q]of[[1080,.8],[900,.72],[720,.65],[560,.6]]){const k=Math.min(1,w/im.width),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(im,0,0,cv.width,cv.height);const d=cv.toDataURL('image/jpeg',q);if(d.length<250000)return ok(d)}no()};im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u})}
function open(){dlg=document.createElement('div');dlg.className='amod';dlg.innerHTML='<div class="abox"></div>';document.body.append(dlg);ed=null;panel();load(true);
 dlg.addEventListener('input',ev=>{if(!ed||ev.target.id==='n-pic')return;read();err('');$('n-some').hidden=!!ed.aud.all;preview()});
 dlg.addEventListener('change',async ev=>{if(ev.target.id!=='n-pic'||!ev.target.files[0])return;const t=ed;try{const d=await shrink(ev.target.files[0]);if(ed!==t)return;read();ed.img=d;err('');preview()}catch(x){err('Could not use that picture. Try another one.')}});
 dlg.addEventListener('click',async ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset,show=()=>{preview();dlg.firstChild.scrollTop=0};
  if(d.nx){dlg.remove();dlg=ed=null;return}
  if(d.nw){ed={look:{...BIG},title:'',body:'',icon:'🎉',color:'purple',from:day(),to:day(6),target:null,done:null,aud:{all:true}};return panel()}
  if(d.ne){const n=D.all.find(n=>n.id==d.ne);ed={...n,look:look(n,D.items[0]?.id===n.id||!D.items.some(x=>x.id===n.id))};return panel()}
  if(d.nb){ed=null;return panel()}
  if(d.nd){if(!d.sure){d.sure=1;b.textContent='Tap again to delete';return}b.disabled=true;try{await C.rpc('del',{id:+d.nd});await load(true)}catch(x){b.disabled=false}return}
  if(d.ns)return save(b);
  if(d.step){read();return step(d.step)}
  if(d.next){read();const i=STEPS.findIndex(s=>s[0]===ed.step);return step(STEPS[i+1][0])}
  if(d.dz){const[st,scene]=d.dz.split(':');dress(st,scene);if(st==='picture')$('n-pic').click();return}
  if(d.dice){const k=Object.keys(TPL).filter(k=>k!==ed.look.scene);return dress('festive',k[Math.floor(Math.random()*k.length)])}
  if(d.days!=null){$('n-f').value=day();$('n-u').value=day(+d.days);read();return preview()}
  if(d.o){read();ed.look={...ed.look,[d.o]:d.v};preview();return}
  if(d.np){read();ed.img=null;ed.pic=null;b.remove();return preview()}
  if(d.ni||d.nc){read();if(d.ni)ed.icon=d.ni;else ed.color=d.nc;preview()}})}
const ecss=document.createElement('style');ecss.textContent=`
.amod .abox.nbox{padding:0 14px 0;overflow-y:auto;overflow-x:hidden;height:100%;max-height:100%;box-sizing:border-box;scroll-padding:300px 0 90px}
.nhead{display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 0 8px}.nhead h2{flex:1;margin:0;font-size:20px}.nhead button{padding:8px 12px}
.ntop{position:sticky;top:0;z-index:3;background:var(--tile,#fff);margin:0 -14px;padding:0 14px 8px;box-shadow:0 8px 14px -10px #0006}
#npv{max-height:23vh;overflow:hidden;border-radius:24px}#npv .nbn{animation:none;zoom:.8}#npv .nbn.pop{animation:npop .4s}@keyframes npop{0%{transform:scale(.93)}60%{transform:scale(1.02)}100%{transform:none}}
.nsteps{display:flex;gap:6px;margin-top:8px}.nsteps button{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 2px;font-size:12px;font-weight:700}.nsteps i{font-style:normal;font-size:18px}.nsteps button.on{background:var(--blue);border-color:var(--blue);color:#fff}
.npage{padding:10px 0 14px;min-height:38vh}.npage h4{margin:16px 0 6px;font-size:14px}
.ngal{display:grid;grid-template-columns:1fr 1fr;gap:10px}.nth{display:flex;flex-direction:column;gap:6px;padding:6px;border-radius:18px;min-width:0;border:2px solid var(--line,#dce7e7);background:none}.nth.on{border-color:var(--blue);box-shadow:0 0 0 3px var(--blue)}
.nmini{display:block;height:92px;overflow:hidden;border-radius:13px;pointer-events:none}.nmini .nbn{zoom:.46;animation:none;min-height:200px;box-sizing:border-box;text-align:center;justify-content:center}.nname{font-size:13px;font-weight:700;color:var(--ink)}
.nup{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;font-size:30px;border:2px dashed var(--line,#bcd);border-radius:13px;box-sizing:border-box}.nup b{font-size:13px;color:var(--ink)}
.nsizes button{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px}.nsizes i{display:block;background:currentColor;opacity:.35;border-radius:4px}.sh-s{width:22px;height:18px}.sh-m{width:48px;height:18px}.sh-l{width:48px;height:32px}
.nbox .nsw.on,.nbox .nic-row button.on{outline:3px solid var(--blue);outline-offset:2px}
.nfoot{position:sticky;bottom:0;background:var(--tile,#fff);margin:0 -14px;padding:10px 14px calc(12px + env(safe-area-inset-bottom));box-shadow:0 -8px 14px -10px #0006}.nfoot>div{display:flex;gap:8px}.nfoot button{flex:1;padding:13px}.nfoot p{margin:0 0 8px}
.nbig{width:100%;padding:16px;font-size:17px;margin-bottom:12px}.nrow{margin-bottom:18px}.nrow .nbn{animation:none}.nmeta{display:flex;gap:8px;align-items:center;margin:8px 4px}.nmeta b{font-size:12px;background:#dcf3e4;color:#146c34;border-radius:99px;padding:3px 10px}.nmeta b.off{background:var(--line,#e5e5e5);color:var(--ink)}.nacts{display:flex;gap:8px}.nacts button{flex:1}
.nconf{position:fixed;inset:0;pointer-events:none;z-index:999;overflow:hidden}.nconf i{position:absolute;top:-14px;width:8px;height:14px;border-radius:2px;animation:nfall 1.6s ease-in forwards}@keyframes nfall{to{transform:translateY(105vh) rotate(720deg)}}`;document.head.append(ecss);
document.addEventListener('click',ev=>{if(ev.target.closest('[data-news]')){ev.preventDefault();open()}});
window.NEWS={init(ctx){C=ctx;setInterval(()=>{if(!document.hidden)load()},3e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)load(true)});load()},refresh(){if(C)load()}};
}
