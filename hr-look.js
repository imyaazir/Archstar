// HR: the long row of tabs becomes four groups, and today's list reads as one card per person
(()=>{
const css=document.createElement('style');css.textContent=`
#v-hr .chips.gone{display:none!important}
#hrnav{margin:0 0 14px}#hrnav .cats{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:8px}
html body #hrnav .cats button{position:relative;display:flex;flex-direction:column;align-items:center;gap:7px;min-height:0;margin:0;padding:12px 2px 10px;border:0;border-radius:20px;background:#fff;color:#15292a;font-size:12px;font-weight:700;box-shadow:0 8px 20px #0d4a4b14}
#hrnav .cats i{display:grid;place-items:center;width:40px;height:40px;border-radius:14px;background:#eef4f3;color:#0d5a5b}#hrnav svg{width:21px;height:21px}
html body #hrnav .cats button.on{color:#fff;background:linear-gradient(150deg,#176d6c,#072b2d)}#hrnav .cats button.on i{background:linear-gradient(180deg,#f2d597,#d4aa5c);color:#2b1e05}
#hrnav em{position:absolute;top:6px;right:8px;min-width:18px;padding:1px 5px;border-radius:99px;background:#c0392b;color:#fff;font-style:normal;font-size:11px;font-weight:800}
#hrnav .subs{display:flex;gap:6px;overflow-x:auto;margin:12px 0 0;padding:5px;border-radius:99px;background:#0d4a4b12;scrollbar-width:none}
html body #hrnav .subs button{flex:1 0 auto;min-height:0;margin:0;padding:10px 15px;border:0;border-radius:99px;background:none;color:inherit;font-size:13.5px;font-weight:700;box-shadow:none;white-space:nowrap}html body #hrnav .subs button.on{background:#fff;color:#0d4a4b;box-shadow:0 4px 12px #0d4a4b1f}
html body #v-hr .card{background:#fff!important;border:0!important;border-radius:24px!important;box-shadow:0 10px 26px #0d4a4b14!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
html body #v-hr .card>h2{font:800 18px/1.3 var(--head);letter-spacing:-.2px;text-transform:none;color:inherit;opacity:1}
html body #v-hr details.hgr{margin:14px 0 0;border:0;padding:0}html body #v-hr details.hgr>summary{display:flex;align-items:center;gap:9px;padding:11px 13px;border:0;border-radius:15px;background:#f2f7f6;list-style:none;cursor:pointer}#v-hr details.hgr>summary::-webkit-details-marker{display:none}
#v-hr .hgr>summary b{font:800 14.5px var(--head)}#v-hr .hgr>summary::after{content:"";margin-left:auto;width:8px;height:8px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);opacity:.5}#v-hr .hgr[open]>summary::after{transform:rotate(-135deg)}
html body #v-hr .hgr>.hl{display:flex;flex-wrap:wrap;align-items:center;gap:8px 11px;margin:8px 0 0;padding:12px;border:1px solid #0d4a4b14;border-radius:18px}
html body #v-hr .hgr>.hl>span:not(.hrav){flex:1;min-width:0}#v-hr .hrav{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:13px;background:linear-gradient(145deg,#1d8a86,#0d5052);color:#fff;font:800 16px var(--head)}
#v-hr .hgr.unmarked .hl>.hb{display:none}html body #v-hr .hgr>.hl>select{width:auto;flex:none;margin:0;border:0;border-radius:99px;background-color:#e6f1f0;color:#0d4a4b;font-weight:700;font-size:14px;padding:9px 30px 9px 14px;min-height:0}
html body #v-hr .card .row{margin-top:12px}
#v-hr h3{margin:22px 0 10px;padding-left:10px;border-left:4px solid #d4aa5c;font:800 15px/1.3 var(--head)}
#v-hr .hx-row{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:8px;margin:10px 0;padding:12px;border:1px solid #0d4a4b1f;border-radius:18px}#v-hr .hx-row>label{min-width:0;margin:0}#v-hr .hx-other{grid-column:1/-1}#v-hr .hx-other[hidden]{display:none}html body #v-hr .hx-row>button{grid-column:1/-1;justify-self:end;width:auto;min-height:0;margin:0;padding:4px 2px;border:0;background:none;box-shadow:none;color:#b3261e;font-size:13px}
html body #v-hr [data-hx=rowadd]{border:1.5px dashed #0d5a5b66;background:none;box-shadow:none;color:inherit}
html body #v-hr .hsave{display:grid;grid-template-columns:2fr 1fr;gap:10px;margin-top:20px}html body #v-hr .hsave>button{width:100%;margin:0;min-height:52px}
html[data-theme=dark] body #v-hr .card,html[data-theme=dark] body #hrnav .cats button:not(.on){background:var(--tile)!important;color:var(--ink);box-shadow:none!important;border:1px solid var(--line)!important}
html[data-theme=dark] #hrnav .cats i,html[data-theme=dark] #hrnav .subs,html[data-theme=dark] body #v-hr details.hgr>summary{background:#ffffff0f;color:var(--ink)}html[data-theme=dark] body #hrnav .subs button.on{background:#ffffff1f;color:#fff}`;document.head.append(css);
const S=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const CATS=[['Attendance',['today','upd','live','month','pts'],'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.500 2"/>'],
 ['Leave',['leave','wfh','ot','hol'],'<rect x="3.500" y="5" width="17" height="15.500" rx="2"/><path d="M3.500 10h17M8 3v4M16 3v4"/>'],
 ['Salary',['pay','slip'],'<path d="M7 5h10M7 9.500h10M7 5c7 0 7 9 0 9l7 6.500"/>'],
 ['Team',['emp','set'],'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6.200 6.500-6.200s6.500 2.200 6.500 6.200M16 5a3.400 3.400 0 010 6.400M18 14.400c2.200.8 3.500 2.700 3.500 5.600"/>']];
function nav(box){const chips=box.querySelector(':scope>.chips');if(!chips||chips.classList.contains('gone'))return;const tabs=[...chips.querySelectorAll('[data-tab]')];if(tabs.length<2)return;
 // any tab not listed above (added later) stays reachable under Team
 const of=b=>Math.max(0,CATS.findIndex(c=>c[1].includes(b.dataset.tab)))||(CATS[0][1].includes(b.dataset.tab)?0:3),G=CATS.map((c,i)=>({c,t:tabs.filter(b=>of(b)===i).sort((a,b)=>c[1].indexOf(a.dataset.tab)-c[1].indexOf(b.dataset.tab))})).filter(g=>g.t.length),cur=G.find(g=>g.t.some(b=>b.classList.contains('on')))||G[0];
 chips.classList.add('gone');box.querySelector('#hrnav')?.remove();const n=document.createElement('div');n.id='hrnav';
 n.innerHTML=`<div class="cats" style="--n:${G.length}">${G.map(g=>{const k=g.t.reduce((s,b)=>s+ +(b.textContent.match(/\((\d+)\)/)?.[1]||0),0);return`<button type="button" class="${g===cur?'on':''}" data-cat="${g.c[0]}"><i>${S(g.c[2])}</i><span>${g.c[0]}</span>${k?`<em data-noi18n>${k}</em>`:''}</button>`}).join('')}</div>${cur.t.length>1?`<div class="subs">${cur.t.map(b=>`<button type="button" class="${b.classList.contains('on')?'on':''}" data-go="${b.dataset.tab}">${b.innerHTML}</button>`).join('')}</div>`:''}`;
 // the original tab buttons still do the work
 n.onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const g=G.find(g=>g.c[0]===b.dataset.cat),id=b.dataset.go||g?.t[0].dataset.tab;tabs.find(t=>t.dataset.tab===id)?.click()};chips.before(n)}
function people(box){for(const g of box.querySelectorAll('details.hgr')){const t=g.querySelector('summary b')?.textContent;if(!g.dataset.k){g.dataset.k=1;if(g.querySelector('.hl select')&&[...g.querySelectorAll('.hl>.hb')].every(b=>/not marked|മാർക്ക്|दर्ज/i.test(b.textContent)))g.classList.add('unmarked')}
 for(const r of g.querySelectorAll(':scope>.hl'))if(!r.querySelector('.hrav')){const a=document.createElement('span');a.className='hrav';a.setAttribute('translate','no');a.textContent=(r.querySelector('b')?.textContent||'?').trim()[0]?.toUpperCase()||'?';r.prepend(a)}}}
const box=document.getElementById('v-hr');let q=0;const run=()=>{q=0;nav(box);people(box)};new MutationObserver(()=>{if(!q)q=requestAnimationFrame(run)}).observe(box,{subtree:true,childList:true});run();
})();
