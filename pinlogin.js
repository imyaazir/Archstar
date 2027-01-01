// Log in with Staff ID and PIN, for staff who have no user ID
(()=>{
const $=i=>document.getElementById(i),card=$('lgc'),box=$('pid'),open=$('pid-open');
let busy=false;
const say=m=>{const p=$('pid-msg');if(p){p.textContent=m||'';p.hidden=!m}};
function show(on){box.hidden=!on;for(const e of card.children)if(e!==box)e.style.display=on?'none':'';
 box.innerHTML=on?`<h2>Staff login</h2><form id="pid-f" class="g"><label class="f">Staff ID<input id="pid-code" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><label class="f">PIN<input id="pid-pin" type="password" inputmode="numeric" autocomplete="off"></label><p class="warn f" id="pid-msg" role="alert" style="margin:0" hidden></p><button class="p f" id="pid-go">Login</button><button type="button" class="f" id="pid-back">Back</button></form>`:'';
 if(!on)return;
 $('pid-back').onclick=()=>show(false);
 $('pid-f').onsubmit=async ev=>{ev.preventDefault();if(busy)return;const code=$('pid-code').value.trim(),pin=$('pid-pin').value;
  if(!code||!pin)return say('Enter your Staff ID and PIN.');
  busy=true;$('pid-go').disabled=true;say('');
  try{location.hash='home';await window.cloud.staffLogin(code,pin);show(false)}
  catch(e){say(e.message==='offline'||e.code==='offline'?'No internet. Try again.':/Wrong|user ID|stopped/.test(e.message||e.code||'')?(e.message||e.code):'Could not log in. Try again.');const i=$('pid-pin');if(i)i.value=''}
  finally{busy=false;const b=$('pid-go');if(b)b.disabled=false}}}
open.onclick=()=>show(true);
})();
