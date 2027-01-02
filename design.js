// Design step: the designer adds the making details, the order's salesperson approves before production
(()=>{
let C,D=null,at=0,busy=false,who='',timer=0;
const $=i=>document.getElementById(i),e=s=>C.esc(s??'');
const GROUPS=[['cnc','CNC · sheet','Part','Cut size (mm)','＋ Add sheet part'],['fab','Fabrication · pipe','Pipe','Length (mm)','＋ Add pipe'],['asm','Assembling · fittings','Item','Size','＋ Add fitting']];
const MAKE=[['thk','Sheet thickness'],['col','Colour / finish code'],['side','Opening side',['','Left','Right','Both','Top','Fixed']],['dir','Opens',['','Inward','Outward','Sliding','Fixed']],['clr','Clearance (mm)'],['grill','Grill design']];
const css=document.createElement('style');css.textContent=`
#dsgd{width:min(520px,100vw);max-width:100vw;max-height:92vh;overflow:auto;border:0;border-radius:24px;padding:16px;background:#f2f6f6;color:#15292a}#dsgd::backdrop{background:#0009}
#dsgd h2{margin:0;font:800 19px var(--head)}#dsgd h3{margin:0 0 8px;font:800 15px var(--head)}#dsgd .c{margin-top:10px;padding:14px;border-radius:18px;background:#fff}
#dsgd label{display:block;margin:0;font-size:12px}#dsgd input,#dsgd select,#dsgd textarea{display:block;width:100%;min-width:0;box-sizing:border-box;margin:3px 0 0;font-size:16px}
#dsgd .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}#dsgd .rw{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) 52px 30px;gap:5px;align-items:center;margin-top:5px}
html body #dsgd button{width:100%;min-height:44px;margin:8px 0 0;border:0;border-radius:15px;background:#e4eeed;color:#0d4a4b;font-weight:800;box-shadow:none}
html body #dsgd button.p{background:linear-gradient(140deg,#176d6c,#0a3a3b);color:#fff}html body #dsgd button.r{background:#fbecec;color:#a93a3a}html body #dsgd .rw button{min-height:36px;margin:0;padding:0;background:none;color:#a93a3a}
#dsgd .tabs{display:flex;gap:6px;overflow:auto}html body #dsgd .tabs button{width:auto;flex:none;padding:0 14px;min-height:36px}html body #dsgd .tabs button.on{background:#0d5052;color:#fff}
#dsgd table{width:100%;font-size:13px;border-collapse:collapse}#dsgd td{padding:4px 2px;border-bottom:1px solid #0001}#dsgd img{max-width:100%;border-radius:12px}#dsgd a.b{display:block;text-align:center;margin-top:8px;padding:12px;border-radius:15px;background:#e4eeed;color:#0d4a4b;font-weight:800;text-decoration:none}
#mydesigns{margin:0 0 14px}#mydesigns>h3{margin:14px 2px 8px;font:800 19px var(--head)}.dsc{display:block;width:100%;margin:0 0 8px;padding:14px 16px;border:0;border-radius:20px;background:#fff;color:#15292a;text-align:left;box-shadow:0 8px 20px #0d4a4b14;border-left:5px solid #d4aa5c}.dsc b{display:block;font-size:16px}.dsc small{display:block;opacity:.7}
.dsw{margin:8px 0 0;padding:9px 11px;border-radius:13px;background:#fbecec;color:#a93a3a;font-size:13px}
html[data-theme=dark] #dsgd{background:#0f1f21;color:var(--ink)}html[data-theme=dark] #dsgd .c,html[data-theme=dark] .dsc{background:var(--tile);color:var(--ink)}html[data-theme=dark] body #dsgd button:not(.p):not(.on),html[data-theme=dark] #dsgd a.b{background:#ffffff14;color:var(--ink)}`;document.head.append(css);
const row=()=>['','',''];
const blank=()=>({make:{},cnc:[row()],fab:[row()],asm:[row()]});
const size=l=>l?[l.w&&l.h?`${l.w} × ${l.h} ${l.u||''}`:'',l.q?'× '+l.q:''].filter(Boolean).join(' '):'';
async function load(force){const me=C?.me();if(!me){D=null;who='';$('mydesigns')?.remove();return}if(me.id!==who){who=me.id;D=null;at=0}
 if(busy||(!force&&Date.now()-at<20000))return;busy=true;at=Date.now();try{const r=await C.rpc('design',{p_act:'list'});if(me.id===C.me()?.id){D=r?.rows?r:null;paint()}}catch(x){}busy=false}
const get=qid=>C.rpc('design',{p_act:'get',p:{qid}});
const fail=x=>C.say(x.code==='offline'?'No internet. Try again.':'Not saved. Try again.');
function dialog(){$('dsgd')?.remove();const d=document.createElement('dialog');d.id='dsgd';document.body.append(d);d.showModal();d.addEventListener('close',()=>d.remove());return d}
const close=d=>{d.close();d.remove()};
const readFile=f=>new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;
 if(f.type==='application/pdf'){if(f.size>4e6)return no('big');r.onload=()=>ok(r.result);return r.readAsDataURL(f)}
 r.onload=()=>{const i=new Image();i.onerror=no;i.onload=()=>{const k=Math.min(1,2000/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.85))};i.src=r.result};r.readAsDataURL(f)});
