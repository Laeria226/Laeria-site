/* Secrets : au toucher, une vieille serrure s'ouvre (cran, cran, deux verrous, les gonds) avant que le carnet parte en poussiere d'or.
   Son : enregistrements libres (CC0) de cles, loquets, portes et gonds, ralentis et assembles ; audio/serrure-secrets.mp3 */
(function(){
  var U='/audio/serrure-secrets.mp3?v=1',ctx=null,pret=null;
  var F=document.querySelectorAll('[data-seal]'),OA=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!F.length||!window.fetch||!window.Promise||!OA)return;
  /* telecharge et decode a l'avance, quand la serrure approche de l'ecran : le son part des l'appui */
  function charge(){if(!pret)pret=fetch(U).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){return new Promise(function(ok,non){var p=new OA(2,44100,44100).decodeAudioData(b,ok,non);if(p&&p.catch)p.catch(non)})}).catch(function(){pret=null;return null});return pret}
  function sonne(){
    try{var A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=ctx||new A();var a=ctx,t0=performance.now();if(a.resume)a.resume();
      charge().then(function(b){if(!b)return;var tard=(performance.now()-t0)/1000;if(tard>1.5)return;   /* arrive trop tard : mieux vaut le silence */
        var s=a.createBufferSource(),g=a.createGain();s.buffer=b;g.gain.value=.85;s.connect(g);g.connect(a.destination);s.start(0,tard>.06?tard:0)})}catch(e){}
  }
  if(window.IntersectionObserver){var o=new IntersectionObserver(function(l){if(l.some(function(e){return e.isIntersecting})){o.disconnect();charge()}},{rootMargin:'150% 0px'});[].forEach.call(F,function(f){o.observe(f)})}
  [].forEach.call(F,function(f){
    var c=f.querySelector('.seal-cover');if(!c)return;
    c.addEventListener('pointerdown',charge,{passive:true});
    c.addEventListener('click',function(){if(!f.classList.contains('open')&&!f.classList.contains('breaking')&&!f.classList.contains('cracking')&&!f._son){f._son=1;sonne();setTimeout(function(){f._son=0},2500)}},true)});
})();
