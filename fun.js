// Friendlier touches: clearer messages, helpful empty screens, a little bounce on taps.
(()=>{
const $=i=>document.getElementById(i);
const css=document.createElement('style');css.textContent=`
button,.nav a,nav a,#tiles a,#tiles button{transition:transform .16s cubic-bezier(.3,1.6,.5,1)}
button:active,nav a:active,#tiles a:active{transform:scale(.94)}
#msg{animation:pop .35s cubic-bezier(.3,1.6,.5,1)}@keyframes pop{from{transform:translateY(-14px);opacity:0}}
#msg.good{background:#137a4b!important;color:#fff!important}#msg.good *{color:#fff!important}
#msg>:first-child::before{content:"ℹ️  "}#msg.good>:first-child::before{content:"✅  "}
p.mt{text-align:center;padding:22px 14px 6px;font-size:15px}p.mt::before{content:attr(data-e);display:block;font-size:44px;margin-bottom:8px;animation:float 2.6s ease-in-out infinite}
@keyframes float{50%{transform:translateY(-7px)}}
.mtb{display:block;margin:10px auto 16px}
@media (prefers-reduced-motion:reduce){#msg,p.mt::before{animation:none}}`;document.head.append(css);
const EMPTY={'No leads yet.':['🎯','Add your first lead','crm'],'No orders here now.':['🏭','See quotations','saved'],'No quotations':['📄','Make a quotation','new'],'No one added yet.':['👥'],'No updates yet.':['📝'],'No requests.':['🎉']};
function tidy(){for(const p of document.querySelectorAll('p.dim:not(.mt)')){const e=EMPTY[p.textContent.trim()];if(!e)continue;p.classList.add('mt');p.dataset.e=e[0];if(e[2]&&e[2]!=='crm'){const b=document.createElement('button');b.type='button';b.className='p mtb';b.textContent=e[1];b.onclick=()=>location.hash=e[2];p.after(b)}}
 const m=$('msg');if(m&&!m.hidden){const good=/saved|added|sent|approved|ready|updated|done/i.test(m.textContent)&&!/not|ആയില്ല/i.test(m.textContent);if(m.classList.contains('good')!==good)m.classList.toggle('good',good)}}
document.addEventListener('click',e=>{if(e.target.closest('button,nav a'))navigator.vibrate?.(8)});
let t=0;new MutationObserver(()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;tidy()})}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});tidy();
})();
