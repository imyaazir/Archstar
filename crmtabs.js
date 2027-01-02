// CRM in three tabs: Leads, Follow-ups (with the quotations) and Reports
(()=>{
const v=document.getElementById('v-crm');if(!v)return;
const T=[['leads','👥','Leads'],['follow','📞','Follow-ups'],['reports','📊','Reports']];
const css=document.createElement('style');css.textContent=`#crmtab{display:flex;gap:6px;background:#e6efef;border-radius:18px;padding:5px;margin:0 0 14px;position:sticky;top:calc(env(safe-area-inset-top) + 8px);z-index:5}
#crmtab button{flex:1;border:0;background:none;border-radius:14px;padding:10px 4px;font:inherit;font-size:14px;font-weight:700;color:#4d6465;box-shadow:none;min-width:0}#crmtab button[aria-selected="true"]{background:#0f5c5e;color:#fff}
#v-crm:not([hidden]){display:flex;flex-direction:column}#v-crm>*{flex:none}
#v-crm[data-tab=leads]>:not([data-t=leads]):not([data-t=all]),#v-crm[data-tab=follow]>:not([data-t=follow]):not([data-t=all]),#v-crm[data-tab=reports]>:not([data-t=reports]):not([data-t=all]){display:none!important}`;document.head.append(css);
const bar=document.createElement('div');bar.id='crmtab';bar.dataset.t='all';bar.setAttribute('role','tablist');bar.innerHTML=T.map(([k,i,n])=>`<button type="button" role="tab" data-k="${k}">${i} <span>${n}</span></button>`).join('');
const head=v.querySelector(':scope>h2');head.dataset.t='all';head.after(bar);
const $=i=>document.getElementById(i);
// order inside each tab, and which tab every block belongs to
function sort(){let o=2;for(const e of v.children){if(e===head){e.style.order=0;continue}if(e===bar){e.style.order=1;continue}
 const title=e.tagName==='H2'?e.nextElementSibling:null,of=title?.id==='caught'?$('fus'):title||e,id=of?.id||'';
 const t=id==='leadbox'?'leads':['dash','fus','caught'].includes(id)?'follow':'reports';if(e.dataset.t!==t)e.dataset.t=t;
 e.style.order=id==='caught'?2:id==='fus'?3:id==='dash'?4:id==='crmx'?5:id==='repbox'?9:6;
 if(e.tagName==='H2'&&id==='fus')e.hidden=true}}
function show(k){v.dataset.tab=k;for(const b of bar.children)b.setAttribute('aria-selected',b.dataset.k===k);sort()}
bar.onclick=e=>{const b=e.target.closest('button');if(b){show(b.dataset.k);scrollTo(0,0)}};
new MutationObserver(sort).observe(v,{childList:true});
const lead=window.openLead;if(lead)window.openLead=id=>{show('leads');lead(id)};
show('leads');window.CRMTABS={show};
})();
