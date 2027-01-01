// Attendance with a live camera: selfie points (QR + location), field staff updates and location, work from home.
// Photos come only from the camera. There is no file picker anywhere in this module.
{
const TZ='Asia/Kolkata',SCAN='https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js';
let C,A=null,photoFor={};
const e=s=>C.esc(s),when=t=>new Date(t).toLocaleString('en-IN',{timeZone:TZ,day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}),clock=t=>new Date(t).toLocaleTimeString('en-IN',{timeZone:TZ,hour:'2-digit',minute:'2-digit'}),
 day=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-IN',{timeZone:'UTC',day:'2-digit',month:'short'}),today=()=>new Date().toLocaleDateString('en-CA',{timeZone:TZ}),
 map=(lat,lng)=>`<a href="https://www.google.com/maps?q=${+lat},${+lng}" target="_blank" rel="noopener">Map</a>`,$=i=>document.getElementById(i);
const where=()=>new Promise(ok=>{if(!navigator.geolocation)return ok({});navigator.geolocation.getCurrentPosition(p=>ok({lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy}),()=>ok({}),{enableHighAccuracy:true,timeout:15000,maximumAge:0})});

function modal(html){const m=document.createElement('div');m.className='amod';m.innerHTML=`<div class="abox">${html}</div>`;document.body.append(m);return m}
async function camera(facing){if(!navigator.mediaDevices?.getUserMedia)throw new Error('camera');return navigator.mediaDevices.getUserMedia({video:{facingMode:facing,width:{ideal:720},height:{ideal:960}},audio:false})}
const stop=s=>s?.getTracks().forEach(t=>t.stop());
const noCam='Allow the camera for this app, then try again.';
// live photo: resolves to a small JPEG, or null if cancelled
async function shoot(title,facing='user'){let stream;try{stream=await camera(facing)}catch(x){C.say(noCam);return null}
 return new Promise(ok=>{const m=modal(`<h3>${e(title)}</h3><video playsinline autoplay muted class="${facing==='user'?'mirror':''}"></video><img hidden alt="Your photo"><div class="row"><button class="p" data-c="snap">📷 Take photo</button><button class="p" data-c="use" hidden>Use this photo</button><button data-c="again" hidden>Retake</button><button data-c="x">Cancel</button></div>`),v=m.querySelector('video'),im=m.querySelector('img'),b=k=>m.querySelector(`[data-c="${k}"]`);
  let data=null;v.srcObject=stream;v.play?.().catch(()=>{});
  const done=r=>{stop(stream);m.remove();ok(r)},view=taken=>{v.hidden=taken;im.hidden=!taken;b('snap').hidden=taken;b('use').hidden=b('again').hidden=!taken};
  m.onclick=ev=>{const c=ev.target.closest('[data-c]')?.dataset.c;if(!c)return;if(c==='x')return done(null);if(c==='use')return done(data);if(c==='again')return view(false);
   if(!v.videoWidth)return C.say('Camera is starting. Try again.');
   const W=360,H=480,cv=document.createElement('canvas');cv.width=W;cv.height=H;const X=cv.getContext('2d'),s=Math.max(W/v.videoWidth,H/v.videoHeight),w=v.videoWidth*s,h=v.videoHeight*s;
   X.drawImage(v,(W-w)/2,(H-h)/2,w,h);X.fillStyle='rgba(0,0,0,.55)';X.fillRect(0,H-22,W,22);X.fillStyle='#fff';X.font='12px sans-serif';X.fillText(new Date().toLocaleString('en-IN',{timeZone:TZ}),8,H-7);
   data=cv.toDataURL('image/jpeg',.6);im.src=data;view(true)}})}
let jsqr=null;
const loadScan=()=>window.jsQR?Promise.resolve():jsqr??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=SCAN;s.onload=ok;s.onerror=()=>{jsqr=null;s.remove();no(new Error('load'))};document.head.append(s)});
// scan the QR on the selfie point board
async function scan(){let det=null;try{if(window.BarcodeDetector)det=new BarcodeDetector({formats:['qr_code']})}catch(x){}
 if(!det)try{await loadScan()}catch(x){C.say('Scanner did not load. Check the internet.');return null}
 let stream;try{stream=await camera('environment')}catch(x){C.say(noCam);return null}
 return new Promise(ok=>{const m=modal(`<h3>Scan the QR on the selfie point</h3><video playsinline autoplay muted></video><div class="row"><button data-c="x">Cancel</button></div>`),v=m.querySelector('video'),cv=document.createElement('canvas');let live=true;
  v.srcObject=stream;v.play?.().catch(()=>{});const done=r=>{if(!live)return;live=false;stop(stream);m.remove();ok(r)};m.querySelector('[data-c="x"]').onclick=()=>done(null);
  const look=async()=>{if(!live)return;let t='';try{if(v.videoWidth){if(det)t=(await det.detect(v))[0]?.rawValue||'';else{cv.width=480;cv.height=Math.round(480*v.videoHeight/v.videoWidth);const X=cv.getContext('2d',{willReadFrequently:true});X.drawImage(v,0,0,cv.width,cv.height);t=window.jsQR(X.getImageData(0,0,cv.width,cv.height).data,cv.width,cv.height)?.data||''}}}catch(x){}
   if(t.startsWith('ARCHPOINT:'))return done(t);setTimeout(look,250)};look()})}

