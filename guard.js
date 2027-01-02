// Every delete or remove button asks twice before anything happens
(()=>{
// [selector, the button asks again by itself after the first tap]
const RULES=[['#v-saved [data-del]',true],['[data-paydel]',true],['[data-ud]',true],['[data-h="cdel"]',true],['[data-ld="del"]',true],['[data-hx="loandel"]',true],['[data-hx="docdel"]',true],
 ['#v-crm [data-a="del"]',true],['#v-people [data-rm]'],['[data-dpx]'],['#v-prices [data-rp]'],['#v-prices [data-ra]'],['#v-prices [data-rg]'],['#v-setup [data-del]'],['#items [data-x]'],['[data-gd]'],['[data-nd]'],['[data-u="mdel"]'],['[data-h="holdel"]'],['#clear']];
let pass=false;
const again=b=>{if(b.isConnected)return b;const a=[...b.attributes].filter(x=>x.name.startsWith('data-'));return a.length?document.querySelector('button'+a.map(x=>`[${x.name}="${CSS.escape(x.value)}"]`).join('')):null};
const nameOf=b=>{const row=b.closest('.ur,.pp,.apt,.hl,.pr,.ol,.unit,details,tr,.dq,.gt,.card');if(!row)return'';const i=row.querySelector('input:not([type=checkbox]):not([type=color]):not([type=password])');const t=row.querySelector('b,h3,h2,td');return((i&&i.value)||(t&&t.textContent)||'').trim().slice(0,60)};
function ask(b,selfAsks){const d=document.createElement('dialog');d.className='guard';const name=nameOf(b),what=b.id==='clear';
 const step=n=>{d.innerHTML=`<h2>${n===1?(what?'Clear this quotation?':'Delete this?'):'Are you sure?'}</h2>${name&&!what?'<p translate="no" data-noi18n></p>':''}<p class="dim">${n===1?'Nothing is removed yet.':'Last check before it is removed.'}</p><div class="row" style="flex-direction:${n===1?'row':'row-reverse'};justify-content:space-between"><button type="button" data-g="yes">${n===1?'Yes, continue':'Yes, delete'}</button><button type="button" class="p" data-g="no">Cancel</button></div>`;
  const p=d.querySelector('[data-noi18n]');if(p){p.textContent=name;p.style.fontWeight='700'}
  // a quick double tap must not answer both questions
  const y=d.querySelector('[data-g=yes]');y.disabled=true;setTimeout(()=>y.disabled=false,450)};
 d.addEventListener('click',async e=>{e.stopPropagation();const g=e.target.closest('[data-g]')?.dataset.g;if(!g)return;
  if(g==='no')return d.close();if(!d.dataset.two){d.dataset.two=1;return step(2)}
  d.close();pass=true;try{const t=again(b);t?.click();if(selfAsks&&t){await new Promise(r=>setTimeout(r));again(t)?.click()}}finally{pass=false}});
 d.addEventListener('close',()=>d.remove());step(1);document.body.append(d);d.showModal()}
window.addEventListener('click',e=>{if(pass)return;const b=e.target.closest?.('button');if(!b||b.disabled)return;const r=RULES.find(([s])=>b.matches(s));if(!r)return;e.preventDefault();e.stopImmediatePropagation();ask(b,r[1])},true);
})();

// Options: one folder for each part of the app
(()=>{const box=document.getElementById('v-setup');if(!box)return;
const G=[['General',['o-theme']],['Quotation',['o-ff','o-qf','o-kn','o-cat','o-pf']],['CRM',['o-src','o-st','o-lff']],['Production',['o-sg','o-rf','o-mt']]];
const cards=G.map(([,ids])=>ids.map(id=>document.getElementById(id)?.closest('.card'))),bar=document.getElementById('osave').closest('.card'),old=[...box.children].filter(x=>x!==bar&&x.tagName!=='H2'&&x.id!=='ctlc'&&x.id!=='mkr');
G.forEach(([name],i)=>{const d=document.createElement('details');d.className='card fold';d.dataset.fold=name;const s=document.createElement('summary');s.textContent=name;d.append(s,...cards[i].filter(Boolean));box.insertBefore(d,bar)});
old.forEach(x=>{if(!x.querySelector('[id^="o-"]'))x.remove()})})();
