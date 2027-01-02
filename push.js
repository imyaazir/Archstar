// Notifications: each person switches them on for their own phone
(()=>{
const T=[['appr','Approvals','Discount and approval requests'],['fu','Follow-ups due','Your leads, every morning at 9:00'],['work','New department work','Designing, Production, Delivery, Installation, Service'],['late','Late orders','Every morning at 9:00']];
let C=null,sub=null,prefs=null,key='',loaded='';
const can=()=>'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
const css=document.createElement('style');css.textContent=`#pushc{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:0 0 16px;background:#fff;color:#15292a;border:0;border-radius:18px;padding:12px 16px;text-align:left;box-shadow:0 5px 14px #16495012;font:inherit}#pushc i{font-style:normal;font-size:24px}#pushc b{flex:1}#pushc em{font-style:normal;font-weight:800;color:#0f5c5e;background:#e8f4f3;border-radius:99px;padding:3px 12px}
#pushd{border:0;border-radius:22px;padding:18px;width:min(420px,92vw);box-sizing:border-box;background:#fff;color:#15292a}#pushd::backdrop{background:#0008}#pushd h2{margin:0 0 10px}#pushd label{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #edf2f2}#pushd label span{flex:1}#pushd small{display:block;color:#627878}#pushd input{accent-color:#17706c;width:22px;height:22px;flex:none;margin:0}#pushd .row{margin-top:12px}`;document.head.append(css);
const d=document.createElement('dialog');d.id='pushd';document.body.append(d);
const reg=()=>navigator.serviceWorker.register('sw.js'),bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-s.length%4)%4)),c=>c.charCodeAt(0));
async function load(){const r=await reg();sub=await r.pushManager.getSubscription();const j=await C.rpc('push_state',{p_endpoint:sub?.endpoint||''});key=j?.key||'';prefs=j?.prefs||null}
const on=()=>!!(sub&&prefs&&Notification.permission==='granted');
function card(){const h=document.getElementById('v-home');if(!h)return;let b=document.getElementById('pushc');
 if(!C?.me()){b?.remove();loaded='';return}
 if(loaded!==C.me()){loaded=C.me();sub=prefs=null;if(can())load().then(card).catch(()=>{})}
 if(!b){b=document.createElement('button');b.id='pushc';b.type='button';b.onclick=open;h.append(b)}
 const s=on()?'On':'Off';if(b.dataset.s!==s){b.dataset.s=s;b.innerHTML=`<i>🔔</i><b>Notifications</b><em>${s}</em>`}}
function draw(){d.innerHTML='<h2>🔔 Notifications</h2>'+(!can()?'<p>On iPhone, add ARCHSTAR to the home screen and open it from there to turn on notifications.</p>':
 Notification.permission==='denied'?'<p>Notifications are blocked for ARCHSTAR. Allow them in your phone settings.</p>':
 T.map(([k,t,s])=>`<label><span><b>${t}</b><small>${s}</small></span><input type="checkbox" data-k="${k}" ${prefs?.[k]===false?'':'checked'}></label>`).join('')+`<div class="row">${on()?'<button data-x="off">Turn off on this phone</button>':'<button class="p" data-x="on">Turn on for this phone</button>'}</div>`)+'<div class="row"><button data-x="close">Close</button></div>'}
const picked=()=>Object.fromEntries(T.map(([k])=>[k,d.querySelector(`[data-k="${k}"]`).checked]));
const save=p=>{const j=sub.toJSON();return C.rpc('push_sub',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_prefs:p}).then(()=>prefs=p)};
function open(){draw();d.showModal();if(can())load().then(()=>{draw();card()}).catch(()=>{})}
d.onchange=()=>{if(on())save(picked()).catch(()=>C.say('Could not save. Check the internet and try again.'))};
d.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const x=b.dataset.x;if(x==='close')return d.close();
 try{
  if(x==='on'){const p=picked();if(await Notification.requestPermission()!=='granted')return draw();b.disabled=true;const r=await reg();await navigator.serviceWorker.ready;if(!key)await load();
   sub=await r.pushManager.getSubscription()||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(key)});await save(p);C.say('Notifications are on for this phone.')}
  if(x==='off'){b.disabled=true;await C.rpc('push_off',{p_endpoint:sub.endpoint});await sub.unsubscribe();sub=prefs=null}
  draw();card()
 }catch(err){b.disabled=false;C.say('Could not turn on. Check the internet and try again.')}};
window.PUSH={init(c){C=c;const h=document.getElementById('v-home');let t=0;new MutationObserver(()=>{if(!t)t=requestAnimationFrame(()=>{t=0;card()})}).observe(h,{subtree:true,childList:true,attributes:true});setTimeout(card,400)}};
})();
