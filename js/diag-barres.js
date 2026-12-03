/* TEMP : diagnostic des bandes de Safari sur iPhone. Panneau au milieu de l'écran : chaque bouton masque un élément. */
(function(){
  function go(){
    var items=[['Ouverture entière','.intro'],['Pastilles','[data-pastille]'],['Étoiles','#etoiles'],['Fenêtres','.cv-back,.mp-zoom,.lb,#rot-hint'],['Bouton','.floatbuy'],['Ombre haut','.istage::before'],['Ombre bas','.istage::after'],['iworld','.iworld'],['igrain','.igrain'],['icam (image)','.icam'],['iglow','.iglow'],['ivig','.ivig'],['irays','.irays'],['ilight','.ilight'],['iflood','.iflood'],['Titre','.itit'],['Faites défiler','.icue'],['Passer','.iskip'],['Accueil violet','.ihero']];
    [].forEach.call([],function(e,i){
      if(e.id==='dgb'||e.tagName==='SCRIPT'||e.tagName==='STYLE')return;
      var cs=getComputedStyle(e);if(cs.display==='none')return;
      e.setAttribute('data-dgb',i);
      items.push([(i)+' '+e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.split(' ')[0]:''),'[data-dgb="'+i+'"]']);
    });
    var p=document.createElement('div');p.id='dgb';
    p.style.cssText='position:fixed;top:30%;right:6px;width:150px;max-height:40vh;overflow:auto;z-index:2147483647;background:rgba(255,255,255,.92);color:#000;font:12px/1.2 sans-serif;padding:6px;border-radius:8px;-webkit-overflow-scrolling:touch';
    var st=document.createElement('style');document.head.appendChild(st);var off={};
    function render(){var c='';for(var k in off)if(off[k])c+=k+(k.indexOf('::')>-1?'{content:none!important;display:none!important}':'{display:none!important}');st.textContent=c;}
    items.forEach(function(it){
      var b=document.createElement('button');b.type='button';b.textContent=it[0];
      b.style.cssText='display:block;width:100%;margin:2px 0;padding:6px 4px;font:12px sans-serif;text-align:left;border:1px solid #888;border-radius:5px;background:#fff;color:#000';
      b.onclick=function(){off[it[1]]=!off[it[1]];b.style.background=off[it[1]]?'#f88':'#fff';b.textContent=(off[it[1]]?'✕ ':'')+it[0];render();};
      p.appendChild(b);
    });
    document.body.appendChild(p);
  }
  if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);
})();
