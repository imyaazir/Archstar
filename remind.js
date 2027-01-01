// Reminders: set a date and time on a quotation, lead or work order, for yourself or a colleague.
{
const $=i=>document.getElementById(i),TYPE={quote:'Quotation',lead:'CRM lead',job:'Work order'};
let C,uid='',D={items:[],users:[]},at=0,busy=false,seen=new Set(),cur=null,all=false;
const e=s=>C.esc(s),when=t=>new Date(t).toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'numeric',minute:'2-digit'}),
 due=r=>new Date(r.at)<=new Date(),
 local=d=>new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,16),
 atTen=n=>{const d=new Date();d.setDate(d.getDate()+n);d.setHours(10,0,0,0);return d};
async function load(force){const id=C?.me()||'';if(id!==uid){uid=id;D={items:[],users:[]};at=0;seen=new Set()}
 if(!id){draw();return}if(busy||(!force&&Date.now()-at<60000)){draw();return}busy=true;
 try{const d=await C.rpc('list');if(id===uid&&d?.items){D=d;at=Date.now()}}catch(x){}busy=false;draw()}
const row=r=>`<div class="hl rmr"><span><b>${e(r.title)}</b><small class="${due(r)?'bad':''}">${when(r.at)}${r.mine?(r.from&&r.from!==r.who?' · from '+e(r.from):''):' · for '+e(r.who)}${r.note?' · '+e(r.note):''}</small></span>
 <div class="row"><button data-rmdone="${r.id}">Done</button>${r.mine?`<button data-rmlater="${r.id}">Tomorrow</button>`:''}${r.type?`<button data-rmopen="${r.id}">Open</button>`:''}<button data-rmcal="${r.id}">Calendar</button></div></div>`;
function draw(){const box=$('rmbox');if(!box)return;box.hidden=!uid;if(!uid){$('rmpop')?.remove();return}
 const mine=D.items.filter(r=>r.mine),n=mine.filter(due).length,L=all?D.items:D.items.slice(0,4);
 const h=`<div class="rmh"><b>Reminders${n?` <span class="rmn">${n}</span>`:''}</b><button data-remind="own">+ Add</button></div>${L.map(row).join('')||'<p class="dim" style="margin:8px 0 0">No reminders.</p>'}${D.items.length>4?`<button data-rmall="1">${all?'Show less':'Show all ('+D.items.length+')'}</button>`:''}`;
 if(box.innerHTML!==h)box.innerHTML=h;
 const a=document.querySelector('#nav a[href="#home"]');if(a){if(n)a.dataset.n=n;else delete a.dataset.n}
 pop(mine.filter(r=>due(r)&&!seen.has(r.id+r.at)))}
function pop(L){let p=$('rmpop');if(!L.length){p?.remove();return}
 if(!p){p=document.createElement('div');p.id='rmpop';p.className='card';p.setAttribute('role','alert');document.body.append(p)}
 const r=L[0],h=`<b>⏰ ${e(r.title)}</b><small>${when(r.at)}${r.note?' · '+e(r.note):''}${L.length>1?' · +'+(L.length-1)+' more':''}</small><div class="row"><button class="p" data-rmdone="${r.id}">Done</button><button data-rmlater="${r.id}">Tomorrow</button><button data-rmseen="1">Close</button></div>`;
 if(p.innerHTML!==h)p.innerHTML=h}
