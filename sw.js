// يعمل التطبيق دون إنترنت بعد أول زيارة (غيّر رقم النسخة عند كل تحديث)
const C="sabha-v2",F=["./","index.html","css/style.css","manifest.webmanifest"].concat(["config","data","state","i18n","tasbih","beads","controls","content","views","prayer","more","nav"].map(n=>"js/"+n+".js"));
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
