/* Page /offre/ : seuil d'entrée. Une serrure dorée ; au toucher, son mécanisme se met en marche,
   la lumière s'ouvre dans le trou, puis s'écarte comme un voile sur la page, avec quelques grains d'or. */
(function(){
  window.__serrure=1;
  var html=document.documentElement; if(!html.classList.contains('seuil')) return;
  var box=document.getElementById('seuil'), cv=document.getElementById('seuil-c'), spot=document.getElementById('seuil-s'),
      btn=document.getElementById('seuil-b'), page=document.querySelector('main');
  var REG={"c2":[[0.4882,0.0109],[0.4755,0.0155],[0.4518,0.0345],[0.4382,0.05],[0.4255,0.0709],[0.4136,0.0855],[0.41,0.0864],[0.3918,0.0809],[0.3809,0.0727],[0.3718,0.0718],[0.3664,0.0736],[0.35,0.0864],[0.3291,0.1082],[0.3145,0.1282],[0.3073,0.1445],[0.2927,0.1445],[0.2873,0.1418],[0.2655,0.14],[0.2527,0.1409],[0.2309,0.1527],[0.2218,0.1618],[0.2109,0.1773],[0.21,0.1827],[0.2045,0.1909],[0.2027,0.2018],[0.1936,0.2191],[0.1382,0.2855],[0.1118,0.3291],[0.1045,0.3464],[0.1,0.3673],[0.1,0.3873],[0.1091,0.4245],[0.1082,0.4327],[0.0918,0.4455],[0.0691,0.4709],[0.0582,0.4964],[0.0545,0.5164],[0.0555,0.5409],[0.0582,0.5509],[0.0482,0.5564],[0.0227,0.5836],[0.0136,0.6009],[0.01,0.6218],[0.0127,0.6345],[0.0227,0.6555],[0.0536,0.6809],[0.0482,0.7036],[0.0482,0.7127],[0.0509,0.7282],[0.0591,0.7482],[0.0818,0.7745],[0.1,0.7882],[0.0891,0.8382],[0.09,0.8773],[0.1,0.9136],[0.11,0.9327],[0.1227,0.9509],[0.1782,1.0145],[0.19,1.0355],[0.2,1.0591],[0.2109,1.0745],[0.2282,1.0891],[0.2518,1.0982],[0.2755,1.1],[0.3027,1.0955],[0.3173,1.1264],[0.3255,1.1373],[0.3482,1.1591],[0.3591,1.1655],[0.3691,1.1682],[0.3882,1.1673],[0.4036,1.1609],[0.4155,1.1591],[0.42,1.1636],[0.4345,1.1936],[0.4509,1.2118],[0.4645,1.2209],[0.4782,1.2264],[0.4991,1.2273],[0.5118,1.2236],[0.5273,1.2136],[0.54,1.2009],[0.5655,1.1627],[0.5855,1.17],[0.6055,1.17],[0.62,1.1673],[0.6382,1.1564],[0.6582,1.1373],[0.6718,1.1127],[0.6745,1.0927],[0.6882,1.0927],[0.7164,1.0982],[0.73,1.0973],[0.7536,1.0882],[0.7718,1.0709],[0.7836,1.0509],[0.7836,1.0464],[0.8009,1.0118],[0.8582,0.9455],[0.8755,0.9182],[0.8836,0.8936],[0.8873,0.8627],[0.8864,0.8309],[0.8818,0.8064],[0.8818,0.7909],[0.89,0.7864],[0.9064,0.7709],[0.9245,0.74],[0.9291,0.7227],[0.9291,0.7036],[0.9264,0.69],[0.9691,0.6536],[0.9845,0.6309],[0.9855,0.6191],[0.9709,0.5927],[0.9391,0.5609],[0.9209,0.55],[0.9191,0.54],[0.9227,0.5327],[0.9245,0.5155],[0.9227,0.5027],[0.9173,0.4882],[0.8991,0.4609],[0.8873,0.4518],[0.8855,0.4455],[0.8764,0.4373],[0.88,0.4045],[0.8791,0.3736],[0.8745,0.3491],[0.8664,0.3264],[0.8482,0.2936],[0.7727,0.2],[0.7718,0.19],[0.7682,0.1809],[0.7591,0.1673],[0.7436,0.15],[0.7282,0.14],[0.7009,0.1409],[0.6945,0.1436],[0.6736,0.1464],[0.6473,0.1036],[0.6309,0.0864],[0.6145,0.0736],[0.6082,0.0718],[0.5945,0.0727],[0.5791,0.08],[0.5691,0.0882],[0.5618,0.0891],[0.5545,0.0809],[0.5418,0.0555],[0.53,0.0391],[0.5082,0.0191],[0.4964,0.0127]],"c3":[[0.2691,0.1991],[0.2527,0.2282],[0.2445,0.2318],[0.2255,0.2527],[0.2182,0.2691],[0.2064,0.2727],[0.1891,0.2836],[0.1718,0.3009],[0.15,0.3327],[0.1364,0.3682],[0.1364,0.4055],[0.1409,0.4318],[0.1545,0.4582],[0.1518,0.47],[0.1591,0.4791],[0.1636,0.4891],[0.1691,0.4918],[0.1736,0.4982],[0.1891,0.5473],[0.1936,0.5727],[0.1991,0.6309],[0.1982,0.6509],[0.2009,0.6582],[0.1991,0.6791],[0.1873,0.7],[0.1745,0.7118],[0.1636,0.7418],[0.1418,0.7773],[0.1418,0.7818],[0.1327,0.8018],[0.1282,0.8182],[0.1255,0.8391],[0.1255,0.8618],[0.1291,0.8818],[0.14,0.9073],[0.1491,0.9218],[0.1691,0.9464],[0.2073,0.9836],[0.2118,0.9855],[0.2418,1.0191],[0.2664,1.0355],[0.3118,1.0282],[0.3227,1.0291],[0.3491,1.02],[0.3655,1.0236],[0.4055,1.0236],[0.4236,1.02],[0.4355,1.0227],[0.4409,1.0264],[0.4464,1.0245],[0.4655,1.0255],[0.4891,1.02],[0.4964,1.0245],[0.5273,1.03],[0.5527,1.0236],[0.5564,1.0209],[0.6109,1.0255],[0.6336,1.0227],[0.6709,1.03],[0.72,1.0318],[0.7364,1.02],[0.7536,1.0027],[0.7645,0.9873],[0.7718,0.9836],[0.8209,0.9327],[0.8409,0.9009],[0.8509,0.8682],[0.8518,0.8382],[0.8482,0.8164],[0.8355,0.7873],[0.8336,0.7736],[0.8264,0.7655],[0.8018,0.7264],[0.7945,0.6964],[0.7936,0.6845],[0.7891,0.68],[0.7909,0.66],[0.7855,0.6318],[0.7955,0.6118],[0.8055,0.6],[0.8036,0.5945],[0.7882,0.5818],[0.7918,0.5745],[0.7891,0.57],[0.7909,0.55],[0.8009,0.5482],[0.7973,0.5409],[0.7964,0.5255],[0.8,0.5127],[0.8082,0.5009],[0.8,0.4964],[0.8009,0.4855],[0.8036,0.48],[0.81,0.4755],[0.8173,0.4782],[0.8291,0.4645],[0.8291,0.4555],[0.8355,0.44],[0.8391,0.4218],[0.84,0.3855],[0.8382,0.3727],[0.8318,0.35],[0.82,0.3245],[0.7936,0.29],[0.7818,0.2782],[0.77,0.2718],[0.7618,0.26],[0.7527,0.2545],[0.7573,0.2427],[0.73,0.2136],[0.7209,0.2182],[0.7091,0.2],[0.6991,0.2036],[0.6809,0.2282],[0.6618,0.2291],[0.6582,0.2327],[0.6536,0.2327],[0.6427,0.2509],[0.6345,0.2545],[0.6173,0.2545],[0.6064,0.26],[0.5818,0.2555],[0.5736,0.2509],[0.5736,0.24],[0.5655,0.2427],[0.5609,0.2391],[0.5609,0.2173],[0.5445,0.2318],[0.5382,0.2473],[0.5336,0.2509],[0.52,0.2518],[0.5109,0.2573],[0.49,0.25],[0.4718,0.2582],[0.4645,0.2527],[0.4491,0.2527],[0.4418,0.2464],[0.4309,0.2555],[0.3882,0.2573],[0.3709,0.26],[0.36,0.2527],[0.3427,0.2509],[0.3327,0.2364],[0.3209,0.2336],[0.3109,0.2236],[0.2991,0.2218],[0.2818,0.2009]],"c5":[[0.4345,0.3073],[0.4136,0.3155],[0.3882,0.3291],[0.3591,0.3509],[0.3436,0.3664],[0.3264,0.3891],[0.3173,0.4045],[0.3055,0.4318],[0.3,0.4509],[0.2955,0.4818],[0.2964,0.5109],[0.2991,0.5273],[0.31,0.5609],[0.3355,0.61],[0.3382,0.6236],[0.3382,0.6364],[0.33,0.6836],[0.3027,0.7873],[0.2918,0.84],[0.2882,0.8709],[0.2882,0.9082],[0.2909,0.9227],[0.2973,0.9355],[0.3091,0.9473],[0.3209,0.9536],[0.3364,0.9582],[0.3718,0.9636],[0.4491,0.9682],[0.5436,0.9682],[0.6018,0.9645],[0.6409,0.9582],[0.6491,0.9555],[0.6618,0.9482],[0.6755,0.9336],[0.6827,0.9173],[0.6873,0.8891],[0.6873,0.86],[0.6818,0.8155],[0.6727,0.77],[0.6509,0.6809],[0.6455,0.6527],[0.6427,0.63],[0.6427,0.6218],[0.6464,0.6045],[0.67,0.5582],[0.6764,0.5409],[0.6818,0.5173],[0.6836,0.4991],[0.6836,0.48],[0.6809,0.4591],[0.6755,0.4364],[0.6682,0.4164],[0.6573,0.3945],[0.6382,0.3673],[0.6227,0.3509],[0.6091,0.3391],[0.5827,0.3218],[0.5664,0.3136],[0.5436,0.3055],[0.5209,0.3],[0.5064,0.2982],[0.4718,0.2991],[0.4509,0.3027]],"c6":[[0.4445,0.3191],[0.4164,0.33],[0.3918,0.3436],[0.3727,0.3582],[0.3527,0.3782],[0.3391,0.3964],[0.3309,0.41],[0.3209,0.4318],[0.3155,0.4491],[0.3118,0.4673],[0.31,0.4864],[0.31,0.4991],[0.3127,0.5218],[0.3164,0.5364],[0.3255,0.56],[0.3491,0.6018],[0.3536,0.6209],[0.3536,0.6382],[0.3518,0.6545],[0.3445,0.69],[0.3173,0.7945],[0.3073,0.8427],[0.3036,0.8773],[0.3036,0.8955],[0.3064,0.9164],[0.3118,0.9273],[0.3191,0.9345],[0.3273,0.9391],[0.3473,0.9445],[0.3845,0.9491],[0.45,0.9527],[0.5418,0.9527],[0.5982,0.9491],[0.6364,0.9427],[0.6491,0.9373],[0.66,0.9273],[0.6655,0.9173],[0.6709,0.8945],[0.6718,0.8691],[0.6664,0.8182],[0.6555,0.7655],[0.6364,0.6873],[0.63,0.6536],[0.6273,0.6282],[0.6282,0.6127],[0.6309,0.6018],[0.6527,0.5609],[0.6627,0.5345],[0.6682,0.5064],[0.6682,0.4745],[0.6655,0.4564],[0.6609,0.4391],[0.6473,0.4064],[0.6327,0.3836],[0.6173,0.3655],[0.6055,0.3545],[0.5782,0.3355],[0.5464,0.3209],[0.5118,0.3127],[0.4755,0.3127]],"c7":[[0.5482,0.3373],[0.5209,0.3291],[0.4873,0.3264],[0.4518,0.3318],[0.4291,0.34],[0.4127,0.3482],[0.3955,0.3591],[0.3691,0.3818],[0.3491,0.4082],[0.3345,0.4382],[0.33,0.4536],[0.3264,0.4745],[0.3273,0.5155],[0.33,0.5291],[0.3364,0.5482],[0.3436,0.5636],[0.3645,0.5982],[0.37,0.6182],[0.37,0.6355],[0.3636,0.6755],[0.3309,0.8064],[0.3209,0.8627],[0.3209,0.9073],[0.3255,0.9182],[0.33,0.9227],[0.3355,0.9255],[0.3636,0.9309],[0.4255,0.9355],[0.5591,0.9355],[0.6055,0.9318],[0.6282,0.9282],[0.6427,0.9218],[0.6464,0.9182],[0.6509,0.91],[0.6555,0.8864],[0.6555,0.8645],[0.6527,0.8364],[0.6445,0.7918],[0.62,0.6873],[0.6118,0.6355],[0.6118,0.6136],[0.6164,0.5955],[0.6409,0.5509],[0.65,0.5227],[0.6527,0.5064],[0.6527,0.4736],[0.6473,0.4455],[0.6382,0.4218],[0.63,0.4064],[0.6164,0.3873],[0.6,0.37],[0.5855,0.3582],[0.5718,0.3491]],"c8":[[0.4518,0.3891],[0.4391,0.3936],[0.42,0.4036],[0.4064,0.4136],[0.3891,0.4309],[0.38,0.4436],[0.3709,0.4609],[0.3627,0.4873],[0.3609,0.5173],[0.3645,0.5409],[0.37,0.5564],[0.3773,0.5709],[0.3918,0.5927],[0.3927,0.6073],[0.3836,0.6573],[0.38,0.67],[0.3518,0.8109],[0.35,0.8255],[0.35,0.8382],[0.3518,0.8473],[0.3582,0.8591],[0.3691,0.8655],[0.38,0.8682],[0.41,0.8718],[0.4573,0.8745],[0.5273,0.8745],[0.5682,0.8718],[0.5982,0.8673],[0.6073,0.8636],[0.6127,0.8582],[0.6155,0.8527],[0.6164,0.8436],[0.5955,0.7191],[0.5836,0.6591],[0.5782,0.6245],[0.5773,0.6091],[0.5809,0.5982],[0.6018,0.57],[0.61,0.5536],[0.6145,0.54],[0.6173,0.5264],[0.6182,0.4982],[0.6136,0.4745],[0.6027,0.4491],[0.59,0.4309],[0.5718,0.4127],[0.5518,0.3991],[0.5282,0.3891],[0.5064,0.3845],[0.4845,0.3836],[0.4673,0.3855]],"c9":[[0.4718,0.4164],[0.4536,0.4218],[0.4391,0.4291],[0.4273,0.4373],[0.4118,0.4527],[0.4036,0.4645],[0.3955,0.4818],[0.3918,0.4964],[0.3909,0.53],[0.3973,0.5545],[0.41,0.5782],[0.4336,0.6045],[0.4382,0.6145],[0.4345,0.6391],[0.4027,0.7882],[0.4,0.8064],[0.4,0.8173],[0.4018,0.8227],[0.4073,0.8282],[0.4155,0.8318],[0.4573,0.8345],[0.5109,0.8345],[0.57,0.8309],[0.5773,0.8282],[0.5818,0.8236],[0.5827,0.8064],[0.5536,0.6436],[0.5509,0.6227],[0.5509,0.6064],[0.5545,0.5973],[0.5745,0.5709],[0.5836,0.5491],[0.5882,0.5273],[0.5882,0.5091],[0.5855,0.4918],[0.5782,0.4709],[0.5709,0.4582],[0.5527,0.4382],[0.54,0.4291],[0.5209,0.42],[0.5027,0.4155]],"trou":[[0.4727,0.4255],[0.4618,0.4286],[0.4478,0.4347],[0.4347,0.4434],[0.4233,0.4537],[0.4152,0.4637],[0.4079,0.4763],[0.4037,0.4866],[0.4004,0.5011],[0.3998,0.5276],[0.4026,0.5421],[0.4071,0.555],[0.4185,0.5753],[0.4403,0.5993],[0.4442,0.6057],[0.447,0.6144],[0.4461,0.6264],[0.4127,0.7857],[0.4093,0.8066],[0.4093,0.8156],[0.4129,0.8211],[0.4177,0.8234],[0.4464,0.8262],[0.5181,0.8265],[0.5684,0.8228],[0.5739,0.8195],[0.5748,0.8111],[0.5494,0.6655],[0.5427,0.6164],[0.5435,0.6066],[0.546,0.5971],[0.5667,0.5684],[0.5765,0.546],[0.5804,0.5206],[0.5773,0.493],[0.572,0.4774],[0.5633,0.4623],[0.5497,0.447],[0.5382,0.4383],[0.5229,0.4302],[0.5059,0.4252],[0.4883,0.4238]]}, RATIO=1117/900;
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var VIT=1;                                     /* 1 au toucher (calé sur le son) ; un peu plus vif quand la serrure s'ouvre seule, sans son */
  var fini=false, parti=0, garde=0, raf=0;
  page.inert=true;
  function libere(){ if(!html.classList.contains('seuil')) return; page.inert=false; html.classList.remove('seuil'); try{ dispatchEvent(new Event('seuil-passe')); }catch(e){} }
  function fin(){ if(fini) return; fini=true; silence(); cancelAnimationFrame(raf); clearTimeout(garde); libere(); box.remove(); removeEventListener('resize',recale); }
  function fondu(){ silence(); box.style.transition='opacity .7s ease'; box.style.opacity='0'; libere(); setTimeout(fin,720); }
  try{ history.scrollRestoration='manual'; }catch(e){} if(window.scrollY) scrollTo(0,0);
  addEventListener('scroll',function(){ if(html.classList.contains('seuil')&&window.scrollY) scrollTo(0,0); });
  function retient(e){ if(html.classList.contains('seuil')&&e.cancelable) e.preventDefault(); }                 /* on bloque le geste, jamais la page : rien ne se recale quand la serrure s'efface */
  box.addEventListener('touchmove',retient,{passive:false}); box.addEventListener('wheel',retient,{passive:false});
  addEventListener('keydown',function(e){ if([' ','PageDown','PageUp','End','Home','ArrowDown','ArrowUp'].indexOf(e.key)>=0&&!(e.key===' '&&document.activeElement===document.getElementById('seuil-b'))) retient(e); });
  function memo(){ try{ sessionStorage.setItem('offre-seuil','1'); }catch(e){} }

  var ctx=cv.getContext('2d'), D=1, W=0, H=0, HV=0, OY=0, SY=0, vus=0, lx=0, ly=0, lw=0, pieces=null, points=null, masque=null, aura=null, t0=performance.now(), avant=0;
  var CX=.49, CY=.62, FX=.4899, FY=.545;           /* centre de la serrure, centre du trou (largeur de la serrure = 1) */
  function taille(){
    D=Math.min(window.devicePixelRatio||1,2); W=box.clientWidth; H=box.clientHeight;
    HV=Math.min(H,window.innerHeight||H); cv.width=Math.round(W*D); cv.height=Math.round(H*D);
    var r=spot.getBoundingClientRect(), b=box.getBoundingClientRect(); OY=Math.max(0,-box.offsetTop); lx=r.left-b.left; ly=r.top-b.top; lw=r.width; SY=spot.offsetTop;
  }

  /* ---- découpe du dessin en pièces mobiles ---- */
  function trace(c,p,k){ c.moveTo(p[0][0]*k,p[0][1]*k); for(var i=1;i<p.length;i++) c.lineTo(p[i][0]*k,p[i][1]*k); c.closePath(); }
  function decoupe(img){
    var w=900,h=1117, plein=[[-.1,-.1],[1.1,-.1],[1.1,1.4],[-.1,1.4]], g=[[-.1,-.1],[.4909,-.1],[.4909,1.4],[-.1,1.4]], d=[[.4909,-.1],[1.1,-.1],[1.1,1.4],[.4909,1.4]];
    var def=[[plein,REG.c2],[REG.c2,REG.c3],[REG.c3,REG.c5,g],[REG.c3,REG.c5,d],[REG.c5,REG.c6],[REG.c6,REG.c7],[REG.c7,REG.c8],[REG.c8,REG.c9],[REG.c9,null]];
    points=[];
    var n=(W<700?46:80);
    pieces=def.map(function(q,k){
      var o=document.createElement('canvas'); o.width=w; o.height=h; var c=o.getContext('2d',{willReadFrequently:true});
      c.save(); if(q[2]){ c.beginPath(); trace(c,q[2],w); c.clip(); }
      c.beginPath(); trace(c,q[0],w); if(q[1]) trace(c,q[1],w); c.clip('evenodd'); c.drawImage(img,0,0,w,h); c.restore();
      var a=c.getImageData(0,0,w,h).data, x0=w,y0=h,x1=0,y1=0,or=[],x,y;
      for(y=0;y<h;y+=2) for(x=0;x<w;x+=2) if(a[(y*w+x)*4+3]>110){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; or.push(x,y); }
      x0=Math.max(0,x0-10); y0=Math.max(0,y0-10); x1=Math.min(w,x1+11); y1=Math.min(h,y1+11);
      var m=Math.round(n*(or.length/2)/92000)+2;
      for(var i=0;i<m;i++){ var j=(Math.random()*or.length/2|0)*2; points.push([k,or[j]/w,or[j+1]/w]); }
      var f=document.createElement('canvas'); f.width=x1-x0; f.height=y1-y0; var e=f.getContext('2d');
      e.drawImage(o,-x0,-y0); e.globalCompositeOperation='source-in';
      var gr=e.createLinearGradient(0,-y0,w*.35,h-y0);
      gr.addColorStop(0,'#ecd6a2'); gr.addColorStop(.3,'#cda262'); gr.addColorStop(.52,'#e6cc93'); gr.addColorStop(.75,'#bd9150'); gr.addColorStop(1,'#dfc48a');
      e.fillStyle=gr; e.fillRect(0,0,f.width,f.height); o.width=o.height=0;
      if(k){ e.globalCompositeOperation='destination-over'; e.translate(-x0,-y0); if(q[2]){ e.beginPath(); e.rect(k==2?-9:.4909*w-4,-9,k==2?.4909*w+13:w,h+18); e.clip(); }
        e.fillStyle=e.strokeStyle=['','#0e0919','#0d0918','#0d0918','#0c0816','#0b0714','#0a0712','#090610','#08050e'][k]; e.lineJoin='round'; e.lineWidth=16;
        e.beginPath(); trace(e,q[0],w); trace(e,k==8?REG.trou:q[1],w); e.fill('evenodd'); e.beginPath(); trace(e,q[0],w); e.stroke(); }
      return {im:f,x:x0/w,y:y0/w,w:f.width/w,h:f.height/w};
    });
  }

  /* ---- mouvement : chaque pièce avance par crans, avec un léger rebond ---- */
  function borne(x){ return x<0?0:x>1?1:x; }
  function doux(t,a,d){ var x=borne((t-a)/d); return x*x*x*(x*(x*6-15)+10); }
  function cran(t,a,d){ var x=borne((t-a)/d); if(x<=0) return 0; if(x>=1) return 1; x-=1; return 1+2.4*x*x*x+1.4*x*x; }
  /* cinq gorges se décalent, du trou vers l'extérieur, puis s'enclenchent une à une ; les deux panneaux (les pênes) se rétractent au clac */
  var CRAN1=.13, CRAN2=.44, CLAC=1, CLAC2=1.27, OUV=1.62, FIN=OUV+4.9;     /* les instants exacts de audio/serrure-offre.mp3 : la clé, deux crans, deux verrous, puis les gonds */
  var PRISE=[CRAN2-.03,CRAN2,CLAC-.05,CLAC-.02,CLAC];                       /* quand chaque cadre s'enclenche */
  var GORGE=[[-.030,1.6],[.027,-1.3],[-.026,1.9],[.024,-1.5],[-.021,1.2]];                              /* décalage et inclinaison de chaque cadre, du plus grand au plus petit */
  function verrou(t,a){ var x=borne((t-a+.13)/.13), y=t-a; return (1-x*x*x)-(y>0?.13*Math.exp(-y*20)*Math.sin(y*58):0); }   /* 1 = décalé, 0 = enclenché */
  function eclair(t,a){ var y=t-a; return y<0?0:Math.exp(-y*5.5); }
  function coup(x){ return x<0?0:Math.exp(-x*13)*Math.cos(x*62); }
  function choc(t){ return coup(t-CLAC)+.6*coup(t-CLAC2); }
  function pose(k,t){                                /* décalage, rotation, échelle (repère de la serrure) */
    var p={x:0,y:0,r:0,s:1}, o=doux(t,OUV-.15,1.5);
    if(k<2){ p.s=1-.012*choc(t)+.55*o; }                                                        /* le contour reste en place */
    else if(k<4){ var c=k==2?-1:1, fer=k==2?CLAC:CLAC2, e=doux(t,.04,.24)*verrou(t,fer-.02);
      p.y=c*.02*e; p.x=c*(-.007*e+.05*cran(t,fer-.04,.15)+.36*o); p.r=c*.16*o; p.s=1+.18*o; }
    else { var i=k-4, d=doux(t,.01+(4-i)*.03,.2)*verrou(t,PRISE[i]); p.y=GORGE[i][0]*d; p.x=.004*(i%2?1:-1)*d; p.r=GORGE[i][1]*Math.PI/180*d; p.s=1-.02*choc(t)+.06*cran(t,CLAC,.4)+.12*o; }
    return p;
  }
  function zoom(t){ var x=borne((t-OUV)/1.75); x=x*x*(1.6-.6*x); return Math.exp(x*Math.log(Math.max(W,H*.84)/(lw*.2)*3.15))*(1+.16*doux(t,0,1.2)); }
  function cadre(t){                                 /* passage du repère serrure à l'écran, avec avancée dans le trou */
    var z=zoom(t), g=doux(t,OUV,1.3), fx=lx+FX*lw, fy=ly+FY*lw;
    return {z:z,k:lw*z,fx:fx+(W/2-fx)*g,fy:fy+(OY+HV*.5-fy)*g+5*choc(t)};
  }
  function courbe(c,p){                              /* contour du trou lissé, net même en très gros plan */
    var n=p.length, a=p[n-1], b=p[0]; c.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2);
    for(var i=0;i<n;i++){ a=p[i]; b=p[(i+1)%n]; c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2); }
  }
  function applique(c,m,p,cx,cy){ c.setTransform(D*m.k,0,0,D*m.k,D*(m.fx-FX*m.k),D*(m.fy-FY*m.k)); c.translate(cx+p.x,cy+p.y); c.rotate(p.r); c.scale(p.s,p.s); c.translate(-cx,-cy); }
  function centre(k){ return k<2?[CX,CY]:[FX,k<4?.62:.58]; }

  /* ---- poussière d'or : peu de grains, doux et lumineux, portés par un même courant ---- */
  var grains=[], eclat=0, elan=0, GRAIN=null, MAX=170, lent=[0,0];
  function rond(n,st){ var o=document.createElement('canvas'); o.width=o.height=n; var e=o.getContext('2d'), g=e.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2); st.forEach(function(q){ g.addColorStop(q[0],q[1]); }); e.fillStyle=g; e.fillRect(0,0,n,n); return o; }
  function faitGrains(){ GRAIN=[['255,250,238','238,200,134'],['255,238,200','222,172,96'],['246,216,160','198,144,74']].map(function(c){ return rond(64,[[0,'rgba('+c[0]+',1)'],[.11,'rgba('+c[0]+',.96)'],[.2,'rgba('+c[1]+',.62)'],[.4,'rgba('+c[1]+',.2)'],[.7,'rgba('+c[1]+',.05)'],[1,'rgba('+c[1]+',0)']]); });
    GRAIN.push(rond(64,[[0,'rgba(240,190,112,.34)'],[.3,'rgba(236,182,102,.25)'],[.62,'rgba(228,168,88,.09)'],[1,'rgba(224,160,80,0)']])); }      /* le dernier : une bulle de lumière, floue */
  function grain(x,y,u,v,z){ if(grains.length>=MAX) return; var h=Math.random(), b=h>.94;
    grains.push({x:x,y:y,u:u,v:v,z:z,c:b?3:h<.3?0:h<.7?1:2,d:b?20+Math.random()*16:h<.24||h>.7?9+Math.random()*6:5+Math.random()*3.5,o:b?.55:.6+Math.random()*.4,l:0,m:3+Math.random()*2.8,p:Math.random()*6.3}); }
  function dansTrou(){ var a=Math.random()*6.283, r=Math.sqrt(Math.random()); return Math.random()<.6 ? [FX+Math.cos(a)*r*.088,.514+Math.sin(a)*r*.088] : [FX+(Math.random()-.5)*.14,.6+Math.random()*.21]; }
  function seme(m,force){ var q=dansTrou(), a=Math.atan2(q[1]-FY,q[0]-FX)+(Math.random()-.5)*1.2, v=(14+Math.random()*46)*force;
    grain(m.fx+(q[0]-FX)*m.k,m.fy+(q[1]-FY)*m.k,Math.cos(a)*v,Math.sin(a)*v-6,.2+Math.random()*.8); }
  function libereLignes(t){                          /* quelques éclats d'or se détachent des traits qui s'effacent */
    for(var i=0;i<points.length;i++){ var p=points[i]; if(p[3]===undefined) p[3]=OUV-.1+Math.random()*.8+(p[0]<2?0:p[0]<4?.1:.25);
      if(p[3]!==-1&&t>=p[3]){ p[3]=-1; var m=cadre(t), o=pose(p[0],t), c=centre(p[0]), x=(p[1]-c[0])*o.s,y=(p[2]-c[1])*o.s, X=c[0]+o.x+x*Math.cos(o.r)-y*Math.sin(o.r), Y=c[1]+o.y+x*Math.sin(o.r)+y*Math.cos(o.r);
        var a=Math.atan2(Y-FY,X-FX)+.9, v=6+Math.random()*26; grain(m.fx+(X-FX)*m.k,m.fy+(Y-FY)*m.k,Math.cos(a)*v,Math.sin(a)*v,.1+Math.random()*.45); } }
  }
  function poudre(t,dt,z0,m,now){
    var r=z0&&dt>.0005?Math.log(m.z/z0)/dt:0, i,g,n=0;
    elan=r>elan?r:Math.max(r,elan*Math.exp(-dt*1.4));                              /* quand l'avancée s'arrête, la poussière garde son élan et ralentit doucement */
    if(!GRAIN) faitGrains();
    var leve=parti?-15*doux(t,OUV+.6,1.6):-4, f=1-Math.exp(-dt*.9);
    for(i=0;i<grains.length;i++){ g=grains[i]; g.l+=dt; if(g.l>g.m||g.x<-60||g.y<-60||g.x>W+60||g.y>H+60) continue;
      var X=g.x*.005, Y=g.y*.005, h=now*.24, fu=Math.cos(Y*1.3+h)*.8+Math.cos(Y*2.3-X*1.1-h*1.5+g.p*.2)*.45, fv=Math.sin(X*1.2-h*.8)*.8+Math.sin(X*2.1+Y*.9+h*1.2+g.p*.2)*.45;      /* un seul courant, lisse, partagé par tous */
      g.u+=(fu*14-g.u)*f; g.v+=(fv*9+leve*(.6+g.z)-g.v)*f;
      var e=elan*g.z, vx=(g.x-m.fx)*e+g.u, vy=(g.y-m.fy)*e+g.v; g.x+=vx*dt; g.y+=vy*dt; grains[n++]=g;
      var a=Math.min(1,g.l*1.9), q=Math.min(1,(g.m-g.l)/(g.m*.5)), o=a*a*(3-2*a)*q*q*(3-2*q)*g.o*(.86+.14*Math.sin(now*1.7+g.p)); if(o<.02) continue;
      var w=Math.sqrt(vx*vx+vy*vy), k=g.c<3?1+Math.min(.9,Math.max(0,w-190)/420):1; ctx.globalAlpha=o;
      if(k>1.04){ var ca=vx/w, sa=vy/w, k2=1/Math.sqrt(k); ctx.setTransform(D*ca*k,D*sa*k,-D*sa*k2,D*ca*k2,D*g.x,D*g.y); } else ctx.setTransform(D,0,0,D,D*g.x,D*g.y);       /* emporté par la vitesse, le grain s'étire en trait de lumière */
      ctx.drawImage(GRAIN[g.c],-g.d/2,-g.d/2,g.d,g.d); }
    grains.length=n; ctx.globalAlpha=1; ctx.setTransform(D,0,0,D,0,0);
  }

  /* ---- la lumière s'écarte : un voile qui s'ouvre au centre, à bord très doux et jamais rond ---- */
  function faitMasque(){ var n=256, o=document.createElement('canvas'), e=o.getContext('2d'), i; o.width=o.height=n;
    function tache(x,y,q,al){ var g=e.createRadialGradient(x,y,0,x,y,q); g.addColorStop(0,'rgba(0,0,0,'+al+')'); g.addColorStop(.42,'rgba(0,0,0,'+al*.9+')'); g.addColorStop(.7,'rgba(0,0,0,'+al*.36+')'); g.addColorStop(.88,'rgba(0,0,0,'+al*.08+')'); g.addColorStop(1,'rgba(0,0,0,0)'); e.fillStyle=g; e.fillRect(0,0,n,n); }
    tache(n/2,n/2,n*.42,1); for(i=0;i<7;i++){ var a=i*.8976+Math.random()*.5, d=n*(.1+Math.random()*.07); tache(n/2+Math.cos(a)*d,n/2+Math.sin(a)*d,n*(.24+Math.random()*.08),.62); } masque=o; ambre=document.createElement('canvas'); ambre.width=ambre.height=n; e=ambre.getContext('2d'); e.drawImage(o,0,0); e.globalCompositeOperation='source-in'; e.fillStyle='#dc9a4c'; e.fillRect(0,0,n,n); }
  function faitAura(){ var o=document.createElement('canvas'), e=o.getContext('2d'); o.width=420; o.height=450; e.setTransform(600,0,0,600,-(FX-.35)*600,-.2*600); e.beginPath(); courbe(e,REG.trou); e.shadowColor='rgba(246,222,172,.9)'; e.shadowBlur=46; e.fillStyle='#f6dea6'; e.fill(); aura=o; }      /* la lueur autour du trou, calculée une seule fois */
  var ambre=null, VOILE=1.02, DUREE=2.1;
  function inonde(m,xv,al){ if(al<.004) return; var R=Math.hypot(W,H)*.62, am=doux(xv,.1,.7), ab=[222,142,58], te=function(a,b){ return 'rgb('+a.map(function(v,i){ v+=(b[i]-v)*am; return Math.round(v+(ab[i]-v)*(1-al)); }).join(',')+')'; }, g=ctx.createRadialGradient(m.fx,m.fy-R*.08,0,m.fx,m.fy,R);      /* ambre d'abord, puis claire : jamais de brume grise sur le noir */
    g.addColorStop(0,te([255,248,232],[250,222,166])); g.addColorStop(.38,te([247,228,190],[238,198,132])); g.addColorStop(.75,te([226,190,130],[206,154,86])); g.addColorStop(1,te([176,130,76],[146,96,52]));
    ctx.setTransform(D,0,0,D,0,0); ctx.globalAlpha=al; ctx.fillStyle=g; ctx.fillRect(0,0,W,H); ctx.globalAlpha=1; }
  function ecarte(t,m){
    var x=borne((t-OUV-VOILE)/DUREE); if(x<=0) return; if(!masque) faitMasque();
    var R=Math.hypot(W,H)*.5, e=x*x*(1.55-.55*x), q=R*(.5+2.7*e), k=D*q/128, a0=doux(x,0,.3);
    ctx.globalCompositeOperation='source-atop'; ctx.globalAlpha=.85*a0; ctx.setTransform(k*1.36,0,0,k*1.36,D*m.fx,D*m.fy); ctx.rotate(.5*x); ctx.drawImage(ambre,-128,-128,256,256);      /* le bord du voile se teinte d'ambre : jamais gris sur le violet */
    ctx.globalCompositeOperation='destination-out'; ctx.globalAlpha=a0;
    ctx.setTransform(k,0,0,k,D*m.fx,D*m.fy); ctx.rotate(.5*x); ctx.drawImage(masque,-128,-128,256,256);
    var fd=doux(x,.35,.65); if(fd>0){ ctx.globalAlpha=fd; ctx.setTransform(D,0,0,D,0,0); ctx.fillStyle='#000'; ctx.fillRect(0,0,W,H); }
    ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; ctx.setTransform(D,0,0,D,0,0);
  }

  /* ---- une image ---- */
  /* en attendant l'appui : la lueur respire et une onde de lumière court sur les traits, du trou vers le contour, au rythme de la basse */
  var BAT=4.6, PREM=1.2, traits=null, onde=null;
  function battement(s){ return calm||s<PREM?-1:(s-PREM)%BAT; }
  function pouls(s){ var x=battement(s); return x<0?0:(1-Math.exp(-x*5))*Math.exp(-x*1.1)*1.35; }
  function preparTraits(img){ var w=Math.min(900,Math.round(lw*D)), h=Math.round(w*1117/900), c; traits=document.createElement('canvas'); onde=document.createElement('canvas'); traits.width=onde.width=w; traits.height=onde.height=h;
    c=traits.getContext('2d'); c.drawImage(img,0,0,w,h); c.globalCompositeOperation='source-in'; c.fillStyle='#f4d5a0'; c.fillRect(0,0,w,h); }
  function court(s,m,o){ var x=battement(s)/2.7; if(!traits||x<=0||x>=1||o<.02) return; var w=onde.width, c=onde.getContext('2d'), q=.06+.66*(1-Math.pow(1-x,1.7)), f=Math.sin(Math.PI*Math.pow(x,.6));
    var g=c.createRadialGradient(FX*w,FY*w,Math.max(0,q-.2)*w,FX*w,FY*w,(q+.07)*w); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(.72,'#000'); g.addColorStop(1,'rgba(0,0,0,0)');
    c.globalCompositeOperation='copy'; c.fillStyle=g; c.fillRect(0,0,w,onde.height); c.globalCompositeOperation='source-in'; c.drawImage(traits,0,0);
    ctx.save(); ctx.setTransform(D,0,0,D,0,0); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=.56*f*o; ctx.drawImage(onde,m.fx-FX*m.k,m.fy-FY*m.k,m.k,m.k*1117/900); ctx.restore(); }
  var fond=null; function faitFond(){ fond=document.createElement('canvas'); fond.width=cv.width; fond.height=cv.height; var e=fond.getContext('2d',{alpha:false}), g; e.setTransform(D,0,0,D,0,0); e.fillStyle='#0b0815'; e.fillRect(0,0,W,H);      /* le fond ne bouge pas : peint une seule fois */
    g=e.createRadialGradient(W/2,H*.4,0,W/2,H*.4,Math.max(W,H)*.75); g.addColorStop(0,'rgba(46,27,72,.75)'); g.addColorStop(1,'rgba(11,8,21,0)'); e.fillStyle=g; e.fillRect(0,0,W,H); }
  var leger=0, cv2=null, prec=0, reste=0, bord=0;
  function prepare(){ if(D<=1.3||W>=900) return; cv2=document.createElement('canvas'); cv2.width=Math.round(W*1.3); cv2.height=Math.round(H*1.3); cv2.style.visibility='hidden'; cv.parentNode.insertBefore(cv2,cv.nextSibling); cv2.getContext('2d').clearRect(0,0,1,1); }
  function dessine(now){
    if(!parti&&++vus%12===0&&(spot.offsetTop!==SY||box.clientWidth!==W)) taille();                 /* les barres du navigateur ont bougé : la serrure reste au-dessus de son texte */
    var dt=Math.min(.05,(now-avant)/1000||.016); avant=now; if(parti&&!leger&&(now-parti)/1000*VIT>OUV+.55){ leger=1; if(cv2){ var vieux=cv; cv=cv2; ctx=cv.getContext('2d'); D=1.3; cv.style.visibility='visible'; setTimeout(function(){ vieux.remove(); vieux.width=vieux.height=0; },220); } } var s=(now-t0)/1000, t=parti?(now-parti)/1000*VIT:0, k, g;
    var m=cadre(t), z0=dt&&parti?zoom(Math.max(0,t-dt*VIT)):1, vie=borne(s/1.1), souffle=.5+.5*Math.sin(s*1.5);
    var L=.24+.05*souffle+.27*pouls(s); if(parti) L=.3+(L-.3)*(1-doux(t,0,.6))+.2*doux(t,.1,.9)+.5*doux(t,CLAC2+.02,.6);
    var ch=borne((L-.42)/.5), tn=function(a,b,o){ return 'rgba('+a.map(function(v,i){return Math.round(v+(b[i]-v)*ch);}).join(',')+','+Math.min(1,o)+')'; };
    ctx.setTransform(D,0,0,D,0,0); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1; ctx.clearRect(0,0,W,H);
    var tout=parti&&t>OUV+1.24, xv=borne((t-OUV-VOILE)/DUREE);          /* la lumière remplit l'écran : plus rien d'autre à dessiner */
    if(tout&&xv<1){ inonde(m,xv,1); ecarte(t,m); }
    else if(!tout){
      if(!fond||fond.width!==cv.width||fond.height!==cv.height) faitFond(); ctx.setTransform(1,0,0,1,0,0); ctx.drawImage(fond,0,0); ctx.setTransform(D,0,0,D,0,0);
      /* halo derrière les traits */
      var va=1-borne((m.z-2)/1.6); if(va>0){ var h=lw*(.42+.5*L)*Math.min(m.z,3); g=ctx.createRadialGradient(m.fx,m.fy,0,m.fx,m.fy,h);
      g.addColorStop(0,'rgba(248,226,180,'+(.62*L*vie*va/Math.sqrt(m.z))+')'); g.addColorStop(.35,'rgba(214,170,106,'+(.3*L*vie*va/m.z)+')'); g.addColorStop(1,'rgba(150,100,60,0)'); ctx.fillStyle=g; ctx.fillRect(m.fx-h,m.fy-h,h*2,h*2); }
      /* lumière dans le trou */
      var net=parti?doux(t,OUV-.1,.6):1, ch0=ch; ch*=Math.pow(1-net,2);          /* en s'éteignant, la lueur des interstices redevient ambrée, jamais grise */
      if(parti&&pieces&&t<OUV+.5){ var L0=L; L*=1-net; ctx.save(); applique(ctx,m,pose(1,t),CX,CY); ctx.beginPath(); trace(ctx,REG.c3,1); ctx.setTransform(D,0,0,D,0,0); var rf=lw*.62*m.z; g=ctx.createRadialGradient(m.fx,m.fy,0,m.fx,m.fy,rf);
        g.addColorStop(0,tn([240,176,98],[255,244,222],L*1.3)); g.addColorStop(.42,tn([214,140,70],[242,212,158],L*1.3)); g.addColorStop(.8,tn([140,78,52],[204,158,98],L*1.2)); g.addColorStop(1,tn([80,44,52],[140,94,62],L)); ctx.fillStyle='#0a0712'; ctx.fill(); ctx.fillStyle=g; ctx.fill(); ctx.restore(); L=L0; }
      ch=ch0;
      if(parti&&net>.6){ ctx.globalAlpha=(net-.6)/.4; ctx.fillStyle='#0d0918'; ctx.fillRect(0,0,W,H); ctx.globalAlpha=1; }
      var p9=pose(8,t), c9=centre(8); ctx.save(); applique(ctx,m,p9,c9[0],c9[1]); if(aura&&L>.5&&m.z<5){ ctx.globalAlpha=vie*borne((L-.5)/.3)*(1-borne((m.z-2)/3)); ctx.drawImage(aura,FX-.35,.2,.7,.75); ctx.globalAlpha=1; } ctx.beginPath(); courbe(ctx,REG.trou);
      ctx.setTransform(D,0,0,D,0,0); ctx.globalAlpha=1; ctx.fillStyle='#0a0712'; ctx.fill();
      var rr=Math.min(m.k*.34*p9.s,Math.hypot(W,H)*.62); g=ctx.createRadialGradient(m.fx,m.fy-rr*.08,0,m.fx,m.fy,rr);
      
      g.addColorStop(0,tn([236,178,104],[255,248,232],L*1.05+.12)); g.addColorStop(.38,tn([206,142,78],[247,228,190],L)); g.addColorStop(.75,tn([150,92,62],[216,178,118],L*.85)); g.addColorStop(1,tn([96,56,60],[158,112,62],L*.8));
      ctx.globalAlpha=vie; ctx.fillStyle=g; ctx.fill(); ctx.restore(); ctx.globalAlpha=1;
      /* pièces de la serrure */
      if(pieces&&t<OUV+1.5) for(k=8;k>=0;k--){ var o=vie*(1-doux(t,OUV+(k<2?.15:k<4?.3:.45),.8)); if(o<=0) continue; var q=pose(k,t), c=centre(k), b=pieces[k];
        ctx.save(); ctx.globalAlpha=o; applique(ctx,m,q,c[0],c[1]); ctx.drawImage(b.im,b.x,b.y,b.w,b.h);
        var ec=!parti?0:k<4?.75*eclair(t,k==3?CLAC2:CLAC):.85*eclair(t,PRISE[k-4])+.4*eclair(t,CLAC); if(ec>.03){ ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=o*ec; ctx.drawImage(b.im,b.x,b.y,b.w,b.h); } ctx.restore(); }
      if(!parti||t<.2) court(s,m,vie*(1-doux(t,0,.18)));
      /* la lumière déborde sur les traits */
      if(L>.35&&m.z<3.2){ var hb=lw*.5*Math.min(m.z,4), ob=(L-.35)*.34/(m.z*m.z); ctx.globalCompositeOperation='lighter'; g=ctx.createRadialGradient(m.fx,m.fy,0,m.fx,m.fy,hb); g.addColorStop(0,'rgba(226,190,142,'+ob+')'); g.addColorStop(1,'rgba(150,96,50,0)'); ctx.fillStyle=g; ctx.fillRect(m.fx-hb,m.fy-hb,hb*2,hb*2); ctx.globalCompositeOperation='source-over'; }
      if(parti&&t>OUV+.74) inonde(m,xv,doux(t,OUV+.74,.5));                    /* la lumière déborde du trou et gagne tout l'écran, sans rupture */
      ecarte(t,m);
    }
    /* grains : un débit par seconde, le même sur tous les écrans */
    var N=W<700?1:1.5, nb=0; if(parti&&t>.2&&t<1.4){ lent[0]+=(now-prec)/1000; lent[1]++; } prec=now;
    MAX=(lent[1]>6&&lent[0]/lent[1]>.042?80:170)*N;                             /* téléphone lent : moitié moins de grains */
    if(!parti) nb=grains.length<22*N?7*vie:0;
    else { if(!eclat&&t>=CLAC){ eclat=1; for(k=0;k<26*N;k++) seme(m,1.7); } if(t<OUV+1.2) nb=t<OUV?7:30; if(points&&t>OUV-.15) libereLignes(t); }
    reste+=nb*N*dt; while(reste>=1){ reste--; seme(m,!parti?.3:t<OUV?.6:1.2); }
    if(xv>.04&&xv<.8){ bord+=44*N*dt; while(bord>=1){ bord--; var an=Math.random()*6.283, rb=Math.hypot(W,H)*.5*(.12+.9*xv)*(.5+.6*Math.random()), xb=m.fx+Math.cos(an)*rb, yb=m.fy+Math.sin(an)*rb; if(xb>0&&yb>0&&xb<W&&yb<H) grain(xb,yb,Math.cos(an)*22+6,Math.sin(an)*18-14,.15+Math.random()*.4); } }      /* ceux que le voile laisse derrière lui */
    poudre(t,dt,z0,m,s);
    if(parti&&t>OUV+2.2&&html.classList.contains('seuil')){ libere(); box.style.pointerEvents='none'; }
    if(parti&&t>FIN){ fin(); return; }
    if(parti&&t>FIN-1.4) cv.style.opacity=doux(FIN-t,0,1.4);
  }
  function boucle(now){ if(fini) return; try{ dessine(now); }catch(e){ fin(); return; } if(!fini) raf=requestAnimationFrame(boucle); }

  /* ---- le son : la serrure choisie (« Grand portail »), telle quelle, sur les cloches lourdes ralenties (CC0), nettoyées et sans saturation ; la même basse, seule, pendant l'attente. ---- */
  var OA=window.OfflineAudioContext||window.webkitOfflineAudioContext, pret=window.fetch&&window.Promise&&OA? fetch('/audio/serrure-offre.mp3?v=5').then(function(r){ if(!r.ok) throw 0; return r.arrayBuffer(); })
    .then(function(b){ return new Promise(function(ok,non){ var p=new OA(2,44100,44100).decodeAudioData(b,ok,non); if(p&&p.catch) p.catch(non); }); }).catch(function(){ return null; }) : null;   /* téléchargé et décodé d'avance : le son part dès l'appui */
  var A=window.AudioContext||window.webkitAudioContext, AC=null, son=null, veille=null, muet=false;
  function contexte(){ if(!AC&&A) AC=new A(); return AC; }
  /* l'attente : la même basse en boucle. Un navigateur ne laisse jouer un son qu'après un geste : on essaie à l'arrivée, puis au tout premier contact. */
  function ecoute(){ if(parti||muet||calm||veille||!A||!window.fetch) return; try{ var a=contexte(), p=a.resume(); if(p&&p.then) p.then(function(){ ambiance(a); },function(){}); }catch(e){} }
  function ambiance(a){ if(parti||muet||veille||a!==AC||a.state!=='running') return; var moi=veille={};
    fetch('/audio/serrure-attente.mp3?v=3').then(function(r){ if(!r.ok) throw 0; return r.arrayBuffer(); }).then(function(b){ return new Promise(function(ok,non){ var p=a.decodeAudioData(b,ok,non); if(p&&p.catch) p.catch(non); }); }).then(function(b){
      if(parti||muet||a!==AC) return; var x=a.createBufferSource(), g=moi.g=a.createGain(), n=2*BAT, ph=((performance.now()-t0)/1000-PREM)%n; if(ph<0) ph+=n;      /* calé sur l'onde de lumière */
      x.buffer=b; x.loop=true; x.loopStart=.3; x.loopEnd=.3+n; g.gain.setValueAtTime(.0001,a.currentTime); g.gain.linearRampToValueAtTime(1,a.currentTime+.9); x.connect(g); g.connect(a.destination); x.start(0,.3+ph); moi.x=x; }).catch(function(){}); }
  function taitVeille(d){ if(veille&&veille.g) try{ var q=AC.currentTime, g=veille.g.gain; g.cancelScheduledValues(q); g.setTargetAtTime(0,q,d); veille.x.stop(q+d*8); }catch(e){} }
  function sonne(){
    try{
      if(!pret||!contexte()) return; var a=AC; a.resume(); taitVeille(.16);
      var g=a.createGain(), moi=son={sortie:g}, d0=performance.now(); g.gain.value=1; g.connect(a.destination);
      pret.then(function(b){ if(!b||son!==moi) return; var tard=(performance.now()-d0)/1000; if(tard>CLAC) return; var s=a.createBufferSource(); s.buffer=b; s.connect(g); s.start(0,tard>.06?tard:0); }).catch(function(){});
    }catch(e){}
  }
  function silence(){ muet=true; if(!AC) return; try{ taitVeille(.05); if(son) son.sortie.gain.setTargetAtTime(0,AC.currentTime,.03); var a=AC; setTimeout(function(){ a.close(); },300); }catch(e){} AC=son=null; }
  ['touchend','pointerup','mousedown'].forEach(function(n){ addEventListener(n,ecoute,true); }); addEventListener('pageshow',ecoute); addEventListener('focus',ecoute);     /* le tout premier contact suffit, où que ce soit ; un simple appui, lui, ouvre la serrure */
  addEventListener('keydown',function(e){ if(['Enter',' ','Escape'].indexOf(e.key)<0) ecoute(); });
  document.addEventListener('visibilitychange',function(){ if(AC) try{ if(document.hidden) AC.suspend(); else AC.resume(); }catch(e){} if(!document.hidden) ecoute(); });

  function entre(seule){
    if(parti){ if(performance.now()-parti>500) fondu(); return; }   /* un second appui passe l'animation */
    memo(); if(seule===true) VIT=1.35; parti=performance.now(); box.classList.add('ouvre');
    if(calm||!pieces){ fondu(); return; }
    prepare(); if(seule!==true) sonne(); else muet=true; box.style.background='none'; garde=setTimeout(fin,11000);
  }
  box.addEventListener('click',entre);
  /* sans geste du visiteur, la serrure s'ouvre d'elle-même après quelques secondes (page visible seulement) ; un appui reste possible avant, et la lance avec le son */
  var vu=0, tot=0, attend=setInterval(function(){ if(fini||parti){ clearInterval(attend); return; } if(document.hidden) return; tot++; if(pieces) vu++; if(vu>=6||tot>=14){ clearInterval(attend); memo(); entre(true); } },250);
  addEventListener('keydown',function(e){ if(!fini&&e.key==='Escape'){ memo(); fondu(); } });
  function recale(){ if(box.clientWidth===W&&(parti||(box.clientHeight===H&&spot.offsetTop===SY))) return; taille(); }     /* une fois l'ouverture lancée, seul un vrai changement de largeur compte */
  addEventListener('resize',recale);
  taille(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(!fini&&!parti) taille(); });
  var img=new Image(); img.onload=function(){ if(fini) return; try{ decoupe(img); preparTraits(img); t0=performance.now(); ecoute(); (window.requestIdleCallback||function(f){ setTimeout(f,350); })(function(){ try{ if(!fini){ faitMasque(); faitAura(); if(!GRAIN) faitGrains(); } }catch(e){} },{timeout:1500}); }catch(e){} }; img.src='/img/serrure-lignes.webp?v=1';
  try{ btn.focus({preventScroll:true}); }catch(e){}
  if(!ctx) return; raf=requestAnimationFrame(boucle);
})();
