/* Secrets : la serrure du carnet s'ouvre pour de vrai. On s'en approche, les cadres se decalent, s'enclenchent en deux crans,
   le pene cede (clac), la lumiere jaillit du trou, puis on passe au travers et l'illustration apparait ; le carnet part en poussiere d'or.
   Pieces : img/serrure-pieces.webp (dessin de la serrure, cisele). Son : enregistrements libres (CC0), audio/serrure-secrets.mp3 */
(function(){
  var F=[].slice.call(document.querySelectorAll('[data-seal]')); if(!F.length||!window.Promise) return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var PIE=[[0,0,720,893,0.0,0.0],[722,0,705,879,0.0083,0.0083],[0,895,268,605,0.1222,0.1972],[270,895,263,602,0.4889,0.1972],[535,895,304,499,0.2764,0.2917],[0,1502,282,478,0.2917,0.3056],[284,1502,258,454,0.3083,0.3208],[544,1502,210,370,0.3389,0.3778],[756,1502,159,318,0.3792,0.4097]], C3=[[0.269,0.199],[0.244,0.232],[0.218,0.269],[0.172,0.301],[0.136,0.368],[0.154,0.458],[0.159,0.479],[0.174,0.498],[0.194,0.573],[0.201,0.658],[0.187,0.7],[0.164,0.742],[0.133,0.802],[0.126,0.839],[0.14,0.907],[0.169,0.946],[0.242,1.019],[0.312,1.028],[0.365,1.024],[0.424,1.02],[0.446,1.024],[0.489,1.02],[0.527,1.03],[0.611,1.026],[0.671,1.03],[0.754,1.003],[0.772,0.984],[0.851,0.868],[0.848,0.816],[0.826,0.765],[0.794,0.696],[0.789,0.68],[0.795,0.612],[0.804,0.595],[0.789,0.57],[0.801,0.548],[0.8,0.513],[0.8,0.496],[0.81,0.475],[0.829,0.465],[0.839,0.422],[0.838,0.373],[0.82,0.325],[0.77,0.272],[0.753,0.255],[0.721,0.218],[0.699,0.204],[0.658,0.233],[0.643,0.251],[0.606,0.26],[0.574,0.251],[0.566,0.243],[0.544,0.232],[0.534,0.251],[0.49,0.25],[0.465,0.253],[0.431,0.256],[0.371,0.26],[0.333,0.236],[0.311,0.224]], TROU=[[0.4727,0.4255],[0.4618,0.4286],[0.4478,0.4347],[0.4347,0.4434],[0.4233,0.4537],[0.4152,0.4637],[0.4079,0.4763],[0.4037,0.4866],[0.4004,0.5011],[0.3998,0.5276],[0.4026,0.5421],[0.4071,0.555],[0.4185,0.5753],[0.4403,0.5993],[0.4442,0.6057],[0.447,0.6144],[0.4461,0.6264],[0.4127,0.7857],[0.4093,0.8066],[0.4093,0.8156],[0.4129,0.8211],[0.4177,0.8234],[0.4464,0.8262],[0.5181,0.8265],[0.5684,0.8228],[0.5739,0.8195],[0.5748,0.8111],[0.5494,0.6655],[0.5427,0.6164],[0.5435,0.6066],[0.546,0.5971],[0.5667,0.5684],[0.5765,0.546],[0.5804,0.5206],[0.5773,0.493],[0.572,0.4774],[0.5633,0.4623],[0.5497,0.447],[0.5382,0.4383],[0.5229,0.4302],[0.5059,0.4252],[0.4883,0.4238]];
  var CX=.49, CY=.62, FX=.4899, FY=.545, RAP=1117/900;            /* centre de la serrure, centre du trou (largeur de la serrure = 1) */
  /* temps forts, en secondes (cales sur le son) */
  var DEC=.55, DP=.1, CR1=1.25, CR2=1.65, CLAC=2.15, OUV=CLAC+.42, FIN=OUV+4.4;
  var GORGE=[[-.030,1.6],[.027,-1.3],[-.026,1.9],[.024,-1.5],[-.021,1.2]], ENC=[CR1,CR1+.035,CR2,CR2+.035,CR2+.07];

  /* ---- images et son, prepares quand la serrure approche de l'ecran ---- */
  var pl=null, livre=null, ctxA=null, son=null, OA=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  var image=window.laeriaImage||function(u){ return new Promise(function(ok,non){ var i=new Image(); i.onload=function(){ ok(i); }; i.onerror=non; i.src=u; }); };
  /* dans l'ordre ou l'on en a besoin : la serrure, puis les illustrations, puis le carnet en haute definition (le carnet leger, deja a l'ecran, le remplace en attendant) */
  function charge(){
    if(!charge.p) charge.p=image('/img/serrure-pieces.webp?v=1',true).then(function(i){ pl=i; });
    charge.p.then(function(){ return Promise.all(F.map(function(f){ var i=f.querySelector(':scope>img'), u=i&&i.getAttribute('data-full'); if(u&&!f._plein) f._plein=image(u); return f._plein; })); })
      .then(function(){ if(!charge.l) charge.l=image('img/carnet-droit.webp?v=7').then(function(i){ livre=i; }); }).catch(function(){});
    bruit(); (window.requestIdleCallback||function(f){ return setTimeout(f,300); })(faitTuiles);
  }
  function bruit(){ if(!son&&window.fetch&&OA) son=fetch('/audio/serrure-secrets.mp3?v=2').then(function(r){ if(!r.ok) throw 0; return r.arrayBuffer(); })
    .then(function(b){ return new Promise(function(ok,non){ var p=new OA(2,44100,44100).decodeAudioData(b,ok,non); if(p&&p.catch) p.catch(non); }); }).catch(function(){ son=null; return null; }); return son; }
  function eveil(){ try{ var A=window.AudioContext||window.webkitAudioContext; if(!A) return null; ctxA=ctxA||new A(); if(ctxA.resume) ctxA.resume(); return ctxA; }catch(e){ return null; } }
  function sonne(){
    try{ var a=eveil(), q=performance.now(); if(!a||!bruit()) return;
      son.then(function(b){ if(!b) return; var tard=(performance.now()-q)/1000; if(tard>CLAC) return;
        var s=a.createBufferSource(), g=a.createGain(); s.buffer=b; g.gain.value=.85; s.connect(g); g.connect(a.destination); s.start(0,tard>.06?tard:0); }); }catch(e){}
  }

  /* ---- mouvement ---- */
  function borne(x){ return x<0?0:x>1?1:x; }
  function doux(t,a,d){ var x=borne((t-a)/d); return x*x*x*(x*(x*6-15)+10); }
  function cran(t,a,d){ var x=borne((t-a)/d); if(x<=0) return 0; if(x>=1) return 1; x-=1; return 1+2.4*x*x*x+1.4*x*x; }
  function verrou(t,a){ var x=borne((t-a+.13)/.13), y=t-a; return (1-x*x*x)-(y>0?.13*Math.exp(-y*20)*Math.sin(y*58):0); }   /* 1 = decale, 0 = enclenche, avec un leger rebond */
  function eclair(t,a){ var y=t-a; return y<0?0:Math.exp(-y*5.5); }
  function choc(t){ var x=t-CLAC; return x<0?0:Math.exp(-x*13)*Math.cos(x*62); }
  function pose(k,t){
    var p={x:0,y:0,r:0,s:1}, o=doux(t,OUV-.1,1.5);
    if(k<2){ p.s=1-.012*choc(t)+.5*o; }                                                            /* le contour reste en place */
    else if(k<4){ var c=k==2?-1:1, e=doux(t,DEC,.45)*verrou(t,CR2+.07); p.y=c*.016*e; p.x=c*(-.006*e+.05*cran(t,CLAC-.05,.16)+.34*o); p.r=c*.14*o; p.s=1+.18*o; }   /* les deux penes */
    else { var i=k-4, d=doux(t,DEC+(4-i)*DP,.3)*verrou(t,ENC[i]); p.y=GORGE[i][0]*d; p.x=.004*(i%2?1:-1)*d; p.r=GORGE[i][1]*Math.PI/180*d; p.s=1-.02*choc(t)+.05*cran(t,CLAC,.4)+.12*o; }
    return p;
  }
  var TONS=['#fff6e0','#f1dcae','#dcbc80','#c39a5a','#9a7036'];
  function ton(){ var r=Math.random(); return r<.12?0:r<.4?1:r<.72?2:r<.92?3:4; }

  /* trames de l'effritement, calculees une seule fois, a l'avance */
  var NT=12, trames=null;
  function faitTuiles(){ if(trames) return trames; var n=200, bl=(window.devicePixelRatio||1)>1.4?2:1, r=[], i, x, y, ph=[]; trames=[]; for(i=0;i<9;i++) ph.push([(Math.random()*9|0)-4,(Math.random()*9|0)-4,Math.random()*6.3]);
    for(i=0;i<NT;i++){ var c=document.createElement('canvas'); c.width=c.height=n*bl; trames.push(c); r.push(c.getContext('2d')); r[i].fillStyle='#000'; }
    for(y=0;y<n;y++) for(x=0;x<n;x++){ var s=0; for(i=0;i<9;i++) s+=Math.sin((x*ph[i][0]+y*ph[i][1])/n*6.2832+ph[i][2]); var v=borne(.5+s*.026+(Math.random()-.5)*.95); r[Math.min(NT-1,v*NT|0)].fillRect(x*bl,y*bl,bl,bl); }
    return trames; }

  function ouvre(fig,fin){
    var cover=fig.querySelector('.seal-cover'), wax=fig.querySelector('.wax'), im=fig.querySelector('.cnb>img.cover');
    var carnet=livre||(im&&im.complete&&im.naturalWidth?im:null); if(!pl||!carnet||!im||!wax) return false;
    var fr=fig.getBoundingClientRect(), br=im.getBoundingClientRect(), wr=wax.getBoundingClientRect(); if(!br.width||!wr.width) return false;
    var W=fig.clientWidth, H=fig.clientHeight, D=Math.min(window.devicePixelRatio||1,2), cv=document.createElement('canvas'), ctx=cv.getContext('2d'); if(!ctx) return false;
    var ox=fr.left+fig.clientLeft, oy=fr.top+fig.clientTop;
    cv.className='seal-mec'; cv.setAttribute('aria-hidden','true'); cv.width=Math.round(W*D); cv.height=Math.round(H*D);
    var lw=wr.width, fx0=wr.left-ox+FX*lw, fy0=wr.top-oy+FY*lw;                                      /* serrure au repos */
    var bx=(br.left-ox-fx0)/lw, by=(br.top-oy-fy0)/lw, bw=br.width/lw, bh=br.height/lw;             /* carnet, dans le repere de la serrure */
    var Z1=Math.max(1.15,Math.min(W*.64/lw,H*.56/(lw*RAP))), ZF=Math.max(W,H*.8)/(lw*.2)*2.7;
    var grains=[], tuiles=null, t0=0, avant=0, lance=0, ouvert=0, clac=0, points=[], fini=false, k, i;

    /* bord doux du gros plan : le cuir se fond dans la nuit au lieu de s'arreter net */
    var bord=document.createElement('canvas'); bord.width=60; bord.height=Math.max(20,Math.round(60*H/W)); (function(){
      var c=bord.getContext('2d'), w=bord.width, h=bord.height, d=c.createImageData(w,h), x, y; for(y=0;y<h;y++) for(x=0;x<w;x++){
        var u=Math.min(x+.5,w-x-.5)/(w*.17), v=Math.min(y+.5,h-y-.5)/(w*.2), a=1-borne(u)*borne(u)*(3-2*borne(u))*borne(v)*borne(v)*(3-2*borne(v)); d.data[(y*w+x)*4+3]=a*255; }
      c.putImageData(d,0,0); })();
    /* grains tires des dorures de la serrure */
    for(i=0;i<(W<500?1500:2200);i++){ k=Math.random()*9|0; var q=PIE[k]; points.push([k,q[4]+Math.random()*q[2]/720,q[5]+Math.random()*q[3]/720]); }

    function zoom(t){ var g=doux(t,.02,1.15), x=borne((t-OUV)/1.85); x=x*x*(1.6-.6*x); return Math.exp(g*Math.log(Z1)+x*Math.log(ZF/Z1))*(1+.05*doux(t,1,1.2)); }
    function cadre(t){ var z=zoom(t), g=doux(t,.02,1.15); return {z:z,k:lw*z,fx:fx0+(W/2-fx0)*g,fy:fy0+(H*.485-fy0)*g+4*choc(t)}; }
    function repere(m){ ctx.setTransform(D*m.k,0,0,D*m.k,D*(m.fx-FX*m.k),D*(m.fy-FY*m.k)); }
    function pieceT(m,p,cx,cy){ repere(m); ctx.translate(cx+p.x,cy+p.y); ctx.rotate(p.r); ctx.scale(p.s,p.s); ctx.translate(-cx,-cy); }
    function centre(k){ return k<2?[CX,CY]:[FX,k<4?.62:.58]; }
    function contour(p){ var n=p.length, a=p[n-1], b=p[0]; ctx.beginPath(); ctx.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2); for(var i=0;i<n;i++){ a=p[i]; b=p[(i+1)%n]; ctx.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2); } ctx.closePath(); }
    function trou(m,t){ var p=pose(8,t), c=centre(8); pieceT(m,p,c[0],c[1]); contour(TROU); ctx.setTransform(D,0,0,D,0,0); }

    function dansTrou(){ var a=Math.random()*6.283, r=Math.sqrt(Math.random()); return Math.random()<.6?[FX+Math.cos(a)*r*.088,.514+Math.sin(a)*r*.088]:[FX+(Math.random()-.5)*.14,.6+Math.random()*.21]; }
    function seme(m,force){ var q=dansTrou(), a=Math.atan2(q[1]-FY,q[0]-FX)+(Math.random()-.5)*1.2, v=(12+Math.random()*70)*force;
      grains.push({x:m.fx+(q[0]-FX)*m.k,y:m.fy+(q[1]-FY)*m.k,u:Math.cos(a)*v,v:Math.sin(a)*v-6,z:.25+Math.random()*.9,c:ton(),d:.6+Math.random()*Math.random()*1.9,a:0,l:0,m:1.2+Math.random()*2.2,p:Math.random()*6.3}); }
    function libere(t){ for(var i=0;i<points.length;i++){ var p=points[i]; if(p[3]===undefined) p[3]=OUV+.1+Math.random()*1.15; if(p[3]===-1||t<p[3]) continue; p[3]=-1;
      var m=cadre(t), a=Math.atan2(p[2]-FY,p[1]-FX)+.9, v=8+Math.random()*46; grains.push({x:m.fx+(p[1]-FX)*m.k,y:m.fy+(p[2]-FY)*m.k,u:Math.cos(a)*v,v:Math.sin(a)*v,z:.12+Math.random()*.6,c:ton(),d:.8+Math.random()*1.2,a:.9,l:0,m:1.4+Math.random()*2.1,p:Math.random()*6.3}); } }
    var elan=0, SEAU=[]; for(i=0;i<30;i++) SEAU.push([]);
    function poudre(t,dt,z0,m){ var r=z0&&dt>.0005&&t>1.2?Math.log(m.z/z0)/dt:0, i, j, k, g, b, n=0, f=1-Math.exp(-dt*1.15), leve=-10*doux(t,OUV+.5,1.6);
      elan=r>elan?r:Math.max(r,elan*Math.exp(-dt*1.7)); for(i=0;i<30;i++) SEAU[i].length=0;                /* la poussiere garde son elan et ralentit doucement */
      for(i=0;i<grains.length;i++){ g=grains[i]; g.l+=dt; if(g.l>g.m||g.x<-40||g.y<-40||g.x>W+40||g.y>H+40) continue; var X=g.x*.0075, Y=g.y*.0075, h=t*.32;
        g.u+=((Math.cos(Y*1.3+h)*.8+Math.cos(Y*2.9-X*1.1-h*1.7+g.p*.12)*.45)*16-g.u)*f; g.v+=((Math.sin(X*1.2-h*.8)*.8+Math.sin(X*2.6+Y*.9+h*1.3+g.p*.12)*.45)*12+leve-g.v)*f;
        var e=elan*dt*g.z; g.x+=(g.x-m.fx)*e+g.u*dt; g.y+=(g.y-m.fy)*e+g.v*dt; grains[n++]=g;
        var q=g.l/g.m, a=Math.min(1,g.l*3.2+g.a), o=a*a*(3-2*a)*(1-q)*(1-q)*(1+2*q)*(.82+.18*Math.sin(t*2.4+g.p)); if(o>.03) SEAU[g.c*6+Math.min(5,o*6|0)].push(g); }
      grains.length=n; ctx.setTransform(D,0,0,D,0,0); ctx.globalCompositeOperation='lighter';
      for(k=0;k<30;k++){ b=SEAU[k]; if(!b.length) continue; ctx.globalAlpha=(k%6+.7)/6; ctx.fillStyle=TONS[k/6|0]; for(j=0;j<b.length;j++){ g=b[j]; ctx.fillRect(g.x-g.d/2,g.y-g.d/2,g.d,g.d); } }
      ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; }
    /* le carnet s'effrite, du trou vers les bords */
    tuiles=faitTuiles().map(function(c){ return ctx.createPattern(c,'repeat'); });
    function effrite(t,m){ var x=borne((t-OUV-.7)/1.45); if(x<=0) return; var R=Math.hypot(W,H)*.52, large=.75, av=(x*x*.35+x*.65)*(1+large);
      ctx.setTransform(1,0,0,1,0,0); ctx.globalCompositeOperation='destination-out'; for(var i=0;i<NT;i++){ var q=(av-large*i/NT)*R*1.04; if(q<=0) continue; ctx.fillStyle=tuiles[i]; ctx.beginPath(); ctx.arc(m.fx*D,m.fy*D,q*D,0,6.2832); ctx.fill(); } ctx.globalCompositeOperation='source-over'; }

    function halo(x,y,r,c0,c1,o){ var g=ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,'rgba('+c0+','+o+')'); g.addColorStop(.35,'rgba('+c1+','+o*.42+')'); g.addColorStop(1,'rgba('+c1+',0)'); ctx.fillStyle=g; ctx.fillRect(x-r,y-r,r*2,r*2); }
    function rayons(m,t,o){ if(o<=.01) return; ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.translate(m.fx,m.fy-.03*m.k); var R=Math.hypot(W,H)*.62;   /* quelques faisceaux lents et inegaux */
      for(var i=0;i<RAY.length;i++){ var q=RAY[i], a=q[0]+Math.sin(t*q[3]+i)*.05, w=q[1], l=R*q[2]*(.75+.25*Math.min(1,o)); ctx.save(); ctx.rotate(a); var g=ctx.createLinearGradient(0,0,l,0), v=o*q[4]*(.75+.25*Math.sin(t*2.1+i*1.7));
        g.addColorStop(0,'rgba(255,238,200,'+v+')'); g.addColorStop(.3,'rgba(240,200,136,'+v*.5+')'); g.addColorStop(1,'rgba(214,160,90,0)'); ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(0,-m.k*.03); ctx.lineTo(l,-l*w); ctx.lineTo(l,l*w); ctx.lineTo(0,m.k*.03); ctx.fill(); ctx.restore(); } ctx.restore(); }
    var RAY=[]; for(i=0;i<15;i++) RAY.push([i/15*6.283+(Math.random()-.5)*.3,.018+Math.random()*.05,.55+Math.random()*.45,.3+Math.random()*.4,.10+Math.random()*.16]);

    function dessine(now){
      var dt=Math.min(.05,(now-avant)/1000||.016); avant=now; var t=(now-t0)/1000, m=cadre(t), z0=zoom(Math.max(0,t-dt)), k, p, c, q, o;
      var L=.10+.14*doux(t,.4,.9)+.10*(eclair(t,CR1)+eclair(t,CR2))+.62*doux(t,CLAC,.32), eteint=doux(t,OUV+.45,1.15), pres=doux(t,.1,.95), net=doux(t,OUV+.3,.9), Lt=Math.max(L,.82*(1-doux(t,.05,.95)));   /* Lt : lueur du trou, qui se retire a l'approche puis jaillit */
      ctx.setTransform(D,0,0,D,0,0); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1; ctx.clearRect(0,0,W,H);
      if(t<OUV+2.35){
        /* le carnet */
        ctx.globalAlpha=1; repere(m); ctx.drawImage(carnet,FX+bx,FY+by,bw,bh); ctx.setTransform(D,0,0,D,0,0);
        ctx.fillStyle='rgba(6,3,10,'+(.34*pres)+')'; ctx.globalCompositeOperation='source-atop'; ctx.fillRect(0,0,W,H); ctx.globalCompositeOperation='source-over';
        /* ombre de la serrure sur le cuir, puis fond du mecanisme */
        repere(m); ctx.save(); ctx.translate(CX,CY+.03); ctx.scale(1,1.2); var g=ctx.createRadialGradient(0,0,.3,0,0,.62); g.addColorStop(0,'rgba(2,1,4,.8)'); g.addColorStop(1,'rgba(2,1,4,0)'); ctx.fillStyle=g; ctx.fillRect(-.7,-.7,1.4,1.4); ctx.restore();
        p=pose(1,t); c=centre(1); pieceT(m,p,c[0],c[1]); contour(C3); ctx.setTransform(D,0,0,D,0,0); if(ouvert){ ctx.globalCompositeOperation='destination-out'; ctx.globalAlpha=net; ctx.fillStyle='#000'; ctx.fill(); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; }
        ctx.fillStyle='rgba(8,5,12,'+(1-net)+')'; ctx.fill(); var rf=Math.min(m.k*.6,H*.5), li=Math.min(1,L*1.2)*(1-net);
        g=ctx.createRadialGradient(m.fx,m.fy,0,m.fx,m.fy,rf); g.addColorStop(0,'rgba(255,222,162,'+li+')'); g.addColorStop(.4,'rgba(222,164,98,'+li*.85+')'); g.addColorStop(.75,'rgba(138,84,50,'+li*.5+')'); g.addColorStop(1,'rgba(60,32,28,'+li*.12+')'); ctx.fillStyle=g; ctx.fill();
        /* les pieces */
        for(k=0;k<9;k++){ o=1-doux(t,OUV+(k<2?.5:k<4?.6:.8),.75); if(o<=0) continue; p=pose(k,t); c=centre(k); q=PIE[k]; ctx.globalAlpha=o; pieceT(m,p,c[0],c[1]); ctx.drawImage(pl,q[0],q[1],q[2],q[3],q[4],q[5],q[2]/720,q[3]/720);
          var ec=k<2?.12*eclair(t,CLAC):k<4?.5*eclair(t,CLAC):.42*eclair(t,ENC[k-4])+.3*eclair(t,CLAC); if(ec>.02){ ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=o*ec; ctx.drawImage(pl,q[0],q[1],q[2],q[3],q[4],q[5],q[2]/720,q[3]/720); ctx.globalCompositeOperation='source-over'; } }
        ctx.globalAlpha=1;
        effrite(t,m);
        /* la lumiere du trou ; une fois ouvert, on voit l'illustration au travers */
        if(ouvert){ trou(m,t); ctx.globalCompositeOperation='destination-out'; ctx.fillStyle='#000'; ctx.fill(); ctx.globalCompositeOperation='source-over'; }
        trou(m,t); var rr=Math.min(m.k*.36,Math.hypot(W,H)*.7), v=(1-eteint); g=ctx.createRadialGradient(m.fx,m.fy-rr*.08,0,m.fx,m.fy,rr);
        g.addColorStop(0,'rgba(255,'+Math.round(196+52*Lt)+','+Math.round(120+112*Lt)+','+Math.min(1,Lt*1.15)*v+')'); g.addColorStop(.6,'rgba(240,'+Math.round(160+44*Lt)+','+Math.round(86+66*Lt)+','+Math.min(1,Lt*Lt*1.7)*v+')'); g.addColorStop(1,'rgba(190,120,66,'+Math.min(1,Lt*Lt*1.3)*v+')');
        if(!ouvert){ ctx.fillStyle='#08050c'; ctx.fill(); } ctx.fillStyle=g; ctx.fill();
        /* elle deborde sur le metal et sur le cuir, seulement apres le clac */
        var fuite=doux(t,CLAC,.3)*(1-doux(t,OUV+.3,.95)); ctx.globalCompositeOperation='lighter'; halo(m.fx,m.fy,m.k*.3*(1+L),'255,206,140','190,116,58',.16*L); if(fuite>0){ halo(m.fx,m.fy,Math.min(m.k*1.15,Math.max(W,H)),'255,234,196','226,168,96',.62*fuite); }
        ctx.globalCompositeOperation='source-over'; rayons(m,t,fuite);
        ctx.setTransform(1,0,0,1,0,0); ctx.globalCompositeOperation='destination-out'; ctx.globalAlpha=pres*(1-.6*doux(t,OUV+.6,1)); ctx.imageSmoothingEnabled=true; ctx.drawImage(bord,0,0,cv.width,cv.height); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
      }
      var N=W<500?1:1.5, nb, j; if(!clac&&t>=CLAC){ clac=1; for(j=0;j<110*N;j++) seme(m,2); }
      if(t>.5&&t<OUV+1.3){ nb=(t<CLAC?.5:t<OUV?9:26)*N*dt*60; nb=(nb|0)+(Math.random()<nb%1?1:0); for(j=0;j<nb;j++) seme(m,t<CLAC?.5:1.4); } if(t>OUV) libere(t);
      poudre(t,dt,z0,m); if(t>FIN-1.2) cv.style.opacity=doux(FIN-t,0,1.2);
      if(!ouvert&&t>=OUV-.02){ ouvert=1; fig.style.setProperty('--mv','0%'); fig.classList.add('voile'); fin(); }
      if(ouvert){ var mv=m.k*.215/(H*.6)*100+17+110*doux(t,OUV+1.05,1.05); if(mv<175) fig.style.setProperty('--mv',mv.toFixed(1)+'%'); else fig.classList.remove('voile'); }
      if(t>FIN||(t>OUV+2.35&&!grains.length)){ stop(); }
    }
    function stop(){ if(fini) return; fini=true; cv.remove(); fig._mec=null; if(!ouvert){ ouvert=1; fin(); } fig.classList.remove('ouvre','voile'); fig.style.removeProperty('--mv'); }
    function boucle(now){ if(fini) return; if(!t0){ t0=now; } try{ dessine(now); }catch(e){ stop(); return; } if(!lance){ lance=1; fig.classList.add('ouvre'); } if(!fini) requestAnimationFrame(boucle); }
    fig._mec=stop; fig.appendChild(cv); sonne(); requestAnimationFrame(boucle); return true;
  }
  /* appele au toucher ; si les images ne sont pas encore la, on les attend un peu, sinon l'illustration apparait simplement */
  window.SerrureSecrets={ouvre:function(fig,fin){
    if(fig._mec) return; if(ouvre(fig,fin)) return;
    eveil(); charge(); fig.classList.add('attend'); var fait=false; function suite(){ if(fait) return; fait=true; fig.classList.remove('attend'); if(!ouvre(fig,fin)) fin(); }
    charge.p.then(suite,suite); setTimeout(suite,3500);
  }};
  document.documentElement.classList.add('seal-gl');
  F.forEach(function(f){ f.classList.add('mec'); var c=f.querySelector('.seal-cover'); if(c) c.addEventListener('pointerdown',charge,{passive:true}); });
  if(window.IntersectionObserver){ var ob=new IntersectionObserver(function(l){ if(l.some(function(e){ return e.isIntersecting; })){ ob.disconnect(); charge(); } },{rootMargin:'150% 0px'}); F.forEach(function(f){ ob.observe(f); }); } else charge();
})();