const blobOf=u=>{const[h,b]=u.split(','),s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Blob([a],{type:h.slice(5,h.indexOf(';'))})};

// designer
async function edit(qid){const q=C.job(qid);if(!q)return C.say('Order not found. Close and open the app.');
 let old=null;if(D?.rows.some(r=>r.qid===qid)){try{old=await get(qid)}catch(x){return fail(x)}}
 const key='archstar-design-'+qid;let draft=null;try{draft=JSON.parse(localStorage.getItem(key))}catch(x){}
 const S={items:q.lines.map((l,i)=>({...blank(),...(draft?.items?.[i]||old?.items?.[i]||{})})),note:draft?.note??'',file:'',fileName:old?.fileName||'',i:0};
 const d=dialog(),keep=()=>{try{localStorage.setItem(key,JSON.stringify({items:S.items,note:S.note}))}catch(x){}};
 const draw=()=>{const it=S.items[S.i],l=q.lines[S.i],top=d.scrollTop;
  d.innerHTML=`<h2>Design details</h2><small data-noi18n>${e(q.job.no)} · ${e(q.name)}</small>${old?.reason&&old.st==='back'?`<div class="dsw"><b>Changes asked:</b> <span data-noi18n>${e(old.reason)}</span></div>`:''}
  ${q.lines.length>1?`<div class="tabs">${q.lines.map((x,i)=>`<button type="button" data-i="${i}" class="${i===S.i?'on':''}">Item ${i+1}</button>`).join('')}</div>`:''}
  <div class="c"><small>From quotation</small><b data-noi18n>${e(l.n)} · ${e(size(l))}</b></div>
  <div class="c"><h3>Drawing</h3><label>PDF or photo<input type="file" id="ds-f" accept="application/pdf,image/*"></label><small data-noi18n>${e(S.fileName)}</small></div>
  <div class="c"><h3>Making details</h3><div class="g2">${MAKE.map(([k,t,o])=>`<label>${t}${o?`<select data-m="${k}">${o.map(v=>`<option value="${v}" ${(it.make[k]||'')===v?'selected':''}>${v||'-'}</option>`).join('')}</select>`:`<input data-m="${k}" value="${e(it.make[k])}">`}</label>`).join('')}</div></div>
  ${GROUPS.map(([g,t,a,b,add])=>`<div class="c"><h3>${t}</h3><div class="rw"><small>${a}</small><small>${b}</small><small>Nos</small><span></span></div>${it[g].map((r,n)=>`<div class="rw"><input data-g="${g}" data-n="${n}" data-c="0" value="${e(r[0])}" aria-label="${a}"><input data-g="${g}" data-n="${n}" data-c="1" value="${e(r[1])}" aria-label="${b}"><input data-g="${g}" data-n="${n}" data-c="2" inputmode="numeric" value="${e(r[2])}" aria-label="Nos"><button type="button" data-del="${g}:${n}" aria-label="Remove">✕</button></div>`).join('')}<button type="button" data-add="${g}">${add}</button></div>`).join('')}
  <div class="c"><label>Note to salesperson<textarea id="ds-n" rows="2" maxlength="500">${e(S.note)}</textarea></label><button type="button" class="p" data-a="send">Send for approval</button><button type="button" data-a="x">Close</button></div>`;d.scrollTop=top};
 d.oninput=ev=>{const t=ev.target,s=t.dataset;if(s.m)S.items[S.i].make[s.m]=t.value;else if(s.g)S.items[S.i][s.g][+s.n][+s.c]=t.value;else if(t.id==='ds-n')S.note=t.value;else return;keep()};
 d.onchange=async ev=>{if(ev.target.id!=='ds-f')return;const f=ev.target.files[0];if(!f)return;try{S.file=await readFile(f);S.fileName=f.name;draw()}catch(x){C.say(x==='big'?'This PDF is too big. Keep it under 4 MB.':'Could not read this file.')}};
 d.onclick=async ev=>{const b=ev.target.closest('button');if(!b)return;const s=b.dataset;
  if(s.i){S.i=+s.i;d.scrollTop=0;return draw()}
  if(s.add){S.items[S.i][s.add].push(row());keep();return draw()}
  if(s.del){const[g,n]=s.del.split(':');S.items[S.i][g].splice(+n,1);keep();return draw()}
  if(s.a==='x')return close(d);
  if(s.a==='send'){if(!S.file&&!old?.fileName)return C.say('Choose the drawing file first.');b.disabled=true;
   const items=S.items.map(x=>({make:x.make,...Object.fromEntries(GROUPS.map(([g])=>[g,x[g].filter(r=>r.some(v=>v.trim()))]))}));
   try{await C.rpc('design',{p_act:'send',p:{qid,file:S.file,fileName:S.fileName,items,note:S.note.trim()}});try{localStorage.removeItem(key)}catch(x){}close(d);C.say('Sent to the salesperson for approval.');await C.refresh();busy=false;load(true)}catch(x){b.disabled=false;fail(x)}}};
 draw()}

