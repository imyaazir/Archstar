// Accounts department: NOC, invoices, payments and the invoice register
(()=>{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let C=null,inv=null,month='',busy=false;
const css=document.createElement('style');css.textContent=`#payd{border:0;border-radius:22px;padding:18px;width:min(420px,92vw);box-sizing:border-box;background:#fff;color:#15292a}#payd::backdrop{background:#0008}#payd h2{margin:0 0 6px}#payd label{display:block;margin-top:8px;font-size:13px}#payd input,#payd select{width:100%;box-sizing:border-box}#payd .row{margin-top:12px}
#v-accounts h3{margin:20px 2px 4px}#v-accounts .dh .nums b{font-size:19px}#v-accounts .due{color:#b3261e;font-weight:700}#v-accounts .off{text-decoration:line-through;opacity:.6}#v-accounts .dc .row{margin-top:10px}#v-accounts select{max-width:200px}`;document.head.append(css);
const dlg=document.createElement('dialog');dlg.id='payd';document.body.append(dlg);
const today=()=>{const d=new Date();return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-')},dmy=s=>s?s.split('-').reverse().join('/'):'';
const short=v=>'₹'+(v>=1e7?(v/1e7).toFixed(2)+'Cr':v>=1e5?(v/1e5).toFixed(2)+'L':Math.round(v).toLocaleString('en-IN'));
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'],mon=m=>MN[+m.slice(0,2)-1]+' '+m.slice(3);
const jobs=()=>C.jobs(),live=(q,k)=>(inv||[]).find(x=>x.qid===q.id&&x.kind===k&&!x.cancelled),isNoc=q=>!C.over(q.job)&&/^accounts noc$/i.test(C.stage(q));
const data=()=>{const J=jobs().map(q=>({q,p:C.payOf(q)}));return{J,noc:J.filter(x=>isNoc(x.q)),bill:J.filter(x=>inv&&!live(x.q,'tax')),due:J.filter(x=>x.p.due>0.5).sort((a,b)=>b.p.due-a.p.due)}};
const who=(q,p)=>`<b data-noi18n>${esc(q.name)}</b><small>${esc(q.job.no)} · Total ${C.rs(p.total)} · Paid ${C.rs(p.got)}${p.due>0.5?` · <span class="due">Due ${C.rs(p.due)}</span>`:''}</small>`;
const btn=(a,id,t,c='')=>`<button ${c?'class="p" ':''}data-${a}="${esc(id)}">${t}</button>`;
const card=(x,buttons,extra='')=>`<div class="dc">${who(x.q,x.p)}${extra}<div class="row">${buttons}</div></div>`;
const wa=({q,p})=>{const ph=String(q.ph||'').replace(/\D/g,'');return ph?`<a class="b" target="_blank" rel="noopener" href="https://wa.me/${ph.length===10?'91':''}${ph}?text=${encodeURIComponent(`Hello ${q.name}, a friendly reminder from ARCHSTAR: the balance for quotation ${q.no} is ${C.rs(p.due)}. Thank you.`)}">WhatsApp reminder</a>`:''};
function draw(){const h=$('v-accounts');if(!h||h.hidden||!C?.me()||!C.can('accounts'))return;
 const d=data(),T=today(),got=d.J.flatMap(x=>C.payList(x.q)).filter(p=>String(p.date).startsWith(T.slice(0,7))).reduce((s,p)=>s+p.amt,0),pend=d.due.reduce((s,x)=>s+x.p.due,0);
 const months=[...new Set((inv||[]).map(x=>x.data.date.slice(3)))];if(!months.includes(month))month=months[0]||'';
 const L=(inv||[]).filter(x=>x.data.date.slice(3)===month),tax=L.filter(x=>x.kind==='tax'&&!x.cancelled),sum=k=>tax.reduce((s,x)=>s+(+x.data[k]||0),0);
 const recent=d.J.map(x=>({...x,l:C.payList(x.q).at(-1)})).filter(x=>x.l).sort((a,b)=>String(b.l.date).localeCompare(String(a.l.date))).slice(0,15);
 h.innerHTML=`<div class="dh"><h2>🧾 Accounts</h2><p>NOC, invoices and payments</p><div class="nums"><span><b>${inv?d.bill.length:'…'}</b>To invoice</span><span><b>${short(pend)}</b>Pending</span><span><b>${short(got)}</b>Received this month</span></div></div>`+
 (d.noc.length?'<h3>Waiting for Accounts NOC</h3>'+d.noc.map(x=>card(x,btn('noc',x.q.id,'Give NOC',1)+btn('pay',x.q.id,'Record payment'))).join(''):'')+
 '<h3>To invoice</h3>'+(d.bill.map(x=>card(x,btn('tax',x.q.id,'Tax invoice',1)+btn('pro',x.q.id,'Proforma'),`<small data-noi18n>${esc(C.over(x.q.job)?'Delivered':C.stage(x.q))}</small>`)).join('')||`<p class="dim mt">${inv?'Everything is invoiced.':'Loading…'}</p>`)+
 '<h3>Pending payments</h3>'+(d.due.map(x=>card(x,btn('pay',x.q.id,'Record payment',1)+wa(x))).join('')||'<p class="dim mt" data-e="🎉">Nothing pending.</p>')+
 (recent.length?'<h3>Payments received</h3>'+recent.map(x=>`<div class="dc"><b>${C.rs(x.l.amt)} · ${esc(x.l.mode||'')}</b><small>${esc(x.q.name)} · ${esc(x.q.job.no)} · ${dmy(x.l.date)}</small><div class="row">${btn('rc',x.q.id,'🧾 Share receipt')}</div></div>`).join(''):'')+
 '<h3>Invoice register</h3>'+(months.length?`<div class="dc"><select data-month aria-label="Month">${months.map(m=>`<option value="${m}" ${m===month?'selected':''}>${mon(m)}</option>`).join('')}</select><small>Tax invoices: ${tax.length} · Taxable ${C.rs(sum('taxable'))} · GST ${C.rs(sum('gst'))}</small><div class="row"><button data-csv="1">⬇ Excel (CSV)</button></div></div>`+
  L.map(x=>`<div class="dc"><b data-noi18n>${esc(x.no)}</b><small><span class="${x.cancelled?'off':''}">${esc(x.data.buyer.name)} · ${esc(x.data.date)} · ${C.rs(x.data.total)}</span>${x.cancelled?' · Cancelled':''}</small>${x.cancelled?'':`<div class="row">${btn('doc',x.id,'PDF')}${x.kind==='tax'?btn('open',x.qid,'Cancel or view'):''}</div>`}</div>`).join(''):'<p class="dim mt">No invoices yet.</p>')}
async function load(){if(busy||!C?.me()||!C.can('accounts'))return;busy=true;try{inv=await C.rpc('inv_list',{})}catch(e){C.say('Could not load. Check the internet and try again.')}busy=false;draw()}
function csv(){const rows=[['Type','Invoice no','Date','Buyer','Buyer GSTIN','State','HSN','Taxable','CGST','SGST','IGST','Total','Status']];
 for(const x of[...inv].reverse().filter(x=>x.data.date.slice(3)===month)){const d=x.data,b=d.buyer,i=b.state!=='32',c=Math.round(d.gst*50)/100;rows.push([x.kind==='tax'?'Tax invoice':'Proforma',x.no,d.date,b.name,b.gstin,b.stateName,d.hsn,d.taxable,i?0:c,i?0:Math.round((d.gst-c)*100)/100,i?d.gst:0,d.total,x.cancelled?'Cancelled':'Active'])}
 C.csv(rows,`ARCHSTAR invoices ${mon(month)}.csv`)}
function payForm(id){const q=jobs().find(x=>x.id===id);if(!q)return;const p=C.payOf(q);
 dlg.innerHTML=`<h2>Record payment</h2><small data-noi18n>${esc(q.name)} · ${esc(q.job.no)} · ${C.rs(Math.max(p.due,0))} due</small><label>Amount ₹<input id="ac-a" inputmode="decimal"></label><label>Date<input type="date" id="ac-d" value="${today()}"></label><label>Type<select id="ac-m">${['Advance','Part payment','Balance','Other'].map(x=>`<option ${x===(p.got?'Part payment':'Advance')?'selected':''}>${x}</option>`).join('')}</select></label><label>Method<select id="ac-w">${['Cash','UPI','Bank transfer','Cheque','Card'].map(x=>`<option>${x}</option>`).join('')}</select></label><label>Reference / note<input id="ac-r"></label><div class="row"><button class="p" data-save="${esc(id)}">Save payment</button><button data-x="close">Close</button></div>`;dlg.showModal()}
dlg.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x)return dlg.close();
 const amt=Math.round(parseFloat($('ac-a').value.replace(/,/g,''))*100)/100;if(!(amt>0))return C.say('Enter the amount received.');b.disabled=true;
 try{await C.rpc('pay_add',{p_qid:b.dataset.save,p_amt:amt,p_date:$('ac-d').value,p_mode:`${$('ac-m').value} (${$('ac-w').value})`,p_ref:$('ac-r').value.trim()})}catch(x){b.disabled=false;return C.say('Could not save. Check the internet and try again.')}
 dlg.close();await C.refresh();C.say('Payment saved.');draw()};
window.ACC={init(c){C=c;const h=$('v-accounts');
 h.onchange=e=>{if(e.target.dataset.month!=null){month=e.target.value;draw()}};
 h.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,find=id=>jobs().find(x=>x.id===id);
  if(d.pay)return payForm(d.pay);if(d.rc)return C.receipt(d.rc);if(d.csv)return csv();
  if(d.tax||d.pro||d.open){const q=find(d.tax||d.pro||d.open);return q?C.invoice(q,d.pro?'pro':'tax'):C.say('This order is no longer available.')}
  if(d.doc){const x=inv.find(i=>String(i.id)===d.doc),q=x&&(find(x.qid)||{id:x.qid,no:x.data.qno,date:'',name:x.data.buyer.name,lines:[],mk:0,disc:0,dt:'%',it:'rs',inc:0,gst:x.data.rate,cat:'customer',terms:{}});return x&&C.invoicePdf(q,x.kind,{no:x.no,data:x.data})}
  if(d.noc){if(!d.sure){d.sure=1;b.textContent='Tap again to give NOC';return}b.disabled=true;try{await C.rpc('noc',{p_qid:d.noc})}catch(x){b.disabled=false;return C.say(/conflict/.test(x?.message||'')?'This order has moved or is split. Check it in Production.':'Could not save. Check the internet and try again.')}await C.refresh();C.say('NOC given.');draw()}};
 $('invd')?.addEventListener('close',load);
 addEventListener('hashchange',()=>setTimeout(()=>{if(location.hash==='#accounts'){draw();load()}},60));
 setTimeout(()=>{if(location.hash==='#accounts')load()},800)},draw,load,toInvoice:()=>inv?data().bill.length:null};
})();
