// New look: Home "today" panel and the three-step quotation. Only presentation; the form and its sums are unchanged.
(()=>{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// what the product is, from its name, so a door or ventilator is not drawn as a window
const shape=p=>{const n=String(p?.n||''),two=/double|french|fench/i.test(n)?2:1;
 if(/cum\s*window/i.test(n))return{k:'m',c:two};
 if(/french|fench/i.test(n))return{k:'d',c:2};
 if(/grill/i.test(n)&&/door/i.test(n))return{k:'g',c:two};
 if(/ventilat|vendilat/i.test(n))return{k:'v',c:1};
 return{k:p?.k,c:p?.c}};
// a small flat drawing of a design, in the style of the catalogue
function thumb(code){const W=52,H=44,o=[],R=(x,y,w,h,f)=>o.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(w,0).toFixed(1)}" height="${Math.max(h,0).toFixed(1)}" fill="${f}" stroke="#3a1c0d" stroke-width=".5"/>`),
 bars=(x,y,w,h)=>{const n=Math.max(2,Math.round(h/5));for(let i=1;i<n;i++)R(x,y+i*h/n-.5,w,1,'#b9bfc2')},
 louvre=(x,y,w,h)=>{for(let i=0;i<h/2.6;i++)R(x,y+i*2.6,w,1.8,'#7c3517')},
 leaf=(t,x,y,w,h)=>{R(x,y,w,h,'#99461f');const a=x+2,b=y+2,c=w-4,d=h-4;if(t==='x')return;R(a,b,c,d,'#fff');const s=t.includes('s')?d*.38:0,top=d-s;
  if(t.includes('c')){for(let i=1;i<3;i++)R(a+i*c/3-.4,b,.8,top,'#99461f');for(let i=1;i<4;i++)R(a,b+i*top/4-.4,c,.8,'#99461f')}else bars(a,b,c,top);
  if(s)louvre(a,b+top,c,s)},
 walk=(n,x,y,w,h)=>{if(typeof n==='string')return leaf(n,x,y,w,h);const row=!!n.r,L=n.r||n.c,sum=L.reduce((s,v)=>s+v[0],0);let p=0;for(const[g,e]of L){const f=g/sum;walk(e,row?x:x+p*w,row?y+p*h:y,row?w:w*f,row?h*f:h);p+=f}};
 const single=code[3]==='1',w=single?20:W-4;R((W-w)/2,2,w,H-4,'#99461f');walk(winDesigns[code],(W-w)/2+2,4,w-4,H-8);
 return`<svg viewBox="0 0 ${W} ${H}" width="52" height="44" aria-hidden="true">${o.join('')}</svg>`}
let pk='',C=null;
function picker(){recent();const f=$('fin'),seg=$('fseg');if(seg){seg.hidden=$('finl').hidden;for(const b of seg.children){b.classList.toggle('on',b.dataset.f===f.value);b.disabled=!!f.disabled}}const s=$('dsg'),box=$('dpk');if(!box)return;box.hidden=$('dsl').hidden;const codes=[...s.options].map(o=>o.value),k=codes.join()+'|'+s.value;if(k===pk)return;pk=k;
 box.innerHTML=codes.map(c=>`<button type="button" data-d="${esc(c)}" class="${c===s.value?'on':''}">${c?thumb(c):'<i>＋</i>'}<b translate="no">${c||'Custom'}</b></button>`).join('');
 const on=box.querySelector('.on');if(on)box.scrollLeft=on.offsetLeft-box.clientWidth/2+on.offsetWidth/2}
const TITLE=['Customer details','Windows and doors','Check and share'];
function step(n,quiet){const v=$('v-new');if(!$('wzh'))return;const was=v.dataset.step;v.dataset.step=n;$('wzt').textContent=TITLE[n-1];$('wzn').textContent='Step '+n+' of 3';
 for(const b of $('wzh').querySelectorAll('[data-s]'))b.classList.toggle('on',+b.dataset.s<=n);
 $('wzb').hidden=n===3;$('wz-next').hidden=n!==1;$('wz-rev').hidden=n!==2||!C.count();$('wzs').textContent=n>1?$('cn').value.trim():'';if(!quiet&&String(n)!==was){C.redraw();scrollTo(0,0);slide(n>+was)}picker()}
function build(){const ph=document.createElement('h2');ph.id='prh';ph.textContent='Production';$('v-production').prepend(ph);const mh=document.createElement('h3');mh.id='moreh';mh.textContent='More';$('tiles').before(mh);const v=$('v-new'),who=v.querySelector(':scope>.card'),item=v.querySelector('.two>.card');
 const h=document.createElement('div');h.id='wzh';h.innerHTML=`<div class="wzr"><button type="button" id="wzk" aria-label="Back">‹</button><div class="wzn2"><h2 id="wzt"></h2><small id="wzs" translate="no"></small></div><small id="wzn"></small></div><div class="wzp">${[1,2,3].map(i=>`<button type="button" data-s="${i}" aria-label="Step ${i}"><i></i></button>`).join('')}</div>`;v.prepend(h);
 const bar=document.createElement('div');bar.id='wzb';bar.innerHTML='<button type="button" class="p" id="wz-next">Next: add items</button><button type="button" id="wz-rev">Check and share →</button>';v.append(bar);
 // design pictures instead of a list of codes
 const p=document.createElement('div');p.id='dpk';$('vw').after(p);
 // big − and ＋ for quantity
 const q=$('qty'),w=document.createElement('span');w.className='qst';q.before(w);w.innerHTML='<button type="button" data-q="-1" aria-label="Less">−</button><button type="button" data-q="1" aria-label="More">＋</button>';w.insertBefore(q,w.lastChild);
 $('adds').addEventListener('click',e=>{const b=e.target.closest('[data-fq]');if(!b)return;const i=b.parentNode.querySelector('input');i.value=Math.max(1,(parseInt(i.value,10)||0)+ +b.dataset.fq);i.dispatchEvent(new Event('input',{bubbles:true}))});
 const more=document.createElement('details');more.id='more';more.innerHTML='<summary>Grill and features</summary>';$('adds').before(more);more.append($('adds'));
 const an=document.createElement('button');an.type='button';an.id='wz-add';an.textContent='＋ Add another item';$('items').after(an);
 // check and share: the items first, price settings folded away
 const qt=$('qt'),opt=document.createElement('details');opt.id='popt';opt.innerHTML='<summary>Price, incentive and follow-up</summary>';const g=qt.nextElementSibling;opt.append(g,$('nfl'));qt.after($('items'),an,$('sum'),$('margin'),opt);
 h.onclick=e=>{const b=e.target.closest('[data-s]');if(b)step(+b.dataset.s)};
 $('wz-next').onclick=()=>{if(!$('kind').value)return C.say('Choose who the quotation is for.');step(2)};
 $('wz-rev').onclick=()=>step(3);an.onclick=()=>step(2);
 w.onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;q.value=Math.max(1,(parseInt(q.value,10)||0)+ +b.dataset.q);q.dispatchEvent(new Event('input',{bubbles:true}))};
 p.onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;$('dsg').value=b.dataset.d;$('dsg').dispatchEvent(new Event('input',{bubbles:true}));picker()};
 let before='',was=false;$('add').addEventListener('click',()=>{before=C.snapshot();was=C.editing()},true);$('add').addEventListener('click',()=>{if(before!==C.snapshot()||(was&&!C.editing()))step(3)});
 $('cancel').addEventListener('click',()=>step(3));
 $('items').addEventListener('click',e=>{if(e.target.dataset.e!==undefined&&C.editing()){if($('adds').querySelector('#fts input:checked'))more.open=true;step(2)}});
 extras(more);step(1,true)}
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function slide(fwd){if(still())return;const v=$('v-new');for(const c of v.querySelectorAll('.card,#wzb,#recent'))if(c.offsetParent)c.animate([{opacity:0,transform:`translateX(${fwd?28:-28}px)`},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'})}
function confetti(n){if(still())return;const box=document.createElement('div');box.className='cfti';const col=['#c99a45','#17706b','#f3d08a','#e0655a','#4d9bff','#5cc46a'];
 for(let i=0;i<n;i++){const p=document.createElement('i');p.style.cssText=`left:${Math.random()*100}%;background:${col[i%col.length]}`;box.append(p);p.animate([{transform:'translate(0,-20px) rotate(0)',opacity:1},{transform:`translate(${(Math.random()-.5)*160}px,${innerHeight+40}px) rotate(${Math.random()*900-450}deg)`,opacity:.9}],{duration:1600+Math.random()*1400,delay:Math.random()*350,easing:'cubic-bezier(.25,.6,.5,1)',fill:'both'})}
 (document.querySelector('dialog[open]')||document.body).append(box);setTimeout(()=>box.remove(),3600)}
function sheet(title,sub,buttons){document.getElementById('uxs')?.remove();const d=document.createElement('dialog');d.id='uxs';
 d.innerHTML=`<svg class="tick" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg><h2>${esc(title)}</h2><p translate="no">${esc(sub)}</p>${buttons.map(([id,t,cls])=>`<button type="button" data-a="${id}" class="${cls||''}">${t}</button>`).join('')}`;
 document.body.append(d);d.showModal();d.addEventListener('close',()=>d.remove());
 d.onclick=e=>{const a=e.target.dataset.a;if(!a)return;d.close();d.remove();if(a==='wa')$('wpdf').click();if(a==='new')$('clear').click()}}
function saved(q,total){const wait=q.status==='Pending';sheet(wait?'Saved. Waiting for approval':'Quotation saved',`${q.no} · ${q.name} · ${total}`,[...(wait?[]:[['wa','Send on WhatsApp','wa']]),['new','New quotation'],['ok','Done','lnk']]);confetti(36)}
function won(q,total){sheet('Order won! 🎉',`${q.name} · ${total}`,[['ok','Continue','p']]);confetti(110)}
function extras(more){
 // Powder / Wooden as two big buttons
 const fin=$('fin'),seg=document.createElement('div');seg.id='fseg';fin.after(seg);seg.innerHTML='<button type="button" data-f="p">Powder finish</button><button type="button" data-f="w">Wooden finish</button>';
 seg.onclick=e=>{const f=e.target.dataset.f;if(!f||fin.value===f)return;fin.value=f;fin.dispatchEvent(new Event('input',{bubbles:true}));fin.dispatchEvent(new Event('change',{bubbles:true}))};
 // price stays in view while the item is being filled in
 const bar=$('add').closest('.row'),lp=$('lp'),w=document.createElement('div');bar.id='addbar';w.id='lpw';w.innerHTML='<small>This item (incl. GST)</small>';lp.before(w);w.append(lp);bar.prepend(w);
 // mobile number first; an old customer fills in by itself
 const ph=$('cphl'),hint=document.createElement('p');hint.id='found';hint.className='f';hint.hidden=true;hint.textContent='✓ Old customer found. Name and place filled in.';$('cul').before(ph,hint);ph.classList.add('f');
 const list=()=>[...$('cu').options].map(o=>C.customer(o.value)).filter(Boolean),use=id=>{$('cu').value=id;$('cu').dispatchEvent(new Event('input',{bubbles:true}));recent()},last=p=>String(p||'').replace(/\D/g,'').slice(-10);
 $('cph').addEventListener('input',()=>{const n=last($('cph').value),c=n.length===10&&!$('cul').hidden&&list().find(x=>last(x.ph)===n);hint.hidden=!c;if(c&&!$('cn').value.trim()){const typed=$('cph').value;use(c.id);$('cph').value=typed}});
 const rc=document.createElement('div');rc.id='recent';$('v-new').querySelector(':scope>.card').after(rc);
 rc.onclick=e=>{const b=e.target.closest('[data-c]');if(b){hint.hidden=true;use(b.dataset.c)}};
 window.UX.recent=recent=()=>{const show=$('kind').value==='customer'&&!$('cn').value.trim()&&!$('cul').hidden,L=show?list().sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,3):[];const k=L.map(c=>c.id).join();if(rc.dataset.k===k)return;rc.dataset.k=k;
  rc.innerHTML=L.length?`<h3>Recent customers</h3><div class="card">${L.map(c=>`<button type="button" class="rcu" data-c="${esc(c.id)}"><span class="av" translate="no">${esc((c.n||'?')[0].toUpperCase())}</span><span translate="no"><b>${esc(c.n)}</b><small>${esc(c.pl||c.ph||'')}</small></span><em>Use</em></button>`).join('')}</div>`:''};
 $('v-new').addEventListener('input',()=>recent());$('kb').addEventListener('click',()=>setTimeout(recent));
 $('wzk').onclick=()=>{const n=+$('v-new').dataset.step;if(n>1)step(n-1);else location.hash='home'}}
let recent=()=>{};
const HUE=['#17706b','#c07b2a','#5b46b5','#2f6fd0','#b33463','#2a7a3b'];
const av=n=>{const s=String(n||'?').trim()||'?';return`<span class="pav" translate="no" style="background:${HUE[[...s].reduce((a,c)=>a+c.charCodeAt(0),0)%HUE.length]}">${esc([...s][0].toUpperCase())}</span>`};
// one tap to call or message the number on a card
function reach(ph){let n=String(ph||'').replace(/\D/g,'').replace(/^0+/,'');if(n.length<10)return'';if(n.length===10)n='91'+n;
 return`<a class="rch" href="tel:+${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-3 2a13 13 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>Call</a><a class="rch wa" href="https://wa.me/${n}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"/></svg>WhatsApp</a>`}
function chips(){let box=$('qch');if(!box){box=document.createElement('div');box.id='qch';$('find').after(box);box.onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;$('ff').value=b.dataset.q;for(const t of['input','change'])$('ff').dispatchEvent(new Event(t,{bubbles:true}))}}
 const now=$('ff').value;box.innerHTML=[['','All'],['today','Today'],['over','Overdue'],['won','Sales closed'],['due','Balance pending'],['appr','Approval']].map(([k,t])=>`<button type="button" data-q="${k}" class="${k===now?'on':''}">${t}</button>`).join('')}
function caught(yes){let c=$('caught');if(!c){c=document.createElement('div');c.id='caught';c.innerHTML='<b>🎉 All caught up!</b><small>No calls due today.</small>';$('fus').before(c)}c.hidden=!yes}
const bar=p=>`<i class="pbar${p>=100?' ok':''}"><i style="width:${p}%"></i></i>`;
const jobBar=p=>`<div class="card jbar"><div><b>${p>=100?'🎉 Job completed':'Job progress'}</b><span translate="no">${p}%</span></div>${bar(p)}</div>`;
function punched(h){const t=new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});sheet(h==='in'?'Punched in':'Punched out',t+' · '+(h==='in'?'Have a good day 👋':'Thank you, see you tomorrow 🙌'),[['ok','Done','p']]);if(h==='in')confetti(30)}
function hello(){const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'}
function today(d){const box=$('hero');if(!box)return;const acct=$('meb');box.before(acct);if(!d){box.innerHTML='';return}
 const row=(go,cls,icon,t,s)=>`<button type="button" class="td" data-card="${go}"><span class="tdi ${cls}">${icon}</span><span class="tdt"><b>${t}</b>${s?`<small>${s}</small>`:''}</span><span class="tdg">Open</span></button>`;
 const list=[d.calls&&row(d.over?'f:over':'f:today','a',d.icon('phone'),d.calls===1?'Call 1 customer':`Call ${d.calls} customers`,d.over?`${d.over} overdue`:''),
  d.approve&&row('f:appr','b',d.icon('check'),d.approve===1?'1 quotation to approve':`${d.approve} quotations to approve`,''),
  d.jobs&&row('j:','c',d.icon('fac'),d.jobs===1?'1 piece not received':`${d.jobs} pieces not received`,''),
  d.late&&row('j:','a',d.icon('fac'),d.late===1?'1 order is late':`${d.late} orders are late`,'')].filter(Boolean).join('');
 const grew=!box.dataset.shown;box.dataset.shown=1;box.className=grew&&!still()?'in':'';
 box.innerHTML=`<div class="hi"><div><small>${hello()}</small><h1 translate="no"${String(d.name||'').length>9?' class="lg"':''}>${esc(d.name)}</h1></div></div>`
 +(d.sales==null?'':`<div class="card hsale"><small>Sales this month</small><div class="hsr"><b>${d.sales}</b>${d.target?`<small>Target ${d.target}</small>`:''}</div>${d.target?`<div class="htr"><i style="width:${d.pct}%"></i></div><small>${d.left?`${d.left} to go`:'Target reached 🎉'}</small>`:''}</div>`)
 +(d.quote?'<a class="hnew" href="#new">＋ New quotation</a>':'')
 +(list?`<h3>To do today</h3><div class="card tds">${list}</div>`:'')+'';
 // one round button holds Theme and Logout; a search box finds any customer or quotation
 const hi=box.querySelector('.hi'),me=document.createElement('button');me.type='button';me.id='uav';me.setAttribute('aria-label','Account');me.setAttribute('translate','no');me.textContent=(d.name||'?')[0].toUpperCase();me.onclick=()=>acct.classList.toggle('open');acct.classList.remove('open');hi.append(me,acct);
 if(d.quote){const f=document.createElement('form');f.id='hf';f.setAttribute('role','search');f.innerHTML='<input type="search" enterkeyhint="search" placeholder="Search name, phone or quotation" aria-label="Search name, phone or quotation"><button type="submit" aria-label="Search">🔍</button>';hi.after(f);
  f.onsubmit=e=>{e.preventDefault();const v=f.firstElementChild.value.trim();location.hash='saved';setTimeout(()=>{const s=$('find');s.value=v;s.dispatchEvent(new Event('input',{bubbles:true}))},60)}}}
// the company logo, used in every teal header
async function brand(){try{if(!window.IMG?.logo)return;const im=new Image();im.src=IMG.logo;await im.decode();try{await document.fonts.load('800 30px Montserrat','E')}catch(e){}
 document.documentElement.style.setProperty('--brand',`url(${IMG.logo})`)}catch(e){}}
// images.js loads after this file
if(document.readyState==='loading')addEventListener('DOMContentLoaded',brand);else brand();
window.UX={bar,jobBar,punched,av,reach,chips,caught,init:c=>{C=c;build()},step,picker,shape,today,saved,won,recent:()=>{}};
})();
