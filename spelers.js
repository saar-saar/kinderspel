/* Wie speelt er? Spelers worden alleen op dit toestel bewaard (localStorage), nooit in de code.
   Elke pagina laadt dit bestand; de spellen vragen hier op wie er nu meedoen. */
(function(){
"use strict";
var KEY="spelers:lijst", ACT="spelers:actief", MAX_ACTIEF=4;
var DIEREN=["🦊","🐼","🐸","🦁","🐯","🐵","🐰","🐻","🐨","🦄","🐙","🐢","🐧","🦉","🐶","🐱","🦖","🐝"];
// offline spelen (sw.js): alleen op de eigen website (GitHub Pages) en bij het testen op deze computer
var SW="serviceWorker" in navigator&&(/github\.io$/.test(location.hostname)||location.hostname==="localhost");
var geheugen={};   // reserve als de browser niets mag bewaren

function lees(k,d){
  try{ var v=localStorage.getItem(k); if(v!=null) return JSON.parse(v); }catch(e){}
  return (k in geheugen)?geheugen[k]:d;
}
function schrijf(k,v){ geheugen[k]=v; try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
// alleen gewone tekens: de naam komt op het scherm terecht
function schoon(n){ return String(n||"").replace(/[<>&"'`\\]/g,"").replace(/\s+/g," ").trim().slice(0,14); }
function lijst(){ var l=lees(KEY,[]); return Array.isArray(l)?l.filter(function(s){ return s&&s.id&&s.naam; }):[]; }
function actiefIds(){ var a=lees(ACT,[]); return Array.isArray(a)?a:[]; }

var S={
  DIEREN:DIEREN,
  MAX:MAX_ACTIEF,
  alle:lijst,
  // de spelers die nu meedoen, in de volgorde van de lijst; zonder spelers is er één naamloze speler
  actief:function(){
    var ids=actiefIds(), l=lijst().filter(function(s){ return ids.indexOf(s.id)>=0; });
    return l.length?l:[{id:"",naam:"Jij",dier:"🙂",gast:true}];
  },
  heeftActief:function(){ var ids=actiefIds(); return lijst().some(function(s){ return ids.indexOf(s.id)>=0; }); },
  isActief:function(id){ return actiefIds().indexOf(id)>=0; },
  namen:function(){
    var n=S.actief().map(function(s){ return s.naam; });
    return n.length<2?n[0]:n.slice(0,-1).join(", ")+" en "+n[n.length-1];
  },
  voegToe:function(naam,dier){
    naam=schoon(naam); if(!naam) return null;
    var l=lijst(), s={id:"s"+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36),naam:naam,dier:dier||DIEREN[l.length%DIEREN.length]};
    l.push(s); schrijf(KEY,l);
    var a=actiefIds(); if(a.length<MAX_ACTIEF){ a.push(s.id); schrijf(ACT,a); }
    return s;
  },
  verwijder:function(id){
    schrijf(KEY,lijst().filter(function(s){ return s.id!==id; }));
    schrijf(ACT,actiefIds().filter(function(x){ return x!==id; }));
  },
  // speelt mee of niet; geeft false als er al het maximum aantal spelers meedoet
  wissel:function(id){
    var a=actiefIds(), i=a.indexOf(id);
    if(i>=0) a.splice(i,1); else { if(a.length>=MAX_ACTIEF) return false; a.push(id); }
    schrijf(ACT,a); return true;
  },
  // alle stemfragmenten van een spel alvast ophalen, zodat het ook offline praat.
  // Alleen als sw.js meekijkt worden ze bewaard. Bij het allereerste bezoek is die nog niet klaar: dan halen we ze op zodra hij er is
  // (en duurt dat lang, dan vast één keer zonder bewaren, zodat de stem in elk geval vlot is).
  haalGeluid:function(clips){
    var sw=SW&&navigator.serviceWorker;
    function haal(){
      var gehad={}; Object.keys(clips).forEach(function(k){ var v=clips[k]; if(gehad[v]) return; gehad[v]=1; fetch("audio/"+v+".mp3").catch(function(){}); });
    }
    if(!sw||sw.controller){ haal(); return; }
    sw.addEventListener("controllerchange",haal,{once:true});
    setTimeout(function(){ if(!sw.controller) haal(); },15000);
  }
};
window.Spelers=S;

try{ if(SW) navigator.serviceWorker.register("sw.js").catch(function(){}); }catch(e){}
})();
