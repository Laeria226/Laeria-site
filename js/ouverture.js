/* ============================================================================
   OUVERTURE DES COMMANDES : interrupteur unique pour TOUT le site
   (accueil et pages annexes).
   Le jour de l'ouverture :
     1. coller les deux liens de paiement Stripe (France et Belgique) ;
     2. passer LAERIA_COMMANDES_OUVERTES à true ;
     3. monter le numéro de version « ouverture.js?v=… » dans toutes les pages
        (sinon les navigateurs gardent l'ancien fichier jusqu'à 10 minutes) ;
     4. redéployer.
   Si un lien manque ou n'est pas un lien https://buy.stripe.com/..., tout le site
   reste verrouillé (« Bientôt disponible » / « Inscris-toi »).
   ============================================================================ */
window.LAERIA_COMMANDES_OUVERTES = false;
window.LAERIA_LIENS_STRIPE = {
  FR: '',   /* lien de paiement Stripe : livraison en France   (https://buy.stripe.com/...) */
  BE: ''    /* lien de paiement Stripe : livraison en Belgique (https://buy.stripe.com/...) */
};

(function(){
  var L = window.LAERIA_LIENS_STRIPE || {}, ok = /^https:\/\/buy\.stripe\.com\//;
  if(!window.LAERIA_COMMANDES_OUVERTES || !(ok.test(L.FR || '') || ok.test(L.BE || ''))){
    window.LAERIA_COMMANDES_OUVERTES = false;
    return;
  }
  document.documentElement.classList.add('commandes-ouvertes');
  /* Pages annexes : les éléments marqués basculent à l'ouverture.
     data-ouvert="…"       remplace le contenu ;
     data-ouvert-href="…"  remplace le lien ;
     data-ferme-seul       retire l'élément. */
  function bascule(){
    [].forEach.call(document.querySelectorAll('[data-ouvert]'), function(el){ el.innerHTML = el.getAttribute('data-ouvert'); });
    [].forEach.call(document.querySelectorAll('[data-ouvert-href]'), function(el){ el.setAttribute('href', el.getAttribute('data-ouvert-href')); });
    [].forEach.call(document.querySelectorAll('[data-ferme-seul]'), function(el){ el.parentNode && el.parentNode.removeChild(el); });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bascule); else bascule();
})();
