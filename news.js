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
const FLAG=['#ffd23f','#ff5c8a','#46d6c5','#ff8a3d','#b18cff'],
 bunting=(x0,x1,y0,y1)=>{let o=`<path d="M${x0} ${y0}Q${(x0+x1)/2} ${Math.max(y0,y1)+14} ${x1} ${y1}" fill="none" stroke="#ffffff80" stroke-width="1.5"/>`;for(let i=0;i<6;i++){const t=(i+.5)/6,x=x0+(x1-x0)*t,y=(1-t)*(1-t)*y0+2*(1-t)*t*(Math.max(y0,y1)+14)+t*t*y1;o+=`<path d="M${x-7} ${y}h14l-7 15z" fill="${FLAG[i%5]}"/>`}return o},
 spark=(x,y,r,c='#fff')=>`<path d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z" fill="${c}"/>`,
 TOP=`<svg class="pt" viewBox="0 0 360 66" aria-hidden="true">${bunting(-6,132,4,20)}${bunting(228,366,20,4)}<circle cx="180" cy="34" r="27" fill="#ffffff14"/>${spark(180,34,29,'#ffd23f')}${spark(180,34,13)}${spark(146,48,7)}${spark(219,19,9,'#ffd23f')}${spark(236,52,5)}</svg>`,
 DOOR=`<svg class="pl" viewBox="0 0 70 118" aria-hidden="true"><rect x="3" y="3" width="64" height="112" rx="3" fill="#7a3f1d" stroke="#ffd98a" stroke-width="4"/><g fill="#ffffff12" stroke="#e9b46a" stroke-width="2"><rect x="12" y="12" width="46" height="38" rx="2"/><rect x="12" y="58" width="46" height="48" rx="2"/></g><path d="M23 14v34M35 14v34M47 14v34" stroke="#ffd98a" stroke-width="1.6"/><circle cx="54" cy="66" r="4" fill="#ffd23f"/></svg>`,
 WIN=`<svg class="pr" viewBox="0 0 78 92" aria-hidden="true"><rect x="3" y="3" width="72" height="82" rx="3" fill="#bfe9ff" stroke="#ffd98a" stroke-width="5"/><path d="M39 4v80" stroke="#ffd98a" stroke-width="4"/><path d="M8 24h62M8 45h62M8 66h62" stroke="#7a3f1d" stroke-width="2"/><path d="M12 62 30 14M48 78 66 30" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M0 88h78" stroke="#ffd98a" stroke-width="6"/></svg>`;
const css=document.createElement('style');css.textContent=`#news .nbn.nposter,.nbn.nposter{display:block;position:relative;grid-column:1/-1;padding:0 0 18px;text-align:center;border-radius:26px;background:radial-gradient(120% 90% at 50% 0,var(--b),var(--a) 70%)}
.nposter .pt{display:block;width:100%;height:auto}.nposter .pl,.nposter .pr{position:absolute;bottom:-10px;width:17%;max-width:90px;height:auto;filter:drop-shadow(0 6px 10px #0006)}.nposter .pl{left:8px;transform:rotate(-7deg)}.nposter .pr{right:8px;bottom:-4px;transform:rotate(7deg)}
.nbn.nposter>div{position:relative;padding:2px 20% 0}
.nbn.nposter h3{font:italic 900 clamp(22px,7.6vw,38px)/1.08 var(--head);text-transform:uppercase;color:#ffd23f;text-shadow:0 2px 0 #b9570a,0 4px 0 #7c3200,0 9px 14px #0007;overflow-wrap:break-word}
.nbn.nposter p{display:inline-block;margin:12px 0 0;background:#fff;color:#17292a;font-weight:700;font-size:13px;border-radius:14px;padding:6px 12px}.nposter .nbar{margin-top:12px}.nposter .nic{position:absolute;top:12px;left:0;right:0;font-size:22px;line-height:44px;display:none}`;document.head.append(css);
function banner(n,big){const c=COL[n.color]||COL.teal,p=n.target>0?Math.min(100,Math.round((n.done||0)/n.target*100)):null,left=n.target-(n.done||0);
 return`<article class="nbn${big?' nposter':''}" style="--a:${c[1]};--b:${c[2]}">${big?TOP+DOOR+WIN:`<span class="nic">${e(n.icon||'📢')}</span>`}<div><h3>${e(n.title)}</h3>${n.body?`<p>${e(n.body)}</p>`:''}${p==null?'':`<div class="nbar"><i style="width:${p}%"></i></div><small>${num(n.done||0)} of ${num(n.target)} · ${p}%${left>0?` · <b>${num(left)} to go</b>`:' · Target achieved 🎉'}</small>`}</div></article>`}
function draw(){const box=$('news');if(box){const L=uid?D.items:[];box.hidden=!L.length;box.innerHTML=L.map((n,i)=>banner(n,!i)).join('')}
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
function preview(){$('npv').innerHTML=banner({...ed,title:ed.title||'Heading',target:ed.target},true)}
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
  if(d.nd){b.disabled=true;try{await C.rpc('del',{id:+d.nd});await load(true)}catch(x){b.disabled=false}return}
  if(d.ns)return save(b);
  if(d.ni||d.nc){read();if(d.ni)ed.icon=d.ni;else ed.color=d.nc;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));preview()}})}
document.addEventListener('click',ev=>{if(ev.target.closest('[data-news]')){ev.preventDefault();open()}});
window.NEWS={init(ctx){C=ctx;setInterval(()=>{if(!document.hidden)load()},3e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)load(true)});load()},refresh(){if(C)load()}};
}
