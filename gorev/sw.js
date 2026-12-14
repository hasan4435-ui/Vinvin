/* Çevrimdışı çalışma: ilk açılışta her şey telefona kaydedilir; internet gelince yeni sürüm kendiliğinden iner. */
const NAME='gorev',VER='9b4d52000c7d',CACHE=NAME+'-'+VER;
const FILES=["./", "app.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "ikon-192.png", "ikon-512.png", "ikon-m-192.png", "ikon-m-512.png"];
const CORE=/\.(html|js|css|webmanifest)$|\/$/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{const c=await caches.open(CACHE);
  const old=(await caches.keys()).filter(k=>k.startsWith(NAME+'-')&&k!==CACHE);
  for(let i=0;i<FILES.length;i+=8){await Promise.all(FILES.slice(i,i+8).map(async u=>{
    if(await c.match(u))return;
    for(const k of old){const r=await (await caches.open(k)).match(u);if(r&&!CORE.test(new URL(u,self.registration.scope).pathname)){await c.put(u,r);return}}
    try{const r=await fetch(u,{cache:'no-cache'});if(r.ok)await c.put(u,r)}catch(err){}}))}})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(NAME+'-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
async function partial(res,range){const b=await res.blob(),m=/bytes=(\d*)-(\d*)/.exec(range)||[],size=b.size;let st=m[1]?+m[1]:0,en=m[2]?+m[2]:size-1;if(!m[1]&&m[2]){st=size-+m[2];en=size-1}en=Math.min(en,size-1);
  return new Response(b.slice(st,en+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':res.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${st}-${en}/${size}`,'Content-Length':String(en-st+1),'Accept-Ranges':'bytes'}})}
async function fromCache(req){const c=await caches.open(CACHE);return (await c.match(req,{ignoreSearch:true}))||(await caches.match(req,{ignoreSearch:true}))}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);
  if(/goatcounter|gc\.zgo\.at/.test(u.host))return;
  const fonts=/fonts\.(googleapis|gstatic)\.com/.test(u.host);
  if(u.origin!==location.origin&&!fonts)return;
  if(!fonts&&(req.mode==='navigate'||CORE.test(u.pathname))){
    /* uygulama dosyaları: önce internet (güncel sürüm), internet yoksa telefondaki kopya */
    e.respondWith((async()=>{try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),4000);const r=await fetch(req,{signal:ctl.signal,cache:'no-cache'});clearTimeout(t);
      if(r.ok){const c=await caches.open(CACHE);c.put(req,r.clone())}return r}catch(err){const r=await fromCache(req);if(r)return r;if(req.mode==='navigate'){const i=await fromCache('./');if(i)return i}throw err}})());return}
  /* ses, resim, yazı tipi: önce telefondaki kopya */
  const range=req.headers.get('range');
  e.respondWith((async()=>{const hit=await fromCache(req);if(hit){if(range)return partial(hit,range);return hit}try{if(range){const full=await fetch(req.url);if(full.ok){const c=await caches.open(CACHE);await c.put(req.url,full.clone());return partial(full,range)}}const r=await fetch(req);if(r.ok||r.type==='opaque'){const c=await caches.open(CACHE);c.put(req,r.clone())}return r}catch(err){return new Response('',{status:504})}})())});
