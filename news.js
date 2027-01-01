// News banners on Home. Who sees each one is decided by the server.
{
const $=i=>document.getElementById(i),
 COL={teal:['Teal','#0b6e69','#17b3a3'],blue:['Blue','#1d3f9e','#3d8bff'],orange:['Orange','#b85400','#ff9d2e'],red:['Red · urgent','#9c1f2e','#ff4d5e'],purple:['Purple','#4b2d9c','#a274ff'],green:['Green','#1c6b33','#3fbf63']},
 ICON=['📢','🎉','🎯','🏆','⚠️','🏭','📅','💰'],
 ROLES=[['sales','Sales team'],['prod','Production team'],['hr','HR'],['admin','Admins']];
let C,uid='',D={items:[]},at=0,busy=false,dlg=null,ed=null;
const e=s=>C.esc(s),num=v=>Number(v).toLocaleString('en-IN'),
 day=(n=0)=>{const d=new Date(Date.now()+n*864e5);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)},
 dm=s=>s.split('-').reverse().join('/');
async function load(force){const id=C.me();if(id!==uid){uid=id;D={items:[]};at=0}
 if(!id||busy||(!force&&Date.now()-at<6e4))return draw();busy=true;
 try{const d=await C.rpc('list');if(id===uid&&d?.items){D=d;at=Date.now()}}catch(x){}busy=false;draw();if(dlg&&!ed)panel()}
function banner(n){const c=COL[n.color]||COL.teal,p=n.target>0?Math.min(100,Math.round((n.done||0)/n.target*100)):null,left=n.target-(n.done||0);
 return`<article class="nbn" style="--a:${c[1]};--b:${c[2]}"><span class="nic">${e(n.icon||'📢')}</span><div><h3>${e(n.title)}</h3>${n.body?`<p>${e(n.body)}</p>`:''}${p==null?'':`<div class="nbar"><i style="width:${p}%"></i></div><small>${num(n.done||0)} of ${num(n.target)} · ${p}%${left>0?` · <b>${num(left)} to go</b>`:' · Target achieved 🎉'}</small>`}</div></article>`}
function draw(){const box=$('news');if(box){const L=uid?D.items:[];box.hidden=!L.length;box.innerHTML=L.map(banner).join('')}
 const t=$('tiles');if(!t)return;t.querySelector('[data-news]')?.remove();
 if(uid&&D.manage)t.insertAdjacentHTML('beforeend',`<a href="#home" data-news="1"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h3l8 4V6l-8 4H4Z"/><path d="M18 9.5a3.5 3.5 0 0 1 0 5M7 14l1.5 5h2.5"/></svg>News banners</a>`)}