async function call(act,p,ok){try{const r=await C.att(act,p);if(r?.error){C.say(r.error);return false}if(ok)C.say(ok);return r||true}catch(x){C.say(x.code==='offline'?'No internet. Try again.':x.code==='denied'?"You don't have permission for this.":'Not saved. Try again.');return false}}
async function load(month){A=await C.att('get',{month});return A}
// what this staff member has to do to punch
function rule(){const m=A?.me;if(!m)return'';if(m.wfh)return'Work from home is approved today. A live photo is needed.';
 if(m.atype==='field')return'Take a live photo. Your location is saved at punch and while the app is open.';
 return m.points.length?'Go to '+m.points.join(' / ')+', scan the QR there and take a selfie.':'No selfie point is given to you yet. Ask HR.'}
async function punch(doit){const m=A?.me;if(!m)return false;let code='';
 if(m.atype==='point'&&!m.wfh){if(!m.points.length){C.say('No selfie point is given to you. Ask HR.');return false}code=await scan();if(!code)return false}
 C.say('Getting your location…');const loc=await where();C.say('');if(loc.lat===undefined&&!m.wfh){C.say('Allow location, then try again.');return false}
 const photo=await shoot(doit==='in'?'Punch In selfie':'Punch Out selfie');if(!photo)return false;
 return!!await call('punch',{do:doit,code,photo,...loc},doit==='in'?'Punched in.':'Punched out.')}
// shared tab: Staff ID and PIN, then a selfie at the tab
async function kiosk(p,doit){const photo=await shoot('Selfie');if(!photo)return false;C.say('Getting location…');const loc=await where();C.say('');return call('kpunch',{...p,do:doit,photo,...loc})}

const pics=a=>[['pin','In photo'],['pout','Out photo']].filter(([k])=>a?.[k]).map(([k,t])=>`<button class="alink" data-at="photo" data-id="${a[k]}">${t}</button>`).join('');
const att=(emp,d)=>A?.att.find(a=>a.emp===emp&&a.day===d);
function rowExtra(emp,d){const a=att(emp,d);if(!a||!(a.ptin||a.pin))return'';return`<small>${e(a.ptin||'')}${a.lin?.lat?' · '+map(a.lin.lat,a.lin.lng):''}</small>${pics(a)}`}

function empFields(id){const x=id?A?.emps[id]:null,type=x?.atype||'point';
 return`<label class="f">Attendance type<select id="h-atype"><option value="point" ${type==='point'?'selected':''}>Selfie point only (QR + selfie)</option><option value="field" ${type==='field'?'selected':''}>Field: service / installation / sales (anywhere, location saved)</option></select></label>
 <div class="f" id="h-points"><b style="font-size:14px">Selfie points this person may use</b>${(A?.points||[]).filter(p=>p.on).map(p=>`<label class="ck"><input type="checkbox" data-pt="${p.id}" ${x?.points?.includes(p.id)?'checked':''}>${e(p.name)}</label>`).join('')||'<p class="dim">Create a point in the Selfie points tab first.</p>'}</div>`}
const empRead=()=>({atype:$('h-atype')?.value||'point',points:[...document.querySelectorAll('[data-pt]:checked')].map(x=>x.dataset.pt)});

