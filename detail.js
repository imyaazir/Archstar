// Quotation page: the amount and status up top, facts in two columns, actions as clear tiles
(()=>{
const css=document.createElement('style');css.textContent=`
body:not(.lock):has(#v-saved:not([hidden]) #qdet:not([hidden]))>header{display:none}
html body #qdet .chips{display:flex;align-items:center;margin:0 calc(50% - 50vw) 14px;padding:calc(14px + env(safe-area-inset-top)) max(18px,calc(50vw - 460px)) 14px;border-radius:0 0 24px 24px;background:var(--brand,linear-gradient(transparent,transparent)) no-repeat right max(18px,calc(50vw - 460px)) bottom 14px/60px 40px,var(--teal-hero)}
html body #qdet .chips [data-back]{width:auto;min-height:0;padding:9px 16px 9px 12px;border:0;border-radius:99px;background:#ffffff24;color:#fff;font-weight:700;box-shadow:none}#qdet [data-back]::before{content:"‹ ";font-size:19px}
html body #qdet .card{background:#fff!important;border:0!important;border-radius:24px!important;box-shadow:0 10px 26px #0d4a4b17!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;padding:18px 16px!important;margin-bottom:14px!important}
html body #qdet .card h2{font:800 18px/1.3 var(--head);margin:0 0 12px;text-transform:none;letter-spacing:-.2px;color:inherit;opacity:1}
.qtop{margin:-18px -16px 14px;padding:20px 18px 18px;border-radius:24px;color:#fff;background:radial-gradient(130% 150% at 92% 0,#1f8079 0,#0f4d4c 48%,#072b2d 100%)}
html body #qdet .qtop h2{color:#fff!important;font-size:21px;margin:0}.qtop .qno{display:block;margin-top:2px;font-size:12.5px;opacity:.72}.qtop .qamt{display:block;margin:14px 0 12px;font:800 31px/1.1 var(--head);letter-spacing:-.5px}
.qtop .qst{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}html body #qdet .qtop .tag{margin:0;border-radius:99px;padding:6px 14px;font-size:13px;box-shadow:0 0 0 1.5px #ffffff59}
html body #qdet .qtop #stj{display:block;width:auto;min-height:0;margin:0;padding:9px 15px;border:0;border-radius:99px;font-size:13px;color:#2b1e05;background:linear-gradient(180deg,#f2d597,#d4aa5c)}
html body #qdet .kv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0 0 14px}
.kv>.f1{min-width:0;width:auto;margin:0;justify-self:stretch;align-items:flex-start;text-align:left;padding:10px 12px;border-radius:15px;background:#f2f7f6;display:flex;flex-direction:column;gap:2px;overflow-wrap:anywhere}.kv>.f1.w{grid-column:1/-1}.kv>.f1>span:first-child{font-size:11.5px}.kv>.f1>span:last-child{font-size:14.5px;font-weight:700}
html body #qdet .qacts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0}
html body #qdet .qacts>*{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;width:auto;min-width:0;min-height:78px;margin:0;padding:10px 4px;border:0;border-radius:18px;background:#eef4f3;color:#0d4a4b;font-size:12.5px;font-weight:700;line-height:1.2;text-align:center;text-decoration:none;box-shadow:none}
.qacts i{display:grid;place-items:center;pointer-events:none}.qacts svg{width:22px;height:22px}
html body #qdet .qacts>:is([data-pdf],[data-ok]){grid-column:1/-1;flex-direction:row;min-height:52px;order:-2;font-size:15px;color:#fff;background:linear-gradient(140deg,#176d6c,#0a3a3b)}
html body #qdet .qacts>[data-job]{grid-column:1/-1;flex-direction:row;min-height:48px;order:-1;color:#2b1e05;background:linear-gradient(180deg,#f2d597,#d4aa5c)}
html body #qdet .qacts>.ctl-wa{background:#e3f5e9;color:#127a41}
html body #qdet .qacts>[data-del]{grid-column:1/-1;order:9;flex-direction:row;min-height:40px;background:none;color:#b3261e}
html body #qdet .qacts>.warn{grid-column:1/-1;min-height:40px;background:#fdeceb;color:#b3261e}
html[data-theme=dark] body #qdet .card{background:var(--tile)!important;box-shadow:none!important;border:1px solid var(--line)!important}html[data-theme=dark] body #qdet .kv>.f1{background:#ffffff0d}
html[data-theme=dark] body #qdet .qacts>:not([data-pdf],[data-ok],[data-job],[data-del]){background:#ffffff12;color:var(--ink)}html[data-theme=dark] body #qdet .qacts>[data-del]{color:#ff9a92}`;document.head.append(css);
const S=p=>`<i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg></i>`;
const IC=[['[data-pdf]','<path d="M12 3v12M8 7l4-4 4 4M5 13v7h14v-7"/>'],['.ctl-wa','<path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1.1z"/>'],['[data-ord]','<path d="M5 12l5 5 9-10"/>'],['[data-op]','<path d="M4 20l1-4L16 5l3 3L8 19z"/>'],['[data-rev]','<path d="M20 11a8 8 0 10-2 6M20 4v7h-7"/>'],['[data-same]','<path d="M12 5v14M5 12h14"/>'],['[data-del]','<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'],['[data-dc]','<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>'],['[data-job]','<path d="M3 21V10l6 3.500V10l6 3.500V4h4.500l1.500 17z"/>']];
const dress=()=>{const box=document.getElementById('qdet'),card=box?.querySelector('.two>.card:first-child');if(!card||card.querySelector('.qtop'))return;const kv=card.querySelector(':scope>.kv'),h=card.querySelector(':scope>h2');if(!kv||!h)return;
 const top=document.createElement('div');top.className='qtop';const no=document.createElement('span');no.className='qno';no.setAttribute('translate','no');const amt=document.createElement('span');amt.className='qamt';const st=document.createElement('div');st.className='qst';
 const tag=card.querySelector(':scope>.tag'),stj=card.querySelector(':scope>#stj');if(tag)st.append(tag);if(stj)st.append(stj);
 const cells=[...kv.children];kv.textContent='';
 for(let i=0;i<cells.length;i+=2){const a=cells[i],b=cells[i+1];if(!b)break;
  if(b.querySelector(':scope>b')&&!amt.textContent){amt.textContent=b.textContent;continue}
  if(!no.textContent&&i===0){no.textContent=b.textContent;continue}
  const d=document.createElement('div');d.className='f1'+(b.textContent.length>18?' w':'');d.append(a,b);kv.append(d)}
 top.append(h,no,amt,st);card.prepend(top);
 // the buttons, and the discount button that sits in its own row, become one grid
 const row=card.querySelector(':scope>.row');if(!row)return;row.classList.add('qacts');
 const dc=card.querySelector(':scope>.row:not(.qacts)>[data-dc="open"]');if(dc){const old=dc.parentNode;row.append(dc);if(!old.children.length)old.remove()}
 for(const[sel,p]of IC)for(const b of row.querySelectorAll(':scope>'+sel))if(!b.querySelector('i'))b.insertAdjacentHTML('afterbegin',S(p))};
let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;dress()})}).observe(document.body,{subtree:true,childList:true});dress();
})();
