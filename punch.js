// Punch with Staff ID and PIN, from the login screen, for staff who have no user ID
(()=>{
const $=i=>document.getElementById(i),TZ='Asia/Kolkata',card=$('lgc'),box=$('pid'),open=$('pid-open');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tm=t=>new Date(t).toLocaleTimeString('en-IN',{timeZone:TZ,hour:'2-digit',minute:'2-digit'});
// the ID and PIN stay in memory only while this person is on the screen
let who=null,t=0,busy=false;
const say=m=>{const p=$('pid-msg');if(p){p.textContent=m||'';p.hidden=!m}};
const where=()=>new Promise(ok=>{if(!navigator.geolocation)return ok({});navigator.geolocation.getCurrentPosition(p=>ok({lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy}),()=>ok({}),{enableHighAccuracy:true,timeout:15000,maximumAge:0})});
function idle(){clearTimeout(t);if(who)t=setTimeout(()=>draw(),90000)}
function draw(msg){if(!msg?.keep){who=null}const a=who?.att;
 box.innerHTML=`<h2>Attendance</h2><p class="hmsg" id="pid-msg" role="status" hidden></p>`+(!who
 ?`<div class="g"><label class="f">Staff ID<input id="pid-code" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><label class="f">PIN<input id="pid-pin" type="password" inputmode="numeric" autocomplete="off"></label></div><div class="row" style="margin-top:12px"><button type="button" class="p" data-p="open">Continue</button><button type="button" data-p="back">Back to login</button></div>`
 :`<h3 translate="no">${esc(who.name)}</h3><p class="dim">${a?.tin?'In '+tm(a.tin)+(a.tout?' · Out '+tm(a.tout):''):'Not punched in yet'}</p><div class="row"><button type="button" class="p" data-p="in" ${a?.tin&&!a.tout||a?.tin?'disabled':''}>Punch In</button><button type="button" class="p" data-p="out" ${a?.tin&&!a.tout?'':'disabled'}>Punch Out</button></div><div class="g" style="margin-top:16px"><label>Leave from<input type="date" id="pid-lf"></label><label>To<input type="date" id="pid-lt"></label><label class="f">Reason<input id="pid-lr" autocomplete="off"></label></div><div class="row" style="margin-top:10px"><button type="button" data-p="leave">Request leave</button><button type="button" data-p="done">Done</button></div>`);
 say(msg?.text);idle()}
function show(on){box.hidden=!on;for(const e of card.children)if(e!==box)e.style.display=on?'none':'';if(on)draw();else{who=null;clearTimeout(t);box.innerHTML=''}}
async function send(act,extra){const p=who?{code:who.code,pin:who.pin}:{code:$('pid-code').value.trim(),pin:$('pid-pin').value};
 if(!p.code||!p.pin)return say('Enter your Staff ID and PIN.');
 try{const r=await window.cloud.punch(act,{...p,...extra});if(r.error)return say(r.error);return{...p,name:r.name,att:r.att}}
 catch(e){say(e.message==='offline'?'No internet. Try again.':'Not saved. Try again.')}}
async function click(ev){const b=ev.target.closest('[data-p]');if(!b||busy)return;const h=b.dataset.p;
 if(h==='back')return show(false);if(h==='done')return draw();
 busy=true;b.disabled=true;clearTimeout(t);
 try{
  if(h==='open'){const r=await send('open');if(r){who=r;return draw({keep:1})}return}
  if(h==='leave'){const f=$('pid-lf').value,to=$('pid-lt').value;if(!f||!to||to<f)return say('Check the dates.');const r=await send('leave',{f,t:to,reason:$('pid-lr').value.trim()});if(r){who=r;draw({keep:1,text:'Leave request sent.'})}return}
  window.ATT.use({say,esc});const photo=await window.ATT.shoot(h==='in'?'Punch In selfie':'Punch Out selfie');if(!photo)return;
  say('Getting your location…');const loc=await where();say('');if(loc.lat===undefined)return say('Allow location, then try again.');
  const r=await send(h,{photo,...loc});if(r){who=r;draw({keep:1,text:h==='in'?'Punched in.':'Punched out.'})}
 }finally{busy=false;b.disabled=false;idle()}}
box.addEventListener('click',click);box.addEventListener('input',idle);
box.addEventListener('keydown',e=>{if(e.key==='Enter')box.querySelector('[data-p=open]')?.click()});
open.onclick=()=>show(true);
// a link ending in #punch opens straight here, for a home screen shortcut
if(location.hash==='#punch')show(true);
})();
