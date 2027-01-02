// Messages between users. Each recipient has a private conversation with the sender; the server enforces it.
{
const $=i=>document.getElementById(i),ROLES=[['md','MD'],['hr','HR'],['mgr','Manager'],['sup','Supervisor']];
let C,uid='',D=null,at=0,busy=false,box=null,view={p:'list'},T=null,known=null,tab='all';
const e=s=>C.esc(s),when=t=>new Date(t).toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'numeric',minute:'2-digit'});
const unread=()=>(D?.items||[]).reduce((s,x)=>s+(x.unread?1:0),0);
async function load(force){const id=C.me();if(id!==uid){uid=id;D=null;at=0;known=null;close()}
 if(!id||busy||window.CTL?.('m_msg','on')==='off'||(!force&&Date.now()-at<3e4))return badge();busy=true;
 try{const d=await C.rpc('list');if(id===uid&&d?.items){D=d;at=Date.now();const n=unread();if(known!=null&&n>known)C.say('New message');known=n}}catch(x){}busy=false;badge()}
function badge(){const n=uid?unread():0,b=$('msgbox');$('tiles')?.querySelector('[data-msg]')?.remove();if(!b)return;const off=!uid||window.CTL?.('m_msg','on')==='off';b.hidden=off;
 if(!off)b.innerHTML=`<button type="button" class="msgc" data-msg="1"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8M8 12h5"/></svg></i><span><b>Messages</b><small>${n?n+' new '+(n===1?'message':'messages'):'Chat and requests with your team'}</small></span>${n?`<em>${n}</em>`:'<em aria-hidden="true">›</em>'}</button>`}
const st=s=>s?`<span class="tag mst ${s}">${s}</span>`:'';
const names=L=>L.map(r=>r.n).join(', ');
function paint(){if(!box)return;const b=box.firstChild;
 if(view.p==='list'){const L=(D?.items||[]).filter(x=>tab==='all'||(tab==='in'?!x.sent:tab==='sent'?x.sent:x.req));
  b.innerHTML=`<div class="mhead"><h2>Messages</h2><button data-mx="1">Close</button></div><button class="p" data-mnew="1" style="width:100%">+ New message / request</button>${C.admin()?'<button class="alink" data-mroles="1">Set who is MD, HR, Manager, Supervisor</button>':''}<div class="chips">${[['all','All'],['in','Inbox'],['sent','Sent'],['req','Requests']].map(([k,t])=>`<button data-mtab="${k}" class="${tab===k?'on':''}">${t}</button>`).join('')}</div>`
  +(D?L.map(x=>`<button class="mrow ${x.unread?'new':''}" data-mopen="${x.id}"><span class="t"><b>${x.sent?'To: '+e(names(x.to)):e(x.from)}</b><small>${when(x.last)}</small></span><span>${e(x.subject||x.body)}</span>${x.req?`<span>${x.sent?x.to.map(r=>st(r.status)).join(' '):st(x.to[0]?.status)}</span>`:''}</button>`).join('')||'<p class="dim">No messages yet.</p>':'<p class="dim">Loading…</p>');return}
 if(view.p==='new'){const R=D?.roles||{},P=D?.people||[],adding=view.add;
  const quick=ROLES.filter(([k])=>R[k]?.some(i=>P.some(p=>p.id===i)));
  b.innerHTML=`<div class="mhead"><h2>${adding?'Add people':'New message'}</h2><button data-mback="1">Back</button></div>${quick.length?`<div class="chips">${quick.map(([k,t])=>`<button data-mq="${k}">${t}</button>`).join('')}</div>`:''}<h3>To</h3><div class="sg">${P.filter(p=>!adding||!T.to.some(r=>r.uid===p.id)).map(p=>`<label class="ck"><input type="checkbox" data-mp="${e(p.id)}">${e(p.n)}</label>`).join('')}</div>${adding?'':`<label class="ck" style="margin-top:10px"><input type="checkbox" id="m-req">This is a request (needs Approve / Reject / Done)</label><label style="margin-top:8px">Subject<input id="m-s" maxlength="120"></label><label style="margin-top:8px">Message<textarea id="m-b" rows="4" maxlength="2000"></textarea></label><p class="dim">Each person replies to you privately.</p>`}<p class="bad" id="m-err" hidden></p><button class="p" data-msend="1" style="width:100%;margin-top:10px">${adding?'Add':'Send'}</button>`;return}
 if(view.p==='roles'){const R=D?.roles||{},P=[...(D?.people||[]),{id:uid,n:'Me'}];
  b.innerHTML=`<div class="mhead"><h2>Who is who</h2><button data-mback="1">Back</button></div><p class="dim">Staff see these as one-tap buttons when writing a message.</p>${ROLES.map(([k,t])=>`<h3>${t}</h3><div class="sg">${P.map(p=>`<label class="ck"><input type="checkbox" data-mr="${k}" value="${e(p.id)}" ${R[k]?.includes(p.id)?'checked':''}>${e(p.n)}</label>`).join('')}</div>`).join('')}<p class="bad" id="m-err" hidden></p><button class="p" data-mrsave="1" style="width:100%;margin-top:10px">Save</button>`;return}
 if(!T){b.innerHTML='<div class="mhead"><h2>Message</h2><button data-mback="1">Back</button></div><p class="dim">Loading…</p>';return}
 const draft=$('m-r')?.value||'',me=T.to.find(r=>r.uid===uid),other=T.to.find(r=>r.uid===T.uid);
 const head=`<div class="mhead"><h2>${e(T.subject||(T.req?'Request':'Message'))}</h2><button data-mback="1">Back</button></div><p class="dim">From ${e(T.sent?'you':T.from)} · ${when(T.at)}<br>To ${e(T.sent?names(T.to):'you'+(T.to.length>1?' and '+(T.to.length-1)+' more':''))}</p><div class="mbub first">${e(T.body)}</div>`;
 const people=T.sent?`<h3>Private replies</h3>${T.to.map(r=>`<button class="mrow ${r.unread?'new':''}" data-mwho="${e(r.uid)}"><span class="t"><b>${e(r.n)}</b><span>${st(r.status)} <small>${r.unread?'New reply':r.seen?'Seen':'Not seen'}</small></span></span></button>`).join('')}<button data-madd="1">+ Add people</button>`:'';
 const talk=!T.uid?'':`${T.sent?`<h3 style="margin-top:14px">With ${e(other?.n||'')}</h3>`:''}${T.replies.map(r=>r.sys?`<p class="msys">${e(r.mine?'You':r.n)} · ${e(r.body)} · ${when(r.at)}</p>`:`<div class="mbub ${r.mine?'mine':''}">${e(r.body)}<small>${when(r.at)}</small></div>`).join('')}
  ${!T.sent&&T.req?`<div class="row">${me?.status==='Pending'?'':st(me?.status)}<button data-mst="Approved">Approve</button><button data-mst="Rejected">Reject</button><button data-mst="Done">Done</button></div>`:''}
  <label style="margin-top:10px">Reply<textarea id="m-r" rows="2" maxlength="2000"></textarea></label><p class="bad" id="m-err" hidden></p><div class="row"><button class="p" data-mreply="1">Send reply</button>${T.sent?'<button data-mnudge="1">🔔 Remind them</button>':''}<button data-remind="own" data-title="${e('Message: '+(T.subject||T.body.slice(0,40)))}">⏰ Remind me</button></div>`;
 b.innerHTML=head+(T.sent&&T.to.length>1&&!view.uid?people:(T.sent?people:'')+talk);
 if(draft&&$('m-r'))$('m-r').value=draft}
