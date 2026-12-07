/* Stil oefenen: onthoudt per kind welke sommen en woorden nog lastig zijn,
   zodat die af en toe terugkomen. Geen punten, geen meldingen: het kind merkt er niets van.
   Alles blijft op dit toestel (localStorage), net als de spelers. Gebruikt window.Spelers. */
(function(){
"use strict";
var KEY="voortgang:v1";
var RUST=3*60*1000; // een lastige som of woord komt pas na een paar minuten terug, niet meteen weer
var geheugen=null;
function lees(){ if(geheugen) return geheugen; try{ geheugen=JSON.parse(localStorage.getItem(KEY)||"{}")||{} }catch(e){ geheugen={} } return geheugen }
function bewaar(){ try{ localStorage.setItem(KEY,JSON.stringify(geheugen)) }catch(e){} }
function kind(id){ var d=lees(); if(!d[id]) d[id]={items:{}}; d[id].items=d[id].items||{}; return d[id] }
function spelerOp(beurt){ var a=window.Spelers?Spelers.actief():[]; var s=a[beurt||0]; return s&&s.id&&!s.gast?s:null }

window.Voortgang={
  // een antwoord onthouden. item: korte sleutel (bv. "7 + 8"), data: wat nodig is om de vraag opnieuw te stellen
  antwoord:function(spel,item,goed,beurt,data){
    var s=spelerOp(beurt); if(!s||!item) return;
    var k=kind(s.id), m=k.items[spel]=k.items[spel]||{}, it=m[item]=m[item]||{g:0,f:0};
    if(goed) it.g++; else it.f++;
    it.t=Date.now(); if(data!==undefined) it.d=data;
    var keys=Object.keys(m); // niet eindeloos groeien
    if(keys.length>150){ keys.sort(function(a,b){ return (m[a].t||0)-(m[b].t||0) }); for(var i=0;i<keys.length-150;i++) delete m[keys[i]] }
    bewaar();
  },
  // iets wat dit kind nog lastig vindt (of null). Lastig = er ging iets fout, en het is daarna nog geen twee keer vaker goed gegaan.
  // Wat net nog gevraagd is, komt niet meteen terug.
  herhaal:function(spel,beurt,behalve){
    var s=spelerOp(beurt); if(!s) return null;
    var nu=Date.now(), m=kind(s.id).items[spel]||{}, l=Object.keys(m).filter(function(x){ var it=m[x]; return x!==behalve&&it.f>0&&it.g<it.f+2&&nu-(it.t||0)>RUST });
    if(!l.length) return null;
    var x=l[Math.floor(Math.random()*l.length)];
    return {item:x,data:m[x].d};
  },
  vergeet:function(id){ var d=lees(); delete d[id]; bewaar() }
};
})();
