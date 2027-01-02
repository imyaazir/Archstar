// Invoices for confirmed orders (Admin): proforma and GST tax invoice
(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ST=[['32','Kerala'],['33','Tamil Nadu'],['29','Karnataka'],['37','Andhra Pradesh'],['36','Telangana'],['27','Maharashtra'],['30','Goa'],['34','Puducherry'],['24','Gujarat'],['07','Delhi']];
let C=null,q=null,kind='pro',info={seller:{},list:[]};
const css=document.createElement('style');css.textContent=`#invd{border:0;border-radius:22px;padding:18px;width:min(440px,92vw);max-height:86vh;overflow:auto;background:#fff;color:#15292a}#invd::backdrop{background:#0008}
#invd h2{margin:0 0 10px}#invd label{display:block;margin-top:8px;font-size:13px}#invd input,#invd select{width:100%;box-sizing:border-box}#invd .ir{display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap}#invd .ir b{flex:1;min-width:130px}#invd .off{opacity:.5;text-decoration:line-through}`;document.head.append(css);
const d=document.createElement('dialog');d.id='invd';document.body.append(d);
const title=()=>kind==='tax'?'Tax invoice':'Proforma invoice';
function draw(){const live=info.list.find(x=>x.kind===kind&&!x.cancelled),old=info.list.filter(x=>x.kind===kind&&x.cancelled),s=info.seller,b=live?.data.buyer||{name:q.name,addr:q.pl||'',ph:q.ph||'',gstin:'',state:'32'},lock=kind==='tax'&&live;
 d.innerHTML=`<h2>${title()}</h2>`+(live?`<div class="ir"><b data-noi18n>${esc(live.no)} · ${esc(live.data.date)}</b><button class="p" data-x="dl">Download PDF</button>${kind==='tax'?'<button data-x="cancel">Cancel invoice</button>':''}</div>`:'')+
 (lock?'':`<label>Buyer name<input id="iv-n" value="${esc(b.name)}"></label><label>Buyer address<input id="iv-a" value="${esc(b.addr)}"></label><label>Buyer phone<input id="iv-p" value="${esc(b.ph)}"></label><label>Buyer GSTIN (if any)<input id="iv-g" value="${esc(b.gstin)}" autocapitalize="characters"></label><label>State<select id="iv-s">${ST.map(([c,n])=>`<option value="${c}" ${c===b.state?'selected':''}>${n}</option>`).join('')}</select></label><label>Your company GSTIN<input id="iv-cg" value="${esc(s.gstin||'')}" autocapitalize="characters"></label><label>HSN code<input id="iv-h" value="${esc(s.hsn||'730830')}" inputmode="numeric"></label>`+
 `<div class="ir"><button class="p" data-x="make">${live?'Update':kind==='tax'?'Create tax invoice':'Create proforma'}</button></div>`)+
 old.map(x=>`<div class="ir"><b class="off" data-noi18n>${esc(x.no)}</b><span>Cancelled</span></div>`).join('')+'<div class="ir"><button data-x="close">Close</button></div>'}
d.onclick=async e=>{const el=e.target.closest('button');if(!el)return;const x=el.dataset.x,live=info.list.find(i=>i.kind===kind&&!i.cancelled),v=id=>d.querySelector(id)?.value.trim()||'';
 if(x==='close')return d.close();
 if(x==='dl'){d.close();return C.pdf(q,kind,{no:live.no,data:live.data})}
 try{
  if(x==='cancel'){if(!el.dataset.sure){el.dataset.sure=1;el.textContent='Tap again to cancel it';return}el.disabled=true;await C.rpc('inv_cancel',{p_id:live.id})}
  if(x==='make'){if(!v('#iv-n'))return C.say('Enter the buyer name.');const g=v('#iv-cg').toUpperCase(),bg=v('#iv-g').toUpperCase(),ok=/^[0-9]{2}[A-Z0-9]{13}$/;
   if((kind==='tax'&&!g)||(g&&!ok.test(g)))return C.say('Enter your 15-character company GSTIN.');if(bg&&!ok.test(bg))return C.say('Buyer GSTIN must be 15 characters.');if(!v('#iv-h'))return C.say('Enter the HSN code.');
   if(kind==='tax'&&!el.dataset.sure){el.dataset.sure=1;el.textContent='Check the details, then tap again';return}el.disabled=true;
   const s=v('#iv-s'),data=C.data(q,{name:v('#iv-n'),addr:v('#iv-a'),ph:v('#iv-p'),gstin:bg,state:s,stateName:ST.find(z=>z[0]===s)[1]});
   await C.rpc('inv_issue',{p_kind:kind,p_qid:q.id,p_data:{...data,gstin:g,hsn:v('#iv-h')}})}
  info=await C.rpc('inv_get',{p_qid:q.id});draw()
 }catch(err){el.disabled=false;C.say('Could not save. Check the internet and try again.')}};
window.INV={init(c){C=c},async open(quote,k){q=quote;kind=k;try{info=await C.rpc('inv_get',{p_qid:q.id})}catch(e){return C.say('Could not load. Check the internet and try again.')}draw();d.showModal()}};
})();
