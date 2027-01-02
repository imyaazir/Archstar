// Phone notifications only; the app itself is not cached here
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
 e.waitUntil(self.registration.showNotification(d.title||'ARCHSTAR',{body:d.body||'',tag:d.tag,icon:'icon.png',data:d.url||'./'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL(e.notification.data||'./',self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(c=>c.url.startsWith(self.registration.scope));return w?w.focus().then(f=>f.navigate?f.navigate(url).catch(()=>{}):f):clients.openWindow(url)}))});
