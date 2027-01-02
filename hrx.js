// HR additions: yearly leave balance, advances with monthly recovery, document expiry reminders.
(()=>{
const KINDS=['Driving licence','ID card','Insurance','Passport','Certificate','Other'];
// one line for each document being added; any number of lines can be added
const docLine=()=>`<div class="hx-row"><label>Document<select class="hx-kind">${KINDS.map(k=>`<option value="${k}">${k}</option>`).join('')}</select></label><label>Expiry date<input type="date" class="hx-exp"></label><label class="hx-other" hidden>Document name<input class="hx-name" maxlength="60" autocomplete="off"></label><button type="button" data-hx="rowdel">Remove this line</button></div>`;
// what was typed, or null (with a message) when a date is missing
function readRows(root){const L=[...(root?.querySelectorAll('.hx-row')||[])].map(r=>{const k=r.querySelector('.hx-kind').value;return{name:k==='Other'&&r.querySelector('.hx-name').value.trim()||k,expiry:r.querySelector('.hx-exp').value}});if(L.some(d=>!d.expiry)){C.say('Enter the expiry date.');return null}return L}
async function addDocs(id,L){let n=0;try{for(const d of L){await C.call('doc',{emp:id,...d});n++}}catch(e){C.say('Not saved. Try again.')}at=0;return n}
let C,X=null,D=null,tab='',at=0,loading=false,busy=false,box;
const esc=s=>C.esc(s),$=i=>document.getElementById(i),money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const day=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-IN',{timeZone:'UTC',day:'2-digit',month:'short',year:'numeric'});
const emp=id=>D.emps.find(x=>x.id===id),staff=()=>D.emps.filter(x=>x.on);
const left=d=>Math.round((Date.parse(d)-Date.parse(D.today))/864e5);
// advance still to be recovered from one person, and the monthly instalment
function owed(id){const L=X.loans.filter(l=>l.emp===id),bal=L.reduce((s,l)=>s+ +l.amount,0)-(+X.recovered[id]||0),m=L.filter(l=>+l.amount>0).reduce((s,l)=>s+ +l.monthly,0);return{bal:Math.max(0,Math.round(bal)),monthly:Math.round(Math.min(m,Math.max(0,bal)))}}
const people=()=>`<label>Employee<select id="hx-emp">${staff().map(x=>`<option value="${x.id}" data-noi18n>${esc(x.name)}</option>`).join('')}</select></label>`;
const shown=k=>(window.CTL?window.CTL(k,'on'):'on')!=='off';
function leaveCard(){if(!shown('h_bal'))return'';const L=(D.mgr||D.view?staff():staff().filter(x=>x.id===D.meId));if(!L.length)return'';
 return`<div class="card"><h2>Leave balance this year</h2><table class="utab"><tr><th></th><th>Used</th><th>Left</th></tr>${L.map(x=>{const u=+X.used[x.id]||0,l=X.days-u;return`<tr class="${l<0?'bad':''}"><td data-noi18n>${esc(x.name)}</td><td>${u}</td><td><b>${l}</b></td></tr>`}).join('')}</table>${D.admin?`<label>Leave days per year<input id="hx-days" inputmode="decimal" value="${X.days}"></label><div class="row"><button data-hx="days">Save</button></div>`:''}</div>`}
function loanCard(){if(!D.admin||!shown('h_loan'))return'';const L=staff().filter(x=>X.loans.some(l=>l.emp===x.id));
 return`<div class="card"><h2>Advances and loans</h2>${L.map(x=>{const o=owed(x.id);return`<details class="unit"><summary><b data-noi18n>${esc(x.name)}</b> · <span>Balance</span> ${money(o.bal)}</summary>${X.loans.filter(l=>l.emp===x.id).map(l=>`<div class="hl"><span><b>${+l.amount<0?'Repaid in cash':'Given'} ${money(Math.abs(l.amount))}</b><small>${day(l.given)}${+l.monthly?' · <span>Monthly</span> '+money(l.monthly):''}${l.note?' · '+esc(l.note):''}</small></span>${D.root?`<button data-hx="loandel" data-id="${l.id}">Remove</button>`:''}</div>`).join('')}</details>`}).join('')||'<p class="dim">No advances yet.</p>'}
 <h3>New entry</h3><div class="g">${people()}<label>Type<select id="hx-type"><option value="1">Given</option><option value="-1">Repaid in cash</option></select></label><label>Amount ₹<input id="hx-amt" inputmode="decimal"></label><label>Take from salary each month ₹<input id="hx-mon" inputmode="decimal"></label><label class="f">Note<input id="hx-note" autocomplete="off"></label></div><div class="row"><button class="p" data-hx="loan">Save entry</button></div><p class="dim">The monthly amount is filled into the Advance box when you make the payslip. It is counted as recovered only after the payslip is saved.</p></div>`}
const myLoan=()=>{if(!D.meId||!shown('h_loan'))return'';const o=owed(D.meId);return X.loans.some(l=>l.emp===D.meId)?`<div class="card"><h2>My advance</h2><div class="hs tot"><span>Balance</span><span>${money(o.bal)}</span></div></div>`:''};
const docRow=(d,del)=>{const n=left(d.expiry);return`<div class="hl"><span><b>${esc(emp(d.emp)?.name||'')} · <span>${esc(d.name)}</span></b><small>${day(d.expiry)}</small></span><b class="${n<0?'bad':n<=30?'warn':''}">${n<0?'Expired':n<=30?'<span>Due in</span> '+n+' <span>days</span>':''}</b>${del?`<button data-hx="docdel" data-id="${d.id}">Remove</button>`:''}</div>`};
function warnCard(){if(!shown('h_doc'))return'';const L=X.docs.filter(d=>left(d.expiry)<=30&&emp(d.emp)?.on);return L.length?`<div class="card pxw"><h2>Documents expiring</h2>${L.map(d=>docRow(d)).join('')}</div>`:''}
function docCard(){if(!shown('h_doc'))return'';return`<div class="card"><h2>Documents and expiry dates</h2>${X.docs.filter(d=>emp(d.emp)?.on).map(d=>docRow(d,D.mgr)).join('')||'<p class="dim">No documents added.</p>'}${D.mgr?`<h3>Add documents</h3>${people()}<div class="hx-rows">${docLine()}</div><div class="row"><button type="button" data-hx="rowadd">+ Add another</button><button class="p" data-hx="doc">Save documents</button></div><p class="dim">Only the type and date are stored. Do not type ID numbers anywhere.</p>`:''}</div>`}
const part=()=>!X?'':tab==='today'?warnCard():tab==='leave'?leaveCard():tab==='pay'?loanCard():tab==='slip'?myLoan():tab==='emp'&&!$('hx-form')?docCard():'';
// the documents part inside the employee form: saved ones, then new lines
function form(){const f=$('hx-form');if(!f||!shown('h_doc'))return;if(!f.firstChild)f.innerHTML=`<h3>Documents</h3><div class="hx-have"></div><div class="hx-rows"></div><div class="row"><button type="button" data-hx="rowadd">+ Add document</button></div><p class="dim">Only the type and date are stored. Do not type ID numbers anywhere.</p>`;
 const id=f.dataset.emp,h=id&&X?X.docs.filter(d=>d.emp===id).map(d=>docRow(d,true)).join(''):'',l=f.querySelector('.hx-have');if(l.innerHTML!==h)l.innerHTML=h}
function paint(){form();const w=$('hrx');if(!w||w.dataset.dirty||w.contains(document.activeElement))return;const h=part();if(w.innerHTML!==h)w.innerHTML=h;
 // suggest this month's instalment on payslips not saved yet
 if(tab==='pay'&&X&&shown('h_loan'))for(const x of staff()){const i=$('h-adv-'+x.id),m=$('h-month')?.value,o=owed(x.id);if(i&&!i.value&&o.monthly&&!D.slips.some(s=>s.emp===x.id&&s.month===m)){i.value=o.monthly;i.classList.add('hx-auto')}}}
async function load(force){if(loading||(!force&&Date.now()-at<20000))return;loading=true;try{X=await C.call('get',{});at=Date.now();paint()}catch(e){}loading=false}
async function send(act,p,ok){if(busy)return;busy=true;try{await C.call(act,p);C.say(ok);document.activeElement?.blur();await load(true);paint()}catch(e){C.say(e.code==='offline'?'No internet. Try again.':e.code==='denied'?'You don\'t have permission for this.':'Not saved. Try again.')}busy=false}
function click(e){const b=e.target.closest('button[data-hx]');if(!b)return;const a=b.dataset.hx,v=i=>$('hx-'+i)?.value.trim()||'',n=i=>Number(v(i).replace(/[,\s₹]/g,''));
 if(a==='days'){if(!v('days')||!(n('days')>=0&&n('days')<=366))return C.say('Enter the amount in numbers.');return send(a,{days:n('days')},'Saved.')}
 if(a==='loan'){if(!(n('amt')>0))return C.say('Enter the amount in numbers.');if(v('mon')&&!(n('mon')>=0))return C.say('Enter the amount in numbers.');return send(a,{emp:v('emp'),amount:n('amt')*+v('type'),monthly:v('type')==='1'?n('mon')||0:0,note:v('note')},'Saved.')}
 const card=b.closest('#hrx,#hx-form');
 if(a==='rowadd'){card.querySelector('.hx-rows').insertAdjacentHTML('beforeend',docLine());if(card.id==='hrx')card.dataset.dirty=1;return}
 if(a==='rowdel')return b.closest('.hx-row').remove();
 if(a==='doc'){const L=readRows(card),id=v('emp');if(!L?.length||busy)return;busy=true;return addDocs(id,L).then(async n=>{busy=false;if(n<L.length){[...card.querySelectorAll('.hx-row')].slice(0,n).forEach(r=>r.remove());return}delete card.dataset.dirty;C.say('Saved.');document.activeElement?.blur();await load(true);paint()})}
 if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Confirm delete';return}return send(a,{id:b.dataset.id},'Removed.')}
window.HRX={init:c=>{C=c},rows:readRows,add:addDocs,
 // called by the HR screen each time it draws
 draw(el,d,t){D=d;tab=t;if(box!==el){box=el;el.addEventListener('click',click);el.addEventListener('change',e=>{const r=e.target.closest('.hx-row');if(!r)return;const w=r.closest('#hrx');if(w)w.dataset.dirty=1;if(e.target.matches('.hx-kind'))r.querySelector('.hx-other').hidden=e.target.value!=='Other'})}if(!$('hrx')){const w=document.createElement('div');w.id='hrx';el.append(w)}paint();load()},reset(){X=null;at=0}};
})();
