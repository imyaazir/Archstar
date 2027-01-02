// Quotations and CRM lists: sections, calm solid cards, soft status colours and one tidy row of actions
(()=>{
const css=document.createElement('style');css.textContent=`
html body #v-saved .card:has(#list),html body #v-crm .card:has(#ld-list){background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;padding:0!important}
html body #list .q.qc,html body #ld-list .lc{position:relative;overflow:hidden;background:#fff!important;border:0!important;border-radius:22px!important;box-shadow:0 10px 26px #0d4a4b17!important;margin:0 0 12px!important;padding:15px 14px 13px 18px!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
html body #list .q.qc::before,html body #ld-list .lc::before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:var(--c,#0d5a5b)}
html body #list .qc .big{font:800 16.5px/1.3 var(--head);letter-spacing:-.2px}html body #list .qc .qh small{display:block;font-size:11.5px;white-space:nowrap}
html body #list .qc>p{margin:11px 0 0!important;font-size:13px;line-height:1.5}html body #list .qc>p.dim{margin-top:6px!important;font-size:12.5px}
html body :is(#list .qc,#ld-list .lc) .tag{display:inline-flex;align-items:center;gap:6px;margin:0 4px 5px 0;padding:4px 11px!important;border-radius:99px;font-size:12px;font-weight:700;line-height:1.5;box-shadow:none!important;border:0!important;background:color-mix(in srgb,var(--c,#5b7576) 13%,#fff)!important;color:color-mix(in srgb,var(--c,#5b7576) 82%,#000)!important}
html body :is(#list .qc,#ld-list .lc) .tag::before{content:"";flex:none;width:6px;height:6px;border-radius:50%;background:var(--c,#5b7576)}
html body #list .qc>.row{display:flex;flex-wrap:nowrap;gap:7px;margin:10px 0 0;padding-top:11px;border-top:1px solid #0d4a4b14}
html body #list .qc>.row>*{flex:0 0 42px!important;display:grid;place-items:center;width:42px;min-width:0;height:42px;min-height:0;margin:0;padding:0!important;border:0!important;border-radius:13px!important;box-shadow:none!important;font-size:12px;font-weight:800;background:#eef4f3;color:#0d4a4b}
html body #list .qc>.row>[data-det]{order:-1;flex:1 1 auto!important;width:auto!important;white-space:nowrap;font-size:14px;color:#fff;background:linear-gradient(140deg,#176d6c,#0a3a3b)!important}
html body #list .qc>.row>.rch{font-size:0;gap:0}html body #list .qc>.row>.rch.wa{background:#e3f5e9;color:#127a41!important}html body #list .qc>.row .rch svg{width:20px;height:20px}
html body #list .qc>.row>[data-remind]{font-size:0}html body #list .qc>.row>[data-remind]::before{content:"";width:20px;height:20px;background:currentColor;-webkit-mask:var(--bell) center/contain no-repeat;mask:var(--bell) center/contain no-repeat}
#list{--bell:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 004 0'/%3E%3C/svg%3E")}
html body #ld-list .lc>.job{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;align-items:start;width:100%;min-height:0;padding:0;background:none!important;border:0!important;box-shadow:none!important;text-align:left}
html body #ld-list .lc .t{display:flex;flex-direction:column;align-items:flex-start;gap:5px;font:800 16px/1.3 var(--head);padding-right:92px}html body #ld-list .lc .t .tag{margin:0;font-family:Inter,sans-serif}
html body #ld-list .lc small{grid-column:1/-1;margin-top:8px;padding-top:9px;border-top:1px solid #0d4a4b12;font-size:12.5px;line-height:1.5}
html body #ld-list .lc .rcr{position:absolute;top:14px;right:12px;display:flex;gap:7px;margin:0}html body #ld-list .lc .rcr>*:not(.rch){display:flex;gap:7px}
html body #ld-list .lc .rcr .rch{display:grid;place-items:center;width:40px;height:40px;min-height:0;padding:0;border-radius:13px;font-size:0}html body #ld-list .lc .rcr .rch svg{width:19px;height:19px}
html body :is(#list,#ld-list) .grp{display:flex;align-items:center;gap:9px;margin:20px 2px 11px;font:800 16px var(--head)}html body #ld-list .grp:first-child{margin-top:6px}.grp::before{content:"";width:9px;height:9px;border-radius:3px;background:var(--g)}.grp::after{content:"";flex:1;height:1px;background:currentColor;opacity:.12}.grp em{order:1;font-style:normal;font-size:12px;font-weight:700;padding:2px 9px;border-radius:99px;background:color-mix(in srgb,var(--g) 16%,transparent)}
html body #v-crm #leadbox>.row h2{font:800 19px var(--head);text-transform:none;letter-spacing:0;color:inherit;opacity:1}html body #v-crm #leadbox [data-ld=add]{border-radius:99px;padding:10px 20px;min-height:0}
html body #v-crm #leadbox .g{display:grid;grid-template-columns:1.5fr 1fr;gap:8px}html body #v-crm #leadbox .g label{font-size:0;margin:0}
html body #v-crm #leadbox .g :is(input,select){width:100%;margin:0;border:0;border-radius:99px;background-color:#fff;box-shadow:0 8px 20px #0d4a4b14;font-size:15px}
html[data-theme=dark] body #v-crm #leadbox .g :is(input,select){background-color:var(--tile);box-shadow:none;border:1px solid var(--line)}
html[data-theme=dark] body :is(#list .q.qc,#ld-list .lc){background:var(--tile)!important;box-shadow:none!important;border:1px solid var(--line)!important}
html[data-theme=dark] body :is(#list .qc,#ld-list .lc) .tag{background:color-mix(in srgb,var(--c,#7fa8a8) 24%,#0f1e20)!important;color:color-mix(in srgb,var(--c,#7fa8a8) 45%,#fff)!important}
html[data-theme=dark] body #list .qc>.row>:not([data-det]){background:#ffffff12;color:var(--ink)}html[data-theme=dark] body #list .qc>.row>.rch{color:var(--ink)!important}html[data-theme=dark] body #list .qc>.row>.rch.wa{color:#7ee2a6!important}`;document.head.append(css);
// the list reads in sections: what needs a call first, then open work, orders, and what is closed
const G=[['0','Follow up now','#c0392b'],['1','Open','#1d8a86'],['2','Sales orders','#17803a'],['3','Closed','#7b8b8c']];
const sections=list=>{if(!list||list.querySelector(':scope>.grp'))return;const cards=[...list.querySelectorAll(':scope>[data-g]')];if(!cards.length)return;const end=cards[cards.length-1].nextSibling,part=!!list.querySelector(':scope>[data-ld=more]');
 const search=document.getElementById(list.id==='ld-list'?'ld-q':'');if(search&&!search.placeholder)search.placeholder='Search';
 for(const[g,t,col]of G){const a=cards.filter(c=>c.dataset.g===g);if(!a.length)continue;const h=document.createElement('h4');h.className='grp';h.style.setProperty('--g',col);h.innerHTML=`<span>${t}</span>${part?'':`<em data-noi18n>${a.length}</em>`}`;for(const e of[h,...a])list.insertBefore(e,end)}};
// each status keeps its own colour; very pale ones get a readable slate instead
const dress=()=>{sections(document.getElementById('list'));sections(document.getElementById('ld-list'));
 for(const card of document.querySelectorAll('#list .q.qc,#ld-list .lc')){for(const t of card.querySelectorAll('.tag:not([data-c])')){let c=t.style.backgroundColor||(t.classList.contains('lost')?'#b3261e':'');const n=c.match(/\d+/g);if(n&&c.startsWith('rgb')&&.3*n[0]+.6*n[1]+.1*n[2]>185)c='#5b7576';t.dataset.c=1;if(!c)continue;t.style.setProperty('--c',c);if(!card.dataset.c){card.dataset.c=1;card.style.setProperty('--c',c)}}
 for(const b of card.querySelectorAll('.rch,[data-remind]'))if(!b.hasAttribute('aria-label'))b.setAttribute('aria-label',b.textContent.trim())}};
let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;dress()})}).observe(document.body,{subtree:true,childList:true});dress();
})();