// salesperson
async function view(qid){let r;try{r=await get(qid)}catch(x){return fail(x)}
 const x=D?.rows.find(z=>z.qid===qid)||{},q=C.job(qid),d=dialog(),img=r.file.startsWith('data:image'),url=URL.createObjectURL(blobOf(r.file)),name=r.fileName||('design.'+(img?'jpg':'pdf'));
 d.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(url),6e4));
 d.innerHTML=`<h2 data-noi18n>${e(x.name)} · ${e(x.job)}</h2><small>Version ${+r.ver} · ${r.st==='wait'?'Waiting for approval':r.st==='ok'?'Approved':'Sent back'}</small>
 <div class="c"><h3>Drawing</h3>${img?`<img src="${url}" alt="Design drawing">`:`<a class="b" href="${url}" target="_blank" rel="noopener">View</a>`}<a class="b" href="${url}" download="${e(name)}">Download</a></div>
 ${(r.items||[]).map((it,i)=>{const l=q?.lines[i],m=MAKE.filter(([k])=>it.make?.[k]);return`<div class="c"><h3 data-noi18n>${e(l?l.n+' · '+size(l):'Item '+(i+1))}</h3>${m.length?`<table>${m.map(([k,t])=>`<tr><td>${t}</td><td data-noi18n>${e(it.make[k])}</td></tr>`).join('')}</table>`:''}${GROUPS.map(([g,t])=>it[g]?.length?`<h3 style="margin-top:10px">${t}</h3><table data-noi18n>${it[g].map(w=>`<tr><td>${e(w[0])}</td><td>${e(w[1])}</td><td>${e(w[2])}</td></tr>`).join('')}</table>`:'').join('')}</div>`}).join('')}
 ${r.note?`<div class="c"><b>Designer's note:</b> <span data-noi18n>${e(r.note)}</span></div>`:''}${r.reason?`<div class="dsw"><span data-noi18n>${e(r.reason)}</span></div>`:''}
 <div class="c">${r.can&&r.st==='wait'?'<button type="button" class="p" data-a="ok">✓ Approve design</button><label style="margin-top:12px">What should change?<textarea id="ds-r" rows="2" maxlength="500"></textarea></label><button type="button" class="r" data-a="back">Send back with changes</button>':''}<button type="button" data-a="x">Close</button></div>`;
 d.onclick=async ev=>{const b=ev.target.closest('button');if(!b)return;const a=b.dataset.a;if(a==='x')return close(d);
  const reason=$('ds-r')?.value.trim()||'';if(a==='back'&&!reason){$('ds-r').focus();return C.say('Write what should change.')}
  if(a==='ok'&&!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to approve';return}b.disabled=true;
  try{await C.rpc('design',{p_act:a==='ok'?'approve':'back',p:{qid,ver:r.ver,reason}});close(d);C.say(a==='ok'?'Design approved.':'Sent back to the designer.');await C.refresh();busy=false;load(true)}catch(x){b.disabled=false;fail(x)}}}

function home(){const h=$('v-home');if(!h||!D)return $('mydesigns')?.remove();
 const mine=D.rows.filter(r=>r.st==='wait'&&(r.can||!D.designer));let box=$('mydesigns');if(!mine.length)return box?.remove();
 if(!box){box=document.createElement('div');box.id='mydesigns';const hero=$('hero');hero?hero.after(box):h.prepend(box)}
 const html=`<h3>Designs to approve</h3>${mine.map(r=>`<button type="button" class="dsc" data-dsv="${e(r.qid)}"><b data-noi18n>${e(r.name)} · ${e(r.job)}</b><small>Version ${+r.ver} · ${r.can?'Waiting for you':'View only'}</small></button>`).join('')}`;if(box.dataset.h!==html){box.dataset.h=html;box.innerHTML=html}}
// the Designing page: "Design done" becomes the details form, with what was already sent below
function desk(){const v=$('v-design');if(!v||v.hidden||!D?.designer)return;
 for(const b of v.querySelectorAll('[data-sent]:not([hidden])')){b.hidden=true;const n=document.createElement('button');n.type='button';n.className='p';n.dataset.dse=b.dataset.sent;n.textContent='Design details ➜';b.after(n);
  const r=D.rows.find(x=>x.qid===b.dataset.sent&&x.st==='back');if(r)b.closest('.dc').insertAdjacentHTML('beforeend',`<div class="dsw"><b>Changes asked:</b> <span data-noi18n>${e(r.reason)}</span></div>`)}
 const L=D.rows.filter(r=>r.st!=='back');let box=v.querySelector('#dsent');if(!L.length)return box?.remove();
 if(!box){box=document.createElement('div');box.id='dsent';v.append(box)}
 const html=`<h3>Sent for approval</h3>${L.slice(0,20).map(r=>`<button type="button" class="dsc" data-dsv="${e(r.qid)}"><b data-noi18n>${e(r.name)} · ${e(r.job)}</b><small>${r.st==='ok'?'✓ Approved':'Waiting for approval'} · <span data-noi18n>${e(r.sm)}</span></small></button>`).join('')}`;if(box.dataset.h!==html){box.dataset.h=html;box.innerHTML=html}}
function paint(){home();desk()}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-dse],[data-dsv]');if(!b)return;ev.preventDefault();ev.stopPropagation();b.dataset.dse?edit(b.dataset.dse):view(b.dataset.dsv)},true);
window.DSG={init:c=>{C=c;new MutationObserver(()=>{if(!timer)timer=requestAnimationFrame(()=>{timer=0;load();paint()})}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
 addEventListener('hashchange',()=>setTimeout(()=>load(true),100));document.addEventListener('visibilitychange',()=>{if(!document.hidden)load(true)});load()}};
})();
