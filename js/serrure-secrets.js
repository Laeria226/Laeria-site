/* Secrets : au toucher, la serrure s'enclenche (cran, cran, clac) avant que le carnet parte en poussiere d'or */
(function(){
  var ctx=null;
  function bruit(a,out,q,f,Q,v,d){var n=Math.ceil(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0),i;for(i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/n,4);
    var s=a.createBufferSource(),p=a.createBiquadFilter(),g=a.createGain();s.buffer=b;p.type='bandpass';p.frequency.value=f;p.Q.value=Q;g.gain.value=v;s.connect(p);p.connect(g);g.connect(out);s.start(q)}
  function note(a,out,q,f,f2,v,d){var o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(f,q);o.frequency.exponentialRampToValueAtTime(f2,q+d);g.gain.setValueAtTime(.0001,q);g.gain.exponentialRampToValueAtTime(v,q+.006);g.gain.exponentialRampToValueAtTime(.0001,q+d);o.connect(g);g.connect(out);o.start(q);o.stop(q+d+.02)}
  function sonne(){
    try{var A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=ctx||new A();var a=ctx;if(a.resume)a.resume();
      var out=a.createGain(),n=Math.ceil(a.sampleRate*1.8),b=a.createBuffer(2,n,a.sampleRate),r=a.createConvolver(),w=a.createGain(),c,x,i;
      for(c=0;c<2;c++){x=b.getChannelData(c);for(i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)}
      r.buffer=b;w.gain.value=.16;out.gain.value=.55;out.connect(a.destination);out.connect(r);r.connect(w);w.connect(a.destination);
      var t=a.currentTime+.03;
      [.12,.42].forEach(function(d,k){bruit(a,out,t+d,1500-k*250,3,.5,.05);note(a,out,t+d,300-k*40,150,.16,.09)});
      bruit(a,out,t+.98,900,1.4,1.1,.09);bruit(a,out,t+1.03,2300,4,.4,.05);note(a,out,t+.98,150,52,.6,.34);note(a,out,t+.99,412,396,.09,.9)}catch(e){}
  }
  document.querySelectorAll('[data-seal]').forEach(function(f){
    var c=f.querySelector('.seal-cover');if(!c)return;
    c.addEventListener('click',function(){if(!f.classList.contains('open')&&!f.classList.contains('breaking')&&!f._son){f._son=1;sonne();setTimeout(function(){f._son=0},2500)}},true)});
})();