function ptsTab(){return`<div class="card"><h2>Selfie points</h2><p class="dim">Print the QR board and fix it at the place. Staff punch only there: QR, location and selfie are all checked.</p>${(A.points||[]).map(p=>`<div class="apt"><b>${e(p.name)}</b><small class="dim">Within ${p.r} m · ${map(p.lat,p.lng)}${p.on?'':' · <span class="warn">Off</span>'}</small>
 <div class="g"><label>Name<input id="p-n-${p.id}" value="${e(p.name)}"></label><label>Distance (m)<input id="p-r-${p.id}" inputmode="numeric" value="${p.r}"></label></div><div class="row"><button class="p" data-at="board" data-id="${p.id}">QR board</button><button data-at="psave" data-id="${p.id}">Save</button><button data-at="phere" data-id="${p.id}">Move to where I am</button><button data-at="ponoff" data-id="${p.id}">${p.on?'Switch off':'Switch on'}</button><button data-at="pcode" data-id="${p.id}">New QR</button></div></div>`).join('')||'<p class="dim">No points yet.</p>'}</div>
 <div class="card"><h2>New selfie point</h2><div class="g"><label class="f">Name<input id="p-n" placeholder="e.g. Factory gate"></label><label>Distance allowed (m)<input id="p-r" inputmode="numeric" value="10"></label><label>Location (optional)<input id="p-ll" placeholder="11.2588, 75.7804"></label></div><p class="dim">Leave Location empty if you are standing at the point now. Or paste it from Google Maps.</p><div class="row"><button class="p" data-at="pnew">Create point</button></div></div>`}
// the board to print: QR for the app to scan, name of the place
function board(p){const W=1080,H=1500,c=document.createElement('canvas');c.width=W;c.height=H;const X=c.getContext('2d'),M=window.qrMatrix('ARCHPOINT:'+p.code),TE='#155e5e';
 X.fillStyle=TE;X.fillRect(0,0,W,H);X.textAlign='center';X.fillStyle='#fff';X.font='bold 104px sans-serif';X.fillText('ARCHSTAR',W/2,170);X.font='44px sans-serif';X.fillText('ATTENDANCE · SELFIE POINT',W/2,250);
 X.fillStyle='#fff';X.fillRect(140,320,800,800);const s=Math.floor(720/M.length),o=140+(800-s*M.length)/2;X.fillStyle='#000';M.forEach((r,y)=>r.forEach((d,x)=>{if(d)X.fillRect(o+x*s,o+180+y*s,s,s)}));
 X.fillStyle='#fff';X.font='bold 68px sans-serif';X.fillText(p.name,W/2,1230,980);X.font='38px sans-serif';['1. Open the ARCHSTAR app → HR → Punch In','2. Scan this QR','3. Take your selfie in front of this board'].forEach((t,i)=>X.fillText(t,W/2,1310+i*56,1000));return c}
function showBoard(p){const c=board(p),url=c.toDataURL('image/png'),m=modal(`<img src="${url}" alt="QR board for ${e(p.name)}"><div class="row"><button class="p" data-c="get">Save / share</button><button data-c="x">Close</button></div>`);
 m.onclick=ev=>{const k=ev.target.closest('[data-c]')?.dataset.c;if(k==='x')m.remove();if(k==='get')c.toBlob(async b=>{const f=new File([b],'Selfie point '+p.name.replace(/[^\p{L}\p{N} ]/gu,'')+'.png',{type:'image/png'});try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(x){if(x.name==='AbortError')return}const a=document.createElement('a');a.href=url;a.download=f.name;a.click()})}}

const canDecide=(D,w)=>(D.mgr||D.lead)&&(D.root||w.emp!==D.meId);
function wfhTab(D){const name=id=>D.emps.find(x=>x.id===id)?.name||'';
 return(A.me?`<div class="card"><h2>Request work from home</h2><div class="g"><label>From<input type="date" id="w-f" value="${today()}" min="${today()}"></label><label>To<input type="date" id="w-t" value="${today()}" min="${today()}"></label><label class="f">Reason<input id="w-r" autocomplete="off"></label></div><div class="row"><button class="p" data-at="wreq">Send request</button></div></div>`:'')+
 `<div class="card"><h2>Work from home requests</h2>${A.wfh.map(w=>`<div class="hl hw"><span><b>${e(name(w.emp))}</b><small>${day(w.f)}${w.t!==w.f?' – '+day(w.t):''} · ${e(w.reason)}${w.by?' · '+e(w.st)+' by '+e(w.by):''}</small></span>${w.st==='Pending'&&canDecide(D,w)?`<button class="p" data-at="wok" data-id="${w.id}">Approve</button><button data-at="wno" data-id="${w.id}">Reject</button>`:`<b class="hb ${w.st==='Approved'?'g':w.st==='Rejected'?'r':'o'}">${w.st}</b>`}</div>`).join('')||'<p class="dim">No requests.</p>'}</div>`}

