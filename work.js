// Service and installation teams: the manager assigns a job, the team member finds it on Home
(()=>{
let C,D=null,at=0,busy=false,who='',timer=0;
const $=i=>document.getElementById(i),e=s=>C.esc(s??''),day=d=>d?d.split('-').reverse().join('/'):'';
const css=document.createElement('style');css.textContent=`
#myjobs{margin:0 0 16px}#myjobs>h3{margin:18px 2px 10px;font:800 21px var(--head)}
.mj{margin:0 0 10px;padding:16px;border-radius:24px;background:#fff;color:#15292a;box-shadow:0 10px 24px #0d4a4b17}.mj>b{display:block;font:800 17px var(--head)}.mj>small{display:block;margin-top:3px;opacity:.7;overflow-wrap:anywhere}
.mj .mjk{display:inline-block;margin:0 0 8px;padding:3px 11px;border-radius:99px;font-size:12px;font-weight:800;color:#fff;background:#a93a3a}.mj .mjk.i{background:#1c7a53}
.mj .mja{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}
html body .mj .mja>*{display:flex;align-items:center;justify-content:center;width:auto;min-height:44px;margin:0;padding:8px 4px;border:0;border-radius:15px;background:#eef4f3;color:#0d4a4b;font-size:13px;font-weight:700;text-decoration:none;box-shadow:none}
html body .mj .mja>.ok{grid-column:1/-1;color:#fff;background:linear-gradient(140deg,#176d6c,#0a3a3b);min-height:50px;font-size:15px}.mj .mjd{margin-top:12px;font-weight:700;color:#1c7a53}
.asg{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0 0;padding:10px 12px;border-radius:15px;background:#0d4a4b0f;font-size:13px}.asg span{flex:1;min-width:0}
html body .asg button{width:auto;min-height:0;margin:0;padding:8px 14px;border:0;border-radius:99px;color:#2b1e05;background:linear-gradient(180deg,#f2d597,#d4aa5c);font-weight:800;font-size:13px;box-shadow:none}
.asg-pick label{display:flex;align-items:center;gap:12px;padding:10px 0;text-align:left;font-size:16px}
html[data-theme=dark] .mj{background:var(--tile);color:var(--ink);box-shadow:none;border:1px solid var(--line)}html[data-theme=dark] body .mj .mja>:not(.ok){background:#ffffff12;color:var(--ink)}html[data-theme=dark] .asg{background:#ffffff0f}`;document.head.append(css);
const team=()=>{const a=C.me()?.acc||{};return!!(a.svc_team||a.ins_team)};
async function load(force){const me=C?.me();if(!me){D=null;who='';$('myjobs')?.remove();return}if(me.id!==who){who=me.id;D=null;at=0}
 if(busy||(!force&&Date.now()-at<20000))return;busy=true;at=Date.now();try{const r=await C.rpc('work',{p_act:'list'});if(me.id===C.me()?.id){D=r&&r.mine?r:null;paint()}}catch(x){}busy=false}
async function send(act,p,ok){try{await C.rpc('work',{p_act:act,p});C.say(ok);busy=false;await load(true)}catch(x){C.say(x.code==='offline'?'No internet. Try again.':'Not saved. Try again.')}}
function card(j){const d=String(j.ph||'').replace(/\D/g,''),n=d.length===10?'91'+d:d;
 return`<div class="mj"><span class="mjk${j.kind==='install'?' i':''}">${j.kind==='install'?'Installation':'Service'}</span><b data-noi18n>${e(j.name)}</b><small data-noi18n>${e([j.job,j.kind==='service'?j.what:'',day(j.date),j.place].filter(Boolean).join(' · '))}</small>${j.note?`<small data-noi18n>${e(j.note)}</small>`:''}
 <div class="mja">${d?`<a href="tel:${d}">Call</a><a href="https://wa.me/${n}" target="_blank" rel="noopener">WhatsApp</a>`:''}${j.place?`<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(j.place)}" target="_blank" rel="noopener">Map</a>`:''}${j.done?'':`<button type="button" class="ok" data-jdone="${e(j.ref)}" data-k="${j.kind}">Work done</button>`}</div>${j.done?'<div class="mjd">✓ Done. Waiting for the manager.</div>':''}</div>`}
function home(){const h=$('v-home');if(!h)return;let box=$('myjobs');if(!D||!(D.mine.length||team()))return box?.remove();
 if(!box){box=document.createElement('div');box.id='myjobs';const hero=$('hero');hero?hero.after(box):h.prepend(box)}
 const html=`<h3>My jobs</h3>${D.mine.map(card).join('')||'<div class="mj"><small>No jobs assigned to you now.</small></div>'}`;if(box.dataset.h!==html){box.dataset.h=html;box.innerHTML=html}}
// the "who is doing it" line on the manager's service and installation cards
function line(el,kind,ref){if(!D?.mgr[kind]||!ref)return;let a=el.querySelector(':scope>.asg');const L=D.assigned[kind+':'+ref]||[];
 const html=`<span>${L.length?`<b data-noi18n>${L.map(x=>e(x.n)+(x.done?' ✓':'')).join(', ')}</b>${L.filter(x=>x.note).map(x=>`<br><small data-noi18n>${e(x.n)}: ${e(x.note)}</small>`).join('')}`:'Not assigned yet'}</span><button type="button" data-asg="${e(ref)}" data-k="${kind}">${L.length?'Change':'Assign'}</button>`;
 if(!a){a=document.createElement('div');a.className='asg';el.append(a)}if(a.dataset.h!==html){a.dataset.h=html;a.innerHTML=html}
 // the typed team name is replaced by the people chosen here
 const t=el.querySelector('input[data-t]');if(t&&D.team[kind].length){t.closest('label').hidden=true;const v=L.map(x=>x.n).join(', ').slice(0,80);if(t.value!==v)t.value=v}}
function managers(){for(const b of document.querySelectorAll('[data-sv="done"][data-id]'))line(b.closest('.it2')||b.parentElement,'service',b.dataset.id);
 for(const c of document.querySelectorAll('#v-install .dc')){const b=c.querySelector('[data-sch],[data-fin]');if(b)line(c,'install',b.dataset.sch||b.dataset.fin)}}
function paint(){home();if(D)managers()}
function pick(kind,ref){if($('uxs'))return;const T=D.team[kind];if(!T.length)return C.say('No team members yet. In Users & access, set Installation & Service to Team member.');
 const on=new Set((D.assigned[kind+':'+ref]||[]).map(x=>x.id)),d=document.createElement('dialog');d.id='uxs';d.className='asg-pick';
 d.innerHTML=`<h2>Who will do this job?</h2>${T.map(x=>`<label class="ck"><input type="checkbox" value="${x.id}" ${on.has(x.id)?'checked':''}><span data-noi18n>${e(x.n)}</span></label>`).join('')}<button type="button" data-a="y" class="p">Save</button><button type="button" data-a="n" class="lnk">Cancel</button>`;
 document.body.append(d);d.showModal();d.addEventListener('close',()=>d.remove());
 d.onclick=ev=>{const a=ev.target.dataset.a;if(!a)return;const uids=[...d.querySelectorAll('input:checked')].map(i=>i.value);d.close();d.remove();if(a==='y')send('assign',{kind,ref,uids},'Saved.')}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-asg],[data-jdone]');if(!b||!D)return;ev.preventDefault();ev.stopPropagation();
 if(b.dataset.asg)return pick(b.dataset.k,b.dataset.asg);
 if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to confirm';return}b.disabled=true;send('done',{kind:b.dataset.k,ref:b.dataset.jdone,note:''},'Marked as done.')},true);
window.WORK={init:c=>{C=c;new MutationObserver(()=>{if(!timer)timer=requestAnimationFrame(()=>{timer=0;load();paint()})}).observe(document.body,{subtree:true,childList:true});
 addEventListener('hashchange',()=>setTimeout(()=>load(location.hash!=='#home'&&location.hash!==''?false:true),100));document.addEventListener('visibilitychange',()=>{if(!document.hidden)load(true)});load()}};
})();
