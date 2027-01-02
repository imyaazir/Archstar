// Product gallery: every catalogue design, by series, with its code
(()=>{
const $=i=>document.getElementById(i),
 GROUPS=[['1','Single window','ARC100'],['2','2 shutter','ARC200'],['3','3 shutter','ARC300'],['4','4 shutter','ARC400'],['special','Special windows','ARC500'],['door','Door cum window','ARC600'],['corner','Corner window','ARC700'],['bay','Bay window','ARC800'],['sliding','Sliding window','ARC900'],['check','Checks & features','']];
const sel=[],canQ=c=>!!window.galQ?.ok(c);
let tab='all',find='',open=-1,view=0,loading=null,C;
const css=document.createElement('style');css.textContent=`
.ghd i{font-weight:300}.ghd .tr,html[lang=ml] .ghd .en,html[lang=hi] .ghd .en{display:none}html[lang=ml] .ghd .tr,html[lang=hi] .ghd .tr{display:inline}
#v-gallery{--wall:linear-gradient(180deg,#f7f8f5,#e6eae5);--sill:#cfd5cd;--card:#fff;--txt:#14282a;--brass:#d9b26a}
html[data-theme=dark] #v-gallery{--wall:linear-gradient(180deg,#20383a,#172a2c);--sill:#30494b;--card:var(--tile);--txt:var(--ink)}
#v-gallery #gfind{width:100%;box-sizing:border-box;margin:0 0 14px;padding:15px 18px 15px 46px;border:0;border-radius:99px;font-size:16px;box-shadow:0 10px 26px #0d4a4b1f;background:var(--card) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='none' stroke='%237b9394' stroke-width='2.2' stroke-linecap='round'%3E%3Ccircle cx='9' cy='9' r='6'/%3E%3Cpath d='m14 14 4 4'/%3E%3C/svg%3E") 17px 50%/20px no-repeat}
.gtabs{display:flex;gap:9px;overflow-x:auto;padding:2px 0 14px;scrollbar-width:none}
.gtabs button{flex:none;width:82px;display:flex;flex-direction:column;align-items:center;gap:7px;padding:10px 4px 9px;border:0;border-radius:20px;background:var(--card);color:var(--txt);font-size:11.5px;line-height:1.25;font-weight:600;box-shadow:0 4px 12px #0d4a4b14}
.gtabs img,.gtabs i{width:52px;height:46px;object-fit:contain;font:800 20px/46px var(--head);font-style:normal}
.gtabs button.on{background:linear-gradient(160deg,#156a6a,#0a3638);color:#fff;box-shadow:0 10px 20px #0d4a4b40}.gtabs button.on img{filter:drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff)}
#v-gallery h3{display:flex;align-items:baseline;justify-content:space-between;margin:20px 4px 11px;font-family:var(--head);font-size:19px}#v-gallery h3 small{font-size:13px;font-weight:600;opacity:.5}
.ggrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;grid-auto-flow:dense}
.gcard{display:flex;flex-direction:column;padding:0;border:0;border-radius:22px;overflow:hidden;background:var(--card);color:var(--txt);box-shadow:0 12px 28px #0d4a4b1a;min-width:0;text-align:left;transition:transform .15s}.gcard:active{transform:scale(.97)}
.gcard.wide{grid-column:1/-1}
.gwall{position:relative;display:flex;align-items:flex-end;justify-content:center;width:100%;height:208px;box-sizing:border-box;padding:18px 14px 0;background:var(--wall);border-bottom:6px solid var(--sill)}
.gpick{position:absolute;top:10px;right:10px;z-index:1;width:38px;height:38px;display:grid;place-items:center;border-radius:50%;background:#fff;color:#0d4a4b;font:800 19px var(--head);box-shadow:0 4px 12px #0d4a4b33}.gpick.on{background:#0d5a5b;color:#f2d597}
#gsel{position:fixed;left:12px;right:12px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:50;display:flex;gap:10px;padding:10px;border-radius:22px;background:var(--card);box-shadow:0 14px 34px #072b2d40}.gwin #gsel{bottom:calc(12px + env(safe-area-inset-bottom))}#gsel button{border:0;border-radius:15px;padding:14px 18px;font-weight:700;background:#0d4a4b14;color:var(--txt)}#gsel button.go{flex:1;color:#2b1e05;background:linear-gradient(180deg,#f2d597,#d4aa5c)}
#v-gallery{padding-bottom:80px}
.gwall img{width:100%;height:100%;object-fit:contain;object-position:bottom;filter:drop-shadow(7px 6px 7px #1a2b2540)}
.gcard span.gn{display:flex;justify-content:space-between;align-items:center;padding:11px 14px 12px;width:100%;box-sizing:border-box}.gcard b{font-family:var(--head);font-size:16px}.gcard em{font-style:normal;font-size:11px;font-weight:700;color:#7a5a1c;background:#f6e7c6;border-radius:99px;padding:3px 9px}
.gwin{position:fixed;inset:0;z-index:55;background:var(--bg,#f2f6f6);overflow-y:auto;overscroll-behavior:contain;padding:0 14px calc(28px + env(safe-area-inset-bottom));box-sizing:border-box;animation:gup .28s cubic-bezier(.2,.8,.2,1)}
@keyframes gup{from{transform:translateY(40px);opacity:0}}
.gbar{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:12px;margin:0 -14px 16px;padding:calc(16px + env(safe-area-inset-top)) 18px 16px;border-radius:0 0 28px 28px;color:#fff;background:linear-gradient(150deg,#176d6c,#072b2d);box-shadow:0 10px 24px #072b2d33}.gbar b{flex:1;white-space:nowrap;font:800 19px var(--head)}
.gbar .gclose{flex:none;width:auto;margin:0;padding:10px 15px;border:0;border-radius:99px;background:#ffffff24;color:#fff;font-weight:700;font-size:14px}.gwin #v-gallery .ghd{display:none}
#gopen{position:relative;display:block;width:100%;height:104px;margin:16px 0 0;padding:0;border:0;border-radius:20px;overflow:hidden;background:#0d5a5b url(gallery-btn.webp) center/cover no-repeat;box-shadow:0 12px 24px #072b2d33}
#gopen span{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:space-between;padding:22px 16px 9px;background:linear-gradient(transparent,#041f21e6 70%);color:#fff;text-align:left}#gopen b{font:800 18px var(--head)}#gopen i{font-style:normal;font-size:24px;line-height:1;color:#f2d597}
#gopen:active{transform:scale(.98)}
#v-new[data-step="3"] #gopen{display:none}
.gview{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;gap:12px;padding:calc(14px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom));box-sizing:border-box;color:#fff;background:linear-gradient(180deg,#0d4a4b,#041b1d)}
.gview button{border:0;color:#fff;background:#ffffff1f;font-weight:700;border-radius:99px}
.gview .gh{display:flex;align-items:center;gap:12px}.gview .gh div{flex:1}.gview .gh b{display:block;font:800 28px var(--head)}.gview .gh span{font-size:13px;opacity:.7}.gview .gh button{width:46px;height:46px;padding:0;font-size:18px}
.gview figure{flex:1;min-height:0;margin:0;display:flex;align-items:flex-end;justify-content:center;padding:28px 24px 0;border-radius:28px;background:linear-gradient(180deg,#fbfbf8,#e3e8e2);border-bottom:14px solid #c9d0c7;box-shadow:0 22px 40px #0007;touch-action:pan-y}
.gview figure img{width:100%;height:100%;object-fit:contain;object-position:bottom;filter:drop-shadow(12px 10px 12px #1a2b2545);animation:gin .25s ease-out}@keyframes gin{from{opacity:0;transform:scale(.96)}}
.gview .gseg{display:flex;align-self:center;padding:4px;border-radius:99px;background:#ffffff17}.gview .gseg button{background:none;padding:10px 28px}.gview .gseg button.on{background:#fff;color:#0d4a4b}
.gstrip{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;flex:none}.gstrip button{flex:none;width:52px;height:60px;padding:5px;border-radius:14px;background:#eef1ec;border:2px solid transparent}.gstrip button.on{border-color:#d9b26a;box-shadow:0 0 0 2px #d9b26a}.gstrip img{width:100%;height:100%;object-fit:contain}
.gview .row button.gsl{flex:none;width:auto;padding:0 20px;font-size:15px}.gview .row button.gsl.on{background:#fff;color:#0d4a4b}
.gview .row button.gadd{flex:1;width:auto;font-size:17px;color:#2b1e05;background:linear-gradient(180deg,#f2d597,#d4aa5c)}
.gview .row{display:flex;gap:10px;align-items:center}.gview .row button{width:54px;height:54px;font-size:24px}.gview .row button.share{flex:1;width:auto;font-size:17px}
@media (prefers-reduced-motion:reduce){.gwin,.gview figure img{animation:none}}`;document.head.append(css);
const L=()=>window.GALLERY||[],label=g=>GROUPS.find(x=>x[0]===g.g)[1];
const shown=()=>L().filter(d=>(tab==='all'||d.g===tab)&&(!find||d.c.toLowerCase().replace(/\s/g,'').includes(find)));
function load(){if(window.GALLERY)return Promise.resolve();return loading||=new Promise((ok,no)=>{const s=document.createElement('script');s.src='gallerydata.js?v=2';s.onload=ok;s.onerror=()=>{loading=null;s.remove();no()};document.head.append(s)})}
// wide windows get the whole row, so they are never shown tiny
const wide=new Map(),isWide=d=>{if(!wide.has(d.c)){const b=atob(d.i[0].slice(23,23+80));const n=b.indexOf('VP8X');let w=1,h=1;if(n>=0){w=1+b.charCodeAt(n+12)+(b.charCodeAt(n+13)<<8);h=1+b.charCodeAt(n+15)+(b.charCodeAt(n+16)<<8)}wide.set(d.c,w/h>1.15)}return wide.get(d.c)};
function grid(){const S=shown();$('ggrid').innerHTML=GROUPS.map(([k,t])=>{const a=S.filter(d=>d.g===k);return a.length?`<h3><span>${t}</span><small data-noi18n>${a.length}</small></h3><div class="ggrid">${a.map(d=>`<button class="gcard${isWide(d)?' wide':''}" data-g="${L().indexOf(d)}"><span class="gwall">${canQ(d.c)?`<span class="gpick${sel.includes(d.c)?' on':''}" role="button" data-p="${d.c}" aria-label="Select ${d.c}" aria-pressed="${sel.includes(d.c)}">${sel.includes(d.c)?'✓':'＋'}</span>`:''}<img loading="lazy" src="${d.i[0]}" alt="${d.c}"></span><span class="gn"><b data-noi18n>${d.c}</b>${d.i.length>1?'<em>Open view</em>':''}</span></button>`).join('')}</div>`:''}).join('')||'<p class="dim" style="text-align:center">No design with that code.</p>';bar()}
// the picked designs, and the button that takes them to the quotation
function bar(){const box=$('v-gallery');let b=$('gsel');if(!sel.length)return b?.remove();if(!b){b=document.createElement('div');b.id='gsel';box.append(b)}
 b.innerHTML=`<button type="button" data-clear="1">Clear</button><button type="button" class="go" data-gq="1"><span>＋ Add to quotation</span> <span data-noi18n>(${sel.length})</span></button>`}
const toggle=c=>{const i=sel.indexOf(c);i<0?sel.push(c):sel.splice(i,1)};
function send(codes){open=-1;show();shut();sel.length=0;if($('ggrid'))grid();galQ.add(codes)}
function page(){const box=$('v-gallery');if(!box||box.hidden)return;
 if(!window.GALLERY){box.innerHTML='<p class="dim" style="text-align:center">Loading designs…</p>';load().then(page).catch(()=>{box.innerHTML='<p class="dim" style="text-align:center">Could not load. Check the internet and try again.</p>'});return}
 if(!$('ggrid')){const pic=k=>L().find(d=>d.g===k)?.i[0];box.innerHTML=`<h2 class="ghd"><span class="en" data-noi18n>Product <i>gallery</i></span><span class="tr">Product gallery</span></h2><input id="gfind" type="search" placeholder="Search code, e.g. ARC500"><div class="gtabs"><button data-gt="all"><i data-noi18n>${L().length}</i>All</button>${GROUPS.map(([k,t])=>`<button data-gt="${k}"><img src="${pic(k)}" alt="">${t}</button>`).join('')}</div><div id="ggrid"></div>`}
 box.querySelectorAll('[data-gt]').forEach(b=>b.classList.toggle('on',b.dataset.gt===tab));grid()}
const step=n=>{const S=shown().map(x=>L().indexOf(x)),i=S.indexOf(open);open=S[(i+n+S.length)%S.length];view=0;show()};
function show(){document.querySelector('.gview')?.remove();if(open<0)return;const d=L()[open],m=document.createElement('div');m.className='gview';
 m.innerHTML=`<div class="gh"><div><b data-noi18n>${d.c}</b><span>${label(d)}</span></div><button data-gx="1" aria-label="Close">✕</button></div><figure><img src="${d.i[view]}" alt="${d.c}"></figure>${d.i.length>1?`<div class="gseg">${['Closed','Open'].map((t,i)=>`<button data-gv="${i}" class="${i===view?'on':''}">${t}</button>`).join('')}</div>`:''}<div class="gstrip">${shown().map(x=>`<button data-gj="${L().indexOf(x)}" class="${x===d?'on':''}" aria-label="${x.c}"><img loading="lazy" src="${x.i[0]}" alt=""></button>`).join('')}</div>${canQ(d.c)?`<div class="row"><button class="gsl${sel.includes(d.c)?' on':''}" data-gsl="1">${sel.includes(d.c)?'✓ Selected':'Select'}</button><button class="gadd" data-gadd="1"><span>＋ Add to quotation</span>${sel.length?` <span data-noi18n>(${new Set([...sel,d.c]).size})</span>`:''}</button></div>`:''}<div class="row"><button data-gs="-1" aria-label="Previous">‹</button><button class="share" data-share="1">Share</button><button data-gs="1" aria-label="Next">›</button></div>`;
 m.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset;if(k.gx){open=-1;return show()}if(k.gv){view=+k.gv;return show()}if(k.gj){open=+k.gj;view=0;return show()}
  if(k.gs)return step(+k.gs);if(k.share)return share(d.c,d.i[view]);if(k.gadd)return send([...new Set([...sel,d.c])]);if(k.gsl){toggle(d.c);grid();show()}};
 let x=null;const f=m.querySelector('figure');f.ontouchstart=e=>x=e.touches[0].clientX;f.ontouchend=e=>{const n=e.changedTouches[0].clientX-x;if(Math.abs(n)>50)step(n<0?1:-1)};
 document.body.append(m);const on=m.querySelector('.gstrip .on'),s=m.querySelector('.gstrip');if(on)s.scrollLeft=on.offsetLeft-s.clientWidth/2}
// the picture goes out as a JPEG with the code printed under it, so the customer can quote it
function share(code,src){const im=new Image();im.onload=()=>{const w=1000,k=(w-80)/im.width,h=Math.round(im.height*k),cv=document.createElement('canvas');cv.width=w;cv.height=h+160;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,cv.height);g.drawImage(im,40,40,w-80,h);g.fillStyle='#0f5c5e';g.textAlign='center';g.font='bold 44px sans-serif';g.fillText(code,w/2,h+98);g.font='26px sans-serif';g.fillText('ARCHSTAR Windows and Doors',w/2,h+136);
 cv.toBlob(async blob=>{const f=new File([blob],'ARCHSTAR '+code+'.jpg',{type:'image/jpeg'});try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(x){if(x.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},'image/jpeg',.9)};im.src=src}
const box=$('v-gallery');
// the same gallery in a window over the quotation, so nothing typed there is lost
let mark=null;
function shut(){const w=document.querySelector('.gwin');if(!w)return;open=-1;show();box.hidden=true;mark.replaceWith(box);w.remove()}
function popup(){if(document.querySelector('.gwin'))return;const w=document.createElement('div');w.className='gwin';w.innerHTML='<div class="gbar"><b>Product gallery</b><button type="button" class="gclose">✕ Back to quotation</button></div>';w.querySelector('.gclose').onclick=shut;mark=document.createComment('gallery');box.replaceWith(mark);w.append(box);box.hidden=false;document.body.append(w);page()}
function button(){const v=$('v-new');if(!v||$('gopen'))return;const b=document.createElement('button');b.type='button';b.id='gopen';b.innerHTML='<span><b>Product gallery</b><i>›</i></span>';b.onclick=popup;v.append(b)}
setTimeout(button,600);
addEventListener('hashchange',shut,true);
box.addEventListener('input',e=>{if(e.target.id==='gfind'){find=e.target.value.toLowerCase().replace(/\s/g,'');grid()}});
box.addEventListener('click',e=>{const p=e.target.closest('[data-p]');if(p){toggle(p.dataset.p);const on=sel.includes(p.dataset.p);p.classList.toggle('on',on);p.textContent=on?'✓':'＋';p.setAttribute('aria-pressed',on);return bar()}
 const b=e.target.closest('button');if(!b)return;if(b.dataset.clear){sel.length=0;return grid()}if(b.dataset.gq)return send([...sel]);if(b.dataset.gt){tab=b.dataset.gt;return page()}if(b.dataset.g!=null){open=+b.dataset.g;view=0;show()}});
addEventListener('hashchange',()=>{if(location.hash!=='#gallery'){open=-1;show()}setTimeout(page,30)});setTimeout(page,300);
new MutationObserver(()=>{if(!box.hidden&&!$('ggrid'))page()}).observe(box,{attributes:true,attributeFilter:['hidden']});
})();
