/* Ciel des sous-pages : calque diffus, ornements issus des illustrations, étoiles, lueur du mot Laëria */
(function(){
  var b=document.body;
  var c=document.createElement('div');c.className='ciel';c.setAttribute('aria-hidden','true');
  c.innerHTML='<img class="orn g" src="/img/fleurs-g.webp" alt="" style="top:1%"><img class="orn d" src="/img/fleurs-d.webp" alt="" style="top:34%"><img class="orn g" src="/img/fleurs-g.webp" alt="" style="top:68%">';
  b.insertBefore(c,b.firstChild);
  var cv=document.createElement('canvas');cv.id='etoiles';cv.setAttribute('aria-hidden','true');b.insertBefore(cv,c.nextSibling);
  document.querySelectorAll('footer .wrap').forEach(function(w){var p=w.querySelector('p');if(!p||w.querySelector('.t'))return;
    if(!/Laëria/i.test(p.textContent))return;var t=document.createElement('div');t.className='t';t.innerHTML='<span class="lt-mot">Laëria</span><span class="lt-sub">Le Nouveau Monde</span>';w.replaceChild(t,p)});
  document.querySelectorAll('.brand,.lt-mot').forEach(function(el){
    var tn=[].slice.call(el.childNodes).filter(function(n){return n.nodeType==3&&n.textContent.trim()})[0];if(!tn)return;
    var t=tn.textContent.trim(),f=document.createDocumentFragment(),a=document.createElement('span');a.setAttribute('aria-label',t);a.style.display='inline-block';
    t.split('').forEach(function(ch,i){var s=document.createElement('span');s.className='l';s.setAttribute('aria-hidden','true');s.style.setProperty('--d',(i*.42).toFixed(2)+'s');s.textContent=ch;a.appendChild(s)});
    tn.parentNode.replaceChild(a,tn);
  });
  var cx=cv.getContext('2d'),W=0,H=0,dpr=1,S=[],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=matchMedia('(max-width:700px)').matches;
  var cols=['255,255,255','255,244,222','236,228,255','255,232,200'];
  function rnd(a,b){return a+Math.random()*(b-a)}
  function build(){dpr=1;W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
    var nT=mob?26:58,nM=mob?6:12,nB=mob?2:4;S=[];
    for(var i=0;i<nT+nM+nB;i++){var t=i<nB?2:i<nB+nM?1:0;S.push({x:Math.random(),y:Math.random(),t:t,r:t==2?rnd(4.5,7):t==1?rnd(1.1,1.7):rnd(.45,.95),ph:rnd(0,6.28),sp:rnd(.25,.7),c:cols[(Math.random()*cols.length)|0],par:t==2?.2:rnd(.04,.14),o:t==0?rnd(.35,.75):rnd(.6,.9)})}}
  function sparkle(x,y,L,a,c){var g=cx.createRadialGradient(x,y,0,x,y,L*1.7);g.addColorStop(0,'rgba('+c+','+(.5*a)+')');g.addColorStop(1,'rgba('+c+',0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,L*1.7,0,6.283);cx.fill();var w=L*.16;cx.fillStyle='rgba(255,252,240,'+(.92*a)+')';cx.beginPath();cx.moveTo(x,y-L);cx.quadraticCurveTo(x+w,y-w,x+L,y);cx.quadraticCurveTo(x+w,y+w,x,y+L);cx.quadraticCurveTo(x-w,y+w,x-L,y);cx.quadraticCurveTo(x-w,y-w,x,y-L);cx.fill()}
  function frame(t){var y=scrollY||0;cx.clearRect(0,0,W,H);
    for(var i=0;i<S.length;i++){var s=S[i],tw=reduce?.8:(.6+.4*Math.sin(t/1000*s.sp+s.ph)),px=s.x*W,py=(((s.y*H-y*s.par)%H)+H)%H,a=tw*s.o;
      if(s.t==2)sparkle(px,py,s.r*(.85+.25*tw),Math.min(1,a+.1),s.c);
      else{if(s.t==1){var g=cx.createRadialGradient(px,py,0,px,py,s.r*3.4);g.addColorStop(0,'rgba('+s.c+','+(.38*a)+')');g.addColorStop(1,'rgba('+s.c+',0)');cx.fillStyle=g;cx.beginPath();cx.arc(px,py,s.r*3.4,0,6.283);cx.fill()}
        cx.fillStyle='rgba('+s.c+','+a+')';cx.beginPath();cx.arc(px,py,s.r,0,6.283);cx.fill()}}}
  function loop(t){frame(t);requestAnimationFrame(loop)}
  build();if(reduce){frame(0);addEventListener('scroll',function(){frame(0)},{passive:true})}else requestAnimationFrame(loop);
  var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){build();if(reduce)frame(0)},150)});
})();

