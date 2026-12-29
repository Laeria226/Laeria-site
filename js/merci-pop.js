/* Remerciement « poussière d'or » après une commande : à l'arrivée sur /#merci-commande
   (retour de Stripe, via la page /merci-commande/). */
(function(){
var MARKUP="<div class=\"cv-back\" id=\"merci-back\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"merci-h\" hidden><canvas id=\"merci-fx\" aria-hidden=\"true\"></canvas><div class=\"cv-box\"><button type=\"button\" class=\"cv-x\" aria-label=\"Fermer\">×</button>\n<img data-src=\"/img/cover.webp?v=2\" alt=\"Pochette de Laëria, Le Nouveau Monde\" width=\"1200\" height=\"1800\">\n<div class=\"cv-body\"><p class=\"cv-eb\" id=\"merci-eb\"></p><p class=\"cv-h\" id=\"merci-h\"></p><div class=\"cv-orn\" aria-hidden=\"true\"><i></i><svg class=\"star\" viewBox=\"0 0 100 100\"><path d=\"M50 0 L57 37 L85 15 L63 43 L100 50 L63 57 L85 85 L57 63 L50 100 L43 63 L15 85 L37 57 L0 50 L37 43 L15 15 L43 37 Z\" fill=\"currentColor\"/></svg><i></i></div>\n<div id=\"merci-txt\"></div></div></div></div>";
var built={};
function setup(h){

  var back=document.getElementById('merci-back');
  if(!back){var w=document.createElement('div');w.innerHTML=MARKUP;back=w.firstChild;document.body.appendChild(back)}
  var cmd=h==='merci-commande';
  ['cmd-back'].forEach(function(id){var x=document.getElementById(id);if(x)x.classList.remove('on')});
  document.getElementById('merci-eb').textContent='Commande confirmée';
  document.getElementById('merci-h').textContent='Merci pour ta commande';
  document.getElementById('merci-txt').innerHTML=
    '<p class="cv-p">Ton exemplaire de <em><span class="mot-laeria">Laëria</span>, Le Nouveau Monde</em> sera expédié rapidement après ton paiement. Un reçu t’a été envoyé par <span class="em">e-mail</span>.</p>'
    +'<div class="cv-st" role="status"><b>Livraison Mondial Relay</b>Si tu as indiqué ton point relais, le colis y sera envoyé. Sinon, Mondial Relay t’enverra un <span class="em">e-mail</span> pour le choisir&nbsp;: clique sur «&nbsp;Compléter mes coordonnées&nbsp;».<small>Pense à vérifier tes courriers indésirables. Une question&nbsp;? <a href="mailto:contact@laeria.com">contact@laeria.com</a></small></div>'
    +'<div class="mc-act"><button type="button" class="mc-dl mc-close"><span aria-hidden="true">✦</span> Revenir au site</button></div>';
  var img=back.querySelector('img[data-src]');if(img){img.src=img.getAttribute('data-src');img.removeAttribute('data-src')}
  back.hidden=false;

  /* poussière d'or et étoiles */
  var cv=document.getElementById('merci-fx'),cx=cv.getContext('2d'),P=[],raf=0,t0=0,W=0,H=0,dpr=1;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){dpr=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
  function star(x,y,r,a){cx.globalAlpha=a;cx.beginPath();cx.moveTo(x,y-r);cx.quadraticCurveTo(x,y,x+r,y);cx.quadraticCurveTo(x,y,x,y+r);cx.quadraticCurveTo(x,y,x-r,y);cx.quadraticCurveTo(x,y,x,y-r);cx.fill()}
  function burst(){var b=back.querySelector('.cv-box').getBoundingClientRect(),ox=b.left+b.width/2,oy=b.top+b.height*.42,n=Math.round(Math.min(220,W*.28)),i;
    for(i=0;i<n;i++){var a=Math.random()*Math.PI*2,v=(Math.random()**.5)*(Math.max(W,H)*.022)+2,st=Math.random()<.16,e=.3+Math.random()*.25;
      P.push({x:ox+Math.cos(a)*b.width*e,y:oy+Math.sin(a)*b.height*e,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.8,r:st?2.6+Math.random()*4:.7+Math.random()*1.8,st:st,life:0,max:110+Math.random()*120,tw:Math.random()*6.3,hue:Math.random()})}}
  function rain(){if(P.length>260)return;P.push({x:Math.random()*W,y:-10,vx:(Math.random()-.5)*.3,vy:.35+Math.random()*.6,r:Math.random()<.2?2+Math.random()*2.5:.6+Math.random()*1.3,st:Math.random()<.2,life:0,max:260+Math.random()*200,tw:Math.random()*6.3,hue:Math.random(),rain:1})}
  function frame(t){if(!t0)t0=t;var el=t-t0;cx.clearRect(0,0,W,H);
    if(el<7000&&Math.random()<.5)rain();
    for(var i=P.length-1;i>=0;i--){var p=P[i];p.life++;
      if(!p.rain){p.vx*=.965;p.vy=p.vy*.965+.035}
      p.x+=p.vx;p.y+=p.vy;
      var k=p.life/p.max,a=(k<.1?k/.1:1-Math.max(0,(k-.55)/.45))*(.55+.45*Math.sin(p.tw+p.life*.12));
      if(k>=1||p.y>H+20){P.splice(i,1);continue}
      cx.fillStyle=p.hue<.5?'#f3e0b6':(p.hue<.85?'#dcb878':'#fff6e0');
      if(p.st){cx.shadowColor='rgba(236,200,140,.8)';cx.shadowBlur=8;star(p.x,p.y,p.r,Math.max(0,a))}
      else{cx.shadowBlur=0;cx.globalAlpha=Math.max(0,a);cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill()}}
    cx.globalAlpha=1;cx.shadowBlur=0;
    if(back.classList.contains('on')&&(P.length||el<7000))raf=requestAnimationFrame(frame);else{cx.clearRect(0,0,W,H);raf=0}}
  var last=null;
  function open(){last=document.activeElement;back.classList.add('on');
    if(!reduce){size();setTimeout(function(){burst();if(!raf)raf=requestAnimationFrame(frame)},cmd?120:220);if(cmd)setTimeout(burst,900)}
    var f=back.querySelector('.cv-box');if(f){f.setAttribute('tabindex','-1');f.style.outline='none'}if(f&&!matchMedia('(pointer:coarse)').matches)setTimeout(function(){f.focus({preventScroll:true})},500)}
  function close(){back.classList.remove('on');if(raf){cancelAnimationFrame(raf);raf=0}P=[];cx.clearRect(0,0,W,H);setTimeout(function(){back.hidden=true},500);if(last&&last.focus)try{last.focus({preventScroll:true})}catch(e){}}
  back.querySelector('.cv-x').addEventListener('click',close);
  [].forEach.call(back.querySelectorAll('.mc-close'),function(b){b.addEventListener('click',close)});
  back.addEventListener('click',function(e){if(e.target===back||e.target===cv)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&back.classList.contains('on'))close()});
  addEventListener('resize',function(){if(raf)size()});
  return function(){back.hidden=false;requestAnimationFrame(function(){requestAnimationFrame(open)})};

}
function show(h){var o=built[h]||(built[h]=setup(h));o()}
window.laeriaMerci=show;

/* arrivée par l'adresse */
var h=(window.LAERIA_HASH||location.hash||'').replace('#','');
if(h==='merci-commande'){
  if(document.readyState==='complete')setTimeout(function(){show(h)},400);else addEventListener('load',function(){setTimeout(function(){show(h)},400)});
}

})();
