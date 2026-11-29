/* Speeltijd voor ouders: een timer met code. Is de tijd om, dan verschijnt er een slot op het startscherm.
   Dit bestand wordt door elke spelpagina geladen, zodat de timer in alle spellen doorloopt. */
(function(){
"use strict";
var CODE="9999", KEY="ouders:eind", THUIS=!!document.getElementById("hKleuren");
var geheugen=null, opslagOk=true, gewaarschuwd=false, laag=null;

function lees(){ try{ var v=localStorage.getItem(KEY); return v?+v:null; }catch(e){ opslagOk=false; return geheugen; } }
function schrijf(v){ geheugen=v; try{ if(v) localStorage.setItem(KEY,String(v)); else localStorage.removeItem(KEY); }catch(e){ opslagOk=false; } }
function rest(){ var e=lees(); return e?e-Date.now():null; }   // null = geen timer

var css=document.createElement("style");
css.textContent=
".ou-laag{position:fixed;inset:0;z-index:9999;background:#2B1B5A;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;text-align:center;font-family:'Baloo 2','Fredoka',system-ui,sans-serif;-webkit-user-select:none;user-select:none;touch-action:manipulation}"+
".ou-laag *{box-sizing:border-box}"+
".ou-laag h2{margin:0;font-size:30px;line-height:1.1;font-weight:800}"+
".ou-laag p{margin:0;font-size:18px;line-height:1.3;opacity:.9;max-width:30ch}"+
".ou-slot{font-size:110px;line-height:1}"+
".ou-knop{font:inherit;font-weight:800;font-size:20px;color:#2B1B5A;background:#FFF8E1;border:0;border-radius:18px;padding:12px 18px;cursor:pointer;box-shadow:0 5px 0 rgba(0,0,0,.35)}"+
".ou-knop:active{transform:translateY(4px);box-shadow:0 1px 0 rgba(0,0,0,.35)}"+
".ou-knop:focus-visible{outline:3px solid #FFD23F;outline-offset:3px}"+
".ou-knop.klein{font-size:15px;padding:8px 14px;background:transparent;color:#fff;box-shadow:inset 0 0 0 2px rgba(255,255,255,.5)}"+
".ou-knop.aan{background:#FFD23F}"+
".ou-stip{display:flex;gap:12px}.ou-stip i{width:18px;height:18px;border-radius:50%;border:3px solid #fff}.ou-stip i.vol{background:#FFD23F;border-color:#FFD23F}"+
".ou-stip.fout{animation:ou-schud .4s}"+
"@keyframes ou-schud{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}"+
".ou-toets{display:grid;grid-template-columns:repeat(3,64px);gap:10px}.ou-toets .ou-knop{padding:0;height:56px;font-size:24px}"+
".ou-tijd{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:min(100%,320px)}.ou-tijd .ou-knop{padding:14px 4px;font-size:18px;white-space:nowrap}"+
".ou-toast{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9998;background:#2B1B5A;color:#fff;font-family:'Baloo 2','Fredoka',system-ui,sans-serif;font-weight:800;font-size:20px;padding:10px 20px;border-radius:999px;box-shadow:0 4px 0 rgba(0,0,0,.25);pointer-events:none}";
document.head.appendChild(css);

function el(tag,cls,html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }
function knop(cls,html,fn){ var b=el("button","ou-knop"+(cls?" "+cls:""),html); b.type="button"; b.addEventListener("click",fn); return b; }
function sluit(){ if(laag){ laag.remove(); laag=null; } }
function toon(inhoud){ sluit(); laag=el("div","ou-laag"); laag.setAttribute("role","dialog"); inhoud.forEach(function(x){ laag.appendChild(x); }); document.body.appendChild(laag); }
function minuten(ms){ return Math.max(1,Math.ceil(ms/60000)); }

/* ---------- code invoeren ---------- */
function vraagCode(naGoed,naAnnuleer){
  var invoer="", stip=el("div","ou-stip","<i></i><i></i><i></i><i></i>"), toets=el("div","ou-toets");
  function teken(){ [].forEach.call(stip.children,function(s,i){ s.className=i<invoer.length?"vol":""; }); }
  function druk(c){
    if(invoer.length>=4) return;
    invoer+=c; teken();
    if(invoer.length===4){
      if(invoer===CODE) setTimeout(naGoed,120);
      else setTimeout(function(){ invoer=""; teken(); stip.classList.remove("fout"); void stip.offsetWidth; stip.classList.add("fout"); },200);
    }
  }
  ["1","2","3","4","5","6","7","8","9"].forEach(function(c){ toets.appendChild(knop("",c,function(){ druk(c); })); });
  toets.appendChild(knop("klein","Terug",function(){ naAnnuleer(); }));
  toets.appendChild(knop("","0",function(){ druk("0"); }));
  toets.appendChild(knop("klein","Wis",function(){ invoer=invoer.slice(0,-1); teken(); }));
  toon([el("h2","","Voor ouders"),el("p","","Vul de code in."),stip,toets]);
}

/* ---------- timer instellen ---------- */
function instellen(){
  var r=rest(), status=el("p","", r===null?"Er loopt nu geen timer.":r>0?"Er is nog "+minuten(r)+" min speeltijd.":"De speeltijd is om."), tijd=el("div","ou-tijd");
  [5,10,15,20,25,30].forEach(function(m){ tijd.appendChild(knop("",m+" min",function(){ schrijf(Date.now()+m*60000); gewaarschuwd=false; sluit(); werkBij(); })); });
  toon([el("h2","","Speeltijd"),status,el("p","","Kies hoe lang er nog gespeeld mag worden. Daarna komt er een slot."),tijd,
    knop("klein","Timer uit",function(){ schrijf(null); sluit(); werkBij(); }),
    knop("klein","Sluiten",function(){ sluit(); werkBij(); })]);
}

/* ---------- het slot ---------- */
function slot(){
  if(laag&&laag.dataset.slot) return;
  toon([el("div","ou-slot","\uD83D\uDD12"),el("h2","","De speeltijd is om!"),el("p","","Goed gespeeld. Tot de volgende keer!"),
    knop("klein","Ouders",function(){ vraagCode(instellen,slot); })]);
  laag.dataset.slot="1";
}

/* ---------- elke seconde kijken ---------- */
function werkBij(){
  var r=rest();
  [].forEach.call(document.querySelectorAll("[data-ouders-rest]"),function(e){ e.textContent=r!==null&&r>0?" \u00B7 nog "+minuten(r)+" min":""; });
  if(r===null) { if(laag&&laag.dataset.slot) sluit(); return; }
  if(r<=0){
    // de spellen zelf stoppen door terug te gaan naar het startscherm; daar staat het slot
    if(!THUIS&&opslagOk){ location.href="index.html"; return; }
    if(!laag) slot();
    return;
  }
  if(r<=60000&&!gewaarschuwd&&!laag){
    gewaarschuwd=true; var t=el("div","ou-toast","\u23F0 Nog 1 minuutje!"); document.body.appendChild(t); setTimeout(function(){ t.remove(); },6000);
  }
}
window.Ouders={ open:function(){ vraagCode(instellen,function(){ sluit(); werkBij(); }); } };
werkBij(); setInterval(werkBij,1000);
document.addEventListener("visibilitychange",werkBij);
})();
