// Online storage for ARCHSTAR. The key below is the public one; what a person may read or change is decided on the server.
{
const C=window.ARCH_CLOUD||{url:'https://eedxgqkmublauoqeesji.supabase.co',key:'sb_publishable_23jCnpr-j3Yp65c6t2wxEg_Tp12GpIF'},SK='archstar-cloud-in';
for(const k of['archstar-demo-db','archstar-session','archstar-locked','archstar-me','archstar-cloud'])try{localStorage.removeItem(k)}catch(e){}
let S=null,since=null,busy=null,again=false,ep=0,refreshing=null,started=false;try{S=JSON.parse(localStorage.getItem(SK)||'null')}catch(e){}
const M={},rev={},L=new Set(),copy=x=>JSON.parse(JSON.stringify(x)),meta={fromCache:false};
const keep=s=>{S=s;try{s?localStorage.setItem(SK,JSON.stringify(s)):localStorage.removeItem(SK)}catch(e){}};
const E=(code,m)=>Object.assign(new Error(m||code),{code});
async function http(path,body,auth,method='POST'){const h={apikey:C.key,'Content-Type':'application/json'};if(auth)h.Authorization='Bearer '+auth;let r;const c=new AbortController(),t=setTimeout(()=>c.abort(),30000);
 try{r=await fetch(C.url+path,{method,headers:h,body:body===undefined?undefined:JSON.stringify(body),signal:c.signal})}catch(e){throw E('offline')}finally{clearTimeout(t)}
 const x=await r.text();let j=null;try{j=x?JSON.parse(x):null}catch(e){}if(!r.ok)throw Object.assign(E(j?.message||j?.error_code||j?.error||j?.msg||'http'),{status:r.status});return j}
const sess=j=>keep({a:j.access_token,r:j.refresh_token,x:Date.now()+(j.expires_in||3600)*1000,id:j.user?.id||S?.id});
async function token(){if(!S)throw E('signedout');if(S.x-Date.now()>60000)return S.a;refreshing??=(async()=>{try{sess(await http('/auth/v1/token?grant_type=refresh_token',{refresh_token:S.r}))}catch(e){if(e.status>=400&&e.status<500&&e.status!==429){drop();throw E('signedout')}throw e}finally{refreshing=null}})();await refreshing;return S.a}
const rpc=async(n,b={})=>http('/rest/v1/rpc/'+n,b,await token());
const fire=()=>setTimeout(()=>L.forEach(f=>f()));
function clear(){for(const k in M)delete M[k];for(const k in rev)delete rev[k];since=null;ep++;cloud.me=null;cloud.users=[];cloud.requests=[];cloud.leads=[]}
function drop(){keep(null);clear();window.onCloud?.();window.onLeads?.()}
function sync(){if(busy){again=true;return busy}return busy=(async()=>{try{do{again=false;const id=S?.id,j=await rpc('sync',{p_since:since});if(S?.id!==id)return;if(!j.me){drop();cloud.blocked=true;window.onCloud?.();return}
 since=j.now;cloud.me=j.me;cloud.users=j.users||[];cloud.requests=j.requests||[];cloud.leads=j.leads||[];for(const q of j.quotes)if(!(rev[q.id]>q.rev)){M['quotes/'+q.id]=q.data;rev[q.id]=q.rev}
 if(j.ids){const s=new Set(j.ids);for(const k in M)if(k.startsWith('quotes/')&&!s.has(k.slice(7))){delete M[k];delete rev[k.slice(7)]}}
 for(const c of j.customers)M['customers/'+c.id]=c;for(const k in j.settings)M['settings/'+k]=j.settings[k];cloud.online=true;fire();window.onCloud?.();window.onLeads?.()}while(again)}catch(e){if(e.code==='offline')cloud.online=false;window.onCloud?.();throw e}finally{busy=null}})()}
const took=r=>{M['quotes/'+r.id]=r.data;rev[r.id]=r.rev;fire();return copy(r.data)};
async function write(f){try{return await f()}catch(e){if(e.code==='conflict')sync().catch(()=>{});throw e}}
const doc=p=>({exists:!!M[p],id:p.split('/').pop(),data:()=>M[p]&&copy(M[p]),metadata:meta});
const watch=f=>{let last;const h=()=>{if(!cloud.me)return;const[k,s]=f.get();if(ep+k!==last){last=ep+k;f.cb(s)}};L.add(h);setTimeout(h);return()=>L.delete(h)};
const db={doc:p=>({set:v=>write(async()=>{const[c,id]=p.split('/');if(c==='quotes')return took(await rpc('save_quote',{p:v,p_rev:rev[id]??null}));if(c==='customers')await rpc('save_customer',{p:v});else await rpc('save_setting',{p_id:id,p:v});M[p]=copy(v);fire()}),onSnapshot:cb=>watch({cb,get:()=>[JSON.stringify(M[p])||'none',doc(p)]})}),
 collection:c=>({onSnapshot:cb=>watch({cb,get:()=>{const k=Object.keys(M).filter(x=>x.startsWith(c+'/'));return[JSON.stringify(k.map(x=>[x,M[x]])),{docs:k.map(doc),metadata:meta}]}})})};
const mail=u=>u.includes('@')?u:u+'@users.archstar.app';
const cloud=window.cloud={async staffLogin(code,pin){const j=await http('/functions/v1/stafflogin',{code,pin});cloud.blocked=false;clear();sess(j);await sync()},me:null,users:[],requests:[],online:true,blocked:false,signed:()=>!!S,sync,
 needsSetup:()=>http('/rest/v1/rpc/needs_setup',{}),
 async login(u,p){const j=await http('/auth/v1/token?grant_type=password',{email:mail(u),password:p});cloud.blocked=false;clear();sess(j);await sync()},
 async check(p){const em=cloud.me.em&&cloud.me.role==='admin'?cloud.me.em:cloud.me.u;try{const j=await http('/auth/v1/token?grant_type=password',{email:mail(em),password:p}).catch(e=>{if(e.status===400&&em!==cloud.me.u)return http('/auth/v1/token?grant_type=password',{email:mail(cloud.me.u),password:p});throw e});if(j.user.id!==cloud.me.id)return false;sess(j);return true}catch(e){if(e.status===400)return false;throw e}},
 async logout(){const a=S?.a;drop();if(a)(async()=>{try{const s=await(await navigator.serviceWorker?.getRegistration())?.pushManager?.getSubscription();if(s){await http('/rest/v1/rpc/ops_push_off',{p_endpoint:s.endpoint},a);await s.unsubscribe()}}catch(e){}http('/auth/v1/logout?scope=local',{},a).catch(()=>{})})()},
 forgot:u=>http('/rest/v1/rpc/request_password',{p_username:u}),
 mailCode:e=>http('/auth/v1/recover',{email:e}),
 async mailReset(e,code,p){const j=await http('/auth/v1/verify',{type:'recovery',email:e,token:code});await http('/auth/v1/user',{password:p},j.access_token,'PUT')},
 async assistant(b){try{return await http('/functions/v1/assistant',b,await token())}catch(e){if(/not_configured|limit/.test(e.message||e.code))e.code=/limit/.test(e.message||e.code)?'limit':'not_configured';throw e}},
 async user(b){const a=b.action==='setup'?null:await token();let r;try{r=await http('/functions/v1/users',b,a)}catch(e){
  // the login may have been ended in another window while this one still shows as signed in
  if(a&&e.status===403)try{await http('/auth/v1/user',undefined,a,'GET')}catch(x){if(x.status===401||x.status===403){drop();throw E('signedout')}}throw e}if(a)await sync();return r},
 clearRequest:async u=>{await rpc('clear_request',{p_username:u});await sync()},
 vault:async(s,v)=>{await rpc('set_vault',{p_salt:s,p_vk:v});await sync()},
 sum:p=>rpc('my_sum',{p:p??null}),
 ops:(n,a)=>rpc('ops_'+n,a),
 saveLead:(p,ev)=>write(async()=>{const r=await rpc('save_lead',{p,p_event:ev});cloud.leads=[r,...(cloud.leads||[]).filter(x=>x.id!==r.id)];return r}),
 delLead:id=>write(async()=>{await rpc('delete_lead',{p_id:id});cloud.leads=cloud.leads.filter(x=>x.id!==id)}),
 order:(id,rm)=>write(async()=>took(await rpc('make_order',{p_id:id,p_rm:rm||''}))),
 job:(id,a,st,o={})=>write(async()=>{await rpc('job_action',{p_id:id,p_act:a,p_st:st,...o});await sync()}),
  mat:(id,i,m)=>write(async()=>{await rpc('item_material',{p_id:id,p_i:i,p_m:m});await sync()}),
  matDel:(id,mid)=>write(async()=>{await rpc('item_material_del',{p_id:id,p_mid:mid});await sync()}),
  prod:(a,p)=>a==='job'||a==='stock'?rpc('prod',{p_act:a,p:p||{}}):write(async()=>{const r=await rpc('prod',{p_act:a,p:p||{}});await sync();return r}),
  hrx:(a,p)=>rpc('hrx',{p_act:a,p:p||{}}),
  remind:(a,p)=>rpc('remind',{p_act:a,p:p||{}}),news:(a,p)=>rpc('news',{p_act:a,p:p||{}}),msg:(a,p)=>rpc('msg',{p_act:a,p:p||{}}),hr:(a,p)=>rpc('hr',{p_act:a,p:p||{}}),att:(a,p)=>rpc('att',{p_act:a,p:p||{}}),
  item:(id,a,items,o={})=>write(async()=>{await rpc('item_action',{p_id:id,p_act:a,p_items:items,...o});await sync()}),
 start(){if(started)return;started=true;addEventListener('storage',e=>{if(e.key!==SK)return;let n=null;try{n=JSON.parse(e.newValue||'null')}catch(x){}if(n?.id!==S?.id)location.reload();else S=n});const go=()=>{if(S&&document.visibilityState==='visible')sync().catch(()=>{})};setInterval(go,15000);document.addEventListener('visibilitychange',go);addEventListener('online',go)}};
const downloads={save:async({filename,data})=>{if(!window.ArchstarApp)return webSave(filename,data);const b=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(data)});const e=window.ArchstarApp.savePdf(filename,b);if(e)throw new Error(e)}};
// Browser version: share sheet on phones, normal download elsewhere.
function webSave(name,data){const file=new File([data],name,{type:'application/pdf'});
 const link=()=>{const u=URL.createObjectURL(file),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)};
 if(!navigator.canShare?.({files:[file]}))return link();
 // Open the share sheet at once; if the tap is too old for the phone to allow it, show a button to tap.
 navigator.share({files:[file]}).catch(e=>{if(e.name!=='AbortError')ask()});
 function ask(){
 document.getElementById('pdfbar')?.remove();const bar=document.createElement('div');bar.id='pdfbar';
 bar.style.cssText='position:fixed;left:12px;right:12px;bottom:90px;z-index:999;display:flex;gap:8px';
 const s=document.createElement('button');s.className='p';s.style.flex='1';s.textContent='Send PDF (WhatsApp)';
 s.onclick=async()=>{try{await navigator.share({files:[file]});bar.remove()}catch(e){if(e.name!=='AbortError'){link();bar.remove()}}};
 const x=document.createElement('button');x.textContent='✕';x.onclick=()=>bar.remove();bar.append(s,x);document.body.append(bar)}}

window.claude={use:async n=>n==='db'?db:n==='downloads'?downloads:null};
}
