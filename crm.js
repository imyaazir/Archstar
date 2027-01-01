// CRM additions: lead source, lost reason, monthly sales targets, ready WhatsApp messages.
(()=>{
const SOURCES=['Walk-in','Phone call','WhatsApp','Instagram','Facebook','Google','Reference','Dealer / Agent','Other'];
const REASONS=['Price too high','Chose another company','Project delayed','Project cancelled','No response','Other'];
const LOST='Closed – Lost';
// messages go to the customer, so they are written in the customer's language and never auto-translated
const MSG={
 first:['First contact',{en:'Hello {n}, thank you for contacting {c}. When is a good time to call you about your windows and doors?',ml:'നമസ്കാരം {n}, {c}-നെ ബന്ധപ്പെട്ടതിന് നന്ദി. Window / door കാര്യം സംസാരിക്കാൻ എപ്പോൾ വിളിക്കണം?',hi:'नमस्ते {n}, {c} से संपर्क करने के लिए धन्यवाद। खिड़की / दरवाज़े के बारे में बात करने के लिए कब कॉल करें?'}],
 follow:['Follow-up',{en:'Hello {n}, this is {s} from {c}. Just checking if you have any questions about your windows and doors.',ml:'നമസ്കാരം {n}, {c}-ൽ നിന്ന് {s} ആണ്. Window / door സംബന്ധിച്ച് എന്തെങ്കിലും സംശയം ഉണ്ടോ?',hi:'नमस्ते {n}, मैं {c} से {s} हूँ। खिड़की / दरवाज़े को लेकर कोई सवाल हो तो बताइए।'}],
 quote:['Quotation sent',{en:'Hello {n}, we have sent you the quotation{q}. Please have a look and tell us your opinion.',ml:'നമസ്കാരം {n}, quotation{q} അയച്ചിട്ടുണ്ട്. നോക്കിയിട്ട് അഭിപ്രായം അറിയിക്കണേ.',hi:'नमस्ते {n}, हमने आपको कोटेशन{q} भेज दिया है। देखकर अपनी राय बताइए।'}],
 advance:['Advance reminder',{en:'Hello {n}, we can start production once the advance is received. Please let us know when it is convenient.',ml:'നമസ്കാരം {n}, advance ലഭിച്ചാൽ ഉടൻ പണി തുടങ്ങാം. എപ്പോൾ സൗകര്യമാകുമെന്ന് അറിയിക്കണേ.',hi:'नमस्ते {n}, एडवांस मिलते ही काम शुरू कर सकते हैं। आपकी सुविधा का समय बताइए।'}],
 thanks:['Thank you',{en:'Hello {n}, thank you for your order with {c}. We are happy to work with you.',ml:'നമസ്കാരം {n}, {c}-ന് order നൽകിയതിന് നന്ദി.',hi:'नमस्ते {n}, {c} को ऑर्डर देने के लिए धन्यवाद।'}]};
let C,targets={},waLang='';
const esc=s=>C.esc(s),rs=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const opts=(list,v)=>'<option value="">Select</option>'+[...list,...(v&&!list.includes(v)?[v]:[])].map(x=>`<option value="${esc(x)}" ${x===v?'selected':''}>${esc(x)}</option>`).join('');
// the Admin can change these lists in Options; an empty list falls back to the standard one
const list=(k,d)=>{const v=(C.op()[k]||[]).map(x=>x.trim()).filter(Boolean);return v.length?[...new Set(v)]:d};
const get=(cf,id)=>(cf||[]).find(c=>c.id===id)?.v||'';
const put=(cf,id,n,v)=>[...(cf||[]).filter(c=>c.id!==id),...(v?[{id,n,v}]:[])];
const sourceField=cf=>`<label class="f">Lead source${window.CTL?.('lsrc')==='req'?' *':''}<select id="ld-src">${opts(list('src',SOURCES),get(cf,'_src'))}</select></label>`;
const lostField=(id,v,show)=>`<label class="f" id="${id}-w" ${show?'':'hidden'}>Reason for losing${(window.CTL?.('lost','req')||'req')==='req'?' *':''}<select id="${id}">${opts(list('lost',REASONS),v)}</select></label>`;
function waBox(name,ph,no){const d=String(ph||'').replace(/\D/g,''),num=d.length===10?'91'+d:d.length===12&&d.startsWith('91')?d:'';if(!num)return'';
 const L=waLang||window.archLang?.()||'en',fill=t=>t.replace('{n}',name||'').replace('{s}',C.me()).replace('{c}',C.company().replace(/\.$/,'')).replace('{q}',no?' ('+no+')':'');
 return`<div class="wabox" data-n="${esc(name)}" data-p="${esc(ph)}" data-q="${esc(no||'')}"><h3 style="margin:22px 0 10px">WhatsApp messages</h3><label>Customer's language<select class="walang" data-noi18n>${[['en','English'],['ml','മലയാളം'],['hi','हिन्दी']].map(([k,n])=>`<option value="${k}" ${k===L?'selected':''}>${n}</option>`).join('')}</select></label><div class="row"><a class="b" href="https://wa.me/${num}" target="_blank" rel="noopener">Open chat</a>${Object.values(MSG).map(([t,m])=>`<a class="b" href="https://wa.me/${num}?text=${encodeURIComponent(fill(m[L]))}" target="_blank" rel="noopener">${t}</a>`).join('')}</div></div>`}
addEventListener('change',e=>{if(!e.target.classList?.contains('walang'))return;waLang=e.target.value;const w=e.target.closest('.wabox');w.outerHTML=waBox(w.dataset.n,w.dataset.p,w.dataset.q)});
// when was the order won: first time it reached a won status
const wonAt=q=>(C.crm(q).hist||[]).find(h=>C.wonSt.includes(h.st))?.t||q.t||0;
const thisMonth=t=>{const a=new Date(t),b=new Date();return a.getMonth()===b.getMonth()&&a.getFullYear()===b.getFullYear()};
function count(list){const m={};for(const k of list)m[k]=(m[k]||0)+1;return Object.entries(m).sort((a,b)=>b[1]-a[1])}
const table=(title,rows)=>`<h3 style="margin:14px 0 4px">${title}</h3>${rows.length?`<table class="utab">${rows.map(([k,n])=>`<tr><td>${esc(k)}</td><td>${n}</td></tr>`).join('')}</table>`:'<p class="dim">Nothing this month.</p>'}`;
function draw(){const box=document.getElementById('crmx');if(!box)return;box.hidden=!C.can('crm');if(box.hidden||box.contains(document.activeElement))return;
 const admin=C.admin(),Q=C.quotes().filter(q=>!q.del&&!q.sup&&C.won(q)&&thisMonth(wonAt(q)));
 const names=admin?C.sales():[C.me()],sold=n=>Q.filter(q=>q.sm===n).reduce((s,q)=>s+C.total(q),0),board=[...names].sort((a,b)=>sold(b)-sold(a));
 const rows=board.map((n,i)=>{const got=sold(n),medal=admin&&got>0&&i<3?['🥇 ','🥈 ','🥉 '][i]:'',t=targets[n]||0,p=t?Math.round(got/t*100):0;
  if(!admin&&!t&&!got)return'';
  return`<div class="tgt"><div class="tgh"><b>${medal}${esc(n)}</b><span>${rs(got)}${t?' / '+rs(t):''}</span></div>${t?`<div class="tgb"><i class="${p>=100?'ok':''}" style="width:${Math.min(100,p)}%"></i></div><small class="dim">${p}% · <span>${p>=100?'Target reached':'Balance'}</span>${p>=100?'':' '+rs(t-got)}</small>`:'<small class="dim">No target set</small>'}</div>`}).join('');
 let stats='';
 if(admin){const L=C.leads();stats=`<details class="tgs"><summary><b>Lead sources and lost reasons</b></summary>${table('Lead sources (new this month)',count(L.filter(l=>thisMonth(l.t)&&get(l.cf,'_src')).map(l=>get(l.cf,'_src'))))}${table('Lost reasons (this month)',count([...L.filter(l=>l.st===LOST&&!l.q&&thisMonth(l.upd)&&get(l.cf,'_lost')).map(l=>get(l.cf,'_lost')),...C.quotes().filter(q=>!q.del&&!q.sup&&C.crm(q).st===LOST&&thisMonth(C.crm(q).upd)).map(q=>[...C.crm(q).hist].reverse().find(h=>h.lost)?.lost).filter(Boolean)]))}</details>`}
 const was=box.querySelector('.tgs')?.open;
 box.innerHTML=!rows&&!admin?'':`<h2>This month's sales target</h2>${rows||'<p class="dim">No salespeople yet.</p>'}${admin?`<details class="tge"><summary>Set targets</summary><div class="g">${names.map(n=>`<label class="f">${esc(n)} ₹<input inputmode="numeric" data-tg="${esc(n)}" value="${targets[n]||''}"></label>`).join('')}</div><div class="row"><button class="p" data-tgsave="1">Save targets</button></div></details>`:''}${stats}`;
 if(!box.innerHTML)box.hidden=true;else if(was)box.querySelector('.tgs').open=true}
async function save(box){const n={...targets};for(const i of box.querySelectorAll('[data-tg]')){const v=Number(i.value.replace(/[,\s₹]/g,''));if(!Number.isFinite(v)||v<0){C.say('Enter the amount in numbers.');return i.focus()}if(v)n[i.dataset.tg]=v;else delete n[i.dataset.tg]}
 try{await C.saveTargets(n);targets=n;document.activeElement?.blur();draw();C.say('Targets saved.')}catch(e){C.say('Not saved. Try again.')}}
addEventListener('click',e=>{if(e.target.closest?.('#crmx [data-tgsave]'))save(document.getElementById('crmx'))});
window.CRMX={LOST,SOURCES,REASONS,init:c=>{C=c},setTargets:t=>{targets=t||{};draw()},draw,sourceField,lostField,waBox,put,get};
})();
