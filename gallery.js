// Product gallery: every catalogue design, by series, with its code
(()=>{
const $=i=>document.getElementById(i),
 GROUPS=[['1','Single window','ARC100'],['2','2 shutter','ARC200'],['3','3 shutter','ARC300'],['4','4 shutter','ARC400'],['special','Special windows','ARC500'],['door','Door cum window','ARC600'],['corner','Corner window','ARC700'],['bay','Bay window','ARC800'],['sliding','Sliding window','ARC900'],['check','Checks & features','']];
let tab='all',find='',open=-1,view=0,loading=null,C;
const css=document.createElement('style');css.textContent=`
#v-gallery input{width:100%;box-sizing:border-box;margin:0 0 10px}
.gtabs{display:flex;gap:8px;overflow-x:auto;padding:0 0 10px;scrollbar-width:none}.gtabs button{flex:none;border-radius:99px;padding:8px 14px;font-size:14px}.gtabs button.on{background:var(--blue);border-color:var(--blue);color:#fff}
#v-gallery h3{margin:16px 2px 8px}.ggrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.gcard{background:#fff;border:0;border-radius:18px;padding:10px 8px 8px;display:flex;flex-direction:column;gap:6px;box-shadow:0 5px 14px #16495014;color:#15292a;min-width:0}.gcard img{width:100%;height:150px;object-fit:contain}.gcard b{font-size:14px}
.gwin{position:fixed;inset:0;z-index:55;background:var(--bg,#f2f6f6);overflow-y:auto;overscroll-behavior:contain;padding:calc(10px + env(safe-area-inset-top)) 14px calc(24px + env(safe-area-inset-bottom));box-sizing:border-box}
.gwin .gclose{position:sticky;top:0;z-index:2;width:100%;margin:0 0 10px;padding:13px;border-radius:16px;font-weight:700}.gwin #v-gallery .dh{display:none}
#gopen{width:100%;margin:12px 0 0;padding:15px;border-radius:18px;font-weight:700}#v-new[data-step="3"] #gopen{display:none}
.gview{position:fixed;inset:0;z-index:60;background:#0b1516f2;display:flex;flex-direction:column;padding:calc(12px + env(safe-area-inset-top)) 12px calc(14px + env(safe-area-inset-bottom));box-sizing:border-box;color:#fff}
.gview .gh{display:flex;align-items:center;gap:10px}.gview .gh b{flex:1;font-size:24px}.gview button{background:#fff;color:#15292a;border:0;border-radius:14px;padding:12px 14px;font-weight:700}.gview button.p{background:#25827f;color:#fff}.gview figure{flex:1;min-height:0;margin:12px 0;background:#fff;border-radius:20px;display:flex;align-items:center;justify-content:center;padding:12px}.gview figure img{max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain}
.gview .row{display:flex;gap:8px;justify-content:center;margin:0 0 8px}.gview .row button{flex:1}`;document.head.append(css);
const L=()=>window.GALLERY||[],label=g=>GROUPS.find(x=>x[0]===g.g)[1];
const shown=()=>L().filter(d=>(tab==='all'||d.g===tab)&&(!find||d.c.toLowerCase().replace(/\s/g,'').includes(find)));
function load(){if(window.GALLERY)return Promise.resolve();return loading||=new Promise((ok,no)=>{const s=document.createElement('script');s.src='gallerydata.js?v=1';s.onload=ok;s.onerror=()=>{loading=null;s.remove();no()};document.head.append(s)})}
function grid(){const S=shown();$('ggrid').innerHTML=GROUPS.map(([k,t])=>{const a=S.filter(d=>d.g===k);return a.length?`<h3>${t}</h3><div class="ggrid">${a.map(d=>`<button class="gcard" data-g="${L().indexOf(d)}"><img loading="lazy" src="${d.i[0]}" alt="${d.c}"><b data-noi18n>${d.c}</b></button>`).join('')}</div>`:''}).join('')||'<p class="dim" style="text-align:center">No design with that code.</p>'}
function page(){const box=$('v-gallery');if(!box||box.hidden)return;
 if(!window.GALLERY){box.innerHTML='<p class="dim" style="text-align:center">Loading designs…</p>';load().then(page).catch(()=>{box.innerHTML='<p class="dim" style="text-align:center">Could not load. Check the internet and try again.</p>'});return}
 if(!$('ggrid')){box.innerHTML=`<div class="dh"><h2>🖼️ Product gallery</h2><p>Catalogue designs and their codes. Tap one to show or share it.</p></div><input id="gfind" type="search" placeholder="Search code, e.g. ARC500"><div class="gtabs">${[['all','All'],...GROUPS].map(([k,t])=>`<button data-gt="${k}">${t}</button>`).join('')}</div><div id="ggrid"></div>`}
 box.querySelectorAll('[data-gt]').forEach(b=>b.classList.toggle('on',b.dataset.gt===tab));grid()}
function show(){document.querySelector('.gview')?.remove();if(open<0)return;const d=L()[open],m=document.createElement('div');m.className='gview';
 m.innerHTML=`<div class="gh"><b data-noi18n>${d.c}</b><span>${label(d)}</span><button data-gx="1" aria-label="Close">✕</button></div><figure><img src="${d.i[view]}" alt="${d.c}"></figure>${d.i.length>1?`<div class="row">${['Closed','Open'].map((t,i)=>`<button data-gv="${i}" class="${i===view?'p':''}">${t}</button>`).join('')}</div>`:''}<div class="row"><button data-gs="-1">‹ Previous</button><button class="p" data-share="1">Share</button><button data-gs="1">Next ›</button></div>`;
 m.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset;if(k.gx){open=-1;return show()}if(k.gv){view=+k.gv;return show()}
  if(k.gs){const S=shown().map(x=>L().indexOf(x)),i=S.indexOf(open);open=S[(i+ +k.gs+S.length)%S.length];view=0;return show()}if(k.share)share(d.c,d.i[view])};
 document.body.append(m)}
// the picture goes out as a JPEG with the code printed under it, so the customer can quote it
function share(code,src){const im=new Image();im.onload=()=>{const w=1000,k=(w-80)/im.width,h=Math.round(im.height*k),cv=document.createElement('canvas');cv.width=w;cv.height=h+160;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,cv.height);g.drawImage(im,40,40,w-80,h);g.fillStyle='#0f5c5e';g.textAlign='center';g.font='bold 44px sans-serif';g.fillText(code,w/2,h+98);g.font='26px sans-serif';g.fillText('ARCHSTAR Windows and Doors',w/2,h+136);
 cv.toBlob(async blob=>{const f=new File([blob],'ARCHSTAR '+code+'.jpg',{type:'image/jpeg'});try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(x){if(x.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},'image/jpeg',.9)};im.src=src}
const box=$('v-gallery');
// the same gallery in a window over the quotation, so nothing typed there is lost
let mark=null;
function shut(){const w=document.querySelector('.gwin');if(!w)return;open=-1;show();box.hidden=true;mark.replaceWith(box);w.remove()}
function popup(){if(document.querySelector('.gwin'))return;const w=document.createElement('div');w.className='gwin';w.innerHTML='<button type="button" class="gclose">✕ Back to quotation</button>';w.firstChild.onclick=shut;mark=document.createComment('gallery');box.replaceWith(mark);w.append(box);box.hidden=false;document.body.append(w);page()}
function button(){const v=$('v-new');if(!v||$('gopen'))return;const b=document.createElement('button');b.type='button';b.id='gopen';b.textContent='🖼️ Product gallery';b.onclick=popup;v.append(b)}
setTimeout(button,600);
addEventListener('hashchange',shut,true);
box.addEventListener('input',e=>{if(e.target.id==='gfind'){find=e.target.value.toLowerCase().replace(/\s/g,'');grid()}});
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.gt){tab=b.dataset.gt;return page()}if(b.dataset.g!=null){open=+b.dataset.g;view=0;show()}});
addEventListener('hashchange',()=>{if(location.hash!=='#gallery'){open=-1;show()}setTimeout(page,30)});setTimeout(page,300);
new MutationObserver(()=>{if(!box.hidden&&!$('ggrid'))page()}).observe(box,{attributes:true,attributeFilter:['hidden']});
})();
