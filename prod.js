// Production additions: late delivery warning, QC rework, installation sign-off, material stock.
(()=>{
let C,stock=null,stockAt=0,data=null,key='',form=null,busy=false;
const esc=s=>C.esc(s),$=i=>document.getElementById(i);
const dayNo=s=>Math.round(Date.parse(s+'T00:00:00Z')/864e5);
const today=()=>dayNo(new Date().toLocaleDateString('en-CA'));
const when=t=>new Date(t).toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'numeric',minute:'2-digit'});
const num=v=>Math.round(v*100)/100;
function box(id,where){let b=$(id);if(!b){b=document.createElement('div');b.id=id;$(where==='before'?'pstat':'jobs')[where](b);b.onclick=click;b.onchange=change}return b}
const is=(k,d='on')=>window.CTL?window.CTL(k,d):d;
const row=(q,text,cls)=>`<button class="hl hbtn" data-px="open" data-id="${esc(q.id)}"><span><b>Job ${esc(q.job.no)} · ${esc(q.name)}</b><small>${esc(q.pl||q.sm||'')}</small></span><b class="${cls}">${text}</b></button>`;
function lateCard(){const L=C.openJobs(),d=q=>q.job.del||q.edd,T=today();
 const late=L.filter(q=>d(q)&&dayNo(d(q))-T<=3).sort((a,b)=>dayNo(d(a))-dayNo(d(b))),rw=L.filter(q=>q.job.rework>0);
 return(late.length&&is('p_late')!=='off'?`<div class="card pxw"><h3>Delivery warnings</h3>${late.map(q=>{const n=dayNo(d(q))-T;return row(q,n<0?`<span>Late by</span> ${-n} <span>days</span>`:n?`<span>Due in</span> ${n} <span>days</span>`:'<span>Due today</span>',n<0?'bad':'warn')}).join('')}</div>`:'')+(rw.length&&is('p_qc')!=='off'?`<div class="card pxw"><h3>Open rework</h3>${rw.map(q=>row(q,q.job.rework,'bad')).join('')}</div>`:'')}
function stockCard(){if(is('p_stock')==='off'||!stock||(!stock.length&&!C.admin()))return'';const low=stock.filter(s=>s.bal<=s.low);
 return`<div class="card"><details ${low.length||form?.t==='stock'?'open':''}><summary><b>Material stock</b>${low.length?` <span class="tag pxlow">Low: ${low.length}</span>`:''}</summary>${stock.length?`<table class="utab"><tr><th>Material</th><th>Used</th><th>In stock</th></tr>${stock.map(s=>`<tr class="${s.bal<=s.low?'bad':''}"><td data-noi18n>${esc(s.n)}</td><td>${num(s.used)} ${esc(s.u)}</td><td><b>${num(s.bal)}</b> ${esc(s.u)}</td></tr>`).join('')}</table>`:'<p class="dim">No material added yet.</p>'}
 ${C.admin()?`<h3>Add stock</h3><div class="g"><label>Material<select id="px-m"><option value="">Select</option>${C.materials().map(m=>`<option value="${esc(m.n+'|'+(m.u||''))}" data-noi18n>${esc(m.n)}${m.u?' ('+esc(m.u)+')':''}</option>`).join('')}</select></label><label>Quantity received<input id="px-q" inputmode="decimal"></label><label>Warn when stock is at or below<input id="px-l" inputmode="decimal"></label></div><div class="row"><button class="p" data-px="stockin">Save stock</button></div><p class="dim">Material entered on jobs is subtracted automatically. Add new material names in Options.</p>`:''}</details></div>`}
function jobCard(q){if(!data)return'';const j=q.job,W=C.canWrite(),S=data.sign,end=j.st>=j.sg.length-1;
 const qc=is('p_qc')==='off'&&!data.qc.length?'':`<div class="card"><h3>QC rework</h3>${data.qc.map(r=>`<div class="h"><b>${esc(C.product(q,r.i))}</b> <span class="tag ${r.fixed_at?'':'pxlow'}">${r.fixed_at?'Fixed':'Open'}</span><p data-noi18n>${esc(r.reason)}</p><p class="dim">${when(r.at)} · ${esc(r.by)}${r.fixed_at?' → '+when(r.fixed_at)+' · '+esc(r.fixed_by):''}</p>${r.photo?`<img class="pxi" alt="Rework photo" src="${esc(r.photo)}">`:''}${!r.fixed_at&&W?`<div class="row"><button data-px="fix" data-q="${r.id}">Mark fixed</button></div>`:''}</div>`).join('')}
 ${form?.t==='qc'?`<label>Product<select id="px-i">${q.lines.map((l,i)=>`<option value="${i}">${i+1}. ${esc(l.n)}</option>`).join('')}</select></label><label>What is wrong *<textarea id="px-r" rows="2"></textarea></label>${is('p_qcph','opt')==='off'?'':`<label>Photo${is('p_qcph','opt')==='req'?' *':''}<input type="file" accept="image/*" capture="environment" data-ph="1"></label>`}${form.photo?`<img class="pxi" alt="Rework photo" src="${form.photo}">`:''}<div class="row"><button class="p" data-px="qcsave">Send for rework</button><button data-px="cancel">Cancel</button></div><p class="dim">The product goes on Hold until it is marked fixed.</p>`:W&&is('p_qc')!=='off'?'<div class="row"><button data-px="qc">Report a problem</button></div>':data.qc.length?'':'<p class="dim">No problems reported.</p>'}</div>`;
 const sign=!S&&is('p_sign')==='off'?'':S?`<div class="card"><h3>Installation signed off</h3><p><b data-noi18n>${esc(S.cust)}</b></p><p class="dim">${when(S.at)} · ${esc(S.by)}</p><img class="pxi" alt="Site photo" src="${esc(S.photo)}"><img class="pxi pxs" alt="Customer signature" src="${esc(S.sign)}"></div>`
  :`<div class="card"><h3>Installation sign-off</h3>${!end?'<p class="dim">Available when the job reaches delivery.</p>':form?.t==='sign'?`<label>Site photo *<input type="file" accept="image/*" capture="environment" data-ph="1"></label>${form.photo?`<img class="pxi" alt="Site photo" src="${form.photo}">`:''}<label>Customer name *<input id="px-c" value="${esc(q.name)}"></label><p class="dim">Customer signature *</p><canvas id="px-cv" width="640" height="260"></canvas><div class="row"><button data-px="clear">Clear signature</button></div><div class="row"><button class="p" data-px="signsave">Save sign-off</button><button data-px="cancel">Cancel</button></div>`:W?'<div class="row"><button class="p" data-px="sign">Get customer sign-off</button></div>':'<p class="dim">Not signed yet.</p>'}</div>`;
 return qc+sign}