const audText=a=>a.all?'Everyone':[...(a.roles||[]).map(r=>ROLES.find(x=>x[0]===r)?.[1]||r),...(a.deps||[]).map(C.dep),...(a.users||[]).map(i=>D.people?.find(p=>p.id===i)?.n||'1 person')].join(', ');
const state=n=>n.to<day()?'Ended':n.from>day()?'From '+dm(n.from):'Live till '+dm(n.to);
function panel(){const box=dlg.firstChild;
 if(!ed){box.innerHTML=`<h2 style="margin:0 0 10px">News banners</h2><button class="p" data-nw="1" style="width:100%">+ New banner</button>${(D.all||[]).map(n=>`<div class="apt"><b>${e(n.icon)} ${e(n.title)}</b><small class="dim">${state(n)} · For: ${e(audText(n.aud))}</small><div class="row" style="margin-top:6px"><button data-ne="${n.id}">Edit</button><button data-nd="${n.id}">Delete</button></div></div>`).join('')||'<p class="dim">No banners yet.</p>'}<div class="row"><button data-nx="1">Close</button></div>`;return}
 const a=ed.aud,ck=(k,v,t,on)=>`<label class="ck"><input type="checkbox" data-${k}="${e(v)}" ${on?'checked':''}>${e(t)}</label>`;
 box.innerHTML=`<h2 style="margin:0 0 10px">${ed.id?'Edit banner':'New banner'}</h2><div id="npv"></div>
 <label>Heading<input id="n-t" maxlength="80" value="${e(ed.title)}" placeholder="Tomorrow is a holiday"></label>
 <label style="margin-top:8px">Message (optional)<textarea id="n-b" maxlength="300" rows="3">${e(ed.body)}</textarea></label>
 <div class="nic-row">${ICON.map(i=>`<button data-ni="${i}" class="${ed.icon===i?'on':''}">${i}</button>`).join('')}</div>
 <div class="nic-row">${Object.entries(COL).map(([k,c])=>`<button data-nc="${k}" aria-label="${c[0]}" title="${c[0]}" class="nsw ${ed.color===k?'on':''}" style="background:linear-gradient(135deg,${c[1]},${c[2]})"></button>`).join('')}</div>
 <div class="g"><label>Show from<input type="date" id="n-f" value="${ed.from}"></label><label>Till<input type="date" id="n-u" value="${ed.to}"></label></div>
 <div class="g" style="margin-top:8px"><label>Target (optional)<input id="n-g" inputmode="decimal" value="${ed.target??''}"></label><label>Achieved<input id="n-d" inputmode="decimal" value="${ed.done??''}"></label></div>
 <h3 style="margin:14px 0 6px">Who should see it?</h3>${ck('nall','1','Everyone',a.all)}
 <div id="n-some" ${a.all?'hidden':''}><div class="sg">${ROLES.map(([k,t])=>ck('nr',k,t,a.roles?.includes(k))).join('')}</div>
 <details ${a.deps?.length?'open':''}><summary>Production sections</summary><div class="sg">${C.deps().map(d=>ck('nd2',d,C.dep(d),a.deps?.includes(d))).join('')}</div></details>
 <details ${a.users?.length?'open':''}><summary>Selected people</summary><div class="sg">${(D.people||[]).map(p=>ck('nu',p.id,p.n,a.users?.includes(p.id))).join('')}</div></details></div>
 <p class="bad" id="n-err" hidden></p><div class="row" style="margin-top:12px"><button class="p" data-ns="1">Publish</button><button data-nb="1">Back</button></div>`;
 preview()}
const val=i=>$(i).value.trim(),nv=i=>{const v=val(i).replace(/,/g,'');return v===''||isNaN(+v)?null:+v},picked=k=>[...dlg.querySelectorAll(`[data-${k}]:checked`)].map(x=>x.getAttribute('data-'+k));
function read(){Object.assign(ed,{title:val('n-t'),body:val('n-b'),from:val('n-f'),to:val('n-u'),target:nv('n-g'),done:nv('n-d'),aud:dlg.querySelector('[data-nall]').checked?{all:true}:{roles:picked('nr'),deps:picked('nd2'),users:picked('nu')}})}
function preview(){$('npv').innerHTML=banner({...ed,title:ed.title||'Heading',target:ed.target})}
const err=t=>{$('n-err').textContent=t;$('n-err').hidden=!t};
async function save(b){read();const a=ed.aud;
 if(!ed.title)return err('Type a heading.');if(!ed.from||!ed.to||ed.to<ed.from)return err('Check the dates.');
 if(!a.all&&!(a.roles.length||a.deps.length||a.users.length))return err('Choose who should see it.');
 b.disabled=true;try{await C.rpc('save',ed);ed=null;await load(true);panel()}catch(x){b.disabled=false;err('Could not publish. Check the internet and try again.')}}
function open(){dlg=document.createElement('div');dlg.className='amod';dlg.innerHTML='<div class="abox"></div>';document.body.append(dlg);ed=null;panel();load(true);
 dlg.addEventListener('input',()=>{if(!ed)return;read();err('');$('n-some').hidden=!!ed.aud.all;preview()});
 dlg.addEventListener('click',async ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.nx){dlg.remove();dlg=ed=null;return}
  if(d.nw){ed={title:'',body:'',icon:'📢',color:'teal',from:day(),to:day(1),target:null,done:null,aud:{all:true}};return panel()}
  if(d.ne){ed={...D.all.find(n=>n.id==d.ne)};return panel()}
  if(d.nb){ed=null;return panel()}
  if(d.nd){if(!confirm('Delete this banner?'))return;b.disabled=true;try{await C.rpc('del',{id:+d.nd});await load(true)}catch(x){b.disabled=false}return}
  if(d.ns)return save(b);
  if(d.ni||d.nc){read();if(d.ni)ed.icon=d.ni;else ed.color=d.nc;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));preview()}})}
document.addEventListener('click',ev=>{if(ev.target.closest('[data-news]')){ev.preventDefault();open()}});
window.NEWS={init(ctx){C=ctx;setInterval(()=>{if(!document.hidden)load()},3e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)load(true)});load()},refresh(){if(C)load()}};
}