function updTab(D){const me=A.me,mine=me&&(me.atype==='field'||me.wfh),leads=C.leads(),name=id=>D.emps.find(x=>x.id===id)?.name||'';
 const form=!mine?'':`<div class="card"><h2>${me.wfh?'Work from home update':'Site update'}</h2><div class="g">${me.wfh?'':`<label class="f">Site / customer<input id="u-site" list="u-leads" autocomplete="off"><datalist id="u-leads">${leads.map(l=>`<option value="${e(l.name+' · '+l.id)}">`).join('')}</datalist></label><label>Status<select id="u-st">${['Reached site','Work going on','Completed','Problem','Customer met'].map(s=>`<option>${s}</option>`).join('')}</select></label>`}<label class="f">${me.wfh?'What did you do?':'Notes'}<textarea id="u-note" rows="3"></textarea></label></div>
 ${photoFor.u?`<img class="athumb" src="${photoFor.u}" alt="Photo for the update">`:''}<div class="row"><button data-at="uphoto">📷 ${photoFor.u?'Retake':'Take photo'}${me.wfh?' (optional)':''}</button><button class="p" data-at="usend" data-kind="${me.wfh?'wfh':'site'}">Send update</button></div></div>`;
 return form+`<div class="card"><h2>Updates · last 14 days</h2>${A.updates.map(u=>`<div class="apt"><b>${e(name(u.emp))}</b><small class="dim">${when(u.at)}${u.kind==='wfh'?' · Work from home':u.st?' · '+e(u.st):''}</small>${u.site?`<div>${e(u.site)}</div>`:''}${u.note?`<div class="dim">${e(u.note)}</div>`:''}<div class="row">${u.photo?`<button class="alink" data-at="photo" data-id="${u.photo}">Photo</button>`:''}${u.lat!=null?map(u.lat,u.lng):''}</div></div>`).join('')||'<p class="dim">No updates yet.</p>'}</div>`}

function liveTab(D){const L=D.emps.filter(x=>x.on&&A.emps[x.id]?.atype==='field');
 return`<div class="card"><h2>Field staff today</h2><p class="dim">Location comes at punch in / out, with site updates, and every few minutes while the app is open on their phone. It stops when the app is closed or the phone is locked.</p>${L.map(x=>{const l=A.live.find(v=>v.emp===x.id),a=att(x.id,today()),mins=l?Math.round((Date.now()-new Date(l.at))/60000):0;
  return`<div class="apt"><b>${e(x.name)}</b><small class="dim">${a?.lin||a?.pin?(a.pout?'Punched out':'Punched in'):'Not punched in'}${l?' · last location '+clock(l.at)+(mins>10?' ('+(mins>90?Math.round(mins/60)+' h':mins+' min')+' ago)':''):''}</small>${l?`<div class="row">${map(l.lat,l.lng)}<button class="alink" data-at="trail" data-id="${x.id}">Today's route</button></div>`:''}</div>`}).join('')||'<p class="dim">No field staff yet. Set Attendance type in Employees.</p>'}</div>`}
async function trail(id){const r=await call('trail',{emp:id});if(!r)return;const P=r.points,n=Math.min(P.length,10),pick=[...Array(n)].map((_,i)=>P[Math.round(i*(P.length-1)/Math.max(n-1,1))]);
 const m=modal(`<h3>Today's route</h3>${pick.length>1?`<p><a href="https://www.google.com/maps/dir/${pick.map(p=>+p.lat+','+ +p.lng).join('/')}" target="_blank" rel="noopener">Open the route in Google Maps</a></p>`:''}<div class="alist">${P.map(p=>`<div class="hl"><span>${clock(p.at)}</span>${map(p.lat,p.lng)}</div>`).join('')||'<p>No locations.</p>'}</div><div class="row"><button data-c="x">Close</button></div>`);m.onclick=ev=>{if(ev.target.closest('[data-c]'))m.remove()}}

