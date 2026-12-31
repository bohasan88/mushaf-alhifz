// ملفات التطبيق تنحفظ مع كل إصدار، والخطوط والتفاسير تنحفظ بعد أول فتح. التلاوات يحفظها app.js بنفسه
const V='app-a55b742c',DATA='data-1',CORE=["./", "manifest.json", "icon-192.png?v=2", "naskh.ttf", "hafs.ttf", "fonts/bsml.woff2", "auto.js?v=760d565f", "quran.js?v=84256c91", "pages.js?v=f1281a9d", "times.js?v=66edea39", "voice.js?v=9d0cd4a1", "app.js?v=9425bebb"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(async u=>{for(let k=0;;k++)try{const x=await fetch(new Request(u,{cache:'reload'}));if(!x.ok)throw Error(u+' '+x.status);return await c.put(u,x)}catch(e){if(k>3)throw e;await new Promise(r=>setTimeout(r,1500))}}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k.startsWith('app-')&&k!==V).map(async k=>{const q=await(await caches.open(k)).keys();if(q.some(r=>r.url.startsWith(registration.scope)))await caches.delete(k)}))).then(()=>self.clients.claim())));
// نفتح من الجهاز مباشرة، والتحديث يوصل مع إصدار جديد من هذا الملف
// تطبيقات ثانية على نفس العنوان: ما نمسح إلا ملفاتنا، وإذا انمسحت ملفاتنا نرجّعها
const page=async r=>{const c=await caches.open(V),m=await c.match('./');if(m)return m;const x=await fetch(r);if(x.ok)c.put('./',x.clone()).then(()=>Promise.all(CORE.map(async u=>await c.match(u)||c.add(u)))).catch(()=>{});return x};
const file=async(r,n)=>{const m=await caches.match(r);if(m)return m;const x=await fetch(r);if(x.status===200)(await caches.open(n)).put(r,x.clone()).catch(()=>{});return x};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/audio/'))return;
 if(r.mode==='navigate')return e.respondWith(page(r));e.respondWith(file(r,/\/(fonts|tafsir)\//.test(u.pathname)?DATA:V))});
