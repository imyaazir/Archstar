// Users & access: join HR employees and app logins, in either direction
(()=>{let C,box,emps=null,open='',pend=null,busy=false,seq=0;
const month=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}).slice(0,7);
const list=async()=>(await C.hr('get',{month:month()})).emps||[];
// an update replaces the whole employee, so send back everything that is already there
const full=(x,extra)=>({id:x.id,code:x.code,name:x.name,phone:x.phone||'',section:x.section||'',joined:x.joined||'',emg:x.emg||'',field:!!x.field,on:x.on!==false,user_id:x.user_id||'',...extra});
const nextCode=()=>'AS'+String(Math.max(0,...emps.map(x=>+(/^AS(\d+)$/i.exec(x.code)?.[1]||0)))+1).padStart(3,'0');
const same=(a,b)=>a.trim().toLowerCase()===b.trim().toLowerCase();
function paint(){const e=C.esc,U=C.users().filter(u=>!u.acc?.kiosk&&!u.acc?.staffpin),ids=new Set(C.users().filter(u=>!u.acc?.staffpin).map(u=>u.id));
 const noId=emps.filter(x=>x.on&&!ids.has(x.user_id)),noStaff=U.filter(u=>!emps.some(x=>x.user_id===u.id));
 const row=(title,sub,btn)=>`<div class="ur"><b translate="no">${e(title)}</b><p class="dim" translate="no" style="margin:2px 0 8px">${e(sub)}</p>${btn}</div>`;
 box.innerHTML=`<h2>Staff and User IDs</h2><h3>Staff without a User ID (${noId.length})</h3>${noId.map(x=>row(x.name,[x.code,x.section].filter(Boolean).join(' · '),`<button class="p" data-sf="mk" data-id="${e(x.id)}">Make User ID</button>`)).join('')||'<p class="dim">None.</p>'}
 <h3>User IDs not in Staff (${noStaff.length})</h3>${noStaff.map(u=>{const m=noId.find(x=>same(x.name,u.n));
  return row(u.n,u.u,open===u.id?`<label>Staff ID<input id="sf-code" autocomplete="off" autocapitalize="characters" value="${e(nextCode())}"></label><div class="row"><button class="p" data-sf="save" data-id="${e(u.id)}">Save</button><button data-sf="no">Cancel</button></div>`
  :m?`<button class="p" data-sf="link" data-id="${e(u.id)}" data-emp="${e(m.id)}">Link to existing staff</button> <span translate="no">${e(m.code)}</span>`:`<button data-sf="add" data-id="${e(u.id)}">Add as staff</button>`)}).join('')||'<p class="dim">None.</p>'}`}
async function draw(force){if(!box||(!force&&open))return;const n=++seq;try{const L=await list();if(n!==seq)return;emps=L;paint();box.closest('details').hidden=false}catch(x){if(n===seq)box.closest('details').hidden=true}}
async function save(p,ok){const r=await C.hr('emp',p);if(r?.error){C.say(r.error);return false}C.say(ok);return true}
async function click(ev){const b=ev.target.closest('[data-sf]');if(!b||busy)return;const {sf,id}=b.dataset;
 if(sf==='add'){open=id;return paint()}if(sf==='no'){open='';return paint()}
 if(sf==='mk'){const x=emps.find(v=>v.id===id);if(x){C.form(x);pend=x.id}return}
 busy=true;b.disabled=true;
 try{emps=await list();const u=C.users().find(v=>v.id===id);if(!u)return;
  if(sf==='link'){const x=emps.find(v=>v.id===b.dataset.emp);if(x&&await save(full(x,{user_id:u.id}),'Linked.'))open=''}
  if(sf==='save'){const code=box.querySelector('#sf-code').value.trim();if(!code)return C.say('Enter Staff ID and name.');
   if(await save({code,name:u.n,user_id:u.id,on:true},'Added to HR. Set the attendance type there.'))open=''}
 }catch(x){C.say('Not saved. Try again.')}finally{busy=false;b.disabled=false;draw()}}
window.STAFF={init(ctx){C=ctx;box=document.getElementById('stfc');box.addEventListener('click',click)},draw:()=>draw(),
 // the login form was redrawn or cancelled: forget the employee it was opened for
 drop(){pend=null},
 async saved(username){let id=pend;pend=null;const u=C.users().find(v=>v.u===username);
  if(!id&&u&&!u.acc?.kiosk)try{const L=await list();if(!L.some(x=>x.user_id===u.id))id=L.find(x=>x.on&&(!x.user_id||C.users().some(v=>v.id===x.user_id&&v.acc?.staffpin))&&same(x.name,u.n))?.id}catch(e){}
  if(id&&u)try{emps=await list();const x=emps.find(v=>v.id===id);if(x)await save(full(x,{user_id:u.id}),'User ID made and linked to HR.')}catch(e){C.say('User ID made, but not linked. Open the employee in HR and choose the App login.')}
  draw()}};
})();
