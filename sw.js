/* پورگلد — باز شدن بدون اینترنت. این فایل باید کنار index.html روی همان میزبان باشد. */
var CACHE='pourgold-v1';
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){return c.add(new Request('./',{cache:'reload'})).catch(function(){})}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin!==location.origin)return; /* سوپابیس، قیمت آنلاین و فونت‌ها دست‌نخورده می‌مانند */
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(function(res){
      if(res&&res.ok){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(r,cp)})}
      return res;
    }).catch(function(){
      return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('./')});
    }));
    return;
  }
  e.respondWith(caches.match(r).then(function(m){
    var f=fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(r,cp)})}return res}).catch(function(){return m});
    return m||f;
  }));
});
