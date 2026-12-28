/* Téléphone en paysage : invitation à passer en portrait (l'expérience est pensée pour le portrait) */
(function(){
  var mq=function(q){try{return matchMedia(q).matches}catch(e){return false}};
  var KEY='laeria-paysage-ok';
  var css='#rot-hint{position:fixed!important;inset:0;z-index:2147483000!important;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:20px;text-align:center;background:radial-gradient(ellipse 75% 60% at 50% 30%,rgba(150,96,60,.22),transparent 72%),linear-gradient(180deg,#1f1232,#130b20 70%,#100919);color:#efe4cc;font-family:"EB Garamond",Georgia,serif;touch-action:none}'
   +'#rot-hint.on{display:flex}'
   +'#rot-hint::before{content:"";position:absolute;inset:12px;border:1px solid rgba(205,162,98,.75);box-shadow:inset 0 0 0 4px #150d22,inset 0 0 0 5px rgba(205,162,98,.4);pointer-events:none}'
   +'#rot-hint>*{position:relative}'
   +'#rot-hint .ph{width:66px;height:112px;border:2px solid #cda262;border-radius:14px;box-shadow:0 0 22px rgba(226,176,104,.28) inset,0 0 18px rgba(226,176,104,.2);animation:rot-turn 2.8s ease-in-out infinite}'
   +'#rot-hint .ph::before{content:"";position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;background:#dcb878;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);opacity:.9}'
   +'#rot-hint .ph::after{content:"";position:absolute;left:50%;bottom:8px;width:18px;height:2px;margin-left:-9px;border-radius:2px;background:#cda262;opacity:.8}'
   +'@keyframes rot-turn{0%,15%{transform:rotate(0)}45%,70%{transform:rotate(-90deg)}100%{transform:rotate(0)}}'
   +'#rot-hint p{margin:0;max-width:380px;font-size:18px;line-height:1.5}'
   +'#rot-hint p b{display:block;margin-bottom:4px;font-family:Cinzel,Georgia,serif;font-weight:600;font-size:15px;letter-spacing:.1em;text-transform:uppercase;color:#dcb878}'
   +'#rot-hint button{margin-top:2px;background:linear-gradient(180deg,#2a1b38,#150d22);border:1px solid #dcb878;box-shadow:inset 0 0 0 3px #150d22,inset 0 0 0 4px rgba(205,162,98,.5);color:#f3e0b6;padding:14px 22px;font-family:Cinzel,Georgia,serif;font-weight:600;font-size:12px;letter-spacing:.18em;text-transform:uppercase;border-radius:0;cursor:pointer}'
   +'@media (prefers-reduced-motion:reduce){#rot-hint .ph{animation:none;transform:rotate(-90deg)}}';
  var box=null;
  function build(){
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    box=document.createElement('div');box.id='rot-hint';box.setAttribute('role','dialog');box.setAttribute('aria-label','Passe en mode portrait');
    box.innerHTML='<div class="ph" aria-hidden="true"></div>'
      +'<p><b>Pour une meilleure expérience</b>Tiens ton téléphone en mode portrait.</p>'
      +'<button type="button">Continuer quand même</button>';
    box.querySelector('button').addEventListener('click',function(){
      try{sessionStorage.setItem(KEY,'1')}catch(e){}
      box.classList.remove('on');
    });
    box.addEventListener('touchmove',function(e){e.preventDefault()},{passive:false});
    document.body.appendChild(box);
  }
  function ok(){try{return sessionStorage.getItem(KEY)==='1'}catch(e){return false}}
  function check(){
    if(!box)return;
    var paysage=innerWidth>innerHeight&&innerHeight<=600&&mq('(pointer:coarse)');
    if(!paysage){try{sessionStorage.removeItem(KEY)}catch(e){}}
    if(paysage&&!ok())box.classList.add('on');else box.classList.remove('on');
  }
  function start(){build();check();addEventListener('resize',check);addEventListener('orientationchange',function(){setTimeout(check,250)});}
  if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
