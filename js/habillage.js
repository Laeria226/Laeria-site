/* pose le filet des fenetres et l'arbre du remerciement (aussi sur les pages ou la fenetre est creee a la volee) */
(function(){
  function pose(){
    ['cmd-back','merci-back'].forEach(function(id){var b=document.querySelector('#'+id+' .cv-box');if(b&&!b.querySelector('.cadre')){var c=document.createElement('i');c.className='cadre';c.setAttribute('aria-hidden','true');b.appendChild(c)}});
    var o=document.querySelector('#merci-back .cv-orn');if(o&&!document.querySelector('#merci-back .arbre')){var a=document.createElement('div');a.className='arbre';a.setAttribute('aria-hidden','true');a.innerHTML='<i></i><img src="/img/offre-arbre.webp?v=1" alt="" width="760" height="709" loading="lazy">';o.parentNode.insertBefore(a,o)}
  }
  /* fenetre qui defile (petit ecran) : pas de filet, il couperait le texte */
  function mesure(){document.querySelectorAll('.cv-box').forEach(function(b){if(b.clientHeight)b.classList.toggle('defile',b.scrollHeight>b.clientHeight+4)})}
  if(window.ResizeObserver){var ro=new ResizeObserver(mesure),vu=[];}
  function suit(){if(!ro)return;document.querySelectorAll('.cv-box').forEach(function(b){if(vu.indexOf(b)<0){vu.push(b);ro.observe(b);var t=b.querySelector('.cv-body');if(t)ro.observe(t)}})}
  pose();suit();addEventListener('load',function(){pose();suit()});addEventListener('hashchange',function(){setTimeout(function(){pose();suit()},0)});
})();
/* chapitre et lieu : si le lieu passe a la ligne, on retire le point de separation */
(function(){
  var T=[].slice.call(document.querySelectorAll('.place-tag')),w=0,r=0;if(!T.length)return;
  function regle(){r=0;if(innerWidth===w)return;w=innerWidth;
    T.forEach(function(e){e.classList.remove('deux')});
    var L=T.map(function(e){var l=e.querySelector('.lieu');return !!l&&l.getBoundingClientRect().top>e.getBoundingClientRect().top+8});
    T.forEach(function(e,i){e.classList.toggle('deux',L[i])})}
  function plus(){if(!r)r=requestAnimationFrame(regle)}
  addEventListener('resize',plus);plus();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){w=0;plus()});
})();
