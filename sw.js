const CACHE="vitesengo-iphone-v4";
const ASSETS=["./","index.html","manifest.webmanifest","apple-touch-icon.png","icon-192.png","icon-512.png","assets/logo.png","assets/nav.html","assets/acilis.mp4","assets/acilis-poster.jpg","assets/header-logo.png","assets/icons/acil.png","assets/icons/ayarlar.png","assets/icons/bakim.png","assets/icons/benzinlik.png","assets/icons/evis.png","assets/icons/guncelleme.png","assets/icons/haberler.png","assets/icons/harita.png","assets/icons/hastane.png","assets/icons/hava.png","assets/icons/hizim.png","assets/icons/konum.png","assets/icons/kule.png","assets/icons/mola.png","assets/icons/navigasyon.png","assets/icons/otel.png","assets/icons/park.png","assets/icons/parkhatirlat.png","assets/icons/pusula.png","assets/icons/radar.png","assets/icons/radyo.png","assets/icons/ses.png","assets/icons/sesli.png","assets/icons/spotify.png","assets/icons/takvim.png","assets/icons/telefon.png","assets/icons/temalar.png","assets/icons/trafik.png","assets/icons/tv.png","assets/icons/whatsapp.png","assets/icons/yakit.png","assets/icons/yolculuk.png","assets/icons/youtube.png","assets/theme-istanbul.jpg","assets/theme-hollanda.jpg","assets/theme-kapadokya.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const url=new URL(e.request.url);
 if(url.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