// .ics file, so the phone's own calendar rings even when the app is closed
function ics(r){const z=d=>new Date(d).toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',t=s=>String(s||'').replace(/([\\;,])/g,'\\$1').replace(/\r?\n/g,'\\n');
 const s=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ARCHSTAR//Reminder//EN','BEGIN:VEVENT','UID:archstar-'+(r.id||Date.now())+'@archstar','DTSTAMP:'+z(Date.now()),'DTSTART:'+z(r.at),'DURATION:PT15M','SUMMARY:'+t(r.title),'DESCRIPTION:'+t(r.note),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+t(r.title),'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const u=URL.createObjectURL(new Blob([s],{type:'text/calendar'})),a=document.createElement('a');a.href=u;a.download='reminder.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
function open(type,ref,title){let d=$('rmdlg');if(!d){d=document.createElement('dialog');d.id='rmdlg';document.body.append(d)}
 cur={type,ref};
 d.innerHTML=`<h2>Set reminder</h2>${TYPE[type]?`<p class="dim">${TYPE[type]}</p>`:''}<div class="g"><label class="f">About<input id="rm-t" value="${e(title||'')}" placeholder="Call the customer" autocomplete="off"></label>
 <div class="row f">${[['In 1 hour','h'],['Tomorrow','1'],['3 days','3'],['1 week','7']].map(([t,k])=>`<button type="button" data-rmq="${k}">${t}</button>`).join('')}</div>
 <label class="f">Date and time<input type="datetime-local" id="rm-at" value="${local(atTen(1))}"></label>
 ${D.users.length?`<label class="f">Remind<select id="rm-u"><option value="">Me</option>${D.users.map(u=>`<option value="${e(u.id)}">${e(u.n)}</option>`).join('')}</select></label>`:''}
 <label class="f">Note (optional)<input id="rm-n" autocomplete="off"></label><label class="ck f"><input type="checkbox" id="rm-cal">Also add to phone calendar (rings when the app is closed)</label></div><p class="warn" id="rm-er" hidden></p><div class="row"><button class="p" data-rmsave="1">Save reminder</button><button data-rmclose="1">Cancel</button></div>`;
 d.showModal()}
async function save(b){const title=$('rm-t').value.trim(),v=$('rm-at').value,er=t=>{$('rm-er').textContent=t;$('rm-er').hidden=false};
 if(!title)return er('Write what to remind about.');if(!v||new Date(v)<new Date())return er('Choose a time in the future.');
 const r={type:cur.type,ref:cur.ref,title,note:$('rm-n').value.trim(),at:new Date(v).toISOString(),user:$('rm-u')?.value||''},cal=$('rm-cal').checked&&!r.user;
 b.disabled=true;try{await C.rpc('add',r);if(cal)ics(r);$('rmdlg').close();C.say('Reminder saved.');load(true)}catch(x){b.disabled=false;er(x.code==='offline'?'No internet.':'Could not save.')}}
async function act(a,id,extra){try{await C.rpc(a,{id,...extra})}catch(x){C.say('Could not save.')}load(true)}
document.addEventListener('click',ev=>{const b=ev.target.closest?.('button');if(!b||!C)return;const d=b.dataset;if(!Object.keys(d).some(k=>k==='remind'||k.startsWith('rm')&&k!=='rm'))return;ev.preventDefault();ev.stopPropagation();
 const r=D.items.find(x=>x.id==(d.rmdone||d.rmlater||d.rmopen||d.rmcal));
 if(d.remind){if(!uid)return C.say('Login to set reminders.');if(d.remind==='saved'){const q=C.saved();return q?open('quote',q.id,(q.name||'Customer')+' · '+(q.no||'')):C.say('Save the quotation first.')}return d.remind==='own'?open('','',d.title||''):open(d.remind,d.ref,d.title)}
 if(d.rmq)return void($('rm-at').value=local(d.rmq==='h'?new Date(Date.now()+3600000):atTen(+d.rmq)));
 if(d.rmsave)return save(b);if(d.rmclose)return $('rmdlg').close();
 if(d.rmall){all=!all;return draw()}
 if(d.rmseen){for(const x of D.items)if(x.mine&&due(x))seen.add(x.id+x.at);return draw()}
 if(!r)return;if(d.rmdone){b.disabled=true;return act('done',r.id)}if(d.rmlater){b.disabled=true;return act('snooze',r.id,{at:atTen(1).toISOString()})}
 if(d.rmcal)return ics(r);if(d.rmopen)return C.go(r.type,r.ref)},true);
window.RM={init(ctx){C=ctx;setInterval(()=>{if(!document.hidden)load()},20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)load(true)});load()},refresh(){if(C)load()}};
}
