// Departments as their own sections: Designing, Delivery, Installation, Service.
(()=>{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let C=null;const plan=()=>window.OPS?.data().install||{};
async function send(fn,args,ok){try{await C.rpc(fn,args)}catch(e){C.say(/conflict/.test(e?.message||'')?'This order has moved. Check it in Production.':'Could not save. Check the internet and try again.');return}C.say(ok);await C.refresh(fn);page()}
const css=document.createElement('style');css.textContent=`
.dh{background:linear-gradient(135deg,#17706c,#0f3f3f);color:#fff;border-radius:24px;padding:18px 20px;margin-bottom:14px}.dh h2{color:#fff!important;margin:0;font-size:24px}.dh p{margin:4px 0 0;opacity:.85}
.dh .nums{display:flex;gap:8px;margin-top:14px}.dh .nums span{flex:1;background:#ffffff1f;border-radius:14px;padding:8px 10px;font-size:12px}.dh .nums b{display:block;font-size:22px}
.dc{background:#fff;border-radius:20px;padding:14px;margin-top:10px;box-shadow:0 6px 18px #16495014;color:#15292a}.dc b{font-size:16px}.dc small{display:block;color:#667b7b;margin-top:2px}
#flow{margin:0 0 16px}#flow .fl{display:flex;flex-direction:column;gap:8px}#flow a{display:flex;align-items:center;gap:12px;background:#fff;border-radius:18px;padding:12px 16px;text-decoration:none;color:#15292a;box-shadow:0 5px 14px #16495012}
#flow i{font-style:normal;font-size:24px}#flow b{flex:1}#flow em{font-style:normal;font-weight:800;color:#0f5c5e;background:#e8f4f3;border-radius:99px;padding:3px 12px}#tiles a[href="#new"],#laterh,#later{display:none!important}
#flow em.hot{background:#fbe0de;color:#b3261e}
#flow .sale{background:#fff;border-radius:18px;padding:12px 12px 10px;box-shadow:0 5px 14px #16495012;color:#15292a}#flow .sale p{display:flex;align-items:center;gap:12px;margin:0 4px 8px}#flow .sale div{display:flex;flex-direction:column;gap:8px}#flow .sale a{flex:1;min-width:0;gap:8px;padding:10px 12px;background:#f1f8f7;box-shadow:none;border-radius:14px}#flow .sale a b{font-size:14px}`;document.head.append(css);
const jobs=()=>C.jobs(),stage=j=>j.sg?.[j.st],today=()=>{const d=new Date();return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-')},dmy=s=>s?s.split('-').reverse().join('/'):'',due=q=>q.job.del||q.edd||'';
const head=(t,s,n)=>`<div class="dh"><h2>${t}</h2><p>${s}</p><div class="nums">${n.map(([k,v])=>`<span><b>${v}</b>${k}</span>`).join('')}</div></div>`;
const line=q=>`<b data-noi18n>${esc(q.name)}</b><small>${esc(q.job.no)} · ${q.lines.length} item${q.lines.length>1?'s':''}${q.pl?' · '+esc(q.pl):''}${due(q)?' · due '+dmy(due(q)):''}</small>`;
const design=()=>{const J=jobs().filter(q=>!C.over(q.job));return{now:J.filter(q=>stage(q.job)==='Designer'),soon:J.filter(q=>stage(q.job)==='Sales Verification'),sent:J.filter(q=>q.job.st>q.job.sg.indexOf('Designer')&&q.job.sg.includes('Designer'))}};
const inst=()=>{const P=plan(),J=jobs().filter(q=>C.over(q.job)||stage(q.job)==='Delivered');return{todo:J.filter(q=>!P[q.id]),set:J.filter(q=>P[q.id]&&!P[q.id].done),fin:J.filter(q=>P[q.id]?.done)}};
function pDesign(){const d=design(),card=(q,act)=>`<div class="dc">${line(q)}<div class="row" style="margin-top:10px"><button class="p" data-pdf="${esc(q.id)}">Drawing PDF</button><button data-pics="${esc(q.id)}">Site photos</button>${act?`<button data-sent="${esc(q.id)}">Design done ➜</button>`:''}</div></div>`;
 $('v-design').innerHTML=head('✏️ Designing','Drawings before the order goes to the shop floor',[['To design',d.now.length],['Coming next',d.soon.length],['Sent on',d.sent.length]])+'<h3>To design now</h3>'+(d.now.map(q=>card(q,1)).join('')||'<p class="dim mt" data-e="🎨">Nothing waiting for design.</p>')+(d.soon.length?'<h3>Waiting for sales verification</h3>'+d.soon.map(q=>card(q)).join(''):'')}
function pInstall(){const x=inst();$('v-install').innerHTML=head('🔧 Installation','Schedule the fitting and get the customer sign-off',[['To schedule',x.todo.length],['Scheduled',x.set.length],['Completed',x.fin.length]])+
 '<h3>To schedule</h3>'+(x.todo.map(q=>`<div class="dc">${line(q)}<div class="g" style="margin-top:8px"><label>Fitting date<input type="date" data-d="${esc(q.id)}" value="${today()}"></label><label>Team<input data-t="${esc(q.id)}" placeholder="Who is fitting"></label></div><button class="p" data-sch="${esc(q.id)}" style="margin-top:8px">Schedule</button></div>`).join('')||'<p class="dim mt" data-e="👍">Everything is scheduled.</p>')+
 (x.set.length?'<h3>Scheduled</h3>'+x.set.map(q=>`<div class="dc">${line(q)}<small>📅 ${dmy(plan()[q.id].d)} · ${esc(plan()[q.id].t||'No team yet')}</small><div class="row" style="margin-top:10px"><button class="p" data-fin="${esc(q.id)}">Installed, customer signed</button><button data-un="${esc(q.id)}">Change date</button></div></div>`).join(''):'')+
 (x.fin.length?'<h3>Completed</h3>'+x.fin.map(q=>`<div class="dc">${line(q)}<small>✅ Installed</small></div>`).join(''):'')}
function page(){if(!C?.me())return;if(!$('v-design').hidden)pDesign();if(!$('v-install').hidden)pInstall();if(!$('v-delivery').hidden)window.OPS.delivery($('v-delivery'));if(!$('v-service').hidden)window.OPS.service($('v-service'))}
// Home: the whole order journey in one place
function flow(){if(!C?.me()||$('v-home').hidden)return;const Q=C.quotes(),J=jobs(),late=J.filter(q=>!C.over(q.job)&&due(q)&&due(q)<today()).length;
 const L=[['saved','📄','Quotations',Q.filter(q=>!q.sup&&!q.job&&!q.del).length],['design','✏️','Designing',design().now.length],['production','🏭','Production',J.filter(q=>!C.over(q.job)).length],['delivery','🚚','Delivery',late?late+' late':J.filter(q=>!C.over(q.job)).length,late],['install','🔧','Installation',inst().todo.length],['service','🛠️','Service',window.OPS.open()],['accounts','🧾','Accounts',window.ACC?.toInvoice()??'›']].filter(x=>C.can(x[0]));
 const S=[L.find(x=>x[0]==='saved'),C.can('crm')&&['crm','📊','CRM',C.leads().length]].filter(Boolean),link=([k,i,t,n,hot])=>`<a href="#${k}"><i>${i}</i><b>${t}</b><em class="${hot?'hot':''}">${n}</em></a>`,sales=S.length?`<div class="sale"><p><i>💼</i><b>Sales</b></p><div>${S.map(link).join('')}</div></div>`:'';
 let box=$('flow');if(!box){box=document.createElement('div');box.id='flow';($('opsh')||$('moreh')||$('tiles')).before(box)}
 const rest=L.filter(x=>x[0]!=='saved'),h=sales||rest.length?'<h3>Departments</h3><div class="fl">'+sales+rest.map(link).join('')+'</div>':'';if(box.dataset.h!==h){box.dataset.h=h;box.innerHTML=h}
 // a section listed under Departments is not repeated in the icons below
 for(const a of document.querySelectorAll('#tiles a')){const dup=!!box.querySelector(`a[href="${a.getAttribute('href')}"]`);if(a.hidden!==dup)a.hidden=dup}}
window.DEPT={init(x){C=x;
 $('v-design').onclick=$('v-install').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.pdf)return C.pdf(d.pdf);if(d.pics)return window.OPS.photoSheet(d.pics);
  if(d.sent){if(!d.sure){d.sure=1;b.textContent='Tap again to send to production';return}b.disabled=true;return send('design_done',{p_id:d.sent},'Design done. Sent to the next stage.')}
  const set=(id,date,team,done,ok)=>(b.disabled=true,send('install_set',{p_qid:id,p_date:date,p_team:team,p_done:done},ok));
  if(d.sch){const v=document.querySelector(`[data-d="${d.sch}"]`).value;if(!v)return C.say('Choose the fitting date.');return set(d.sch,v,document.querySelector(`[data-t="${d.sch}"]`).value.trim(),false,'Installation scheduled.')}
  if(d.fin){const p=plan()[d.fin];return set(d.fin,p.d,p.t,true,'Installation completed.')}if(d.un)return set(d.un,null,'',false,'Choose a new date.')};
 let t=0;new MutationObserver(()=>{if(!t)t=requestAnimationFrame(()=>{t=0;flow()})}).observe($('v-home'),{subtree:true,childList:true,attributes:true});addEventListener('hashchange',()=>setTimeout(page,50));setTimeout(()=>{page();flow()},300)},page};
})();
