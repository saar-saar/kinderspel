/* Offline spelen: bewaart alle spellen op het toestel.
   De eerste keer (met internet) wordt alles opgehaald. Met internet krijg je altijd de nieuwste pagina's; zonder internet de bewaarde.
   Verhoog VERSIE als er bestanden bijkomen of weggaan.
   Geluid (audio/) staat in een eigen geheugen en wordt per spel opgehaald zodra het spel opent. */
const VERSIE="spel-v57";
const BESTANDEN=["./","index.html","avontuur.html","kleurplaat.html","klok.html","koken.html","lezen.html","natuur.html","ruimte.html","gevoel.html","sommen.html","vogels.html",
  "spelers.js","ouders.js","voortgang.js","clips-nl.js","manifest.webmanifest","icon-192.png","icon-512.png"];

self.addEventListener("install",e=>{
  e.waitUntil(caches.open(VERSIE).then(c=>Promise.all(BESTANDEN.map(f=>c.add(new Request(f,{cache:"reload"})).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSIE&&k!=="lettertypes"&&k!=="geluid").map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
// Een audiospeler vraagt vaak een stukje van een bestand (Range). Safari wil dan ook echt een stukje terug (206),
// en een stukje kun je niet bewaren. Daarom halen en bewaren we altijd het hele bestand, en knippen we er hier het stukje uit.
async function geluid(req){
  const c=await caches.open("geluid");
  let r=await c.match(req.url,{ignoreVary:true});
  if(!r){
    r=await fetch(req.url); if(r.status!==200) return r;
    c.put(req.url,r.clone()).catch(()=>{});
  }
  const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range")||"");
  if(!m||(!m[1]&&!m[2])) return r;
  const b=await r.blob(), n=b.size;
  const van=m[1]?+m[1]:Math.max(0,n-m[2]), tot=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;
  if(van>tot) return new Response(null,{status:416,headers:{"Content-Range":`bytes */${n}`}});
  return new Response(b.slice(van,tot+1),{status:206,headers:{"Content-Type":r.headers.get("Content-Type")||"audio/mpeg",
    "Content-Range":`bytes ${van}-${tot}/${n}`,"Content-Length":String(tot-van+1),"Accept-Ranges":"bytes"}});
}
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
    e.respondWith(geluid(req));
    return;
  }
  // pagina's en scripts: eerst het internet, zodat je altijd de nieuwste versie krijgt (ze zijn klein).
  // Lukt dat niet binnen 4 seconden, of is er geen internet, dan de bewaarde versie.
  e.respondWith(caches.open(VERSIE).then(c=>{
    // geeft de website een foutmelding (storing), dan liever de bewaarde versie
    const net=fetch(req,{cache:"no-cache"}).then(n=>{ if(n.ok){ c.put(req,n.clone()); return n } return c.match(req,{ignoreSearch:true}).then(r=>r||n) });
    const bewaard=()=>c.match(req,{ignoreSearch:true}).then(r=>r||(req.mode==="navigate"?c.match("index.html"):undefined));
    const traag=new Promise(r=>setTimeout(r,4000)).then(bewaard);
    return Promise.race([net.catch(bewaard),traag.then(r=>r||net)]).then(r=>r||net).catch(()=>bewaard());
  }));
});
