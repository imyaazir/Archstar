// In-app assistant. It acts only through the same functions the signed-in user has; every change waits for Confirm.
{
let C,box=null,uid='',log=[],view=[],busy=false,ask=null,rec=null,saved=false,opened=false,lang='';
const e=s=>C.esc(s),SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const VOICE={'ml-IN':'മ','hi-IN':'हि','en-IN':'EN'},voice=()=>lang||({ml:'ml-IN',hi:'hi-IN'}[window.archLang?.()]||'en-IN');
const EX={ml:['ഇന്നത്തെ follow-up ആരൊക്കെ?','9876543210 lead Hot ആക്കൂ','നാളെ leave apply ചെയ്യണം','Quotation എങ്ങനെ ഉണ്ടാക്കാം? പഠിപ്പിച്ചു തരൂ'],
 hi:['आज किनका follow-up है?','9876543210 lead को Hot करें','कल की leave apply करनी है','Quotation कैसे बनाते हैं? सिखाइए'],
 en:['Who needs a follow-up today?','Mark lead 9876543210 as Hot','Apply leave for tomorrow','Teach me how to make a quotation']};
const reset=()=>{log=[];view=[];ask?.(false);ask=null;busy=false};
const push=(who,text,extra)=>{view.push({who,text,...extra});paint()};
function paint(){if(!box)return;const L=box.querySelector('.ailog');
 L.innerHTML=(view.length?'':`<p class="dim">Ask me anything about the app, or tell me what to do. For example:</p>${(EX[window.archLang?.()]||EX.en).map(t=>`<button class="aiex" data-aiex="${e(t)}">${e(t)}</button>`).join('')}`)
 +view.map((m,i)=>m.who==='ask'?`<div class="aicard"><b>${e(m.title)}</b>${m.lines.map(l=>`<span>${e(l)}</span>`).join('')}${m.done==null?'<div class="row"><button class="p" data-aiok="1">✅ Confirm</button><button data-aino="1">✖ Cancel</button></div>':`<small>${m.done?'Confirmed':'Cancelled'}</small>`}</div>`
   :m.who==='open'?`<button class="p" data-aiopen="1">Open the quotation and check ›</button>`:`<div class="mbub ${m.who==='me'?'mine':''}">${e(m.text)}</div>`).join('')+(busy&&!ask?'<p class="aiwait"><i></i><i></i><i></i></p>':'');
 L.scrollTop=L.scrollHeight}
const confirmCard=(title,lines)=>new Promise(res=>{const m={who:'ask',title,lines};ask=ok=>{m.done=ok;ask=null;paint();res(ok)};view.push(m);paint()});
async function run(t){const T=C.tools[t.name];if(!T)return{error:'unknown tool'};
 try{const plan=T.plan?await T.plan(t.input):null;if(plan?.error)return plan;
  if(plan?.title&&!await confirmCard(plan.title,plan.lines))return{cancelled:'The user pressed Cancel. Nothing was changed.'};
  const out=await T.run(t.input,plan);if(out?.done)saved=true;if(out?.opened)opened=true;return out}catch(x){return{error:x.code==='offline'?'No internet.':'Could not do that. It may not be allowed for this user.'}}}
async function send(text){if(busy||!text.trim())return;const id=uid;busy=true;saved=opened=false;const mark=log.length;log.push({role:'user',content:text.trim()});push('me',text.trim());
 try{for(let step=0;step<8;step++){const r=await C.chat({messages:log,context:C.context()});if(id!==uid)return;
   if(r.stop_reason==='refusal'){push('ai','Sorry, I cannot help with that.');log.length=mark;break}
   log.push({role:'assistant',content:r.content});
   const said=r.content.filter(b=>b.type==='text').map(b=>b.text).join('\n').trim();if(said)push('ai',said);
   const uses=r.content.filter(b=>b.type==='tool_use');if(!uses.length)break;
   const results=[];for(const u of uses){const out=await run(u);if(id!==uid)return;results.push({type:'tool_result',tool_use_id:u.id,content:JSON.stringify(out),...(out?.error?{is_error:true}:{})});paint()}
   log.push({role:'user',content:results})}}
 catch(x){log.length=mark;if(saved)push('ai','The confirmed change was saved, but the reply did not arrive.');push('ai',x.code==='not_configured'?'Assistant is not set up yet. The Admin has to add the AI key.':x.code==='limit'?'Today’s assistant limit is reached. Try again tomorrow.':'Could not reach the assistant. Check the internet and try again.')}
 // keep the conversation short: drop the oldest turns, starting again at a typed message
 while(log.length>24){const i=log.findIndex((m,k)=>k>0&&m.role==='user'&&typeof m.content==='string');if(i<0)break;log.splice(0,i)}
 if(opened)view.push({who:'open'});
 busy=false;paint()}
function mic(b){if(rec){rec.stop();return}const inp=box.querySelector('#ai-in');rec=new SR();rec.lang=voice();rec.interimResults=true;
 rec.onresult=ev=>{inp.value=[...ev.results].map(r=>r[0].transcript).join('')};
 rec.onerror=()=>push('ai','Mic did not work here. Tap the text box and use the 🎤 on your keyboard.');
 rec.onend=()=>{rec=null;b.classList.remove('on')};b.classList.add('on');try{rec.start()}catch(x){rec=null;b.classList.remove('on')}}
function close(){rec?.stop();box?.remove();box=null}
function open(){if(box)return;const id=C.me();if(!id)return;if(id!==uid){reset();uid=id}
 box=document.createElement('div');box.className='amod mmod aimod';box.innerHTML=`<div class="abox"><div class="mhead"><h2>✨ Assistant</h2><div class="row" style="margin:0"><button data-ainew="1">New chat</button><button data-aix="1">Close</button></div></div><div class="ailog"></div><form class="aibar">${SR?`<button type="button" data-ailang="1" data-noi18n aria-label="Speaking language">${VOICE[voice()]}</button><button type="button" data-aimic="1" aria-label="Speak">🎤</button>`:''}<input id="ai-in" autocomplete="off" placeholder="Type or speak…" enterkeyhint="send"><button class="p" aria-label="Send">➤</button></form><small class="dim">AI can make mistakes. Check before you confirm.</small></div>`;
 document.body.append(box);paint();
 box.querySelector('form').addEventListener('submit',ev=>{ev.preventDefault();const i=box.querySelector('#ai-in'),w=i.value.trim().toLowerCase().replace(/[.!]/g,'');
  // a waiting card can also be answered by voice or typing
  if(ask){if(/^(yes|ok|okay|confirm|ശരി|അതെ|ഓക്കെ|ചെയ്തോ)$/.test(w)){i.value='';ask(true)}else if(/^(no|cancel|വേണ്ട|അല്ല)$/.test(w)){i.value='';ask(false)}return}
  if(busy)return;const t=i.value;i.value='';send(t)});
 box.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.aix){ask?.(false);return close()}
  if(d.ainew){if(busy&&!ask)return;reset();return paint()}
  if(d.aiex)return send(d.aiex);
  if(d.aiok)return ask?.(true);if(d.aino)return ask?.(false);
  if(d.aiopen){close();return C.openDraft()}
  if(d.ailang){const k=Object.keys(VOICE);lang=k[(k.indexOf(voice())+1)%k.length];b.textContent=VOICE[lang];rec?.stop();return}
  if(d.aimic)return mic(b)})}
document.addEventListener('click',ev=>{if(ev.target.closest('[data-ai]')){ev.preventDefault();open()}});
function draw(){const id=C.me();if(!id){close();reset();uid=''}
 let f=document.getElementById('aifab');if(!id)return f?.remove();if(!f){f=document.createElement('button');f.id='aifab';f.dataset.ai='1';f.setAttribute('aria-label','Assistant');f.textContent='✨';document.body.append(f)}}
window.AI={init(ctx){C=ctx;setInterval(draw,2000);draw()}};
}
