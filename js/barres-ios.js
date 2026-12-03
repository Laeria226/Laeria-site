/* Barres de Safari sur iPhone : Safari teste un point au centre du haut et du bas de l'écran. S'il y trouve un élément
   fixe assez large (le ciel étoilé, l'écran d'ouverture pendant le voile), il peint une bande pleine. Une petite pastille
   fixe, étroite et invisible, posée au centre du haut (jusque sous la barre d'état) et du bas, l'en empêche :
   la page passe alors sous les barres en verre, comme sur les autres sites. */
(function(){
  if(!(window.matchMedia&&matchMedia('(pointer:coarse)').matches))return;
  function pose(cote){
    var d=document.createElement('div');d.setAttribute('aria-hidden','true');d.setAttribute('data-pastille','');
    d.style.cssText='position:fixed;'+cote+':0;left:50%;width:28px;height:'+(cote==='top'?'calc(env(safe-area-inset-top,0px) + 6px)':'14px')+';margin-left:-14px;z-index:2147483646;background:rgba(11,8,21,.02);pointer-events:auto';
    document.body.appendChild(d);
  }
  function go(){pose('top');pose('bottom');}
  if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
})();
