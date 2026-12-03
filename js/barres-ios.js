/* Barres de Safari sur iPhone (iOS 26) : Safari teste un point au centre, 4 px sous le haut et 4 px au-dessus du bas
   de l'écran. S'il y trouve un élément fixe ou collant assez large (le ciel étoilé, l'écran d'ouverture), il peint sa
   couleur en bande pleine. Une petite pastille fixe, étroite et invisible, posée à ces deux points, l'en empêche :
   la page passe alors sous la barre d'état et la barre du bas, comme sur les autres sites. */
(function(){
  if(!(window.matchMedia&&matchMedia('(pointer:coarse)').matches))return;
  function pose(cote){
    var d=document.createElement('div');d.setAttribute('aria-hidden','true');
    d.style.cssText='position:fixed;'+cote+':0;left:50%;width:28px;height:14px;margin-left:-14px;z-index:2147483646;background:rgba(11,8,21,.02);pointer-events:auto';
    document.body.appendChild(d);
  }
  function go(){pose('top');pose('bottom');}
  if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
})();
