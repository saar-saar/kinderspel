/* Offline spelen: bewaart alle spellen op het toestel.
   De eerste keer (met internet) wordt alles opgehaald. Daarna komt alles uit het geheugen,
   en wordt op de achtergrond gekeken of er een nieuwere versie is (die zie je de volgende keer).
   Verhoog VERSIE als er bestanden bijkomen of weggaan.
   Geluid (audio/) staat in een eigen geheugen en wordt per spel opgehaald zodra het spel opent. */
const VERSIE="spel-v40";
const BESTANDEN=["./","index.html","kleurplaat.html","klok.html","koken.html","lezen.html","natuur.html","ruimte.html","sommen.html","vogels.html",
  "spelers.js","ouders.js","voortgang.js","clips-nl.js","manifest.webmanifest","icon-192.png","icon-512.png"];

self.addEventListener("install",e=>{
  e.waitUntil(caches.open(VERSIE).then(c=>Promise.all(BESTANDEN.map(f=>c.add(new Request(f,{cache:"reload"})).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSIE&&k!=="lettertypes"&&k!=="geluid").map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const req=e.request; if(req.method!=="GET") return;
  const url=new URL(req.url);
  // lettertypes van Google: bewaren zodra ze één keer zijn opgehaald
  if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.open("lettertypes").then(c=>c.match(req).then(r=>r||fetch(req).then(n=>{ c.put(req,n.clone()); return n }).catch(()=>r))));
    return;
  }
  if(url.origin!==location.origin) return;
  // stemfragmenten: de naam is een vingerafdruk van de inhoud, dus een bewaard bestand is nooit verouderd.
  // Apart geheugen dat bij een nieuwe versie blijft staan, zodat niet alles opnieuw hoeft.
  if(/\/audio\/.+\.mp3$/.test(url.pathname)){
    e.respondWith(caches.open("geluid").then(c=>c.match(req).then(r=>r||fetch(req).then(n=>{ if(n&&n.ok) c.put(req,n.clone()); return n }))));
    return;
  }
  // eerst uit het geheugen (snel en offline), ondertussen de nieuwste versie ophalen voor de volgende keer
  e.respondWith(caches.open(VERSIE).then(c=>c.match(req,{ignoreSearch:true}).then(oud=>{
    const nieuw=fetch(req).then(n=>{ if(n&&n.ok) c.put(req,n.clone()); return n }).catch(()=>oud);
    if(oud){ e.waitUntil(nieuw.catch(()=>{})); return oud }
    return nieuw.then(n=>n||(req.mode==="navigate"?c.match("index.html"):n));
  })));
});