/* titres dorés : un seul passage de lumière à l'apparition, puis fixes */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;io.unobserve(e.target);var h=e.target;
    h.classList.add('shine-once');h.addEventListener('animationend',function(){h.classList.remove('shine-once');},{once:true});
  });},{threshold:.6});
  [].forEach.call(document.querySelectorAll('h1,h2,h3'),function(h){io.observe(h);});
})();

/* pop-up « Inscris-toi » sur les pages annexes : s'ouvre sur place au lieu de renvoyer à l'accueil */
(function(){
  if(window.LAERIA_COMMANDES_OUVERTES)return; /* à l'ouverture des commandes : plus d'inscription */
  var links=document.querySelectorAll('a[href="/#carnet-offert"],a[href="#carnet-offert"]');
  if(!links.length&&location.hash!=='#carnet-offert')return;
  var l=document.createElement('link');l.rel='stylesheet';l.href='/css/inscription.css?v=3';document.head.appendChild(l);
  var sm=document.createElement('script');sm.src='/js/merci-pop.js?v=1';document.head.appendChild(sm);
  var w=document.createElement('div');w.innerHTML="<div class=\"cv-back\" id=\"cv-back\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Inscris-toi\"><div class=\"cv-box\"><button class=\"cv-x\" aria-label=\"Fermer\">×</button>\n<img data-src=\"/img/cover.webp\" alt=\"Pochette de Laëria, Le Nouveau Monde\" width=\"1200\" height=\"1800\">\n<div class=\"cv-body\"><p class=\"cv-eb\">Bientôt disponible</p><p class=\"cv-h\">Inscris-toi</p><div class=\"cv-orn\" aria-hidden=\"true\"><i></i><svg class=\"star\" viewBox=\"0 0 100 100\"><path d=\"M50 0 L57 37 L85 15 L63 43 L100 50 L63 57 L85 85 L57 63 L50 100 L43 63 L15 85 L37 57 L0 50 L37 43 L15 15 L43 37 Z\" fill=\"currentColor\"/></svg><i></i></div>\n<p class=\"cv-p\">Je te préviens dès que <em><span class=\"mot-laeria\">Laëria</span>, Le Nouveau Monde</em> est disponible, avec le lien pour le commander.</p>\n<form class=\"cv-f\" method=\"POST\" action=\"https://0634ca15.sibforms.com/serve/MUIFAIyBk4PqDRlL-VlWxYHRHrsA4jrj6HnW62S9Eb5woUTaNFXgcdmddwttdB6nk6f3RJ6MKTrG_jwmAJ3e7EarXscx4nHsH_LAllhiunXW2m9Q_rwYMoAODcse_S-MfBBkYg6NtKY_sG80Yno39J15iC0ysZ7SatbtzRaljXLF1j_lc4DbPotcbDTbFQ_XreAPnrtr41EMx9MCVw==\" accept-charset=\"utf-8\"><div class=\"cv-row\"><label class=\"cv-field\"><svg class=\"cv-mail\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"5.5\" width=\"18\" height=\"13\" rx=\"2.5\"/><path d=\"M3.8 7.2 12 13l8.2-5.8\"/></svg><input type=\"email\" name=\"EMAIL\" required autocomplete=\"email\" placeholder=\"Ton adresse e-mail\" aria-label=\"Ton adresse e-mail\"></label><button type=\"submit\"><span aria-hidden=\"true\">✦</span> Inscris-toi</button></div><input type=\"text\" name=\"email_address_check\" value=\"\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" style=\"position:absolute;left:-9999px;width:1px;height:1px;opacity:0\"><input type=\"hidden\" name=\"locale\" value=\"fr\"><input type=\"hidden\" name=\"html_type\" value=\"simple\"></form><p class=\"cv-leg\">En t’inscrivant, tu acceptes de recevoir des e-mails sur Laëria. Désinscription possible à tout moment. <a href=\"/conditions-de-vente/#donnees\">Données personnelles</a></p><p class=\"cv-ok\">Déjà inscrit, ou une autre adresse&nbsp;? Tu peux la saisir de nouveau ici, à tout moment.</p></div></div></div>";var back=w.firstChild;document.body.appendChild(back);
  var last=null;
  function open(){var ci=back.querySelector('img[data-src]');if(ci){ci.src=ci.getAttribute('data-src');ci.removeAttribute('data-src')}
    last=document.activeElement;back.classList.add('on');
    if(!matchMedia('(pointer:coarse)').matches){var i=back.querySelector('input[type=email]');if(i)setTimeout(function(){i.focus({preventScroll:true})},350)}}
  function close(){back.classList.remove('on');if(last&&last.focus)last.focus({preventScroll:true})}
  back.querySelector('.cv-x').addEventListener('click',close);
  back.addEventListener('click',function(e){if(e.target===back)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&back.classList.contains('on'))close()});
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('a[href="/#carnet-offert"],a[href="#carnet-offert"]');if(t){e.preventDefault();open()}});
  if(location.hash==='#carnet-offert')setTimeout(open,300);
})();