function draw(){const q=C.current(),top=box('prodtop','before'),bot=box('prodjob','after');
 top.innerHTML=q?'':lateCard()+stockCard();bot.innerHTML=q?jobCard(q):'';if(form?.t==='sign')pad()}
async function loadStock(force){if(!force&&Date.now()-stockAt<30000)return;stockAt=Date.now();try{stock=await C.call('stock',{});if(!C.current()&&!$('prodtop')?.contains(document.activeElement)){const v=['px-m','px-q','px-l'].map(i=>$(i)?.value);draw();['px-m','px-q','px-l'].forEach((i,n)=>{if($(i)&&v[n])$(i).value=v[n]})}}catch(e){}}
async function after(){if(!C||!C.can('prod'))return;const q=C.current(),k=q?q.id+':'+(q.job.log?.length||0):'';
 if(k!==key){const same=key.split(':')[0]===(q?.id||'');key=k;if(!same){data=null;form=null}if(q){try{const d=await C.call('job',{id:q.id});if(key===k)data=d}catch(e){key=''}}}
 if(!form)draw();if(!q)loadStock()}
function pad(){const c=$('px-cv'),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
 if(form.sig){const i=new Image();i.onload=()=>g.drawImage(i,0,0);i.src=form.sig}
 let on=false;const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.onpointerdown=e=>{on=true;c.setPointerCapture(e.pointerId);g.lineWidth=4;g.lineCap=g.lineJoin='round';g.strokeStyle='#10292b';g.beginPath();g.moveTo(...at(e))};
 c.onpointermove=e=>{if(on){g.lineTo(...at(e));g.stroke()}};
 c.onpointerup=c.onpointercancel=()=>{if(on){on=false;form.sig=c.toDataURL('image/png')}}}
const small=file=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const s=Math.min(1,1000/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.6))};i.onerror=no;i.src=u});
// keep what was typed when the card is drawn again
const redraw=()=>{const ids=['px-i','px-r','px-c'],v=ids.map(i=>$(i)?.value);draw();ids.forEach((i,n)=>{if($(i)&&v[n]!=null)$(i).value=v[n]})};
async function change(e){if(!e.target.dataset.ph||!e.target.files[0])return;try{form.photo=await small(e.target.files[0]);redraw()}catch(x){C.say('This photo could not be read. Try another.')}}
async function send(act,p,done){if(busy)return;busy=true;try{await C.call(act,p);form=null;key='';C.say(done);C.redraw();if(act==='stock_in')await loadStock(true)}catch(e){C.say(e.code==='offline'?'No internet. Try again.':e.code==='denied'?'You don\'t have permission for this.':'Not saved. Try again.')}busy=false}
function click(e){const b=e.target.closest('button[data-px]');if(!b)return;const a=b.dataset.px,q=C.current();
 if(a==='open')return C.open(b.dataset.id);
 if(a==='qc'||a==='sign'){form={t:a};return draw()}
 if(a==='cancel'){form=null;return draw()}
 if(a==='clear'){form.sig='';return pad()}
 if(a==='fix')return send('qcfix',{qc:b.dataset.q},'Marked fixed.');
 if(a==='qcsave'){const reason=$('px-r').value.trim();if(!reason){C.say('Write what is wrong.');return $('px-r').focus()}if(is('p_qcph','opt')==='req'&&!form.photo)return C.say('Add the photo.');return send('qc',{id:q.id,i:+$('px-i').value,reason,photo:form.photo||null},'Sent for rework.')}
 if(a==='signsave'){if(!form.photo)return C.say('Add the site photo.');const cust=$('px-c').value.trim();if(!cust)return C.say('Enter the customer name.');if(!form.sig)return C.say('Ask the customer to sign.');return send('sign',{id:q.id,cust,photo:form.photo,sign:form.sig},'Sign-off saved.')}
 if(a==='stockin'){const m=$('px-m').value,qt=$('px-q').value.trim(),lo=$('px-l').value.trim();if(!m)return C.say('Select the material.');if((qt&&!Number.isFinite(+qt))||(lo&&!Number.isFinite(+lo))||(!qt&&!lo))return C.say('Enter the amount in numbers.');const[n,u]=m.split('|');return send('stock_in',{n,u,q:qt?+qt:0,...(lo?{low:+lo}:{})},'Stock saved.')}}
window.PRODX={init:c=>{C=c},after};
})();
