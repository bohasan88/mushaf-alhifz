// ملفات التطبيق تنحفظ مع كل إصدار، والخطوط والتفاسير تنحفظ بعد أول فتح. التلاوات يحفظها app.js بنفسه
const V='app-ec25966f',DATA='data-1',CORE=["./", "manifest.json", "icon-192.png?v=2", "naskh.ttf", "hafs.ttf", "fonts/bsml.woff2", "quran.js?v=84256c91", "pages.js?v=f1281a9d", "times.js?v=66edea39", "voice.js?v=3539ec59", "app.js?v=1bf0d927"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k.startsWith('app-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const page=async r=>{const c=await caches.open(V);try{const x=await fetch(r,{cache:'no-cache',signal:AbortSignal.timeout(5000)});if(x.ok)return x}catch{}return await c.match('./')||Response.error()};
const file=async(r,n)=>{const m=await caches.match(r);if(m)return m;const x=await fetch(r);if(x.status===200)(await caches.open(n)).put(r,x.clone()).catch(()=>{});return x};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/audio/'))return;
 if(r.mode==='navigate')return e.respondWith(page(r));e.respondWith(file(r,/\/(fonts|tafsir)\//.test(u.pathname)?DATA:V))});