// returns 'reload' or 'draw' when the screen has to change
async function click(b,D){const d=b.dataset,k=d.at,v=i=>$(i)?.value.trim()||'';
 if(k==='photo'){const r=await call('photo',{id:+d.id});if(!r?.img){if(r)C.say('This photo was removed after 90 days.');return}const m=modal(`<img src="${e(r.img)}" alt="Attendance photo"><div class="row"><button data-c="x">Close</button></div>`);m.onclick=ev=>{if(ev.target.closest('[data-c]'))m.remove()};return}
 if(k==='trail')return trail(d.id);
 const p=(A.points||[]).find(x=>x.id===d.id);
 if(k==='board')return showBoard(p);
 if(k==='pnew'){if(!v('p-n'))return C.say('Enter the point name.');let loc;if(v('p-ll')){const[a,o]=v('p-ll').split(',').map(Number);if(!(Math.abs(a)<=90&&Math.abs(o)<=180)||isNaN(a)||isNaN(o))return C.say('Location should look like 11.2588, 75.7804');loc={lat:a,lng:o}}else{C.say('Getting your location…');loc=await where();if(loc.lat===undefined)return C.say('Location not available. Allow location and try again.')}
  return await call('point',{name:v('p-n'),r:+v('p-r')||10,lat:loc.lat,lng:loc.lng},'Point created.')?'reload':undefined}
 if(p&&['psave','phere','ponoff','pcode'].includes(k)){const z={id:p.id,name:v('p-n-'+p.id),r:+v('p-r-'+p.id)||p.r};if(k==='phere'){const loc=await where();if(loc.lat===undefined)return C.say('Location not available.');z.lat=loc.lat;z.lng=loc.lng}if(k==='ponoff')z.on=!p.on;
  if(k==='pcode'){if(d.sure!=='1'){d.sure='1';b.textContent='Confirm: old board stops working';return}z.newcode=true}return await call('point',z,'Saved.')?'reload':undefined}
 if(k==='wreq')return await call('wfh',{f:v('w-f'),t:v('w-t')||v('w-f'),reason:v('w-r')},'Request sent.')?'reload':undefined;
 if(k==='wok'||k==='wno')return await call('wfhdecide',{id:+d.id,st:k==='wok'?'Approved':'Rejected'})?'reload':undefined;
 if(k==='uphoto'){const img=await shoot('Site photo','environment');if(img){const keep=['u-site','u-st','u-note'].map(i=>[i,$(i)?.value]);photoFor.u=img;return['draw',keep]}return}
 if(k==='usend'){const raw=v('u-site'),lead=C.leads().find(l=>raw===l.name+' · '+l.id),note=v('u-note'),st=v('u-st');
  if(d.kind==='site'&&!raw)return C.say('Enter the site or customer.');if(d.kind==='site'&&!photoFor.u)return C.say('Take a photo of the site.');if(d.kind==='wfh'&&!note)return C.say('Write what you did.');
  b.disabled=true;const loc=d.kind==='site'?await where():{};
  if(await call('update',{kind:d.kind,site:raw,lead:lead?.id||'',st:d.kind==='site'?st:'',note,photo:photoFor.u||'',...loc},'Update sent.')){delete photoFor.u;if(lead)C.leadNote(lead,'Site update: '+st+(note?' · '+note:''));return'reload'}b.disabled=false}}

// location of field staff while they are punched in and the app is on screen
let timer=null,last=0,wait=3*60000;
async function beat(){if(document.visibilityState!=='visible'||!C?.on()||Date.now()-last<wait)return;last=Date.now();
 try{const r=await C.att('loc',{});wait=r?.on?3*60000:10*60000;if(!r?.on)return;const l=await where();if(l.lat!==undefined)await C.att('loc',l)}catch(x){}}
function start(ctx){C={...C,...ctx};if(timer)return;timer=setInterval(beat,30000);document.addEventListener('visibilitychange',beat);setTimeout(beat,4000)}
window.ATT={use(ctx){C={...C,...ctx}},start,load,data:()=>A,rule,punch,kiosk,rowExtra,empFields,empRead,ptsTab,wfhTab,updTab,liveTab,click,shoot,scan,board,reset(){A=null;photoFor={};wait=3*60000;last=0}}
}
