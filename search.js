// Home search: one box for the whole app (screens, quotations, leads, orders, people, designs)
(()=>{
let S,el=null,staff=[],seq=0;
const css=document.createElement('style');css.textContent=`
#srch{position:fixed;inset:0;z-index:80;display:flex;flex-direction:column;background:#eef4f3;color:#15292a}
#srch .sh{display:flex;gap:10px;align-items:center;padding:calc(env(safe-area-inset-top) + 14px) 14px 14px;background:var(--teal-hero);border-radius:0 0 24px 24px}
html body #srch input{flex:1;min-width:0;margin:0;padding:13px 18px;border:0;border-radius:99px;background:#fff;color:#15292a;font-size:16px}
html body #srch .sh button{width:auto;min-height:0;margin:0;padding:11px 15px;border:0;border-radius:99px;background:#ffffff26;color:#fff;font-weight:700;box-shadow:none}
html body #srch input:focus,html body #srch input:focus-visible{outline:2px solid #d4aa5c;outline-offset:0}
#srch .sr{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:6px 14px calc(env(safe-area-inset-bottom) + 30px)}
#srch h3{margin:16px 4px 8px;font:800 14px/1.3 var(--head)}
html body #srch .sr button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;min-height:0;margin:0 0 8px;padding:12px 15px;border:0;border-radius:18px;background:#fff;color:inherit;text-align:left;box-shadow:0 5px 14px #0d4a4b12}
#srch .sr button b{font-size:15px}#srch .sr button small{font-size:12.5px;opacity:.65;font-weight:500}
#srch .pages{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}html body #srch .sr .pages button{align-items:center;text-align:center;justify-content:center;min-height:56px;margin:0;font-size:13px}
#srch .none{text-align:center;opacity:.6;margin-top:40px}
html[data-theme=dark] #srch{background:#0b1516;color:var(--ink)}html[data-theme=dark] body #srch .sr button{background:var(--tile);box-shadow:none}`;document.head.append(css);
const e=s=>S.esc(s??'');
function designs(){if(window.GALLERY||document.querySelector('script[src^="gallerydata.js"]'))return;const s=document.createElement('script');s.src='gallerydata.js?v=2';s.onload=draw;document.head.append(s)}
function showDesign(code){location.hash='gallery';let n=0;const t=setInterval(()=>{const f=document.getElementById('gfind');if(f){f.value=code;f.dispatchEvent(new Event('input',{bubbles:true}));clearInterval(t)}else if(++n>40)clearInterval(t)},100)}
function items(){const L=S.items();
 for(const x of staff)L.push({g:'Staff',t:x.name,s:[x.code,x.section,x.phone].filter(Boolean).join(' · '),go:()=>{location.hash='hr'}});
 if(S.can('gallery'))for(const d of window.GALLERY||[])L.push({g:'Designs',t:d.c,s:'',go:()=>showDesign(d.c)});
 return L}
let shown=[];
function draw(){if(!el)return;const q=el.querySelector('input').value.trim().toLowerCase(),out=el.querySelector('.sr'),pages=S.pages();shown=[];
 const btn=x=>{shown.push(x);return`<button type="button" data-i="${shown.length-1}"><b${x.g==='Screens'?'':' data-noi18n'}>${e(x.t||'—')}</b>${x.s?`<small data-noi18n>${e(x.s)}</small>`:''}</button>`};
 if(!q){out.innerHTML=`<h3>Screens</h3><div class="pages">${pages.map(btn).join('')}</div>`;return}
 const words=q.split(/\s+/),hit=x=>{const h=[x.t,x.s,x.k].join(' ').toLowerCase();return words.every(w=>h.includes(w))};
 const L=[...pages,...items()].filter(hit),G=[...new Set(L.map(x=>x.g))];
 out.innerHTML=G.map(g=>{const A=L.filter(x=>x.g===g);return`<h3><span>${g}</span> <span data-noi18n>(${A.length})</span></h3>${A.slice(0,8).map(btn).join('')}`}).join('')||'<p class="none">Nothing found.</p>'}
function shut(){el?.remove();el=null}
function open(){if(el)return;el=document.createElement('div');el.id='srch';el.setAttribute('role','dialog');
 el.innerHTML='<form class="sh" role="search"><input type="search" enterkeyhint="search" placeholder="Search the whole app" aria-label="Search the whole app" autocomplete="off"><button type="button">Close</button></form><div class="sr"></div>';
 document.body.append(el);const i=el.querySelector('input');i.focus();i.oninput=draw;
 el.querySelector('form').onsubmit=ev=>{ev.preventDefault();i.blur()};el.querySelector('.sh button').onclick=shut;
 el.querySelector('.sr').onclick=ev=>{const b=ev.target.closest('button[data-i]');if(!b)return;const x=shown[+b.dataset.i];shut();x.go()};
 draw();if(S.can('gallery'))designs();const n=++seq;staff=[];if(S.can('hr'))S.staff().then(L=>{if(n===seq){staff=L;draw()}}).catch(()=>{})}
addEventListener('hashchange',shut);
window.SRCH={init:c=>{S=c},open,reset:()=>{staff=[];shut()}};
})();