async function openT(id,who){view={p:'thread',id,uid:who};T=null;paint();await refreshT()}
async function refreshT(){const v=view;if(v.p!=='thread')return;const x=D?.items.find(i=>i.id==v.id),only=x?.sent&&x.to.length===1?x.to[0].uid:null;
 try{const d=await C.rpc('get',{id:v.id,uid:v.uid||only});if(view!==v)return;const same=JSON.stringify(d)===JSON.stringify(T);T=d;if(!same){paint();load(true)}}catch(x){if(view===v&&!T){view={p:'list'};paint();C.say('Could not open. Check the internet.')}}}
const err=t=>{const p=$('m-err');if(p){p.textContent=t;p.hidden=!t}};
function close(){box?.remove();box=null;T=null;view={p:'list'}}
function open(){if(box)return;box=document.createElement('div');box.className='amod mmod';box.innerHTML='<div class="abox"></div>';document.body.append(box);paint();load(true).then(()=>{if(view.p==='list')paint()});
 box.addEventListener('input',()=>err(''));
 box.addEventListener('click',async ev=>{const b=ev.target.closest('button');if(!b||b.dataset.remind)return;const d=b.dataset;
  const run=async(act,p,after)=>{b.disabled=true;err('');try{const r=await C.rpc(act,p);await after(r)}catch(x){b.disabled=false;err('Could not send. Check the internet and try again.')}};
  if(d.mx)return close();
  if(d.mback){if(view.p==='new'&&view.add){const id=view.add;return openT(id)}if(view.p==='thread'&&view.uid&&T?.sent&&T.to.length>1)return openT(view.id);view={p:'list'};T=null;return paint()}
  if(d.mnew){view={p:'new'};return paint()}
  if(d.mroles){view={p:'roles'};return paint()}
  if(d.mtab){tab=d.mtab;return paint()}
  if(d.mopen)return openT(+d.mopen);
  if(d.mwho)return openT(view.id,d.mwho);
  if(d.madd){view={p:'new',add:T.id};return paint()}
  if(d.mq){for(const i of D.roles[d.mq]){const c=box.querySelector(`[data-mp="${i}"]`);if(c)c.checked=true}return}
  if(d.msend){const to=[...box.querySelectorAll('[data-mp]:checked')].map(c=>c.dataset.mp);if(!to.length)return err('Choose at least one person.');
   if(view.add){const id=view.add;return run('add',{id,to},async()=>{await load(true);openT(id)})}
   const body=$('m-b').value.trim();if(!body)return err('Write the message.');
   return run('send',{to,body,subject:$('m-s').value.trim(),req:$('m-req').checked},async()=>{await load(true);view={p:'list'};paint()})}
  if(d.mrsave){const p=Object.fromEntries(ROLES.map(([k])=>[k,[...box.querySelectorAll(`[data-mr="${k}"]:checked`)].map(c=>c.value)]));return run('roles',p,async()=>{await load(true);view={p:'list'};paint()})}
  const conv={id:T?.id,uid:T?.uid};
  if(d.mreply){const body=$('m-r').value.trim();if(!body)return err('Write a reply.');return run('reply',{...conv,body},async()=>{$('m-r').value='';await refreshT();b.disabled=false})}
  if(d.mst)return run('status',{...conv,status:d.mst},refreshT);
  if(d.mnudge)return run('nudge',conv,async()=>{C.say('Reminder sent.');await refreshT()})})}
document.addEventListener('click',ev=>{if(ev.target.closest('[data-msg]')){ev.preventDefault();open()}});
window.MSG={init(ctx){C=ctx;setInterval(()=>{if(document.hidden)return;load();if(box&&view.p==='thread')refreshT()},15e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)load(true)});load()},refresh(){if(C)load()}};
}
