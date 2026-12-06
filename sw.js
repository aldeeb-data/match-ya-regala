/* عامل الخدمة لنسخة 3D.
   مخزنان: مخزن الصفحة (يتغيّر مع كل بناء)، ومخزن الملفات الثقيلة — المجسمات والأصوات — وهو ثابت بين الإصدارات
   حتى لا يُعاد تنزيلها مع كل تحديث. الصفحة تُفتح فورًا من المخزن ثم تُحدَّث في الخلفية. */
const C='myr-71f0121bb6',A='myra-1',F=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","models/a_idle.glb","models/a_moves.glb","models/a_wave.glb","models/adel.glb","models/beige.glb","models/beret.glb","models/fb1.glb","models/fb10.glb","models/fb2.glb","models/fb3.glb","models/fb4.glb","models/fb5.glb","models/fb6.glb","models/fb7.glb","models/fb8.glb","models/fb9.glb","models/karim.glb","models/remy.glb","sfx/crowd.mp3","sfx/roar.mp3","voice/a1.mp3","voice/a2.mp3","voice/a3.mp3","voice/c1.mp3","voice/c2.mp3","voice/c3.mp3","voice/c4.mp3","voice/d1.mp3","voice/e1.mp3","voice/f1.mp3","voice/f2.mp3","voice/g1.mp3","voice/g10.mp3","voice/g2.mp3","voice/g3.mp3","voice/g4.mp3","voice/g5.mp3","voice/g6.mp3","voice/g7.mp3","voice/g8.mp3","voice/g9.mp3","voice/h1.mp3","voice/h2.mp3","voice/k1.mp3","voice/l1.mp3","voice/m1.mp3","voice/m2.mp3","voice/m3.mp3","voice/m4.mp3","voice/n1.mp3","voice/n2.mp3","voice/nm_basel.mp3","voice/nm_eyad.mp3","voice/nm_moaz.mp3","voice/nm_tala.mp3","voice/o1.mp3","voice/p1.mp3","voice/p2.mp3","voice/pg1.mp3","voice/pk1.mp3","voice/pm1.mp3","voice/ps1.mp3","voice/r1.mp3","voice/s1.mp3","voice/s2.mp3","voice/s3.mp3","voice/t1.mp3","voice/t2.mp3","voice/t3.mp3","voice/v1.mp3","voice/v2.mp3","voice/v3.mp3","voice/v4.mp3","voice/w1.mp3","voice/x1.mp3","voice/x2.mp3","voice/x3.mp3"];
const isA=p=>/\/(models|voice|sfx|icons|intro)\/[^/]+$/.test(p);
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.slice(0,3))));});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys(),a=await caches.open(A);
  for(const k of ks){if(k.startsWith('myr-')&&k!==C){try{const o=await caches.open(k);for(const r of await o.keys()){if(isA(new URL(r.url).pathname)&&!(await a.match(r))){const x=await o.match(r);if(x)await a.put(r,x);}}}catch(_){}await caches.delete(k);}
    else if(k.startsWith('myra-')&&k!==A)await caches.delete(k);}
  await self.clients.claim();})());});
self.addEventListener('message',e=>{if(e.data==='warm')e.waitUntil((async()=>{const a=await caches.open(A),c=await caches.open(C);for(const f of F.slice(3)){try{const u=new URL(f,self.registration.scope),t=isA(u.pathname)?a:c;if(!(await t.match(u.href)))await t.add(u.href);}catch(_){}}})());});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;const p=u.pathname;
  if(p.endsWith('offers.json')||p.endsWith('sw.js')){e.respondWith(fetch(r,{cache:'no-store'}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||new Response('[]',{headers:{'Content-Type':'application/json'}}))));return;}
  if(p.endsWith('/')||p.endsWith('index.html')){const key=new URL('./',self.registration.scope).href;
    e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);
      const net=fetch(r.url.split('?')[0],{cache:'no-store'}).then(async x=>{if(x.ok){const sig=q=>q?(q.headers.get('etag')||'')+'|'+(q.headers.get('content-length')||''):'';const ch=old&&sig(old)!==sig(x);await c.put(key,x.clone());
          if(ch){const cs=await self.clients.matchAll({type:'window'});for(const k of cs)k.postMessage({t:'update'});}}return x;});
      if(old){e.waitUntil(net.catch(()=>{}));return old;}return net.catch(()=>caches.match('index.html',{ignoreSearch:true}));})());return;}
  const name=isA(p)?A:C;
  e.respondWith(caches.open(name).then(c=>c.match(r,isA(p)?{}:{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{if(x.ok&&x.status===200)c.put(r,x.clone());return x;}))));});
