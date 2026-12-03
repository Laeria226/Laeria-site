/* Garde-fou zoom (Safari iOS) : quand le visiteur zoome en pinçant, on suspend les effets lourds
   (ombres portées, flous, mélanges, animations, canvas) pour éviter le plantage mémoire
   « un problème est survenu à plusieurs reprises ». Retour à la normale 0,5 s après le dézoom. */
(function(){
  var vv=window.visualViewport; if(!vv) return;
  var de=document.documentElement, on=false, t=0;
  function apply(z){ if(z===on) return; on=z; de.classList.toggle('vzoom',z); }
  function check(){
    clearTimeout(t);
    if(vv.scale>1.03) apply(true);
    else t=setTimeout(function(){ if(vv.scale<=1.03) apply(false); },500);
  }
  vv.addEventListener('resize',check);
  vv.addEventListener('scroll',function(){ if(vv.scale>1.03 && !on) apply(true); });
})();
