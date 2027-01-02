// Lead page: name and status up top, then details, status update and history as separate cards
(()=>{
const css=document.createElement('style');css.textContent=`
html body #v-crm .lead-one{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.ldc{margin:0 0 14px;padding:18px 16px;border-radius:24px;background:#fff;box-shadow:0 10px 26px #0d4a4b17}
html body #v-crm .ldc>h3{margin:0 0 12px!important;font:800 17px/1.3 var(--head);letter-spacing:-.2px}
.ldtop{color:#fff;background:radial-gradient(130% 150% at 92% 0,#1f8079 0,#0f4d4c 48%,#072b2d 100%)}
html body #v-crm .ldtop .chips{display:block;margin:0 0 14px}html body #v-crm .ldtop .chips button{width:auto;min-height:0;margin:0;padding:8px 15px 8px 11px;border:0;border-radius:99px;background:#ffffff24;color:#fff;font-weight:700;box-shadow:none}.ldtop [data-ld=list]::before{content:"‹ ";font-size:18px}
html body #v-crm .ldtop h2{margin:0;padding:0;font:800 23px/1.25 var(--head);letter-spacing:-.3px;text-transform:none;color:#fff!important;opacity:1;overflow-wrap:anywhere}.ldtop .ldid{display:block;margin:2px 0 12px;font-size:12.5px;opacity:.72}
.ldtop .ldst{display:flex;flex-direction:column;align-items:flex-start;gap:14px}.ldtop .ldreach{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}html body #v-crm .ldtop .ldreach>a{justify-content:center;min-height:48px;margin:0}html body #v-crm .ldtop .ldreach>.ldmsg{color:#fff;background:#1faa59}.ldmsg svg{width:18px;height:18px}html body #v-crm .ldtop .tag{margin:0;padding:6px 15px;border-radius:99px;font-size:13px;box-shadow:0 0 0 1.5px #ffffff59}
html body #v-crm .ldtop .ldcall,html body #v-crm .ldtop .ldmsg{display:flex;align-items:center;gap:7px;padding:9px 17px;border-radius:99px;font-size:13.5px;font-weight:800;text-decoration:none;color:#2b1e05;background:linear-gradient(180deg,#f2d597,#d4aa5c)}.ldcall svg{width:17px;height:17px}
html body #v-crm .ldc .kv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0}.ldc .kv>div{min-width:0;display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:15px;background:#f2f7f6;overflow-wrap:anywhere}.ldc .kv>div>span:first-child{font-size:11.5px}.ldc .kv>div>span:last-child{font-size:14.5px;font-weight:700}
html body #v-crm .ldacts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0 0}
html body #v-crm .ldacts>button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;width:auto;min-width:0;min-height:74px;margin:0;padding:10px 4px;border:0;border-radius:18px;background:#eef4f3;color:#0d4a4b;font-size:12.5px;font-weight:700;line-height:1.2;box-shadow:none}.ldacts svg{width:22px;height:22px}.ldacts i{display:grid;pointer-events:none}
html body #v-crm .ldacts>[data-ld=quote]{grid-column:1/-1;flex-direction:row;min-height:52px;font-size:15px;color:#fff;background:linear-gradient(140deg,#176d6c,#0a3a3b)}html body #v-crm .ldacts>[data-ld=del]{color:#b3261e;background:#fdeceb}


html body #v-crm .ldc .g{margin:0;gap:12px}html body #v-crm .ldc .g>label{display:block;font-size:13px!important;line-height:1.4}html body #v-crm .ldc .g>label>:is(input,select){display:block;width:100%;margin-top:5px;font-size:16px;border:1px solid #0d4a4b24;box-shadow:none}html[data-theme=dark] body #v-crm .ldc .g>label>:is(input,select){border-color:var(--line)}#leadbox{scroll-margin-top:calc(env(safe-area-inset-top) + 84px)}
html body #v-crm .ldc .g{margin:0}html body #v-crm .ldc>.row{margin:14px 0 0}html body #v-crm .ldc [data-ld=up]{width:100%;min-height:50px}
.ldc .h{position:relative;margin:0;padding:0 0 16px 22px;border:0}.ldc .h::before{content:"";position:absolute;left:2px;top:5px;width:10px;height:10px;border-radius:50%;background:#d4aa5c}.ldc .h::after{content:"";position:absolute;left:6px;top:19px;bottom:0;width:2px;background:#0d4a4b1f}.ldc .h:last-child{padding-bottom:0}.ldc .h:last-child::after{display:none}.ldc .h p{margin:2px 0 0}
html[data-theme=dark] body #v-crm .ldc:not(.ldtop){background:var(--tile);box-shadow:none;border:1px solid var(--line)}html[data-theme=dark] body #v-crm .ldc .kv>div,html[data-theme=dark] body #v-crm .ldacts>button:not([data-ld=quote]){background:#ffffff12;color:var(--ink)}html[data-theme=dark] body #v-crm .ldacts>[data-ld=del]{color:#ff9a92!important}`;document.head.append(css);
const S=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={edit:'<path d="M4 20l1-4L16 5l3 3L8 19z"/>',del:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',quote:'<path d="M12 5v14M5 12h14"/>',bell:'<path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/>'};
const root=document.getElementById('v-crm');
function dress(){const up=root.querySelector('[data-ld="up"]'),box=up?.closest('.row').parentElement||root.querySelector('.lead-one');if(!box)return;
 if(!up){box.classList.remove('lead-one');return}if(box.querySelector('.ldtop'))return;
 const q=s=>box.querySelector(':scope>'+s),h2=q('h2'),kv=q('.kv'),acts=q('.row'),chips=q('.chips'),tag=q('.tag'),heads=[...box.querySelectorAll(':scope>h3')],form=q('.g'),save=up.closest('.row'),hist=[...box.querySelectorAll(':scope>.h')];if(!h2||!kv)return;
 box.classList.add('lead-one');const card=(c,...n)=>{const d=document.createElement('div');d.className='ldc'+(c?' '+c:'');d.append(...n.filter(Boolean));box.append(d);return d};
 const no=document.createElement('span');no.className='ldid';no.setAttribute('translate','no');const cells=[...kv.children];kv.textContent='';let ph='';
 for(let i=0;i+1<cells.length;i+=2){const a=cells[i],b=cells[i+1];if(i===0){no.textContent=b.textContent;continue}if(!ph&&/^\+?[\d\s-]{10,}$/.test(b.textContent))ph=b.textContent;const d=document.createElement('div');d.append(a,b);kv.append(d)}
 const st=document.createElement('div');st.className='ldst';if(tag)st.append(tag);if(ph){const a=document.createElement('a');a.className='ldcall';a.href='tel:'+ph.replace(/[^\d+]/g,'');a.innerHTML=S('<path d="M5 4h4l2 5-2.5 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>')+'<span>Call</span>';const dg=ph.replace(/\D/g,''),m=document.createElement('a');m.className='ldmsg';m.href='https://wa.me/'+(dg.length===10?'91':'')+dg;m.target='_blank';m.rel='noopener';m.innerHTML=S('<path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1.1z"/>')+'<span>WhatsApp</span>';const g=document.createElement('div');g.className='ldreach';g.append(a,m);st.append(g);}
 card('ldtop',chips,h2,no,st);
 acts.classList.add('ldacts');for(const b of acts.children){const k=b.dataset.remind?'bell':b.dataset.ld;if(k==='bell')b.innerHTML='<span>Reminder</span>';if(IC[k])b.insertAdjacentHTML('afterbegin','<i>'+S(IC[k])+'</i>')}
 card('',kv,acts);card('',heads[0],form,save);if(hist.length)card('',heads[1],...hist);else heads[1]?.remove()}
let n=0;new MutationObserver(()=>{if(!n)n=requestAnimationFrame(()=>{n=0;dress()})}).observe(root,{subtree:true,childList:true});dress();
})();
